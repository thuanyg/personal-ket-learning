import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Play, Timer } from "lucide-react";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function ExamListPage() {
  const [exams, recentAttempts] = await Promise.all([
    prisma.exam.findMany({
      where: { isSampleData: false },
      orderBy: { orderIndex: "asc" },
      include: {
        parts: { include: { _count: { select: { questions: true } } } },
      },
    }),
    prisma.quizAttempt.findMany({
      where: { mode: "EXAM" },
      orderBy: { startedAt: "desc" },
      take: 10,
      include: {
        exam: { select: { id: true, title: true } },
        _count: { select: { userAnswers: true } },
      },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Thi thử KET (Exam Mode)
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Mô phỏng đề thi thật với đồng hồ đếm ngược, tự động lưu bài làm dở và chỉ hiển thị kết quả
          sau khi nộp bài.
        </p>
      </div>

      {/* Recent Exam Attempts */}
      {recentAttempts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Lịch sử thi thử gần đây</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentAttempts.map((att) => (
              <div
                key={att.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-200/80 px-4 py-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {att.exam?.title ?? "Đề thi KET"}
                    </span>
                    <Badge variant={att.status === "COMPLETED" ? "default" : "warning"}>
                      {att.status === "COMPLETED" ? "Đã nộp" : "Đang làm dở"}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {new Date(att.startedAt).toLocaleString("vi-VN")} · {att._count.userAnswers} câu
                    đã lưu · Thời gian: {formatDuration(att.durationSeconds)}
                    {att.status === "COMPLETED" && att.maxScore
                      ? ` · Điểm tự động: ${att.autoScore ?? 0}/${att.maxScore}`
                      : ""}
                  </p>
                </div>
                {att.status === "COMPLETED" ? (
                  <Link
                    href={`/exam/results/${att.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Xem kết quả chi tiết
                  </Link>
                ) : att.examId ? (
                  <Link
                    href={`/exam/${att.examId}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800"
                  >
                    <Play className="h-3.5 w-3.5" /> Tiếp tục thi
                  </Link>
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Available Exam Sets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exams.map((exam) => {
          const totalQs = exam.parts.reduce((acc, p) => acc + p._count.questions, 0);
          return (
            <Card key={exam.id} className="hover:border-emerald-300 transition-colors">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{exam.title}</CardTitle>
                <CardDescription className="text-xs flex items-center gap-3 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {exam.timeLimitMinutes} phút
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Timer className="h-3.5 w-3.5" /> {totalQs} bài/câu
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-2 flex items-center justify-between">
                <span className="text-xs text-slate-500">Không hiện đáp án trước khi nộp</span>
                <Link
                  href={`/exam/${exam.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                >
                  Bắt đầu thi <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
