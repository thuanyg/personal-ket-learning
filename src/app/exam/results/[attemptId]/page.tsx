import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, HelpCircle, XCircle } from "lucide-react";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration, formatPercent } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ExamResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  const attempt = await prisma.quizAttempt.findUnique({
    where: { id: attemptId },
    include: {
      exam: true,
      userAnswers: {
        orderBy: { answeredAt: "asc" },
        include: {
          question: {
            include: {
              correctAnswers: true,
              concepts: { include: { concept: true } },
            },
          },
        },
      },
    },
  });

  if (!attempt) notFound();

  const graded = attempt.userAnswers.filter((a) => a.isCorrect !== null);
  const correct = graded.filter((a) => a.isCorrect === true).length;
  const wrong = graded.filter((a) => a.isCorrect === false).length;
  const unverified = attempt.userAnswers.length - graded.length;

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
          Kết quả bài thi: {attempt.exam?.title ?? "KET Exam"}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Hoàn thành lúc{" "}
          {attempt.completedAt
            ? new Date(attempt.completedAt).toLocaleString("vi-VN")
            : "Đang xử lý"}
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
              {attempt.autoScore ?? 0} / {attempt.maxScore ?? 0}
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
            <p>Đúng: <strong>{correct}</strong> · Sai: <strong>{wrong}</strong></p>
            <p>Chờ đáp án / Tự luận: <strong>{unverified}</strong></p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardDescription>Thời gian làm bài</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold text-slate-900 flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-emerald-600" />
              {formatDuration(attempt.durationSeconds)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Per-question Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Chi tiết từng câu trả lời</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {attempt.userAnswers.map((ua, i) => {
            let userText = "";
            try {
              userText = (JSON.parse(ua.answerJson) as { text?: string }).text ?? "";
            } catch {
              userText = ua.answerJson;
            }
            const expected = ua.question.correctAnswers[0]?.answerText ?? null;

            return (
              <div
                key={ua.id}
                className="rounded-xl border border-slate-200/80 p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {ua.isCorrect === true ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : ua.isCorrect === false ? (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    ) : (
                      <HelpCircle className="h-4 w-4 text-sky-600" />
                    )}
                    <span className="text-sm font-semibold text-slate-900">
                      Câu {i + 1} · {ua.question.questionNumber} (Trang {ua.question.sourcePageNumber ?? "?"})
                    </span>
                  </div>
                  <Badge variant="secondary">{ua.gradingSource}</Badge>
                </div>

                <div className="text-xs text-slate-700 space-y-1">
                  <p>
                    <strong>Câu trả lời của bạn:</strong> {userText || "(Bỏ trống)"}
                  </p>
                  {expected && (
                    <p>
                      <strong>Đáp án chuẩn:</strong> {expected}
                    </p>
                  )}
                  {ua.question.explanationVi && (
                    <p className="text-slate-600">
                      <strong>Giải thích:</strong> {ua.question.explanationVi}
                    </p>
                  )}
                </div>

                {ua.question.concepts.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {ua.question.concepts.map((c) => (
                      <Badge key={c.concept.id} variant="info">
                        {c.concept.nameVi}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
