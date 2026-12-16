import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ExamRunnerClient } from "@/components/exam/ExamRunnerClient";

export const dynamic = "force-dynamic";

export default async function ExamTakePage({
  params,
}: {
  params: Promise<{ examId: string }>;
}) {
  const { examId } = await params;

  const exam = await prisma.exam.findUnique({
    where: { id: examId },
    include: {
      parts: {
        orderBy: { orderIndex: "asc" },
        include: {
          questions: {
            orderBy: { orderIndex: "asc" },
            include: {
              options: { orderBy: { orderIndex: "asc" } },
            },
          },
        },
      },
    },
  });

  if (!exam) notFound();

  const questions = exam.parts.flatMap((p) =>
    p.questions.map((q) => ({
      ...q,
      examPart: {
        title: p.title,
        passageText: p.passageText,
        audioPath: p.audioPath,
      },
    }))
  );

  return (
    <ExamRunnerClient
      exam={{
        id: exam.id,
        title: exam.title,
        timeLimitMinutes: exam.timeLimitMinutes,
      }}
      questions={questions}
    />
  );
}
