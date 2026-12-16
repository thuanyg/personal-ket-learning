import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { gradeUserAnswer } from "@/lib/grading/engine";
import { recordAnswerLearningEffects } from "@/lib/smart-review/mistake-tracker";

const answerSchema = z.object({
  questionId: z.string().min(1),
  answerText: z.string(),
  examId: z.string().optional(),
  mode: z.enum(["PRACTICE", "EXAM", "SMART_REVIEW"]).optional().default("PRACTICE"),
  timeSpentSeconds: z.number().int().min(0).max(7200).optional().default(0),
  isBookmarked: z.boolean().optional().default(false),
  currentQuestionIndex: z.number().int().min(0).optional(),
  checkNow: z.boolean().optional().default(false),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: attemptId } = await context.params;
    const body = await request.json();
    const parsed = answerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dữ liệu câu trả lời không hợp lệ." }, { status: 400 });
    }

    const [existingAttempt, question] = await Promise.all([
      prisma.quizAttempt.findUnique({ where: { id: attemptId } }),
      prisma.question.findUnique({
        where: { id: parsed.data.questionId },
        include: {
          correctAnswers: true,
          examPart: { select: { examId: true } },
        },
      }),
    ]);

    if (!question) {
      return NextResponse.json({ error: "Không tìm thấy câu hỏi." }, { status: 404 });
    }

    // On Vercel Serverless, /api/attempts and /api/attempts/[id]/answer may run in
    // separate function instances with separate /tmp/ket.db copies. Auto-create the
    // attempt row in this instance if it doesn't exist yet so grading never 404s.
    const attempt =
      existingAttempt ??
      (await prisma.quizAttempt.create({
        data: {
          id: attemptId,
          mode: parsed.data.mode,
          examId: parsed.data.examId ?? question.examPart?.examId ?? null,
          status: "IN_PROGRESS",
        },
      }));

    // In EXAM mode, NEVER grade/reveal before final submit
    const shouldGrade = attempt.mode !== "EXAM" && parsed.data.checkNow;

    let grading = null;
    if (shouldGrade) {
      grading = await gradeUserAnswer({
        questionId: question.id,
        questionType: question.questionType,
        gradingMethod: question.gradingMethod,
        promptEn: question.promptEn,
        userAnswer: parsed.data.answerText,
        correctAnswers: question.correctAnswers,
      });
    }

    const existingAnswer = await prisma.userAnswer.findFirst({
      where: { attemptId, questionId: question.id },
    });

    const savedAnswer = existingAnswer
      ? await prisma.userAnswer.update({
          where: { id: existingAnswer.id },
          data: {
            answerJson: JSON.stringify({ text: parsed.data.answerText }),
            isCorrect: grading ? grading.isCorrect : existingAnswer.isCorrect,
            score: grading ? grading.score : existingAnswer.score,
            maxScore: grading ? grading.maxScore : existingAnswer.maxScore,
            timeSpentSeconds: parsed.data.timeSpentSeconds,
            isBookmarked: parsed.data.isBookmarked,
            gradingSource: grading ? grading.gradingSource : existingAnswer.gradingSource,
            answeredAt: new Date(),
          },
        })
      : await prisma.userAnswer.create({
          data: {
            attemptId,
            questionId: question.id,
            answerJson: JSON.stringify({ text: parsed.data.answerText }),
            isCorrect: grading ? grading.isCorrect : null,
            score: grading ? grading.score : null,
            maxScore: grading ? grading.maxScore : 1,
            timeSpentSeconds: parsed.data.timeSpentSeconds,
            isBookmarked: parsed.data.isBookmarked,
            gradingSource: grading ? grading.gradingSource : "AUTO",
          },
        });

    if (parsed.data.currentQuestionIndex !== undefined) {
      await prisma.quizAttempt.update({
        where: { id: attemptId },
        data: { currentQuestionIndex: parsed.data.currentQuestionIndex },
      });
    }

    if (shouldGrade && grading) {
      await recordAnswerLearningEffects({
        questionId: question.id,
        isCorrect: grading.isCorrect,
        timeSpentSeconds: parsed.data.timeSpentSeconds,
      });
    }

    return NextResponse.json({
      userAnswer: savedAnswer,
      grading,
      explanationVi: shouldGrade ? question.explanationVi : null,
    });
  } catch (err) {
    console.error("POST /api/attempts/[id]/answer error:", err);
    return NextResponse.json({ error: "Không thể lưu câu trả lời." }, { status: 500 });
  }
}
