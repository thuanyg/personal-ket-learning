import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { gradeUserAnswer } from "@/lib/grading/engine";
import { recordAnswerLearningEffects } from "@/lib/smart-review/mistake-tracker";

const submitSchema = z.object({
  durationSeconds: z.number().int().min(0).max(86400).optional().default(0),
  examId: z.string().optional(),
  answers: z.record(z.string(), z.string()).optional(),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: attemptId } = await context.params;
    const body = await request.json().catch(() => ({}));
    const parsed = submitSchema.safeParse(body);
    const durationSeconds = parsed.success ? parsed.data.durationSeconds : 0;
    const examId = parsed.success ? parsed.data.examId : undefined;
    const submittedAnswers = parsed.success ? parsed.data.answers : undefined;

    let attempt = await prisma.quizAttempt.findUnique({
      where: { id: attemptId },
    });

    // Hydrate attempt if this serverless instance has a fresh /tmp/ket.db
    if (!attempt) {
      attempt = await prisma.quizAttempt.create({
        data: {
          id: attemptId,
          mode: "EXAM",
          examId: examId ?? null,
          status: "IN_PROGRESS",
        },
      });
    }

    const resolvedExamId = examId ?? attempt.examId ?? undefined;

    // Upsert every answer submitted by client (updating existing rows too!)
    if (submittedAnswers && Object.keys(submittedAnswers).length > 0) {
      for (const [questionId, answerText] of Object.entries(submittedAnswers)) {
        const existing = await prisma.userAnswer.findFirst({
          where: { attemptId, questionId },
        });
        if (existing) {
          await prisma.userAnswer.update({
            where: { id: existing.id },
            data: { answerJson: JSON.stringify({ text: answerText }) },
          });
        } else if (answerText.trim().length > 0) {
          await prisma.userAnswer.create({
            data: {
              attemptId,
              questionId,
              answerJson: JSON.stringify({ text: answerText }),
              maxScore: 1,
              gradingSource: "AUTO",
            },
          });
        }
      }
    }

    const exam = resolvedExamId
      ? await prisma.exam.findUnique({
          where: { id: resolvedExamId },
          include: {
            parts: {
              orderBy: { orderIndex: "asc" },
              include: {
                questions: {
                  orderBy: { orderIndex: "asc" },
                  include: {
                    correctAnswers: true,
                    concepts: { include: { concept: true } },
                  },
                },
              },
            },
          },
        })
      : null;

    const existingUserAnswers = await prisma.userAnswer.findMany({
      where: { attemptId },
      include: {
        question: {
          include: {
            correctAnswers: true,
            concepts: { include: { concept: true } },
          },
        },
      },
    });
    const uaByQuestionId = new Map(existingUserAnswers.map((ua) => [ua.questionId, ua]));

    // Build ordered list of all questions in the exam (fallback to answered questions if no exam)
    const examQuestions = exam
      ? exam.parts.flatMap((p) => p.questions)
      : existingUserAnswers.map((ua) => ua.question);

    let totalScore = 0;
    let totalMax = 0;
    const resultItems = [];

    for (const question of examQuestions) {
      const ua = uaByQuestionId.get(question.id);
      let answerText = "";
      if (submittedAnswers && typeof submittedAnswers[question.id] === "string") {
        answerText = submittedAnswers[question.id];
      } else if (ua) {
        try {
          const obj = JSON.parse(ua.answerJson) as { text?: string };
          answerText = obj.text ?? "";
        } catch {
          answerText = ua.answerJson;
        }
      }

      const trimmed = answerText.trim();
      const expected = question.correctAnswers[0]?.answerText ?? null;

      let grading: {
        isCorrect: boolean | null;
        score: number | null;
        maxScore: number;
        gradingSource: string;
        feedbackVi: string | null;
      };

      if (!trimmed) {
        const hasKey = question.correctAnswers.length > 0;
        const isWriting =
          question.gradingMethod === "AI_EVAL" ||
          question.questionType === "WRITING" ||
          question.questionType === "FREE_TEXT";
        grading = {
          isCorrect: hasKey && !isWriting ? false : null,
          score: hasKey && !isWriting ? 0 : null,
          maxScore: isWriting ? 5 : 1,
          gradingSource: isWriting ? "AI" : "AUTO",
          feedbackVi: "Bạn đã bỏ trống câu này.",
        };
      } else {
        const g = await gradeUserAnswer({
          questionId: question.id,
          questionType: question.questionType,
          gradingMethod: question.gradingMethod,
          promptEn: question.promptEn,
          userAnswer: answerText,
          correctAnswers: question.correctAnswers,
        });
        grading = {
          isCorrect: g.isCorrect,
          score: g.score,
          maxScore: g.maxScore,
          gradingSource: g.gradingSource,
          feedbackVi: g.feedbackVi,
        };
      }

      if (ua) {
        await prisma.userAnswer.update({
          where: { id: ua.id },
          data: {
            answerJson: JSON.stringify({ text: answerText }),
            isCorrect: grading.isCorrect,
            score: grading.score,
            maxScore: grading.maxScore,
            gradingSource: grading.gradingSource,
          },
        });
      } else {
        await prisma.userAnswer.create({
          data: {
            attemptId,
            questionId: question.id,
            answerJson: JSON.stringify({ text: answerText }),
            isCorrect: grading.isCorrect,
            score: grading.score,
            maxScore: grading.maxScore,
            gradingSource: grading.gradingSource,
          },
        });
      }

      if (grading.score !== null) {
        totalScore += grading.score;
        totalMax += grading.maxScore;
      }

      if (trimmed) {
        await recordAnswerLearningEffects({
          questionId: question.id,
          isCorrect: grading.isCorrect,
          timeSpentSeconds: ua?.timeSpentSeconds ?? 0,
        }).catch(() => {});
      }

      resultItems.push({
        id: ua?.id ?? `${attemptId}-${question.id}`,
        questionId: question.id,
        questionNumber: question.questionNumber,
        sourcePageNumber: question.sourcePageNumber,
        promptEn: question.promptEn,
        userText: answerText,
        expected,
        isCorrect: grading.isCorrect,
        score: grading.score,
        maxScore: grading.maxScore,
        gradingSource: grading.gradingSource,
        feedbackVi: grading.feedbackVi,
        explanationVi: question.explanationVi,
        concepts: question.concepts.map((c) => ({
          id: c.concept.id,
          title: c.concept.nameEn,
        })),
      });
    }

    const completedAt = new Date();
    const roundedScore = Math.round(totalScore * 10) / 10;

    const completed = await prisma.quizAttempt.update({
      where: { id: attemptId },
      data: {
        status: "COMPLETED",
        completedAt,
        durationSeconds,
        autoScore: roundedScore,
        maxScore: totalMax,
      },
    });

    return NextResponse.json({
      attempt: completed,
      result: {
        attemptId,
        examId: resolvedExamId ?? null,
        examTitle: exam?.title ?? "KET Exam",
        completedAt: completedAt.toISOString(),
        durationSeconds,
        autoScore: roundedScore,
        maxScore: totalMax,
        totalQuestions: resultItems.length,
        items: resultItems,
      },
    });
  } catch (err) {
    console.error("POST /api/attempts/[id]/submit error:", err);
    return NextResponse.json({ error: "Không thể nộp bài thi." }, { status: 500 });
  }
}
