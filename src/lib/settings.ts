import { z } from "zod";
import { prisma } from "./db";
import { DEFAULT_APP_SETTINGS, type AppSettingsData } from "@/types/domain";

export const appSettingsSchema = z.object({
  dailyGoalMinutes: z.coerce.number().int().min(5).max(300),
  dailyGoalQuestions: z.coerce.number().int().min(1).max(200),
  masteryConsecutiveCorrect: z.coerce.number().int().min(2).max(10),
  openaiModel: z.string().min(1).max(64),
  showVietnameseHints: z.boolean(),
});

export async function getAppSettings(): Promise<AppSettingsData> {
  const rows = await prisma.appSetting.findMany();
  const map = new Map(rows.map((r) => [r.key, r.value]));

  const merged = {
    dailyGoalMinutes: map.has("dailyGoalMinutes")
      ? Number(map.get("dailyGoalMinutes"))
      : DEFAULT_APP_SETTINGS.dailyGoalMinutes,
    dailyGoalQuestions: map.has("dailyGoalQuestions")
      ? Number(map.get("dailyGoalQuestions"))
      : DEFAULT_APP_SETTINGS.dailyGoalQuestions,
    masteryConsecutiveCorrect: map.has("masteryConsecutiveCorrect")
      ? Number(map.get("masteryConsecutiveCorrect"))
      : DEFAULT_APP_SETTINGS.masteryConsecutiveCorrect,
    openaiModel: map.get("openaiModel") ?? DEFAULT_APP_SETTINGS.openaiModel,
    showVietnameseHints: map.has("showVietnameseHints")
      ? map.get("showVietnameseHints") === "true"
      : DEFAULT_APP_SETTINGS.showVietnameseHints,
  };

  const parsed = appSettingsSchema.safeParse(merged);
  return parsed.success ? parsed.data : { ...DEFAULT_APP_SETTINGS };
}

export async function saveAppSettings(input: Partial<AppSettingsData>): Promise<AppSettingsData> {
  const current = await getAppSettings();
  const next = appSettingsSchema.parse({ ...current, ...input });

  const entries = Object.entries(next);
  await prisma.$transaction(
    entries.map(([key, val]) =>
      prisma.appSetting.upsert({
        where: { key },
        update: { value: String(val) },
        create: { key, value: String(val) },
      })
    )
  );

  return next;
}
