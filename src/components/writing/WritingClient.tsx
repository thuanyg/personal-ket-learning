"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FileImage,
  Loader2,
  Save,
  Send,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface WritingPrompt {
  id: string;
  questionNumber: string | null;
  sourcePageNumber: number | null;
  promptEn: string;
  mediaPath: string | null;
}

interface FeedbackRecord {
  id: string;
  grammarScore: number | null;
  vocabularyScore: number | null;
  spellingScore: number | null;
  sentenceStructureScore: number | null;
  meaningScore: number | null;
  taskCompletionScore: number | null;
  feedbackVi: string;
  correctedTextEn: string | null;
  userAdjustedNotes: string | null;
  isUserReviewed: boolean;
  modelUsed: string | null;
}

interface SubmissionRecord {
  id: string;
  contentText: string;
  wordCount: number;
  submittedAt: string;
  feedbacks: FeedbackRecord[];
}

function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

function getPageFileName(mediaPath: string | null, pageNum: number | null): string | null {
  if (mediaPath) {
    const parts = mediaPath.split(/[\\/]/);
    return parts[parts.length - 1] || null;
  }
  if (pageNum) return `page_${String(pageNum).padStart(3, "0")}.webp`;
  return null;
}

export function WritingClient({ prompts }: { prompts: WritingPrompt[] }) {
  const [selectedId, setSelectedId] = useState(prompts[0]?.id ?? "");
  const [text, setText] = useState("");
  const [showImage, setShowImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [adjustNotes, setAdjustNotes] = useState<Record<string, string>>({});
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const selected = prompts.find((p) => p.id === selectedId) ?? prompts[0] ?? null;
  const words = countWords(text);

  useEffect(() => {
    if (!selectedId) return;
    fetch(`/api/writing?questionId=${encodeURIComponent(selectedId)}`)
      .then((r) => r.json())
      .then((data) => {
        const list = (data.submissions ?? []) as SubmissionRecord[];
        setSubmissions(list);
        const notes: Record<string, string> = {};
        for (const s of list) {
          for (const f of s.feedbacks) {
            notes[f.id] = f.userAdjustedNotes ?? "";
          }
        }
        setAdjustNotes(notes);
      })
      .catch(() => {});
  }, [selectedId]);

  async function handleSubmit() {
    if (!selected || !text.trim()) return;
    setSubmitting(true);
    setNotice(null);
    try {
      const res = await fetch("/api/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: selected.id, contentText: text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể chấm bài viết.");
      setSubmissions((prev) => [data.submission, ...prev]);
      setNotice("Đã nộp bài và tạo nhận xét chi tiết 6 tiêu chí.");
    } catch (err) {
      setNotice(err instanceof Error ? err.message : "Lỗi nộp bài viết.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSaveAdjustment(feedbackId: string) {
    setSavingNoteId(feedbackId);
    try {
      const res = await fetch(`/api/writing/${feedbackId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userAdjustedNotes: adjustNotes[feedbackId] ?? "",
          isUserReviewed: true,
        }),
      });
      if (res.ok) {
        setSubmissions((prev) =>
          prev.map((s) => ({
            ...s,
            feedbacks: s.feedbacks.map((f) =>
              f.id === feedbackId
                ? { ...f, userAdjustedNotes: adjustNotes[feedbackId] ?? "", isUserReviewed: true }
                : f
            ),
          }))
        );
      }
    } finally {
      setSavingNoteId(null);
    }
  }

  const pageFile = selected ? getPageFileName(selected.mediaPath, selected.sourcePageNumber) : null;

  return (
    <div className="space-y-6">
      {/* Prompt Selector */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1">
            <label className="text-xs font-semibold text-slate-700 shrink-0">
              Chọn đề Writing Part 9:
            </label>
            <select
              value={selectedId}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setText("");
                setNotice(null);
              }}
              className="h-10 flex-1 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800"
            >
              {prompts.map((p, idx) => (
                <option key={p.id} value={p.id}>
                  Đề viết #{idx + 1} — {p.questionNumber} (Trang {p.sourcePageNumber ?? "?"})
                </option>
              ))}
            </select>
          </div>
          <Button variant="outline" size="sm" onClick={() => setShowImage((v) => !v)}>
            <FileImage className="h-4 w-4" />
            {showImage ? "Ẩn ảnh gốc" : "Xem ảnh trang gốc"}
          </Button>
        </CardContent>
      </Card>

      {selected && (
        <div className={`grid grid-cols-1 ${showImage ? "lg:grid-cols-2" : ""} gap-5 items-start`}>
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Đề bài gốc (Giữ nguyên tiếng Anh)</CardTitle>
                <Badge variant="info">Trang {selected.sourcePageNumber ?? "?"}</Badge>
              </div>
              <CardDescription>
                Mục tiêu KET Part 9: 25–35 từ, trả lời đầy đủ cả 3 câu hỏi trong đề.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-900 leading-relaxed">
                  {selected.promptEn}
                </pre>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Bài viết của bạn</label>
                  <Badge variant={words >= 25 && words <= 45 ? "default" : "warning"}>
                    {words} từ (mục tiêu 25–35 từ)
                  </Badge>
                </div>
                <textarea
                  rows={7}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Dear Paul,&#10;I'm very pleased to visit you..."
                  className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-500 flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  Điểm AI chỉ mang tính tham khảo, không phải điểm thi chính thức.
                </span>
                <Button onClick={handleSubmit} disabled={submitting || text.trim().length < 5}>
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  Nộp bài & Nhận xét AI
                </Button>
              </div>

              {notice && (
                <p className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> {notice}
                </p>
              )}
            </CardContent>
          </Card>

          {showImage && pageFile && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Ảnh trang PDF gốc (Trang {selected.sourcePageNumber})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-auto max-h-[75vh] rounded-xl border border-slate-200 bg-slate-100 p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/storage/pages/${pageFile}`}
                    alt={`Trang ${selected.sourcePageNumber}`}
                    className="w-full rounded-lg"
                  />
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Submission History + 6-Criteria Feedback + User Adjustment */}
      {submissions.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-slate-900">
            Lịch sử bài viết & Nhận xét 6 tiêu chí ({submissions.length})
          </h2>
          {submissions.map((sub) => {
            const fb = sub.feedbacks[0];
            return (
              <Card key={sub.id}>
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="text-sm">
                      Bài nộp lúc {new Date(sub.submittedAt).toLocaleString("vi-VN")} ({sub.wordCount} từ)
                    </CardTitle>
                    {fb && (
                      <Badge variant="info">
                        <Sparkles className="h-3 w-3" /> {fb.modelUsed ?? "AI"} · Tham khảo
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-sm text-slate-800 whitespace-pre-wrap">
                    {sub.contentText}
                  </div>

                  {fb && (
                    <div className="space-y-4">
                      {/* 6 Criteria Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                        {[
                          { label: "Ngữ pháp", val: fb.grammarScore },
                          { label: "Từ vựng", val: fb.vocabularyScore },
                          { label: "Chính tả", val: fb.spellingScore },
                          { label: "Cấu trúc câu", val: fb.sentenceStructureScore },
                          { label: "Ý nghĩa", val: fb.meaningScore },
                          { label: "Hoàn thành", val: fb.taskCompletionScore },
                        ].map((c) => (
                          <div
                            key={c.label}
                            className="rounded-xl border border-slate-200 bg-white p-2.5 text-center"
                          >
                            <p className="text-[11px] text-slate-500">{c.label}</p>
                            <p className="text-base font-bold text-emerald-700 mt-0.5">
                              {c.val ?? "-"}/5
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                        <p className="font-semibold text-sky-900 mb-1">Nhận xét chi tiết:</p>
                        {fb.feedbackVi}
                      </div>

                      {fb.correctedTextEn && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs text-slate-900 whitespace-pre-wrap">
                          <p className="font-semibold text-emerald-900 mb-1">
                            Bản gợi ý chỉnh sửa (Tiếng Anh):
                          </p>
                          {fb.correctedTextEn}
                        </div>
                      )}

                      {/* User Self-Adjustment */}
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-semibold text-slate-700">
                            Ghi chú / Tự điều chỉnh nhận xét của bạn
                          </label>
                          {fb.isUserReviewed && <Badge variant="default">Đã tự xem lại</Badge>}
                        </div>
                        <textarea
                          rows={2}
                          value={adjustNotes[fb.id] ?? ""}
                          onChange={(e) =>
                            setAdjustNotes((prev) => ({ ...prev, [fb.id]: e.target.value }))
                          }
                          placeholder="Ghi lại lỗi cần nhớ hoặc tự điều chỉnh đánh giá của AI..."
                          className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-900"
                        />
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={savingNoteId === fb.id}
                          onClick={() => handleSaveAdjustment(fb.id)}
                        >
                          {savingNoteId === fb.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Save className="h-3.5 w-3.5" />
                          )}
                          Lưu điều chỉnh của tôi
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
