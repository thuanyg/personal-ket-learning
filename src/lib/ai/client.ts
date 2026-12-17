import crypto from "crypto";
import OpenAI from "openai";
import { prisma } from "@/lib/db";
import { getEnv, getGeminiApiKey, hasGeminiKey, hasOpenAiKey } from "@/lib/env";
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

function stripMarkdownJsonFence(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  }
  return trimmed;
}

async function callGeminiJson(params: {
  apiKey: string;
  model: string;
  systemPrompt: string;
  userPrompt: string;
}): Promise<{ raw: string; tokensUsed: number | null; modelUsed: string }> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    params.model
  )}:generateContent?key=${encodeURIComponent(params.apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: params.systemPrompt }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: params.userPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const errBody = await res.text().catch(() => "");
    throw new Error(`Gemini API HTTP ${res.status}: ${errBody.slice(0, 300)}`);
  }

  const json = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
    usageMetadata?: { totalTokenCount?: number };
  };

  const text = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
  return {
    raw: stripMarkdownJsonFence(text),
    tokensUsed: json.usageMetadata?.totalTokenCount ?? null,
    modelUsed: params.model,
  };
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
  try {
    const cached = await prisma.aiCache.findUnique({ where: { cacheKey } });
    if (cached) {
      return {
        data: JSON.parse(cached.responseJson) as T,
        fromCache: true,
        offline: false,
        modelUsed: cached.modelUsed ?? "cache",
      };
    }
  } catch {
    // ignore cache read error
  }

  // 2. Graceful offline fallback if neither Gemini nor OpenAI API key is configured
  const useGemini = hasGeminiKey();
  const useOpenAi = !useGemini && hasOpenAiKey();

  if (!useGemini && !useOpenAi) {
    return {
      data: params.fallback(),
      fromCache: false,
      offline: true,
      modelUsed: "offline-heuristic",
    };
  }

  // 3. Call Gemini (preferred free tier) or OpenAI with JSON output
  try {
    const env = getEnv();
    let raw = "{}";
    let modelUsed = "";
    let tokensUsed: number | null = null;

    if (useGemini) {
      const apiKey = getGeminiApiKey();
      const primaryModel = (process.env.GEMINI_MODEL || env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
      try {
        const gRes = await callGeminiJson({
          apiKey,
          model: primaryModel,
          systemPrompt: params.systemPrompt,
          userPrompt: params.userPrompt,
        });
        raw = gRes.raw;
        modelUsed = gRes.modelUsed;
        tokensUsed = gRes.tokensUsed;
      } catch (primaryErr) {
        if (primaryModel !== "gemini-3.5-flash-lite") {
          const fallbackRes = await callGeminiJson({
            apiKey,
            model: "gemini-3.5-flash-lite",
            systemPrompt: params.systemPrompt,
            userPrompt: params.userPrompt,
          });
          raw = fallbackRes.raw;
          modelUsed = fallbackRes.modelUsed;
          tokensUsed = fallbackRes.tokensUsed;
        } else {
          throw primaryErr;
        }
      }
    } else {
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

      raw = stripMarkdownJsonFence(completion.choices[0]?.message?.content ?? "{}");
      modelUsed = model;
      tokensUsed = completion.usage?.total_tokens ?? null;
    }

    const parsed = JSON.parse(raw) as T;

    // Best-effort cache write (never fail grading if cache write errors)
    try {
      await prisma.aiCache.upsert({
        where: { cacheKey },
        update: { responseJson: raw, modelUsed, tokensUsed },
        create: {
          cacheKey,
          featureType: params.featureType,
          responseJson: raw,
          modelUsed,
          tokensUsed,
        },
      });
    } catch {
      // ignore cache write error
    }

    return {
      data: parsed,
      fromCache: false,
      offline: false,
      modelUsed,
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
