import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { countWords, evaluateWriting } from "@/lib/grading/engine";

const submitWritingSchema = z.object({
  questionId: z.string().min(1),
  contentText: z.string().trim().min(5, "Bài viết cần ít nhất 5 ký tự."),
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const questionId = searchParams.get("questionId") || undefined;

    const submissions = await prisma.writingSubmission.findMany({
      where: questionId ? { questionId } : undefined,
      orderBy: { submittedAt: "desc" },
      take: 20,
      include: {
        feedbacks: { orderBy: { createdAt: "desc" } },
      },
    });
    return NextResponse.json({ submissions });
  } catch (err) {
    console.error("GET /api/writing error:", err);
    return NextResponse.json({ error: "Không thể tải lịch sử bài viết." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = submitWritingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Bài viết không hợp lệ." },
        { status: 400 }
      );
    }

    const question = await prisma.question.findUnique({
      where: { id: parsed.data.questionId },
    });
    if (!question) {
      return NextResponse.json({ error: "Không tìm thấy đề bài viết." }, { status: 404 });
    }

    const wordCount = countWords(parsed.data.contentText);
    const submission = await prisma.writingSubmission.create({
      data: {
        questionId: question.id,
        contentText: parsed.data.contentText,
        wordCount,
      },
    });

    const evalRes = await evaluateWriting({
      questionId: question.id,
      promptEn: question.promptEn,
      contentText: parsed.data.contentText,
      minWords: 25,
      maxWords: 35,
    });

    const feedback = await prisma.aiFeedback.create({
      data: {
        writingSubmissionId: submission.id,
        grammarScore: evalRes.evalData.grammarScore,
        vocabularyScore: evalRes.evalData.vocabularyScore,
        spellingScore: evalRes.evalData.spellingScore,
        sentenceStructureScore: evalRes.evalData.sentenceStructureScore,
        meaningScore: evalRes.evalData.meaningScore,
        taskCompletionScore: evalRes.evalData.taskCompletionScore,
        feedbackVi: evalRes.evalData.feedbackVi,
        correctedTextEn: evalRes.evalData.correctedTextEn,
        modelUsed: evalRes.modelUsed,
      },
    });

    const today = new Date().toISOString().slice(0, 10);
    await prisma.dailyStudyLog.upsert({
      where: { studyDate: today },
      update: { studySeconds: { increment: 180 }, questionsAnswered: { increment: 1 } },
      create: { studyDate: today, studySeconds: 180, questionsAnswered: 1 },
    });

    return NextResponse.json({
      submission: { ...submission, feedbacks: [feedback] },
      offline: evalRes.offline,
      fromCache: evalRes.fromCache,
    });
  } catch (err) {
    console.error("POST /api/writing error:", err);
    return NextResponse.json({ error: "Không thể chấm bài viết." }, { status: 500 });
  }
}
