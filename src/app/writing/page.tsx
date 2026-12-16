import { prisma } from "@/lib/db";
import { WritingClient } from "@/components/writing/WritingClient";

export const dynamic = "force-dynamic";

export default async function WritingPage() {
  const prompts = await prisma.question.findMany({
    where: { isSampleData: false, questionType: "WRITING" },
    orderBy: { sourcePageNumber: "asc" },
    select: {
      id: true,
      questionNumber: true,
      sourcePageNumber: true,
      promptEn: true,
      mediaPath: true,
    },
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Luyện viết KET (Writing Practice)
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Luyện tập {prompts.length} đề viết Part 9 từ tài liệu gốc, đếm từ trực tiếp, nhận xét 6
          tiêu chí và cho phép bạn tự điều chỉnh nhận xét AI.
        </p>
      </div>

      <WritingClient prompts={prompts} />
    </div>
  );
}
