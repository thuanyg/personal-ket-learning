import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Flame, Target, Timer } from "lucide-react";
import { prisma } from "@/lib/db";
import { formatDuration, formatPercent } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

function computeStreak(studyDates: string[]): number {
  if (studyDates.length === 0) return 0;
  const set = new Set(studyDates);
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const key = cursor.toISOString().slice(0, 10);
    if (set.has(key)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export default async function DashboardPage() {
  const [
    exams,
    dailyLogs,
    totalAnswers,
    correctAnswers,
    lessonsCompleted,
    totalLessons,
    inProgressAttempt,
  ] = await Promise.all([
    prisma.exam.findMany({
      where: { isSampleData: false },
      orderBy: { orderIndex: "asc" },
      include: {
        parts: { include: { _count: { select: { questions: true } } } },
      },
    }),
    prisma.dailyStudyLog.findMany({ orderBy: { studyDate: "desc" } }),
    prisma.userAnswer.count(),
    prisma.userAnswer.count({ where: { isCorrect: true } }),
    prisma.lessonProgress.count({ where: { status: "COMPLETED" } }),
    prisma.lesson.count(),
    prisma.quizAttempt.findFirst({
      where: { status: "IN_PROGRESS" },
      orderBy: { updatedAt: "desc" },
      include: { exam: true },
    }),
  ]);

  const totalStudySeconds = dailyLogs.reduce((acc, row) => acc + row.studySeconds, 0);
  const totalQuestions = exams.reduce(
    (sum, ex) => sum + ex.parts.reduce((ps, p) => ps + p._count.questions, 0),
    0
  );
  const streak = computeStreak(
    dailyLogs.filter((d) => d.studySeconds > 0 || d.questionsAnswered > 0).map((d) => d.studyDate)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Luyện thi KET (A2 Key)
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Chọn một bộ đề bên dưới để làm Quiz từng câu có đáp án & giải thích chi tiết.
          </p>
        </div>
        <Badge variant="default" className="w-fit px-3 py-1 text-xs">
          <Flame className="h-3.5 w-3.5 text-amber-500" />
          {streak} ngày liên tiếp
        </Badge>
      </div>

      {inProgressAttempt && (
        <Card className="border-emerald-200 bg-emerald-50/50">
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Timer className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Tiếp tục bài đang làm dở: {inProgressAttempt.exam?.title ?? "Phiên luyện tập"}
                </p>
                <p className="text-xs text-slate-600">
                  Đang ở câu {inProgressAttempt.currentQuestionIndex + 1} · Tiến độ đã được lưu tự
                  động.
                </p>
              </div>
            </div>
            <Link
              href={
                inProgressAttempt.mode === "EXAM" && inProgressAttempt.examId
                  ? `/exam/${inProgressAttempt.examId}`
                  : inProgressAttempt.examId
                    ? `/practice?examId=${inProgressAttempt.examId}`
                    : "/practice"
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Tiếp tục ngay <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Compact Real Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription>Tổng câu đã làm</CardDescription>
            <Target className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">
              {totalAnswers}{" "}
              <span className="text-sm font-medium text-emerald-600">
                ({formatPercent(correctAnswers, totalAnswers)} đúng)
              </span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Hiện có {totalQuestions} câu hỏi chuẩn hóa
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription>Bài kiến thức nền</CardDescription>
            <BookOpen className="h-4 w-4 text-sky-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">
              {lessonsCompleted} / {totalLessons}
            </p>
            <p className="text-xs text-slate-500 mt-1">Ngữ pháp, từ vựng & mẹo làm từng Part</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription>Thời gian đã học</CardDescription>
            <Clock className="h-4 w-4 text-violet-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">{formatDuration(totalStudySeconds)}</p>
            <p className="text-xs text-slate-500 mt-1">Tự động lưu lịch sử trên máy</p>
          </CardContent>
        </Card>
      </div>

      {/* Direct KET Test Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Danh sách bộ đề KET sẵn sàng</h2>
          <Link href="/courses" className="text-xs font-semibold text-emerald-700 hover:underline">
            Xem tất cả →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {exams.map((exam) => {
            const qCount = exam.parts.reduce((s, p) => s + p._count.questions, 0);
            return (
              <Card key={exam.id} className="hover:border-emerald-300 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{exam.title}</CardTitle>
                    <Badge variant="default">{qCount} câu</Badge>
                  </div>
                  <CardDescription className="text-xs line-clamp-2">
                    {exam.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-2 flex items-center gap-2">
                  <Link
                    href={`/practice?examId=${exam.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Làm Quiz từng câu <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/exam/${exam.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Thi thử ({exam.timeLimitMinutes}p)
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
