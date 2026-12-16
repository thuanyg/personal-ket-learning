"use client";

import React from "react";
import { Check, Headphones, RotateCcw, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface RenderableQuestion {
  id: string;
  questionNumber: string | null;
  questionType: string;
  promptEn: string;
  promptViHint: string | null;
  mediaPath: string | null;
  sourcePageNumber: number | null;
  gradingMethod: string;
  metadataJson: string | null;
  explanationVi: string | null;
  reviewStatus: string;
  isOfficialAnswer: boolean;
  options: Array<{ id: string; label: string; contentEn: string }>;
  examPart?: {
    title: string;
    passageText: string | null;
    audioPath: string | null;
  } | null;
}

interface Props {
  question: RenderableQuestion;
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  /** Optional grading state to color-highlight the selected option */
  resultState?: "correct" | "wrong" | null;
}

function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

function parseMatchingMap(val: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const part of val.split(",")) {
    const [k, v] = part.split("-").map((s) => s.trim());
    if (k && v) map[k] = v;
  }
  return map;
}

function serializeMatchingMap(map: Record<string, string>): string {
  return Object.entries(map)
    .filter(([, v]) => v)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([k, v]) => `${k}-${v}`)
    .join(", ");
}

export function QuestionInputRenderer({
  question,
  value,
  onChange,
  disabled,
  resultState = null,
}: Props) {
  const type = question.questionType;

  // Avoid showing redundant NOTICES (A–H) passage box when options already list all A–H notices
  const isRedundantNotices =
    question.options.length >= 6 &&
    Boolean(question.examPart?.passageText?.trim().startsWith("NOTICES"));

  const passageBlock =
    question.examPart?.passageText && !isRedundantNotices ? (
      <div className="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-4 max-h-56 overflow-y-auto mb-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
          Đoạn văn / Tài liệu đọc hiểu
        </p>
        <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
          {question.examPart.passageText}
        </p>
      </div>
    ) : null;

  // 1. MULTIPLE_CHOICE
  if (type === "MULTIPLE_CHOICE") {
    const opts =
      question.options.length > 0
        ? question.options
        : [
            { id: "a", label: "A", contentEn: "Phương án A" },
            { id: "b", label: "B", contentEn: "Phương án B" },
            { id: "c", label: "C", contentEn: "Phương án C" },
          ];
    const useTwoCols = opts.length >= 6;

    return (
      <div>
        {passageBlock}
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
          Chọn 1 đáp án đúng
        </p>
        <div className={cn("grid gap-2.5", useTwoCols ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1")}>
          {opts.map((opt) => {
            const selected = value.trim().toUpperCase() === opt.label.toUpperCase();
            const isCorrectPick = selected && resultState === "correct";
            const isWrongPick = selected && resultState === "wrong";

            return (
              <button
                key={opt.id}
                type="button"
                disabled={disabled}
                onClick={() => onChange(opt.label)}
                className={cn(
                  "group relative w-full text-left rounded-2xl border-2 px-4 py-3.5 transition-all duration-150 flex items-center gap-3.5 cursor-pointer active:scale-[0.995]",
                  isCorrectPick
                    ? "border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm ring-2 ring-emerald-500/20"
                    : isWrongPick
                      ? "border-rose-500 bg-rose-50 text-rose-950 shadow-sm ring-2 ring-rose-500/20"
                      : selected
                        ? "border-indigo-600 bg-indigo-50/80 text-indigo-950 shadow-sm ring-2 ring-indigo-500/20"
                        : "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-slate-50/80 hover:shadow-xs"
                )}
              >
                <span
                  className={cn(
                    "h-8 w-8 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 transition-colors",
                    isCorrectPick
                      ? "bg-emerald-600 text-white"
                      : isWrongPick
                        ? "bg-rose-600 text-white"
                        : selected
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 group-hover:bg-indigo-100 group-hover:text-indigo-700"
                  )}
                >
                  {opt.label}
                </span>
                <span className="flex-1 text-sm sm:text-[15px] font-medium leading-snug">
                  {opt.contentEn}
                </span>
                {selected && (
                  <span
                    className={cn(
                      "h-6 w-6 rounded-full flex items-center justify-center shrink-0",
                      isCorrectPick
                        ? "bg-emerald-600 text-white"
                        : isWrongPick
                          ? "bg-rose-600 text-white"
                          : "bg-indigo-600 text-white"
                    )}
                  >
                    {isWrongPick ? <X className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. TRUE_FALSE & 8. READING_COMPREHENSION
  if (type === "TRUE_FALSE" || type === "READING_COMPREHENSION") {
    const choices =
      question.options.length > 0
        ? question.options
        : [
            { id: "A", label: "A", contentEn: "Right (Đúng)" },
            { id: "B", label: "B", contentEn: "Wrong (Sai)" },
            { id: "C", label: "C", contentEn: "Doesn't say (Không đề cập)" },
          ];

    return (
      <div>
        {passageBlock}
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
          Chọn phương án chính xác
        </p>
        <div
          className={cn(
            "grid gap-2.5",
            question.options.length > 0 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"
          )}
        >
          {choices.map((c) => {
            const selected = value.trim().toUpperCase() === c.label.toUpperCase();
            const isCorrectPick = selected && resultState === "correct";
            const isWrongPick = selected && resultState === "wrong";

            return (
              <button
                key={c.id}
                type="button"
                disabled={disabled}
                onClick={() => onChange(c.label)}
                className={cn(
                  "group rounded-2xl border-2 px-4 py-3.5 text-left transition-all duration-150 flex items-center gap-3 cursor-pointer active:scale-[0.995]",
                  isCorrectPick
                    ? "border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/20"
                    : isWrongPick
                      ? "border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-500/20"
                      : selected
                        ? "border-indigo-600 bg-indigo-50/80 text-indigo-950 ring-2 ring-indigo-500/20 shadow-sm"
                        : "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-slate-50"
                )}
              >
                <span
                  className={cn(
                    "h-8 w-8 rounded-xl flex items-center justify-center text-sm font-bold shrink-0",
                    isCorrectPick
                      ? "bg-emerald-600 text-white"
                      : isWrongPick
                        ? "bg-rose-600 text-white"
                        : selected
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-100 text-slate-700 group-hover:bg-indigo-100 group-hover:text-indigo-700"
                  )}
                >
                  {c.label}
                </span>
                <span className="flex-1 text-sm sm:text-[15px] font-medium">{c.contentEn}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 4. MATCHING
  if (type === "MATCHING") {
    const map = parseMatchingMap(value);
    const items = ["1", "2", "3", "4", "5"];
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H"];

    return (
      <div className="space-y-3">
        {passageBlock}
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Nối từng câu (1–5) với phương án (A–H)
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {items.map((num) => (
            <div
              key={num}
              className="rounded-xl border-2 border-slate-200 bg-white p-3 flex items-center justify-between gap-2"
            >
              <span className="text-xs font-bold text-slate-700">Câu {num}</span>
              <select
                disabled={disabled}
                value={map[num] ?? ""}
                onChange={(e) => {
                  const next = { ...map, [num]: e.target.value };
                  onChange(serializeMatchingMap(next));
                }}
                className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-bold text-indigo-700"
              >
                <option value="">--</option>
                {letters.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. SENTENCE_REORDERING
  if (type === "SENTENCE_REORDERING") {
    let wordsPool: string[] = [];
    if (question.metadataJson) {
      try {
        const meta = JSON.parse(question.metadataJson) as { words?: string[] };
        if (Array.isArray(meta.words)) wordsPool = meta.words;
      } catch {
        // ignore
      }
    }
    const chosen = value.trim() ? value.trim().split(/\s+/) : [];

    return (
      <div className="space-y-3">
        {wordsPool.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {wordsPool.map((w, i) => (
              <button
                key={`${w}-${i}`}
                type="button"
                disabled={disabled}
                onClick={() => onChange([...chosen, w].join(" "))}
                className="rounded-xl border-2 border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-800 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer"
              >
                {w}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <Input
            disabled={disabled}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Nhập hoặc bấm các từ ở trên để sắp xếp thành câu..."
            className="h-12 text-base border-2"
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={disabled || !value}
            onClick={() => onChange("")}
            className="h-12 w-12"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  // 9. LISTENING_COMPREHENSION
  if (type === "LISTENING_COMPREHENSION") {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-3.5 flex items-center gap-3">
          <Headphones className="h-5 w-5 text-sky-700 shrink-0" />
          {question.examPart?.audioPath ? (
            <audio controls className="w-full h-9" src={question.examPart.audioPath} />
          ) : (
            <p className="text-xs text-sky-900">
              Bật file audio KET tương ứng và chọn đáp án bên dưới.
            </p>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {["A", "B", "C"].map((label) => {
            const selected = value.trim().toUpperCase() === label;
            return (
              <button
                key={label}
                type="button"
                disabled={disabled}
                onClick={() => onChange(label)}
                className={cn(
                  "rounded-2xl border-2 py-3.5 text-base font-bold transition-all cursor-pointer",
                  selected
                    ? "border-indigo-600 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-500/20"
                    : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 10. WRITING & 11. FREE_TEXT
  if (type === "WRITING" || type === "FREE_TEXT") {
    const words = countWords(value);
    const inTarget = type === "WRITING" ? words >= 25 && words <= 45 : words > 0;
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-600 font-semibold">
            {type === "WRITING"
              ? "Viết bài trả lời tiếng Anh (mục tiêu 25–35 từ)"
              : "Nhập câu trả lời bằng tiếng Anh"}
          </span>
          <Badge variant={inTarget ? "default" : "warning"}>{words} từ</Badge>
        </div>
        <textarea
          rows={6}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Dear ...,&#10;Write your answer in English here..."
          className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-[15px] text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500"
        />
      </div>
    );
  }

  // 3. FILL_IN_THE_BLANK, 6. SENTENCE_TRANSFORMATION, 7. SHORT_ANSWER
  return (
    <div className="space-y-2.5">
      {passageBlock}
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
        {type === "FILL_IN_THE_BLANK"
          ? "Nhập từ tiếng Anh điền vào chỗ trống"
          : type === "SENTENCE_TRANSFORMATION"
            ? "Viết lại câu hoàn chỉnh bằng tiếng Anh"
            : "Nhập câu trả lời ngắn (thông tin biểu mẫu)"}
      </label>
      <Input
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Gõ đáp án tiếng Anh của bạn tại đây..."
        className={cn(
          "h-12 text-base font-medium border-2 rounded-2xl px-4",
          resultState === "correct"
            ? "border-emerald-500 bg-emerald-50/50"
            : resultState === "wrong"
              ? "border-rose-500 bg-rose-50/50"
              : "border-slate-200 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20"
        )}
      />
    </div>
  );
}
