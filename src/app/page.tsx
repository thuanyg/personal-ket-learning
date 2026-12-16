import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Languages,
  RotateCcw,
  Target,
  Timer,
  AlertCircle,
  ArrowRight,
  Database,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { getAppSettings } from "@/lib/settings";
import { getStorageStats } from "@/lib/storage";
import { formatDuration, formatPercent } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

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
      // Allow streak to continue if user hasn't studied today yet
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export default async function DashboardPage() {
  const [
    settings,
    dailyLogs,
    totalAnswers,
    correctAnswers,
    lessonsCompleted,
    totalLessons,
    vocabCount,
    dueVocabCount,
    activeMistakesCount,
    questionCount,
    inProgressAttempt,
  ] = await Promise.all([
    getAppSettings(),
    prisma.dailyStudyLog.findMany({ orderBy: { studyDate: "desc" } }),
    prisma.userAnswer.count(),
    prisma.userAnswer.count({ where: { isCorrect: true } }),
    prisma.lessonProgress.count({ where: { status: "COMPLETED" } }),
    prisma.lesson.count(),
    prisma.vocabularyItem.count(),
    prisma.vocabularyItem.count({ where: { nextReviewAt: { lte: new Date() } } }),
    prisma.mistakeRecord.count({ where: { status: "ACTIVE" } }),
    prisma.question.count({ where: { isSampleData: false } }),
    prisma.quizAttempt.findFirst({
      where: { status: "IN_PROGRESS" },
      orderBy: { updatedAt: "desc" },
      include: { exam: true },
    }),
  ]);

  const storage = getStorageStats();
  const totalStudySeconds = dailyLogs.reduce((acc, row) => acc + row.studySeconds, 0);
  const todayKey = new Date().toISOString().slice(0, 10);
  const todayLog = dailyLogs.find((d) => d.studyDate === todayKey);
  const todayMinutes = Math.round((todayLog?.studySeconds ?? 0) / 60);
  const todayGoalPct = Math.min(
    100,
    Math.round((todayMinutes / Math.max(1, settings.dailyGoalMinutes)) * 100)
  );
  const streak = computeStreak(
    dailyLogs.filter((d) => d.studySeconds > 0 || d.questionsAnswered > 0).map((d) => d.studyDate)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Tổng quan học tập KET
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Mọi số liệu dưới đây được tính trực tiếp từ dữ liệu học tập thực tế trên máy của bạn.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="default" className="px-3 py-1 text-xs">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            {streak} ngày liên tiếp
          </Badge>
          <Badge variant="info" className="px-3 py-1 text-xs">
            <Database className="h-3.5 w-3.5" />
            {storage.ocrJsonCount} trang OCR sẵn sàng
          </Badge>
        </div>
      </div>

      {/* Continue unfinished attempt if any */}
      {inProgressAttempt && (
        <Card className="border-emerald-200 bg-emerald-50/50">
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Timer className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Bạn có bài đang làm dở: {inProgressAttempt.exam?.title ?? "Phiên luyện tập"}
                </p>
                <p className="text-xs text-slate-600">
                  Tiến độ đã được tự động lưu. Nhấn để tiếp tục ngay từ câu{" "}
                  {inProgressAttempt.currentQuestionIndex + 1}.
                </p>
              </div>
            </div>
            <Link
              href={inProgressAttempt.mode === "EXAM" ? "/exam" : "/practice"}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Tiếp tục ngay <ArrowRight className="h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription>Tổng thời gian học</CardDescription>
            <Clock className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">{formatDuration(totalStudySeconds)}</p>
            <p className="text-xs text-slate-500 mt-1">
              Hôm nay: {todayMinutes}/{settings.dailyGoalMinutes} phút
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription>Câu đã làm & Tỷ lệ đúng</CardDescription>
            <Target className="h-4 w-4 text-sky-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">
              {totalAnswers}{" "}
              <span className="text-sm font-medium text-emerald-600">
                ({formatPercent(correctAnswers, totalAnswers)})
              </span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Ngân hàng câu hỏi hiện có: {questionCount} câu
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription>Bài học đã hoàn thành</CardDescription>
            <BookOpen className="h-4 w-4 text-violet-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">
              {lessonsCompleted} / {totalLessons}
            </p>
            <p className="text-xs text-slate-500 mt-1">Học kiến thức nền trước khi làm đề</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
            <CardDescription>Từ vựng & Câu cần ôn</CardDescription>
            <Languages className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">{vocabCount} từ</p>
            <p className="text-xs text-slate-500 mt-1">
              {dueVocabCount} từ đến hạn ôn · {activeMistakesCount} câu sai cần ôn
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Daily Goal + System Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Mục tiêu học tập hôm nay</CardTitle>
            <CardDescription>
              Mục tiêu hiện tại: {settings.dailyGoalMinutes} phút và {settings.dailyGoalQuestions}{" "}
              câu luyện tập mỗi ngày.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">Thời gian học hôm nay</span>
                <span className="text-slate-500">
                  {todayMinutes} / {settings.dailyGoalMinutes} phút ({todayGoalPct}%)
                </span>
              </div>
              <Progress value={todayGoalPct} />
            </div>

            {questionCount === 0 ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900">
                  <p className="font-semibold">Đã có {storage.ocrJsonCount}/300 trang OCR cục bộ — Chưa nạp câu hỏi vào cơ sở dữ liệu</p>
                  <p className="mt-1 text-amber-800/90">
                    Nền tảng Phase 1 đã sẵn sàng. Ở bước tiếp theo (Phase 2), chúng ta sẽ chuyển hóa
                    dữ liệu OCR từ <code>KET-đầy đủ.pdf</code> thành các bộ đề, bài học và câu hỏi
                    thực tế trong SQLite.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-sm text-emerald-900">
                  <p className="font-semibold">Dữ liệu học tập đã sẵn sàng</p>
                  <p className="mt-1 text-emerald-800/90">
                    Bắt đầu từ bài học kiến thức nền tảng hoặc ôn tập lại các câu sai gần đây.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Truy cập nhanh</CardTitle>
            <CardDescription>Các khu vực học tập chính</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { href: "/courses", label: "Khóa học & Bộ đề KET", icon: BookOpen },
              { href: "/practice", label: "Luyện tập từng câu", icon: Target },
              { href: "/review", label: `Ôn tập câu sai (${activeMistakesCount})`, icon: RotateCcw },
              { href: "/settings", label: "Cài đặt & Backup dữ liệu", icon: Database },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-emerald-300 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-emerald-600" />
                    {item.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
