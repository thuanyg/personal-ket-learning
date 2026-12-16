import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { QuestionReviewClient } from "@/components/questions/QuestionReviewClient";

export const dynamic = "force-dynamic";

export default async function CoursesReviewPage({
  searchParams,
}: {
  searchParams: Promise<{ examId?: string }>;
}) {
  const { examId } = await searchParams;
  const exams = await prisma.exam.findMany({
    where: { isSampleData: false },
    orderBy: { orderIndex: "asc" },
    select: { id: true, title: true },
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800 mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Khóa học & Bộ đề
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Kiểm tra & Chỉnh sửa nội dung trích xuất
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Đối chiếu trực tiếp ảnh trang PDF gốc bên trái với nội dung câu hỏi bên phải, bổ sung
            đáp án và nhấn Duyệt.
          </p>
        </div>
      </div>

      <QuestionReviewClient exams={exams} initialExamId={examId} />
    </div>
  );
}
