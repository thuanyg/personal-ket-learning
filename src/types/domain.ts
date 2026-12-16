export const QUESTION_TYPES = [
  "MULTIPLE_CHOICE",
  "TRUE_FALSE",
  "FILL_IN_THE_BLANK",
  "MATCHING",
  "SENTENCE_REORDERING",
  "SENTENCE_TRANSFORMATION",
  "SHORT_ANSWER",
  "READING_COMPREHENSION",
  "LISTENING_COMPREHENSION",
  "WRITING",
  "FREE_TEXT",
] as const;

export type QuestionType = (typeof QUESTION_TYPES)[number];

export const CONTENT_ORIGINS = [
  "SOURCE_CONTENT",
  "AI_SUPPLEMENT",
  "VERIFIED_CONTENT",
] as const;

export type ContentOrigin = (typeof CONTENT_ORIGINS)[number];

export const DEFAULT_APP_SETTINGS = {
  dailyGoalMinutes: 30,
  dailyGoalQuestions: 15,
  masteryConsecutiveCorrect: 3,
  openaiModel: "gpt-4o-mini",
  showVietnameseHints: true,
} as const;

export type AppSettingsData = {
  dailyGoalMinutes: number;
  dailyGoalQuestions: number;
  masteryConsecutiveCorrect: number;
  openaiModel: string;
  showVietnameseHints: boolean;
};
