"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, HelpCircle, Loader2, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration, formatPercent } from "@/lib/utils";
import { loadExamResult, type ExamResultPayload } from "@/lib/quiz-storage";

interface Props {
  attemptId: string;
  serverResult: ExamResultPayload | null;
}

export function ExamResultView({ attemptId, serverResult }: Props) {
  const [result, setResult] = useState<ExamResultPayload | null>(serverResult);
  const [checkedLocal, setCheckedLocal] = useState(Boolean(serverResult));

  useEffect(() => {
    if (!serverResult) {
      const local = loadExamResult(attemptId);
      if (local) setResult(local);
      setCheckedLocal(true);
    }
  }, [attemptId, serverResult]);

  if (!checkedLocal) {
    return (
      <div className="py-16 flex items-center justify-center gap-2 text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
        Đang tải kết quả bài thi...
      </div>
    );
  }

  if (!result) {
    return (
      <div className="space-y-4">
        <Link
          href="/exam"
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại danh sách Thi thử
        </Link>
        <Card>
          <CardContent className="p-8 text-center space-y-2">
            <p className="text-base font-semibold text-slate-900">
              Không tìm thấy kết quả bài thi này
            </p>
            <p className="text-sm text-slate-500">
              Phiên thi thử có thể đã hết hạn trên máy chủ tạm thời. Hãy chọn đề và làm bài thi mới nhé.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const graded = result.items.filter((a) => a.isCorrect !== null);
  const correct = graded.filter((a) => a.isCorrect === true).length;
  const wrong = graded.filter((a) => a.isCorrect === false).length;
  const unverified = result.items.length - graded.length;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/exam"
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 mb-1"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại danh sách Thi thử
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Kết quả bài thi: {result.examTitle}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Hoàn thành lúc {new Date(result.completedAt).toLocaleString("vi-VN")}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-1">
            <CardDescription>Điểm tự động</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-emerald-700">
              {result.autoScore} / {result.maxScore}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardDescription>Tỷ lệ đúng (câu có đáp án)</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">
              {formatPercent(correct, graded.length)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardDescription>Phân bổ câu trả lời</CardDescription>
          </CardHeader>
          <CardContent className="text-xs space-y-0.5 text-slate-700">
            <p>
              Đúng: <strong className="text-emerald-700">{correct}</strong> · Sai:{" "}
              <strong className="text-rose-600">{wrong}</strong>
            </p>
            <p>
              Tự luận / Chờ chấm: <strong>{unverified}</strong>
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardDescription>Thời gian làm bài</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-emerald-600" />
              {formatDuration(result.durationSeconds)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Per-question Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Chi tiết từng câu trả lời ({result.items.length} câu)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {result.items.map((item, i) => (
            <div
              key={item.id}
              className={`rounded-xl border p-4 space-y-2 ${
                item.isCorrect === true
                  ? "border-emerald-200 bg-emerald-50/30"
                  : item.isCorrect === false
                    ? "border-rose-200 bg-rose-50/30"
                    : "border-slate-200/80 bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {item.isCorrect === true ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  ) : item.isCorrect === false ? (
                    <XCircle className="h-4 w-4 text-rose-600 shrink-0" />
                  ) : (
                    <HelpCircle className="h-4 w-4 text-sky-600 shrink-0" />
                  )}
                  <span className="text-sm font-semibold text-slate-900">
                    Câu {i + 1} · {item.questionNumber ?? `Q${i + 1}`} (Trang{" "}
                    {item.sourcePageNumber ?? "?"})
                  </span>
                </div>
                <Badge variant="secondary">{item.gradingSource}</Badge>
              </div>

              <p className="text-xs font-medium text-slate-800 whitespace-pre-wrap">
                {item.promptEn}
              </p>

              <div className="text-xs text-slate-700 space-y-1 pt-1 border-t border-black/5">
                <p>
                  <strong>Câu trả lời của bạn:</strong>{" "}
                  <span className={item.isCorrect === false ? "text-rose-700 font-semibold" : ""}>
                    {item.userText.trim() || "(Bỏ trống)"}
                  </span>
                </p>
                {item.expected && (
                  <p>
                    <strong>Đáp án chuẩn:</strong>{" "}
                    <span className="text-emerald-700 font-semibold">{item.expected}</span>
                  </p>
                )}
                {item.feedbackVi && item.gradingSource === "AI" && (
                  <p className="text-sky-900 whitespace-pre-wrap">
                    <strong>Nhận xét AI:</strong> {item.feedbackVi}
                  </p>
                )}
                {item.explanationVi && (
                  <p className="text-slate-600">
                    <strong>Giải thích:</strong> {item.explanationVi}
                  </p>
                )}
              </div>

              {item.concepts.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.concepts.map((c) => (
                    <Badge key={c.id} variant="secondary">
                      {c.title}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
