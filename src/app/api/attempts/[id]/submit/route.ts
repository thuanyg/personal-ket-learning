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
      include: {
        userAnswers: {
          include: {
            question: { include: { correctAnswers: true } },
          },
        },
      },
    });

    // Hydrate attempt & answers if this serverless instance has a fresh /tmp/ket.db
    if (!attempt) {
      await prisma.quizAttempt.create({
        data: {
          id: attemptId,
          mode: "EXAM",
          examId: examId ?? null,
          status: "IN_PROGRESS",
        },
      });
    }

    if (submittedAnswers && Object.keys(submittedAnswers).length > 0) {
      for (const [questionId, answerText] of Object.entries(submittedAnswers)) {
        if (!answerText.trim()) continue;
        const existing = await prisma.userAnswer.findFirst({
          where: { attemptId, questionId },
        });
        if (!existing) {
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

    attempt = await prisma.quizAttempt.findUnique({
      where: { id: attemptId },
      include: {
        userAnswers: {
          include: {
            question: { include: { correctAnswers: true } },
          },
        },
      },
    });

    if (!attempt) {
      return NextResponse.json({ error: "Không tìm thấy bài thi." }, { status: 404 });
    }

    let totalScore = 0;
    let totalMax = 0;

    for (const ua of attempt.userAnswers) {
      let answerText = "";
      try {
        const obj = JSON.parse(ua.answerJson) as { text?: string };
        answerText = obj.text ?? "";
      } catch {
        answerText = ua.answerJson;
      }

      const grading = await gradeUserAnswer({
        questionId: ua.questionId,
        questionType: ua.question.questionType,
        gradingMethod: ua.question.gradingMethod,
        promptEn: ua.question.promptEn,
        userAnswer: answerText,
        correctAnswers: ua.question.correctAnswers,
      });

      await prisma.userAnswer.update({
        where: { id: ua.id },
        data: {
          isCorrect: grading.isCorrect,
          score: grading.score,
          maxScore: grading.maxScore,
          gradingSource: grading.gradingSource,
        },
      });

      if (grading.score !== null) {
        totalScore += grading.score;
        totalMax += grading.maxScore;
      }

      await recordAnswerLearningEffects({
        questionId: ua.questionId,
        isCorrect: grading.isCorrect,
        timeSpentSeconds: ua.timeSpentSeconds,
      });
    }

    const completed = await prisma.quizAttempt.update({
      where: { id: attemptId },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
        durationSeconds,
        autoScore: Math.round(totalScore * 10) / 10,
        maxScore: totalMax,
      },
    });

    return NextResponse.json({ attempt: completed });
  } catch (err) {
    console.error("POST /api/attempts/[id]/submit error:", err);
    return NextResponse.json({ error: "Không thể nộp bài thi." }, { status: 500 });
  }
}
