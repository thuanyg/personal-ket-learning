"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileImage,
  Loader2,
  Send,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  QuestionInputRenderer,
  type RenderableQuestion,
} from "@/components/questions/QuestionInputRenderer";
import {
  clearExamState,
  loadExamState,
  saveExamResult,
  saveExamState,
} from "@/lib/quiz-storage";

interface Props {
  exam: {
    id: string;
    title: string;
    timeLimitMinutes: number;
  };
  questions: RenderableQuestion[];
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function getPageFileName(mediaPath: string | null, pageNum: number | null): string | null {
  if (mediaPath) {
    const parts = mediaPath.split(/[\\/]/);
    return parts[parts.length - 1] || null;
  }
  if (pageNum) return `page_${String(pageNum).padStart(3, "0")}.webp`;
  return null;
}

export function ExamRunnerClient({ exam, questions }: Props) {
  const router = useRouter();
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(exam.timeLimitMinutes * 60);
  const [showImage, setShowImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const startedAtRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());
  const hydratedRef = useRef<boolean>(false);

  // Initialize or resume IN_PROGRESS exam attempt (merged with localStorage for Vercel persistence)
  useEffect(() => {
    const localSaved = loadExamState(exam.id);
    fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "EXAM",
        examId: exam.id,
        resumeIfInProgress: true,
      }),
    })
      .then((r) => r.json())
      .then((data) => {
        const serverAns: Record<string, string> = {};
        const serverBm: Record<string, boolean> = {};
        for (const ua of data.attempt?.userAnswers ?? []) {
          try {
            const p = JSON.parse(ua.answerJson) as { text?: string };
            if (p.text) serverAns[ua.questionId] = p.text;
          } catch {
            // ignore
          }
          if (ua.isBookmarked) serverBm[ua.questionId] = true;
        }
        const resolvedAttemptId = localSaved?.attemptId ?? data.attempt?.id ?? `exam-${exam.id}`;
        setAttemptId(resolvedAttemptId);

        const savedIdx = localSaved?.currentIndex ?? data.attempt?.currentQuestionIndex ?? 0;
        setIdx(Math.min(Math.max(0, savedIdx), Math.max(0, questions.length - 1)));
        setAnswers({ ...serverAns, ...(localSaved?.answers ?? {}) });
        setBookmarks({ ...serverBm, ...(localSaved?.bookmarks ?? {}) });
        if (localSaved && localSaved.secondsLeft > 0) {
          setSecondsLeft(localSaved.secondsLeft);
        }
        hydratedRef.current = true;
      })
      .catch(() => {
        if (localSaved) {
          setAttemptId(localSaved.attemptId ?? `exam-${exam.id}`);
          setIdx(Math.min(Math.max(0, localSaved.currentIndex), Math.max(0, questions.length - 1)));
          setAnswers(localSaved.answers);
          setBookmarks(localSaved.bookmarks);
          if (localSaved.secondsLeft > 0) setSecondsLeft(localSaved.secondsLeft);
        }
        hydratedRef.current = true;
      })
      .finally(() => setLoading(false));
  }, [exam.id, questions.length]);

  // Auto-persist exam progress to localStorage
  useEffect(() => {
    if (loading || !hydratedRef.current || submitting) return;
    saveExamState({
      examId: exam.id,
      attemptId,
      currentIndex: idx,
      answers,
      bookmarks,
      secondsLeft,
      updatedAt: Date.now(),
    });
  }, [exam.id, loading, submitting, attemptId, idx, answers, bookmarks, secondsLeft]);

  // Countdown timer
  useEffect(() => {
    if (loading || submitting) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [loading, submitting]);

  const current = questions[idx] ?? null;

  async function autoSaveCurrent(nextIdx?: number) {
    if (!attemptId || !current) return;
    const elapsed = Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000));
    questionStartRef.current = Date.now();
    await fetch(`/api/attempts/${attemptId}/answer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: current.id,
        answerText: answers[current.id] ?? "",
        examId: exam.id,
        mode: "EXAM",
        timeSpentSeconds: elapsed,
        isBookmarked: Boolean(bookmarks[current.id]),
        currentQuestionIndex: nextIdx ?? idx,
        checkNow: false, // NEVER reveal answers during EXAM mode
      }),
    }).catch(() => {});
  }

  async function goTo(targetIdx: number) {
    await autoSaveCurrent(targetIdx);
    setIdx(targetIdx);
  }

  async function handleSubmitExam() {
    if (!attemptId) return;
    const answeredCount = questions.filter((q) => (answers[q.id] ?? "").trim().length > 0).length;
    const unanswered = questions.length - answeredCount;
    const confirmed = window.confirm(
      unanswered > 0
        ? `Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài thi ngay không?`
        : "Bạn có chắc muốn nộp bài thi và xem kết quả chi tiết?"
    );
    if (!confirmed) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      const durationSeconds = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      const res = await fetch(`/api/attempts/${attemptId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ durationSeconds, examId: exam.id, answers }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        if (data.result) {
          saveExamResult(data.result);
        }
        clearExamState(exam.id);
        router.push(`/exam/results/${attemptId}`);
      } else {
        setSubmitError(data.error ?? "Không thể chấm điểm bài thi. Vui lòng thử lại.");
      }
    } catch {
      setSubmitError("Mất kết nối máy chủ khi nộp bài. Vui lòng bấm Nộp bài lại.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="py-16 flex items-center justify-center gap-2 text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
        Đang chuẩn bị phòng thi & khôi phục tiến độ...
      </div>
    );
  }

  if (!current) {
    return <p className="text-sm text-slate-500">Đề thi này chưa có câu hỏi.</p>;
  }

  const pageFile = getPageFileName(current.mediaPath, current.sourcePageNumber);

  return (
    <div className="space-y-5">
      {submitError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {submitError}
        </div>
      )}
      {/* Sticky Exam Topbar */}
      <Card className="border-emerald-200 bg-white">
        <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-base font-bold text-slate-900">{exam.title}</h1>
            <p className="text-xs text-slate-500">
              Chế độ Thi thử · Tiến độ được tự động lưu · Đáp án chỉ hiển thị sau khi nộp bài
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge
              variant={secondsLeft < 300 ? "destructive" : "info"}
              className="px-3 py-1.5 text-sm font-mono"
            >
              <Clock className="h-4 w-4" />
              {formatClock(secondsLeft)}
            </Badge>
            <Button onClick={handleSubmitExam} disabled={submitting}>
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Nộp bài thi
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 items-start">
        {/* Question Palette */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Danh sách câu ({questions.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((q, i) => {
                const hasAns = (answers[q.id] ?? "").trim().length > 0;
                const isBm = Boolean(bookmarks[q.id]);
                const isCur = i === idx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goTo(i)}
                    className={`h-9 rounded-lg text-xs font-semibold border transition-colors cursor-pointer relative ${
                      isCur
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : hasAns
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {i + 1}
                    {isBm && (
                      <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-500">
              <p>● Xanh đậm: Câu đang làm</p>
              <p>● Xanh nhạt: Đã trả lời</p>
              <p>● Chấm vàng: Đánh dấu xem lại</p>
            </div>
          </CardContent>
        </Card>

        {/* Active Question */}
        <div className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2 space-y-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  Câu {idx + 1} / {questions.length}
                </Badge>
                <Badge variant="info">{current.questionType}</Badge>
                <Badge variant="secondary">Trang {current.sourcePageNumber ?? "?"}</Badge>
              </div>
              <div className="flex items-center gap-1.5">
                <Button
                  size="sm"
                  variant={showImage ? "default" : "outline"}
                  onClick={() => setShowImage((v) => !v)}
                >
                  <FileImage className="h-3.5 w-3.5" />
                  {showImage ? "Ẩn ảnh gốc" : "Ảnh gốc"}
                </Button>
                <Button
                  size="sm"
                  variant={bookmarks[current.id] ? "default" : "outline"}
                  onClick={() =>
                    setBookmarks((prev) => ({ ...prev, [current.id]: !prev[current.id] }))
                  }
                >
                  <Bookmark className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {showImage && pageFile && (
                <div className="overflow-auto max-h-96 rounded-xl border border-slate-200 bg-slate-100 p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/pages/${pageFile}`}
                    alt={`Trang PDF ${current.sourcePageNumber}`}
                    className="w-full rounded-lg"
                  />
                </div>
              )}

              <div className="rounded-2xl border-l-4 border-l-indigo-600 border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-white p-5 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-1.5">
                  {current.examPart?.title ?? `Câu ${idx + 1}`}
                </p>
                <div className="text-lg sm:text-xl font-bold text-slate-900 leading-snug whitespace-pre-wrap">
                  {current.promptEn}
                </div>
              </div>

              <QuestionInputRenderer
                question={current}
                value={answers[current.id] ?? ""}
                onChange={(val) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [current.id]: val,
                  }))
                }
              />

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <Button
                  variant="outline"
                  disabled={idx <= 0}
                  onClick={() => goTo(Math.max(0, idx - 1))}
                >
                  <ChevronLeft className="h-4 w-4" /> Câu trước
                </Button>
                <Button
                  variant="secondary"
                  disabled={idx >= questions.length - 1}
                  onClick={() => goTo(Math.min(questions.length - 1, idx + 1))}
                >
                  Câu tiếp theo <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
