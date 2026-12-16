import { prisma } from "@/lib/db";
import { PracticeClient } from "@/components/practice/PracticeClient";

export const dynamic = "force-dynamic";

export default async function PracticePage({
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
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Luyện tập từng câu (Practice Mode)
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Hỗ trợ đủ 11 dạng câu hỏi KET, tự động lưu câu trả lời, xem ảnh trang PDF gốc và kiểm tra
          đáp án ngay lập tức.
        </p>
      </div>

      <PracticeClient exams={exams} initialExamId={examId} />
    </div>
  );
}
