"use client";

import React, { useEffect, useState, useCallback } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Save,
  Loader2,
  FileText,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { QUESTION_TYPES } from "@/types/domain";

interface ExamSummary {
  id: string;
  title: string;
}

interface QuestionItem {
  id: string;
  questionNumber: string | null;
  sourcePageNumber: number | null;
  questionType: string;
  promptEn: string;
  promptViHint: string | null;
  mediaPath: string | null;
  gradingMethod: string;
  metadataJson: string | null;
  ocrRawText: string | null;
  explanationVi: string | null;
  confidenceScore: number | null;
  reviewStatus: string;
  isOfficialAnswer: boolean;
  contentOrigin: string;
  examPart?: {
    title: string;
    exam: { id: string; title: string };
  } | null;
  correctAnswers: Array<{ id: string; answerText: string; isOfficial: boolean }>;
  concepts: Array<{ concept: { id: string; nameVi: string; nameEn: string } }>;
}

interface Props {
  exams: ExamSummary[];
  initialExamId?: string;
}

function getPageFileName(imagePath: string | null, pageNum: number | null): string | null {
  if (imagePath) {
    const parts = imagePath.split(/[\\/]/);
    return parts[parts.length - 1] || null;
  }
  if (pageNum) {
    return `page_${String(pageNum).padStart(3, "0")}.webp`;
  }
  return null;
}

export function QuestionReviewClient({ exams, initialExamId }: Props) {
  const [examId, setExamId] = useState(initialExamId ?? "");
  const [reviewStatus, setReviewStatus] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [items, setItems] = useState<QuestionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Editor state
  const [promptEn, setPromptEn] = useState("");
  const [promptViHint, setPromptViHint] = useState("");
  const [questionType, setQuestionType] = useState<string>("MULTIPLE_CHOICE");
  const [gradingMethod, setGradingMethod] = useState<string>("AUTO");
  const [correctAnswerText, setCorrectAnswerText] = useState("");
  const [isOfficialAnswer, setIsOfficialAnswer] = useState(false);
  const [explanationVi, setExplanationVi] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Image viewer state
  const [zoomed, setZoomed] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [showRawOcr, setShowRawOcr] = useState(false);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (examId) qs.set("examId", examId);
      if (reviewStatus) qs.set("reviewStatus", reviewStatus);
      if (search.trim()) qs.set("search", search.trim());
      qs.set("page", String(page));
      qs.set("limit", "15");

      const res = await fetch(`/api/questions?${qs.toString()}`);
      const data = await res.json();
      setItems(data.items ?? []);
      setTotal(data.total ?? 0);
      setTotalPages(data.totalPages ?? 1);
      setSelectedIndex(0);
    } finally {
      setLoading(false);
    }
  }, [examId, reviewStatus, search, page]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const current = items[selectedIndex] ?? null;

  useEffect(() => {
    if (!current) return;
    setPromptEn(current.promptEn);
    setPromptViHint(current.promptViHint ?? "");
    setQuestionType(current.questionType);
    setGradingMethod(current.gradingMethod);
    setCorrectAnswerText(current.correctAnswers[0]?.answerText ?? "");
    setIsOfficialAnswer(current.isOfficialAnswer);
    setExplanationVi(current.explanationVi ?? "");
    setActiveImageIdx(0);
    setNotice(null);
  }, [current]);

  const imageFiles: string[] = React.useMemo(() => {
    if (!current) return [];
    if (current.metadataJson) {
      try {
        const meta = JSON.parse(current.metadataJson) as { imagePaths?: string[] };
        if (Array.isArray(meta.imagePaths) && meta.imagePaths.length > 0) {
          return meta.imagePaths
            .map((p) => getPageFileName(p, null))
            .filter((f): f is string => Boolean(f));
        }
      } catch {
        // fallback below
      }
    }
    const single = getPageFileName(current.mediaPath, current.sourcePageNumber);
    return single ? [single] : [];
  }, [current]);

  async function saveChanges(nextStatus?: "APPROVED" | "NEEDS_REVIEW") {
    if (!current) return;
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch(`/api/questions/${current.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptEn,
          promptViHint: promptViHint || null,
          questionType,
          gradingMethod,
          correctAnswerText,
          isOfficialAnswer,
          explanationVi: explanationVi || null,
          reviewStatus: nextStatus ?? current.reviewStatus,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Lưu thất bại");

      setItems((prev) =>
        prev.map((item, idx) => (idx === selectedIndex ? data.question : item))
      );
      setNotice({
        type: "ok",
        text:
          nextStatus === "APPROVED"
            ? "Đã duyệt (APPROVED) và lưu vào ngân hàng câu hỏi chính thức."
            : "Đã lưu thay đổi câu hỏi.",
      });
    } catch (err) {
      setNotice({
        type: "err",
        text: err instanceof Error ? err.message : "Lỗi cập nhật câu hỏi.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <Card>
        <CardContent className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <select
            value={examId}
            onChange={(e) => {
              setExamId(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700"
          >
            <option value="">Tất cả 12 phần thi (Parts)</option>
            {exams.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.title}
              </option>
            ))}
          </select>

          <select
            value={reviewStatus}
            onChange={(e) => {
              setReviewStatus(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700"
          >
            <option value="">Tất cả trạng thái duyệt</option>
            <option value="NEEDS_REVIEW">Cần kiểm tra (NEEDS_REVIEW)</option>
            <option value="APPROVED">Đã duyệt (APPROVED)</option>
          </select>

          <Input
            placeholder="Tìm theo nội dung câu hỏi..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Tổng: <strong>{total}</strong> mục
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </Button>
              <span className="px-2">
                {page}/{totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="py-16 flex items-center justify-center text-slate-500 gap-2">
          <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
          Đang tải danh sách câu hỏi từ SQLite...
        </div>
      ) : !current ? (
        <Card>
          <CardContent className="p-10 text-center text-slate-500 text-sm">
            Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {/* Quick Selector Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  idx === selectedIndex
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : item.reviewStatus === "APPROVED"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                Trang {item.sourcePageNumber ?? "?"} · {item.questionNumber ?? `#${idx + 1}`}
              </button>
            ))}
          </div>

          {/* 2-Column Side-by-Side Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
            {/* LEFT: Original PDF Page Image */}
            <Card>
              <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-sm">
                    Ảnh trang PDF gốc — Trang {current.sourcePageNumber ?? "?"}
                  </CardTitle>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Độ tin cậy OCR:{" "}
                    {current.confidenceScore ? `${Math.round(current.confidenceScore * 100)}%` : "N/A"}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {imageFiles.length > 1 &&
                    imageFiles.map((f, idx) => (
                      <Button
                        key={f}
                        size="sm"
                        variant={activeImageIdx === idx ? "default" : "outline"}
                        onClick={() => setActiveImageIdx(idx)}
                      >
                        Trang {idx + 1}
                      </Button>
                    ))}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setZoomed((z) => !z)}
                    title="Phóng to / Thu nhỏ"
                  >
                    {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {imageFiles[activeImageIdx] ? (
                  <div className="overflow-auto max-h-[75vh] rounded-xl border border-slate-200 bg-slate-100 p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/api/storage/pages/${imageFiles[activeImageIdx]}`}
                      alt={`Trang PDF gốc ${current.sourcePageNumber}`}
                      className={`mx-auto rounded-lg shadow-sm transition-all ${
                        zoomed ? "w-[140%] max-w-none" : "w-full"
                      }`}
                    />
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Không có ảnh trang gốc.
                  </p>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => setShowRawOcr((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {showRawOcr ? "Ẩn văn bản OCR gốc" : "Xem văn bản OCR gốc (Raw)"}
                  </button>
                  {showRawOcr && (
                    <pre className="mt-2 max-h-56 overflow-auto rounded-xl bg-slate-900 text-slate-100 p-3 text-xs whitespace-pre-wrap">
                      {current.ocrRawText ?? "(Trống)"}
                    </pre>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* RIGHT: Editable Question Form */}
            <Card>
              <CardHeader className="pb-3 flex flex-row items-start justify-between gap-2 space-y-0">
                <div>
                  <CardTitle className="text-sm">
                    {current.examPart?.title ?? current.questionNumber}
                  </CardTitle>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <Badge variant={current.reviewStatus === "APPROVED" ? "default" : "warning"}>
                      {current.reviewStatus}
                    </Badge>
                    <Badge variant="info">{current.contentOrigin}</Badge>
                    {current.concepts.map((c) => (
                      <Badge key={c.concept.id} variant="secondary">
                        {c.concept.nameVi}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {notice && (
                  <div
                    className={`rounded-xl border p-3 text-xs flex items-center gap-2 ${
                      notice.type === "ok"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-rose-200 bg-rose-50 text-rose-900"
                    }`}
                  >
                    {notice.type === "ok" ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" />
                    )}
                    <span>{notice.text}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-700">Loại câu hỏi</label>
                    <select
                      value={questionType}
                      onChange={(e) => setQuestionType(e.target.value)}
                      className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800"
                    >
                      {QUESTION_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-700">Cơ chế chấm điểm</label>
                    <select
                      value={gradingMethod}
                      onChange={(e) => setGradingMethod(e.target.value)}
                      className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-800"
                    >
                      <option value="AUTO">AUTO (Tự động)</option>
                      <option value="HYBRID">HYBRID (Kết hợp)</option>
                      <option value="AI_EVAL">AI_EVAL (AI đánh giá)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Nội dung câu hỏi / Đề bài (Giữ nguyên tiếng Anh)
                  </label>
                  <textarea
                    rows={8}
                    value={promptEn}
                    onChange={(e) => setPromptEn(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Gợi ý hướng dẫn (Tiếng Việt)
                  </label>
                  <Input
                    value={promptViHint}
                    onChange={(e) => setPromptViHint(e.target.value)}
                    placeholder="Gợi ý cách làm bằng tiếng Việt..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-700">
                    Đáp án đúng (Chỉ nhập khi bạn đã xác minh từ nguồn chính xác)
                  </label>
                  <Input
                    value={correctAnswerText}
                    onChange={(e) => setCorrectAnswerText(e.target.value)}
                    placeholder="Ví dụ: 1-H, 2-F, 3-E, 4-A, 5-G hoặc A"
                  />
                  <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isOfficialAnswer}
                      onChange={(e) => setIsOfficialAnswer(e.target.checked)}
                      className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600"
                    />
                    Xác nhận đây là đáp án chính thức (Official Answer)
                  </label>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Giải thích chi tiết (Tiếng Việt)
                  </label>
                  <textarea
                    rows={3}
                    value={explanationVi}
                    onChange={(e) => setExplanationVi(e.target.value)}
                    placeholder="Giải thích ngữ pháp / từ vựng bằng tiếng Việt..."
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={selectedIndex <= 0}
                      onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                    >
                      <ChevronLeft className="h-4 w-4" /> Câu trước
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={selectedIndex >= items.length - 1}
                      onClick={() => setSelectedIndex((i) => Math.min(items.length - 1, i + 1))}
                    >
                      Câu sau <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      disabled={saving}
                      onClick={() => saveChanges()}
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      Lưu
                    </Button>
                    <Button
                      disabled={saving}
                      onClick={() => saveChanges("APPROVED")}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Duyệt (Approve)
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
