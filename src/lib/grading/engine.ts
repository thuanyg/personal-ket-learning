import { callAiJson } from "@/lib/ai/client";

export interface GradingInput {
  questionId: string;
  questionType: string;
  gradingMethod: string; // AUTO | HYBRID | AI_EVAL
  promptEn: string;
  userAnswer: string;
  correctAnswers: Array<{
    answerText: string;
    acceptedVariantsJson: string | null;
    isOfficial: boolean;
  }>;
}

export interface GradingResult {
  isCorrect: boolean | null; // null when no verified key exists yet or AI_EVAL reference-only
  score: number | null;
  maxScore: number;
  gradingSource: "AUTO" | "HYBRID" | "AI";
  feedbackVi: string;
  needsOfficialKey?: boolean;
  writingEval?: WritingEvalOutput;
  modelUsed?: string;
}

export interface WritingEvalOutput {
  grammarScore: number;
  vocabularyScore: number;
  spellingScore: number;
  sentenceStructureScore: number;
  meaningScore: number;
  taskCompletionScore: number;
  feedbackVi: string;
  correctedTextEn: string;
  isOfflineHeuristic?: boolean;
}

export function normalizeText(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "'")
    .replace(/[.,!?;:]+$/g, "")
    .replace(/\s+/g, " ");
}

function collectAcceptedAnswers(
  correctAnswers: GradingInput["correctAnswers"]
): string[] {
  const list: string[] = [];
  for (const ca of correctAnswers) {
    if (ca.answerText?.trim()) list.push(ca.answerText.trim());
    if (ca.acceptedVariantsJson) {
      try {
        const arr = JSON.parse(ca.acceptedVariantsJson);
        if (Array.isArray(arr)) {
          for (const item of arr) {
            if (typeof item === "string" && item.trim()) list.push(item.trim());
          }
        }
      } catch {
        // ignore invalid JSON
      }
    }
  }
  return list;
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export async function evaluateWriting(params: {
  questionId: string;
  promptEn: string;
  contentText: string;
  minWords?: number;
  maxWords?: number;
}): Promise<{ evalData: WritingEvalOutput; modelUsed: string; offline: boolean; fromCache: boolean }> {
  const words = countWords(params.contentText);
  const minW = params.minWords ?? 25;
  const maxW = params.maxWords ?? 35;

  const res = await callAiJson<WritingEvalOutput>({
    featureType: "WRITING_EVAL",
    cachePayload: {
      questionId: params.questionId,
      contentText: params.contentText.trim(),
    },
    systemPrompt:
      "Bạn là gia sư tiếng Anh trình độ A2 KET. Hãy đánh giá bài viết tiếng Anh của người học theo đúng 6 tiêu chí (thang 0-5): grammarScore, vocabularyScore, spellingScore, sentenceStructureScore, meaningScore, taskCompletionScore. Viết feedbackVi chi tiết, thân thiện bằng tiếng Việt và correctedTextEn là bản sửa tự nhiên trình độ A2 bằng tiếng Anh. Trả về đúng JSON object.",
    userPrompt: `Đề bài KET (tiếng Anh gốc):\n${params.promptEn}\n\nBài viết của người học (${words} từ, yêu cầu gợi ý ${minW}-${maxW} từ):\n${params.contentText}\n\nTrả về JSON với các khóa: grammarScore, vocabularyScore, spellingScore, sentenceStructureScore, meaningScore, taskCompletionScore, feedbackVi, correctedTextEn.`,
    fallback: () => {
      const lengthOk = words >= minW && words <= maxW + 15;
      const hasPunctuation = /[.!?]/.test(params.contentText);
      const hasCapitalStart = /^[A-Z]/.test(params.contentText.trim());
      const base = words === 0 ? 0 : lengthOk ? 3.5 : 2.5;
      return {
        grammarScore: base,
        vocabularyScore: base,
        spellingScore: base,
        sentenceStructureScore: hasPunctuation && hasCapitalStart ? base : Math.max(1, base - 1),
        meaningScore: base,
        taskCompletionScore: lengthOk ? 4 : 2.5,
        feedbackVi:
          `[Chế độ Offline — Chưa cấu hình Gemini / OpenAI API Key]\n` +
          `• Độ dài hiện tại: ${words} từ (mục tiêu KET Part 9: ${minW}–${maxW} từ). ${
            words < minW
              ? "Bài viết còn hơi ngắn, hãy bổ sung thêm ý để trả lời đủ 3 yêu cầu đề bài."
              : "Độ dài phù hợp với yêu cầu đề thi KET."
          }\n` +
          `• Hình thức câu: ${
            hasCapitalStart && hasPunctuation
              ? "Có viết hoa đầu câu và dấu câu kết thúc tốt."
              : "Chú ý viết hoa chữ cái đầu câu và thêm dấu chấm/dấu hỏi cuối câu."
          }\n` +
          `• Lưu ý: Hãy cấu hình GEMINI_API_KEY (miễn phí tại aistudio.google.com) hoặc OPENAI_API_KEY để AI Tutor sửa lỗi ngữ pháp chi tiết từng câu. Điểm này chỉ mang tính tham khảo.`,
        correctedTextEn: params.contentText.trim(),
        isOfflineHeuristic: true,
      };
    },
  });

  return {
    evalData: res.data,
    modelUsed: res.modelUsed,
    offline: res.offline,
    fromCache: res.fromCache,
  };
}

export async function gradeUserAnswer(input: GradingInput): Promise<GradingResult> {
  const rawUser = input.userAnswer.trim();

  // Mode C: Writing / Free Text -> AI Evaluation (6 criteria, reference only)
  if (
    input.gradingMethod === "AI_EVAL" ||
    input.questionType === "WRITING" ||
    input.questionType === "FREE_TEXT"
  ) {
    const evalRes = await evaluateWriting({
      questionId: input.questionId,
      promptEn: input.promptEn,
      contentText: rawUser,
    });
    const avg =
      (evalRes.evalData.grammarScore +
        evalRes.evalData.vocabularyScore +
        evalRes.evalData.spellingScore +
        evalRes.evalData.sentenceStructureScore +
        evalRes.evalData.meaningScore +
        evalRes.evalData.taskCompletionScore) /
      6;

    return {
      isCorrect: null, // Reference evaluation, never official exam score
      score: Math.round(avg * 10) / 10,
      maxScore: 5,
      gradingSource: "AI",
      feedbackVi: `${evalRes.evalData.feedbackVi}\n\n(Lưu ý: Điểm đánh giá AI chỉ mang tính tham khảo, không phải điểm thi chính thức.)`,
      writingEval: evalRes.evalData,
      modelUsed: evalRes.modelUsed,
    };
  }

  const accepted = collectAcceptedAnswers(input.correctAnswers);
  if (accepted.length === 0) {
    return {
      isCorrect: null,
      score: null,
      maxScore: 1,
      gradingSource: "AUTO",
      needsOfficialKey: true,
      feedbackVi:
        "Đã lưu câu trả lời của bạn. Câu hỏi này hiện chưa có đáp án xác minh (NEEDS_REVIEW) — bạn có thể mở mục Kiểm duyệt kèm ảnh PDF gốc để nhập đáp án chuẩn.",
    };
  }

  const normUser = normalizeText(rawUser);
  const exactMatch = accepted.some((ans) => normalizeText(ans) === normUser);

  // Mode A: AUTO or exact match in HYBRID
  if (exactMatch || input.gradingMethod === "AUTO") {
    return {
      isCorrect: exactMatch,
      score: exactMatch ? 1 : 0,
      maxScore: 1,
      gradingSource: "AUTO",
      feedbackVi: exactMatch
        ? "Chính xác! Câu trả lời của bạn khớp với đáp án đã xác minh."
        : `Chưa chính xác. Đáp án tham chiếu: "${accepted[0]}".`,
    };
  }

  // Mode B: HYBRID (Rule didn't match exactly -> check semantic equivalence via AI + cache)
  const hybridRes = await callAiJson<{ isEquivalent: boolean; feedbackVi: string }>({
    featureType: "HYBRID_GRADE",
    cachePayload: {
      questionId: input.questionId,
      userAnswer: normUser,
      expected: accepted[0],
    },
    systemPrompt:
      "Bạn là giáo viên chấm bài tiếng Anh A2 KET. Kiểm tra xem câu trả lời của học viên có tương đương đúng về ngữ nghĩa và ngữ pháp với đáp án chuẩn hay không. Trả về JSON: { isEquivalent: boolean, feedbackVi: string } (giải thích ngắn gọn bằng tiếng Việt).",
    userPrompt: `Đề bài: ${input.promptEn}\nĐáp án chuẩn: ${accepted.join(" | ")}\nTrả lời của học viên: ${rawUser}`,
    fallback: () => ({
      isEquivalent: false,
      feedbackVi: `Chưa khớp chính xác với đáp án chuẩn ("${accepted[0]}"). (Đang chạy ở chế độ Offline nên chưa kiểm tra tương đương ngữ nghĩa bằng AI.)`,
    }),
  });

  return {
    isCorrect: Boolean(hybridRes.data.isEquivalent),
    score: hybridRes.data.isEquivalent ? 1 : 0,
    maxScore: 1,
    gradingSource: "HYBRID",
    feedbackVi: hybridRes.data.feedbackVi,
    modelUsed: hybridRes.modelUsed,
  };
}
