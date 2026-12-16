import Link from "next/link";
import { BookOpen, CheckCircle2, Clock, FileImage, FileSearch, Headphones, PenTool } from "lucide-react";
import { prisma } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const [course, exams, totalPagesCount] = await Promise.all([
    prisma.course.findFirst({
      where: { isSampleData: false },
      orderBy: { orderIndex: "asc" },
    }),
    prisma.exam.findMany({
      where: { isSampleData: false },
      orderBy: { orderIndex: "asc" },
      include: {
        learningUnits: {
          include: {
            modules: {
              include: {
                lessons: {
                  select: { id: true, titleVi: true },
                  take: 1,
                },
              },
            },
          },
        },
        parts: {
          orderBy: { orderIndex: "asc" },
          include: {
            questions: {
              select: { id: true, reviewStatus: true },
            },
          },
        },
      },
    }),
    prisma.pdfPage.count(),
  ]);

  const totalQuestions = exams.reduce(
    (sum, ex) => sum + ex.parts.reduce((ps, p) => ps + p.questions.length, 0),
    0
  );
  const approvedQuestions = exams.reduce(
    (sum, ex) =>
      sum +
      ex.parts.reduce(
        (ps, p) => ps + p.questions.filter((q) => q.reviewStatus === "APPROVED").length,
        0
      ),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Khóa học & Bộ đề KET
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {course?.titleVi ?? "Bộ đề luyện thi KET (A2 Key) từ tài liệu KET-đầy đủ.pdf"}
          </p>
        </div>
        <Link
          href="/courses/review"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
        >
          <FileSearch className="h-4 w-4" />
          Kiểm duyệt câu hỏi kèm ảnh gốc
        </Link>
      </div>

      {/* Summary Banner */}
      <Card>
        <CardContent className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">Nguồn: KET-đầy đủ.pdf</Badge>
              <Badge variant="info">{totalPagesCount} trang OCR + WebP</Badge>
              <Badge variant="secondary">{exams.length} phần thi (Parts)</Badge>
            </div>
            <p className="text-sm text-slate-600 pt-1">
              Tổng cộng <strong>{totalQuestions}</strong> bài tập/câu hỏi trích xuất từ 300 trang
              gốc · Đã kiểm duyệt: <strong>{approvedQuestions}</strong> / {totalQuestions}.
            </p>
          </div>
          <div className="w-full md:w-56 space-y-1.5">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Tiến độ kiểm duyệt</span>
              <span>
                {totalQuestions > 0 ? Math.round((approvedQuestions / totalQuestions) * 100) : 0}%
              </span>
            </div>
            <Progress
              value={totalQuestions > 0 ? (approvedQuestions / totalQuestions) * 100 : 0}
            />
          </div>
        </CardContent>
      </Card>

      {/* 12 KET Part Exam Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exams.map((exam) => {
          const allQs = exam.parts.flatMap((p) => p.questions);
          const approved = allQs.filter((q) => q.reviewStatus === "APPROVED").length;
          const firstSkill = exam.parts[0]?.skill ?? "READING";
          const pageStart = exam.parts[0]?.pageStart ?? 1;
          const pageEnd = exam.parts[exam.parts.length - 1]?.pageEnd ?? pageStart;

          const SkillIcon =
            firstSkill === "LISTENING"
              ? Headphones
              : firstSkill === "WRITING"
                ? PenTool
                : BookOpen;

          return (
            <Card key={exam.id} className="hover:border-emerald-300/80 transition-colors">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <SkillIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-sm leading-snug">{exam.title}</CardTitle>
                      <CardDescription className="text-xs mt-0.5 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <FileImage className="h-3 w-3" /> Trang {pageStart}–{pageEnd}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {exam.timeLimitMinutes} phút
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant={approved === allQs.length && allQs.length > 0 ? "default" : "warning"}>
                    {approved}/{allQs.length} đã duyệt
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-2 space-y-3">
                <p className="text-xs text-slate-600 line-clamp-2">{exam.description}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-xs text-slate-500">
                    {exam.parts.length} đề luyện tập thực tế
                  </span>
                  <div className="flex items-center gap-3">
                    {exam.learningUnits[0]?.modules[0]?.lessons[0] && (
                      <Link
                        href={`/lessons/${exam.learningUnits[0].modules[0].lessons[0].id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-800"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Học lý thuyết trước
                      </Link>
                    )}
                    <Link
                      href={`/courses/review?examId=${exam.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Xem & Kiểm duyệt
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
