import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { LessonDetailClient } from "@/components/learning/LessonDetailClient";

export const dynamic = "force-dynamic";

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      module: {
        include: {
          unit: { select: { titleVi: true, examId: true } },
        },
      },
      contents: { orderBy: { orderIndex: "asc" } },
      guidedPractices: { orderBy: { orderIndex: "asc" } },
      concepts: { include: { concept: true } },
      progress: true,
      personalNotes: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!lesson) {
    notFound();
  }

  const conceptIds = lesson.concepts.map((c) => c.conceptId);
  const relatedQuestions =
    conceptIds.length > 0
      ? await prisma.question.findMany({
          where: {
            isSampleData: false,
            concepts: { some: { conceptId: { in: conceptIds } } },
          },
          orderBy: { sourcePageNumber: "asc" },
          take: 12,
          include: {
            examPart: { select: { title: true, examId: true } },
          },
        })
      : [];

  return (
    <div className="space-y-4">
      <Link
        href="/lessons"
        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Quay lại danh sách Kiến thức & Bài học
      </Link>

      <LessonDetailClient
        lesson={{
          id: lesson.id,
          titleVi: lesson.titleVi,
          summaryVi: lesson.summaryVi,
          estimatedMinutes: lesson.estimatedMinutes,
          contentOrigin: lesson.contentOrigin,
          unitTitleVi: lesson.module.unit.titleVi,
          examId: lesson.module.unit.examId,
          concepts: lesson.concepts.map((c) => ({
            id: c.concept.id,
            nameVi: c.concept.nameVi,
            nameEn: c.concept.nameEn,
          })),
          contents: lesson.contents,
          guidedPractices: lesson.guidedPractices,
          initialStatus: lesson.progress?.status ?? "NOT_STARTED",
          initialGuidedScore: lesson.progress?.guidedScore ?? null,
          initialNotes: lesson.personalNotes.map((n) => ({
            id: n.id,
            content: n.content,
            createdAt: n.createdAt.toISOString(),
          })),
          relatedQuestions: relatedQuestions.map((q) => ({
            id: q.id,
            questionNumber: q.questionNumber,
            sourcePageNumber: q.sourcePageNumber,
            questionType: q.questionType,
            reviewStatus: q.reviewStatus,
            examPartTitle: q.examPart?.title ?? null,
            examId: q.examPart?.examId ?? null,
          })),
        }}
      />
    </div>
  );
}
