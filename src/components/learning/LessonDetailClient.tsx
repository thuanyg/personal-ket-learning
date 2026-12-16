"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  AlertTriangle,
  FileText,
  StickyNote,
  Trash2,
  Loader2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { OriginBadge } from "./OriginBadge";

interface LessonContentItem {
  id: string;
  sectionType: string;
  titleVi: string;
  bodyMarkdown: string;
  englishExample: string | null;
  vietnameseExplanation: string | null;
  contentOrigin: string;
}

interface GuidedItem {
  id: string;
  promptEn: string;
  hintVi: string | null;
  answerKey: string;
  explanationVi: string;
}

interface NoteItem {
  id: string;
  content: string;
  createdAt: string;
}

interface RelatedQuestion {
  id: string;
  questionNumber: string | null;
  sourcePageNumber: number | null;
  questionType: string;
  reviewStatus: string;
  examPartTitle: string | null;
  examId: string | null;
}

interface Props {
  lesson: {
    id: string;
    titleVi: string;
    summaryVi: string | null;
    estimatedMinutes: number;
    contentOrigin: string;
    unitTitleVi: string;
    examId: string | null;
    concepts: Array<{ id: string; nameVi: string; nameEn: string }>;
    contents: LessonContentItem[];
    guidedPractices: GuidedItem[];
    initialStatus: string;
    initialGuidedScore: number | null;
    initialNotes: NoteItem[];
    relatedQuestions: RelatedQuestion[];
  };
}

function normalizeAnswer(val: string): string {
  return val.trim().toLowerCase().replace(/[.,!?]+$/g, "").replace(/\s+/g, " ");
}

export function LessonDetailClient({ lesson }: Props) {
  const [origin, setOrigin] = useState(lesson.contentOrigin);
  const [status, setStatus] = useState(lesson.initialStatus);
  const [guidedScore, setGuidedScore] = useState<number | null>(lesson.initialGuidedScore);
  const [verifying, setVerifying] = useState(false);

  // Guided practice state
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [savingProgress, setSavingProgress] = useState(false);
  const [progressMsg, setProgressMsg] = useState<string | null>(null);

  // Personal notes state
  const [notes, setNotes] = useState<NoteItem[]>(lesson.initialNotes);
  const [noteInput, setNoteInput] = useState("");
  const [savingNote, setSavingNote] = useState(false);

  const startedAtRef = useRef<number>(Date.now());

  // Mark IN_PROGRESS on first open if NOT_STARTED
  useEffect(() => {
    if (lesson.initialStatus === "NOT_STARTED") {
      fetch(`/api/lessons/${lesson.id}/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "IN_PROGRESS", addSeconds: 0 }),
      })
        .then(() => setStatus("IN_PROGRESS"))
        .catch(() => {});
    }
  }, [lesson.id, lesson.initialStatus]);

  function isCorrectGuided(item: GuidedItem): boolean {
    const userVal = normalizeAnswer(answers[item.id] ?? "");
    const keyVal = normalizeAnswer(item.answerKey);
    return userVal.length > 0 && userVal === keyVal;
  }

  async function handleCompleteLesson() {
    setSavingProgress(true);
    setProgressMsg(null);
    try {
      const elapsedSec = Math.max(10, Math.round((Date.now() - startedAtRef.current) / 1000));
      startedAtRef.current = Date.now();

      const totalGuided = lesson.guidedPractices.length;
      const correctGuided = lesson.guidedPractices.filter((g) => isCorrectGuided(g)).length;
      const score = totalGuided > 0 ? Math.round((correctGuided / totalGuided) * 100) : 100;

      const res = await fetch(`/api/lessons/${lesson.id}/progress`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "COMPLETED",
          guidedScore: score,
          addSeconds: elapsedSec,
        }),
      });
      if (!res.ok) throw new Error("Không thể lưu tiến độ.");
      setStatus("COMPLETED");
      setGuidedScore(score);
      setProgressMsg("Đã lưu hoàn thành bài học và cập nhật thời gian học vào Dashboard!");
    } catch (err) {
      setProgressMsg(err instanceof Error ? err.message : "Lỗi lưu tiến độ.");
    } finally {
      setSavingProgress(false);
    }
  }

  async function handleVerifyContent() {
    setVerifying(true);
    try {
      const res = await fetch(`/api/lessons/${lesson.id}/verify`, { method: "POST" });
      if (res.ok) setOrigin("VERIFIED_CONTENT");
    } finally {
      setVerifying(false);
    }
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!noteInput.trim()) return;
    setSavingNote(true);
    try {
      const res = await fetch(`/api/lessons/${lesson.id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: noteInput.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.note) {
        setNotes((prev) => [data.note, ...prev]);
        setNoteInput("");
      }
    } finally {
      setSavingNote(false);
    }
  }

  async function handleDeleteNote(noteId: string) {
    const res = await fetch(`/api/lessons/${lesson.id}/notes?noteId=${encodeURIComponent(noteId)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card>
        <CardContent className="p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <OriginBadge origin={origin} />
              <Badge variant={status === "COMPLETED" ? "default" : "info"}>
                {status === "COMPLETED"
                  ? "Đã hoàn thành"
                  : status === "IN_PROGRESS"
                    ? "Đang học"
                    : "Chưa học"}
              </Badge>
              {guidedScore !== null && (
                <Badge variant="secondary">Điểm luyện tập hướng dẫn: {guidedScore}%</Badge>
              )}
            </div>

            {origin !== "VERIFIED_CONTENT" && (
              <Button size="sm" variant="outline" onClick={handleVerifyContent} disabled={verifying}>
                {verifying ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                )}
                Xác nhận kiến thức (VERIFIED)
              </Button>
            )}
          </div>

          <div>
            <p className="text-xs font-medium text-emerald-700">{lesson.unitTitleVi}</p>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-0.5">
              {lesson.titleVi}
            </h1>
            {lesson.summaryVi && (
              <p className="text-sm text-slate-600 mt-1.5">{lesson.summaryVi}</p>
            )}
          </div>

          {lesson.concepts.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {lesson.concepts.map((c) => (
                <Badge key={c.id} variant="secondary">
                  {c.nameVi} ({c.nameEn})
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Theory, Examples, Tips, Common Mistakes */}
      <div className="space-y-4">
        {lesson.contents.map((block) => {
          const isMistake = block.sectionType === "COMMON_MISTAKE";
          const isTip = block.sectionType === "TIP";
          const isExample = block.sectionType === "EXAMPLE";

          return (
            <Card
              key={block.id}
              className={
                isMistake
                  ? "border-rose-200/80 bg-rose-50/20"
                  : isTip
                    ? "border-amber-200/80 bg-amber-50/20"
                    : undefined
              }
            >
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    {isMistake ? (
                      <AlertTriangle className="h-4 w-4 text-rose-600" />
                    ) : isTip ? (
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                    ) : isExample ? (
                      <FileText className="h-4 w-4 text-sky-600" />
                    ) : (
                      <BookOpen className="h-4 w-4 text-emerald-600" />
                    )}
                    {block.titleVi}
                  </CardTitle>
                  <OriginBadge origin={origin === "VERIFIED_CONTENT" ? "VERIFIED_CONTENT" : block.contentOrigin} />
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <div className="prose prose-sm prose-slate max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{block.bodyMarkdown}</ReactMarkdown>
                </div>

                {block.englishExample && (
                  <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
                      Ví dụ Tiếng Anh (Giữ nguyên)
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm font-medium text-slate-900">
                      {block.englishExample}
                    </pre>
                    {block.vietnameseExplanation && (
                      <p className="text-xs text-slate-700 pt-1.5 border-t border-sky-200/70">
                        <strong>Giải thích:</strong> {block.vietnameseExplanation}
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Guided Practice */}
      <Card className="border-emerald-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            Luyện tập có hướng dẫn (Guided Practice)
          </CardTitle>
          <CardDescription>
            Thực hành nhanh để kiểm tra mức độ hiểu bài trước khi chuyển sang câu hỏi đề thi gốc.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {lesson.guidedPractices.map((g, idx) => {
            const isChecked = Boolean(checked[g.id]);
            const correct = isCorrectGuided(g);
            return (
              <div
                key={g.id}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
              >
                <p className="text-sm font-medium text-slate-900">
                  <span className="text-emerald-700 font-bold">Câu {idx + 1}:</span> {g.promptEn}
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    value={answers[g.id] ?? ""}
                    onChange={(e) => {
                      setAnswers((prev) => ({ ...prev, [g.id]: e.target.value }));
                      setChecked((prev) => ({ ...prev, [g.id]: false }));
                    }}
                    placeholder="Nhập câu trả lời tiếng Anh..."
                    className="bg-white"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="default"
                      size="sm"
                      onClick={() => setChecked((prev) => ({ ...prev, [g.id]: true }))}
                    >
                      Kiểm tra
                    </Button>
                    {g.hintVi && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setShowHint((prev) => ({ ...prev, [g.id]: !prev[g.id] }))
                        }
                      >
                        <HelpCircle className="h-3.5 w-3.5" /> Gợi ý
                      </Button>
                    )}
                  </div>
                </div>

                {showHint[g.id] && g.hintVi && (
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    <strong>Gợi ý:</strong> {g.hintVi}
                  </p>
                )}

                {isChecked && (
                  <div
                    className={`rounded-lg border px-3 py-2 text-xs space-y-1 ${
                      correct
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-rose-200 bg-rose-50 text-rose-900"
                    }`}
                  >
                    <p className="font-semibold">
                      {correct
                        ? "Chính xác!"
                        : `Chưa chính xác. Đáp án gợi ý: "${g.answerKey}"`}
                    </p>
                    <p>{g.explanationVi}</p>
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <Button onClick={handleCompleteLesson} disabled={savingProgress}>
              {savingProgress ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              {status === "COMPLETED" ? "Cập nhật kết quả hoàn thành" : "Đánh dấu hoàn thành bài học"}
            </Button>
            {progressMsg && <span className="text-xs font-medium text-emerald-700">{progressMsg}</span>}
          </div>
        </CardContent>
      </Card>

      {/* Related Real PDF Questions (Concept Graph M-N) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Câu hỏi thực tế từ KET-đầy đủ.pdf liên quan ({lesson.relatedQuestions.length})
          </CardTitle>
          <CardDescription>
            Tự động liên kết qua bản đồ kiến thức (LearningConcept) để bạn thực hành ngay trên đề
            gốc.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {lesson.relatedQuestions.slice(0, 6).map((q) => (
            <Link
              key={q.id}
              href={q.examId ? `/courses/review?examId=${q.examId}` : "/courses/review"}
              className="flex items-center justify-between rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-sm hover:border-emerald-300 hover:bg-slate-50"
            >
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="info">Trang {q.sourcePageNumber ?? "?"}</Badge>
                <span className="font-medium text-slate-800">
                  {q.examPartTitle ?? q.questionNumber}
                </span>
                <Badge variant="secondary">{q.questionType}</Badge>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
            </Link>
          ))}
        </CardContent>
      </Card>

      {/* Personal Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <StickyNote className="h-4 w-4 text-amber-600" />
            Ghi chú cá nhân cho bài học này
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleAddNote} className="flex flex-col sm:flex-row gap-2">
            <Input
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Ghi chú mẹo nhớ, cấu trúc dễ nhầm hoặc từ mới của riêng bạn..."
            />
            <Button type="submit" disabled={savingNote || !noteInput.trim()}>
              {savingNote ? <Loader2 className="h-4 w-4 animate-spin" /> : "Lưu ghi chú"}
            </Button>
          </form>

          {notes.length === 0 ? (
            <p className="text-xs text-slate-500">Chưa có ghi chú nào cho bài học này.</p>
          ) : (
            <div className="space-y-2">
              {notes.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-amber-200/70 bg-amber-50/40 px-3.5 py-2.5 text-sm text-slate-800"
                >
                  <div>
                    <p className="whitespace-pre-wrap">{n.content}</p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {new Date(n.createdAt).toLocaleString("vi-VN")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(n.id)}
                    className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                    title="Xóa ghi chú"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
