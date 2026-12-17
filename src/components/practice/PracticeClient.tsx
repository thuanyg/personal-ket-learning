"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileImage,
  HelpCircle,
  Loader2,
  RotateCcw,
  SkipForward,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  QuestionInputRenderer,
  type RenderableQuestion,
} from "@/components/questions/QuestionInputRenderer";
import { PdfPageViewer } from "@/components/questions/PdfPageViewer";
import type { GradingResult } from "@/lib/grading/engine";
import {
  clearPracticeState,
  loadPracticeState,
  savePracticeState,
} from "@/lib/quiz-storage";

interface ExamSummary {
  id: string;
  title: string;
}

interface Props {
  exams: ExamSummary[];
  initialExamId?: string;
}

function getPageFileName(mediaPath: string | null, pageNum: number | null): string | null {
  if (mediaPath) {
    const parts = mediaPath.split(/[\\/]/);
    return parts[parts.length - 1] || null;
  }
  if (pageNum) return `page_${String(pageNum).padStart(3, "0")}.webp`;
  return null;
}

export function PracticeClient({ exams, initialExamId }: Props) {
  const [examId, setExamId] = useState(initialExamId ?? exams[0]?.id ?? "");
  const [questions, setQuestions] = useState<RenderableQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [feedbackMap, setFeedbackMap] = useState<
    Record<string, { grading: GradingResult; explanationVi: string | null }>
  >({});
  const [showHint, setShowHint] = useState(false);
  const [showSourceImg, setShowSourceImg] = useState(true);
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [resumedBanner, setResumedBanner] = useState<string | null>(null);

  const questionStartRef = useRef<number>(Date.now());
  const hydratedExamRef = useRef<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setResumedBanner(null);
    hydratedExamRef.current = null;
    try {
      const qs = new URLSearchParams();
      if (examId) qs.set("examId", examId);
      qs.set("limit", "60");
      qs.set("page", "1");

      const [qRes, attRes] = await Promise.all([
        fetch(`/api/questions?${qs.toString()}`),
        fetch("/api/attempts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "PRACTICE",
            examId: examId || undefined,
            resumeIfInProgress: true,
          }),
        }),
      ]);

      const qData = await qRes.json();
      const attData = await attRes.json();
      const loadedQuestions: RenderableQuestion[] = qData.items ?? [];

      setQuestions(loadedQuestions);
      setAttemptId(attData.attempt?.id ?? null);

      // Merge server attempt answers + localStorage saved state (localStorage wins for instant resume on Vercel)
      const serverAns: Record<string, string> = {};
      const serverBm: Record<string, boolean> = {};
      for (const ua of attData.attempt?.userAnswers ?? []) {
        try {
          const parsed = JSON.parse(ua.answerJson) as { text?: string };
          if (parsed.text) serverAns[ua.questionId] = parsed.text;
        } catch {
          // ignore
        }
        if (ua.isBookmarked) serverBm[ua.questionId] = true;
      }

      const localSaved = examId ? loadPracticeState(examId) : null;
      const mergedAns = { ...serverAns, ...(localSaved?.answers ?? {}) };
      const mergedBm = { ...serverBm, ...(localSaved?.bookmarks ?? {}) };
      const mergedFeedback = localSaved?.feedbackMap ?? {};

      const maxIdx = Math.max(0, loadedQuestions.length - 1);
      const savedIdx =
        localSaved?.currentIndex ??
        (typeof attData.attempt?.currentQuestionIndex === "number"
          ? attData.attempt.currentQuestionIndex
          : 0);
      const restoredIdx = Math.min(Math.max(0, savedIdx), maxIdx);

      setAnswers(mergedAns);
      setBookmarks(mergedBm);
      setFeedbackMap(mergedFeedback);
      setIdx(restoredIdx);

      const answeredCount = Object.values(mergedAns).filter((v) => v.trim().length > 0).length;
      if (answeredCount > 0 || restoredIdx > 0) {
        setResumedBanner(
          `Đã khôi phục tiến độ: câu ${restoredIdx + 1}/${loadedQuestions.length} (${answeredCount} câu đã trả lời)`
        );
      }

      hydratedExamRef.current = examId;
    } finally {
      setLoading(false);
    }
  }, [examId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto-persist practice progress to localStorage on every state change
  useEffect(() => {
    if (!examId || loading || hydratedExamRef.current !== examId || questions.length === 0) {
      return;
    }
    savePracticeState({
      examId,
      currentIndex: idx,
      answers,
      bookmarks,
      feedbackMap,
      totalQuestions: questions.length,
      updatedAt: Date.now(),
    });
  }, [examId, loading, idx, answers, bookmarks, feedbackMap, questions.length]);

  function handleResetQuiz() {
    if (!examId) return;
    const confirmed = window.confirm(
      "Bạn có chắc muốn xóa toàn bộ tiến độ làm bài của đề này và làm lại từ câu 1?"
    );
    if (!confirmed) return;
    clearPracticeState(examId);
    setIdx(0);
    setAnswers({});
    setBookmarks({});
    setFeedbackMap({});
    setResumedBanner(null);
    setCheckError(null);
    // Start a fresh server attempt in background
    fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "PRACTICE",
        examId,
        resumeIfInProgress: false,
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.attempt?.id) setAttemptId(d.attempt.id);
      })
      .catch(() => {});
  }

  const current = questions[idx] ?? null;

  useEffect(() => {
    questionStartRef.current = Date.now();
    setShowHint(false);
  }, [idx, current?.id]);

  // Keyboard navigation: Alt+ArrowLeft / Alt+ArrowRight
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return;
      if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
      if (e.key === "ArrowRight") setIdx((i) => Math.min(questions.length - 1, i + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [questions.length]);

  async function saveOrCheck(checkNow: boolean) {
    if (!current) return;
    setChecking(true);
    setCheckError(null);
    try {
      const activeAttemptId = attemptId || `practice-${examId || "default"}`;
      if (!attemptId) setAttemptId(activeAttemptId);

      const elapsed = Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000));
      const res = await fetch(`/api/attempts/${activeAttemptId}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: current.id,
          answerText: answers[current.id] ?? "",
          examId: examId || undefined,
          mode: "PRACTICE",
          timeSpentSeconds: elapsed,
          isBookmarked: Boolean(bookmarks[current.id]),
          currentQuestionIndex: idx,
          checkNow,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (checkNow) {
          setCheckError(data.error ?? "Không thể kiểm tra đáp án. Vui lòng thử lại.");
        }
        return;
      }
      if (checkNow && data.grading) {
        setFeedbackMap((prev) => ({
          ...prev,
          [current.id]: {
            grading: data.grading,
            explanationVi: data.explanationVi ?? current.explanationVi,
          },
        }));
      }
    } catch {
      if (checkNow) {
        setCheckError("Mất kết nối máy chủ khi kiểm tra đáp án. Vui lòng thử lại.");
      }
    } finally {
      setChecking(false);
    }
  }

  async function toggleBookmark() {
    if (!current) return;
    const nextVal = !bookmarks[current.id];
    setBookmarks((prev) => ({ ...prev, [current.id]: nextVal }));
    if (attemptId) {
      fetch(`/api/attempts/${attemptId}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: current.id,
          answerText: answers[current.id] ?? "",
          isBookmarked: nextVal,
          currentQuestionIndex: idx,
          checkNow: false,
        }),
      }).catch(() => {});
    }
  }

  const pageFile = current ? getPageFileName(current.mediaPath, current.sourcePageNumber) : null;
  const feedback = current ? feedbackMap[current.id] : undefined;
  const resultState: "correct" | "wrong" | null =
    feedback?.grading.isCorrect === true
      ? "correct"
      : feedback?.grading.isCorrect === false
        ? "wrong"
        : null;

  const progressPct = questions.length > 0 ? Math.round(((idx + 1) / questions.length) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Clean Top Selector + Progress Bar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <select
            value={examId}
            onChange={(e) => setExamId(e.target.value)}
            className="h-10 sm:max-w-md w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
          >
            {exams.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.title}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            <Badge variant="default" className="px-3 py-1 text-xs font-bold">
              Câu {questions.length > 0 ? idx + 1 : 0} / {questions.length}
            </Badge>
            <Button
              type="button"
              size="sm"
              variant={showSourceImg ? "default" : "outline"}
              onClick={() => setShowSourceImg((v) => !v)}
            >
              <FileImage className="h-3.5 w-3.5" />
              {showSourceImg ? "Ẩn ảnh gốc" : "Ảnh PDF gốc"}
            </Button>
            {current && (
              <Button
                type="button"
                size="sm"
                variant={bookmarks[current.id] ? "default" : "outline"}
                onClick={toggleBookmark}
                title="Đánh dấu câu cần xem lại"
              >
                <Bookmark className="h-3.5 w-3.5" />
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={handleResetQuiz}
              title="Làm lại bộ đề này từ câu 1"
              className="text-slate-500 hover:text-rose-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Làm lại</span>
            </Button>
          </div>
        </div>
        <Progress value={progressPct} className="h-1.5" />

        {/* Resumed notice + Quick Question Navigator */}
        {!loading && questions.length > 0 && (
          <div className="space-y-2 pt-1">
            {resumedBanner && (
              <div className="flex items-center justify-between gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-lg px-3 py-1.5">
                <span className="font-medium">{resumedBanner}</span>
                <button
                  type="button"
                  onClick={() => setResumedBanner(null)}
                  className="text-emerald-600 hover:text-emerald-900 font-semibold"
                >
                  Đóng
                </button>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto py-0.5">
              {questions.map((q, i) => {
                const fb = feedbackMap[q.id];
                const isCurrent = i === idx;
                const hasAns = Boolean((answers[q.id] ?? "").trim());
                const isRight = fb?.grading.isCorrect === true;
                const isWrong = fb?.grading.isCorrect === false;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setIdx(i)}
                    title={`Câu ${i + 1}${q.questionNumber ? ` (${q.questionNumber})` : ""}`}
                    className={`h-7 min-w-7 px-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      isCurrent
                        ? "ring-2 ring-indigo-500 border-indigo-600 bg-indigo-600 text-white"
                        : isRight
                          ? "border-emerald-300 bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                          : isWrong
                            ? "border-rose-300 bg-rose-100 text-rose-800 hover:bg-rose-200"
                            : hasAns
                              ? "border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                              : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="py-16 flex items-center justify-center gap-2 text-slate-500">
          <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
          Đang tải bộ đề...
        </div>
      ) : !current ? (
        <Card>
          <CardContent className="p-10 text-center text-sm text-slate-500">
            Chưa có câu hỏi trong bộ đề này.
          </CardContent>
        </Card>
      ) : (
        <div
          className={`grid grid-cols-1 ${
            showSourceImg ? "lg:grid-cols-12" : ""
          } gap-5 items-start`}
        >
          {/* Main Quiz Card */}
          <Card className={showSourceImg ? "lg:col-span-6" : "w-full"}>
            <CardContent className="p-5 sm:p-6 space-y-5">
              {/* Part Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {current.examPart?.title ?? current.questionNumber}
                </span>
                <span className="text-xs text-slate-400">
                  Trang gốc #{current.sourcePageNumber ?? "?"}
                </span>
              </div>

              {/* HERO QUESTION PROMPT */}
              <div className="rounded-2xl border-l-4 border-l-indigo-600 border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-white p-5 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-1.5">
                  Câu hỏi {current.questionNumber ?? idx + 1}
                </p>
                <div className="text-lg sm:text-xl font-bold text-slate-900 leading-snug whitespace-pre-wrap">
                  {current.promptEn}
                </div>
              </div>

              {/* Selectable Options / Input */}
              <QuestionInputRenderer
                question={current}
                value={answers[current.id] ?? ""}
                resultState={resultState}
                onChange={(val) => {
                  setAnswers((prev) => ({ ...prev, [current.id]: val }));
                  // Clear old feedback when user changes selection
                  if (feedbackMap[current.id]) {
                    setFeedbackMap((prev) => {
                      const next = { ...prev };
                      delete next[current.id];
                      return next;
                    });
                  }
                }}
              />

              {/* Hint */}
              {showHint && current.promptViHint && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
                  <strong>Gợi ý:</strong> {current.promptViHint}
                </div>
              )}

              {/* API Error Banner */}
              {checkError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
                  <span>{checkError}</span>
                </div>
              )}

              {/* Grading Feedback & Vietnamese Explanation */}
              {feedback && (
                <div
                  className={`rounded-2xl border-2 p-4 space-y-2 ${
                    feedback.grading.isCorrect === true
                      ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                      : feedback.grading.isCorrect === false
                        ? "border-rose-300 bg-rose-50 text-rose-950"
                        : "border-sky-300 bg-sky-50 text-sky-950"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {feedback.grading.isCorrect === true ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                    ) : feedback.grading.isCorrect === false ? (
                      <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-sky-600 shrink-0" />
                    )}
                    <span>
                      {feedback.grading.isCorrect === true
                        ? "Chính xác!"
                        : feedback.grading.isCorrect === false
                          ? "Chưa chính xác"
                          : "Nhận xét bài làm"}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {feedback.grading.feedbackVi}
                  </p>
                  {feedback.explanationVi && (
                    <div className="text-sm pt-2.5 mt-1 border-t border-black/10 leading-relaxed">
                      <span className="font-bold">Giải thích: </span>
                      {feedback.explanationVi}
                    </div>
                  )}
                </div>
              )}

              {/* Primary Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={idx <= 0}
                    onClick={() => setIdx((i) => Math.max(0, i - 1))}
                  >
                    <ChevronLeft className="h-4 w-4" /> Trước
                  </Button>
                  {current.promptViHint && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowHint((v) => !v)}
                    >
                      <HelpCircle className="h-4 w-4" /> Gợi ý
                    </Button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="lg"
                    disabled={checking || !(answers[current.id] ?? "").trim()}
                    onClick={() => saveOrCheck(true)}
                    className="bg-emerald-600 hover:bg-emerald-700 font-semibold px-6 shadow-sm"
                  >
                    {checking ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4" />
                    )}
                    Kiểm tra đáp án
                  </Button>

                  {idx < questions.length - 1 && (
                    <Button
                      type="button"
                      size="lg"
                      variant={feedback ? "default" : "secondary"}
                      onClick={() => {
                        if (!feedback) saveOrCheck(false);
                        setIdx((i) => Math.min(questions.length - 1, i + 1));
                      }}
                    >
                      {feedback ? (
                        <>
                          Câu tiếp <ChevronRight className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          Bỏ qua <SkipForward className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Original PDF Page Reference (Default Open + Zoomable) */}
          {showSourceImg && (
            <div className="lg:col-span-6">
              <PdfPageViewer
                pageFile={pageFile}
                pageNumber={current.sourcePageNumber}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
