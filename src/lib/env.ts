import path from "path";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).default("file:./dev.db"),
  STORAGE_ROOT: z.string().min(1).default("./storage"),
  GEMINI_API_KEY: z.string().optional().default(""),
  GOOGLE_API_KEY: z.string().optional().default(""),
  GEMINI_MODEL: z.string().min(1).default("gemini-3.5-flash-lite"),
  OPENAI_API_KEY: z.string().optional().default(""),
  OPENAI_MODEL: z.string().min(1).default("gpt-4o-mini"),
});

export function getEnv() {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.warn("Cảnh báo cấu hình môi trường:", parsed.error.flatten().fieldErrors);
    return envSchema.parse({});
  }
  return parsed.data;
}

export function getStorageRoot(): string {
  const { STORAGE_ROOT } = getEnv();
  return path.isAbsolute(STORAGE_ROOT)
    ? STORAGE_ROOT
    : path.resolve(process.cwd(), STORAGE_ROOT);
}

export function getGeminiApiKey(): string {
  return (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "").trim();
}

export function hasGeminiKey(): boolean {
  return getGeminiApiKey().length > 0;
}

export function hasOpenAiKey(): boolean {
  return (process.env.OPENAI_API_KEY || "").trim().length > 0;
}

export function hasAnyAiKey(): boolean {
  return hasGeminiKey() || hasOpenAiKey();
}
