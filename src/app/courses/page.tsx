import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Timer } from "lucide-react";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const exams = await prisma.exam.findMany({
    where: { isSampleData: false },
    orderBy: { orderIndex: "asc" },
    include: {
      parts: {
        orderBy: { orderIndex: "asc" },
        include: {
          _count: { select: { questions: true } },
        },
      },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bộ đề luyện thi KET</h1>
        <p className="text-sm text-slate-500 mt-1">
          Mỗi bộ đề đã được chuẩn hóa từng câu hỏi kèm đáp án và giải thích chi tiết tiếng Việt.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exams.map((exam) => {
          const totalQs = exam.parts.reduce((sum, p) => sum + p._count.questions, 0);
          return (
            <Card key={exam.id} className="hover:border-emerald-300/80 transition-colors">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-base leading-snug">{exam.title}</CardTitle>
                      <CardDescription className="text-xs mt-0.5 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <Timer className="h-3 w-3" /> {exam.parts.length} Parts · {totalQs} câu
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {exam.timeLimitMinutes} phút
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="default">Có đáp án</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-2 space-y-3">
                <p className="text-xs text-slate-600">{exam.description}</p>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                  <Link
                    href={`/practice?examId=${exam.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    Làm Quiz từng câu <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/exam/${exam.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Thi thử bấm giờ
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
