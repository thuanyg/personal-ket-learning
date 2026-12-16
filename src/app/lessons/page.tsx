import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock, Sparkles, Tag } from "lucide-react";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { OriginBadge } from "@/components/learning/OriginBadge";

export const dynamic = "force-dynamic";

export default async function LessonsPage() {
  const units = await prisma.learningUnit.findMany({
    orderBy: { orderIndex: "asc" },
    include: {
      exam: { select: { id: true, title: true } },
      modules: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            orderBy: { orderIndex: "asc" },
            include: {
              progress: true,
              concepts: { include: { concept: true } },
              _count: {
                select: { contents: true, guidedPractices: true },
              },
            },
          },
        },
      },
    },
  });

  const allLessons = units.flatMap((u) => u.modules.flatMap((m) => m.lessons));
  const completedCount = allLessons.filter((l) => l.progress?.status === "COMPLETED").length;
  const pct = allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Kiến thức & Bài học nền tảng KET
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Học lý thuyết, ví dụ đúng/sai và làm bài tập có hướng dẫn trước khi vào làm đề thật.
          </p>
        </div>
        <Badge variant="default" className="w-fit px-3 py-1 text-xs">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Hoàn thành {completedCount} / {allLessons.length} bài học ({pct}%)
        </Badge>
      </div>

      {/* Overall Learning Path Progress */}
      <Card>
        <CardContent className="p-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <span className="font-semibold text-slate-800">
              Tiến độ lộ trình kiến thức nền tảng A2 KET
            </span>
            <span className="text-slate-500">
              {completedCount} / {allLessons.length} bài hoàn thành
            </span>
          </div>
          <Progress value={pct} />
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
            Mọi bài học đều gắn nhãn nguồn rõ ràng (<code>AI_SUPPLEMENT</code> /{" "}
            <code>VERIFIED_CONTENT</code>) và liên kết trực tiếp tới các câu hỏi gốc từ{" "}
            <code>KET-đầy đủ.pdf</code>.
          </p>
        </CardContent>
      </Card>

      {/* Units -> Modules -> Lessons */}
      <div className="space-y-4">
        {units.map((unit) => {
          const unitLessons = unit.modules.flatMap((m) => m.lessons);
          if (unitLessons.length === 0) return null;

          return (
            <Card key={unit.id}>
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <CardTitle className="text-base">{unit.titleVi}</CardTitle>
                    {unit.description && (
                      <CardDescription className="mt-0.5">{unit.description}</CardDescription>
                    )}
                  </div>
                  {unit.exam && (
                    <Link
                      href={`/courses/review?examId=${unit.exam.id}`}
                      className="text-xs font-medium text-emerald-700 hover:text-emerald-800 shrink-0"
                    >
                      Xem đề gốc liên quan →
                    </Link>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {unit.modules.map((mod) =>
                  mod.lessons.map((lesson) => {
                    const status = lesson.progress?.status ?? "NOT_STARTED";
                    return (
                      <Link
                        key={lesson.id}
                        href={`/lessons/${lesson.id}`}
                        className="block rounded-xl border border-slate-200/80 p-4 hover:border-emerald-300 hover:bg-emerald-50/20 transition-all"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <BookOpen className="h-4 w-4 text-emerald-600 shrink-0" />
                              <span className="font-semibold text-sm text-slate-900">
                                {lesson.titleVi}
                              </span>
                              {status === "COMPLETED" ? (
                                <Badge variant="default">Đã hoàn thành</Badge>
                              ) : status === "IN_PROGRESS" ? (
                                <Badge variant="info">Đang học</Badge>
                              ) : (
                                <Badge variant="secondary">Chưa học</Badge>
                              )}
                            </div>
                            {lesson.summaryVi && (
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {lesson.summaryVi}
                              </p>
                            )}
                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              <OriginBadge origin={lesson.contentOrigin} />
                              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                                <Clock className="h-3 w-3" /> ~{lesson.estimatedMinutes} phút
                              </span>
                              <span className="text-xs text-slate-500">
                                · {lesson._count.contents} mục lý thuyết ·{" "}
                                {lesson._count.guidedPractices} bài tập hướng dẫn
                              </span>
                            </div>
                            {lesson.concepts.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {lesson.concepts.map((lc) => (
                                  <span
                                    key={lc.concept.id}
                                    className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600"
                                  >
                                    <Tag className="h-2.5 w-2.5" />
                                    {lc.concept.nameVi}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0 text-sm font-medium text-emerald-700">
                            <span>{status === "COMPLETED" ? "Ôn lại" : "Vào học"}</span>
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </Link>
                    );
                  })
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
