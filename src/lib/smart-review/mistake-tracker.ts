import { prisma } from "@/lib/db";
import { getAppSettings } from "@/lib/settings";

/**
 * Updates MistakeRecord (Smart Review) and DailyStudyLog whenever a question is answered.
 * Rule: Never remove a question from ACTIVE review after just 1 correct answer —
 * requires `masteryConsecutiveCorrect` (default 3) consecutive correct answers.
 */
export async function recordAnswerLearningEffects(params: {
  questionId: string;
  isCorrect: boolean | null;
  timeSpentSeconds: number;
}) {
  const settings = await getAppSettings();
  const today = new Date().toISOString().slice(0, 10);

  await prisma.dailyStudyLog.upsert({
    where: { studyDate: today },
    update: {
      studySeconds: { increment: Math.max(0, params.timeSpentSeconds) },
      questionsAnswered: { increment: 1 },
      questionsCorrect: params.isCorrect === true ? { increment: 1 } : undefined,
    },
    create: {
      studyDate: today,
      studySeconds: Math.max(0, params.timeSpentSeconds),
      questionsAnswered: 1,
      questionsCorrect: params.isCorrect === true ? 1 : 0,
    },
  });

  if (params.isCorrect === null) return;

  const existing = await prisma.mistakeRecord.findUnique({
    where: { questionId: params.questionId },
  });

  if (params.isCorrect === false) {
    await prisma.mistakeRecord.upsert({
      where: { questionId: params.questionId },
      update: {
        wrongCount: { increment: 1 },
        consecutiveCorrectCount: 0,
        masteryTarget: settings.masteryConsecutiveCorrect,
        status: "ACTIVE",
        lastWrongAt: new Date(),
        lastReviewedAt: new Date(),
      },
      create: {
        questionId: params.questionId,
        wrongCount: 1,
        consecutiveCorrectCount: 0,
        masteryTarget: settings.masteryConsecutiveCorrect,
        status: "ACTIVE",
        lastWrongAt: new Date(),
        lastReviewedAt: new Date(),
      },
    });
  } else if (existing && existing.status === "ACTIVE") {
    const nextStreak = existing.consecutiveCorrectCount + 1;
    const isNowMastered = nextStreak >= settings.masteryConsecutiveCorrect;
    await prisma.mistakeRecord.update({
      where: { questionId: params.questionId },
      data: {
        consecutiveCorrectCount: nextStreak,
        masteryTarget: settings.masteryConsecutiveCorrect,
        status: isNowMastered ? "MASTERED" : "ACTIVE",
        lastReviewedAt: new Date(),
      },
    });
  }
}
