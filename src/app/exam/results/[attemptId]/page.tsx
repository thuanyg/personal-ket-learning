import { prisma } from "@/lib/db";
import { ExamResultView } from "@/components/exam/ExamResultView";
import type { ExamResultPayload } from "@/lib/quiz-storage";

export const dynamic = "force-dynamic";

export default async function ExamResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;

  const attempt = await prisma.quizAttempt.findUnique({
    where: { id: attemptId },
    include: {
      exam: true,
      userAnswers: {
        orderBy: { answeredAt: "asc" },
        include: {
          question: {
            include: {
              correctAnswers: true,
              concepts: { include: { concept: true } },
            },
          },
        },
      },
    },
  });

  const serverResult: ExamResultPayload | null =
    attempt && attempt.userAnswers.length > 0
      ? {
          attemptId: attempt.id,
          examId: attempt.examId,
          examTitle: attempt.exam?.title ?? "KET Exam",
          completedAt: (attempt.completedAt ?? attempt.updatedAt).toISOString(),
          durationSeconds: attempt.durationSeconds,
          autoScore: attempt.autoScore ?? 0,
          maxScore: attempt.maxScore ?? 0,
          totalQuestions: attempt.userAnswers.length,
          items: attempt.userAnswers.map((ua) => {
            let userText = "";
            try {
              userText = (JSON.parse(ua.answerJson) as { text?: string }).text ?? "";
            } catch {
              userText = ua.answerJson;
            }
            return {
              id: ua.id,
              questionId: ua.questionId,
              questionNumber: ua.question.questionNumber,
              sourcePageNumber: ua.question.sourcePageNumber,
              promptEn: ua.question.promptEn,
              userText,
              expected: ua.question.correctAnswers[0]?.answerText ?? null,
              isCorrect: ua.isCorrect,
              score: ua.score,
              maxScore: ua.maxScore,
              gradingSource: ua.gradingSource,
              feedbackVi: null,
              explanationVi: ua.question.explanationVi,
              concepts: ua.question.concepts.map((c) => ({
                id: c.concept.id,
                title: c.concept.nameEn,
              })),
            };
          }),
        }
      : null;

  return <ExamResultView attemptId={attemptId} serverResult={serverResult} />;
}
