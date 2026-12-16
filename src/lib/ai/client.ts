import crypto from "crypto";
import OpenAI from "openai";
import { prisma } from "@/lib/db";
import { getEnv, hasOpenAiKey } from "@/lib/env";
import { getAppSettings } from "@/lib/settings";

export type AiFeatureType =
  | "TUTOR_EXPLAIN"
  | "GRAMMAR_EXPLAIN"
  | "VOCAB_EXPLAIN"
  | "HYBRID_GRADE"
  | "WRITING_EVAL";

export function buildCacheKey(featureType: AiFeatureType, payload: unknown): string {
  return crypto
    .createHash("sha256")
    .update(`${featureType}::v1::${JSON.stringify(payload)}`)
    .digest("hex");
}

export async function callAiJson<T>(params: {
  featureType: AiFeatureType;
  cachePayload: unknown;
  systemPrompt: string;
  userPrompt: string;
  fallback: () => T;
}): Promise<{ data: T; fromCache: boolean; offline: boolean; modelUsed: string }> {
  const cacheKey = buildCacheKey(params.featureType, params.cachePayload);

  // 1. Check AiCache first (0 cost, instant)
  const cached = await prisma.aiCache.findUnique({ where: { cacheKey } });
  if (cached) {
    try {
      return {
        data: JSON.parse(cached.responseJson) as T,
        fromCache: true,
        offline: false,
        modelUsed: cached.modelUsed ?? "cache",
      };
    } catch {
      // ignore corrupted cache entry
    }
  }

  // 2. Graceful offline fallback if no API key
  if (!hasOpenAiKey()) {
    return {
      data: params.fallback(),
      fromCache: false,
      offline: true,
      modelUsed: "offline-heuristic",
    };
  }

  // 3. Call OpenAI API with JSON object response
  try {
    const env = getEnv();
    const settings = await getAppSettings();
    const model = settings.openaiModel || env.OPENAI_MODEL || "gpt-4o-mini";
    const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });

    const completion = await client.chat.completions.create({
      model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: params.systemPrompt },
        { role: "user", content: params.userPrompt },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(raw) as T;
    const tokensUsed = completion.usage?.total_tokens ?? null;

    await prisma.aiCache.upsert({
      where: { cacheKey },
      update: { responseJson: raw, modelUsed: model, tokensUsed },
      create: {
        cacheKey,
        featureType: params.featureType,
        responseJson: raw,
        modelUsed: model,
        tokensUsed,
      },
    });

    return {
      data: parsed,
      fromCache: false,
      offline: false,
      modelUsed: model,
    };
  } catch (err) {
    console.warn(`AI call failed (${params.featureType}), using offline fallback:`, err);
    return {
      data: params.fallback(),
      fromCache: false,
      offline: true,
      modelUsed: "offline-fallback",
    };
  }
}
