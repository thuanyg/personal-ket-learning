import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const examId = searchParams.get("examId") || undefined;
    const reviewStatus = searchParams.get("reviewStatus") || undefined;
    const questionType = searchParams.get("questionType") || undefined;
    const search = searchParams.get("search")?.trim() || undefined;
    const page = Math.max(1, Number(searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || "50")));

    const where = {
      isSampleData: false,
      ...(reviewStatus ? { reviewStatus } : {}),
      ...(questionType ? { questionType } : {}),
      ...(examId ? { examPart: { examId } } : {}),
      ...(search
        ? {
            OR: [
              { promptEn: { contains: search } },
              { questionNumber: { contains: search } },
            ],
          }
        : {}),
    };

    const [total, items] = await Promise.all([
      prisma.question.count({ where }),
      prisma.question.findMany({
        where,
        orderBy: [
          { examPart: { orderIndex: "asc" } },
          { orderIndex: "asc" },
          { sourcePageNumber: "asc" },
        ],
        skip: (page - 1) * limit,
        take: limit,
        include: {
          examPart: {
            include: { exam: { select: { id: true, title: true } } },
          },
          options: { orderBy: { orderIndex: "asc" } },
          correctAnswers: true,
          concepts: { include: { concept: true } },
        },
      }),
    ]);

    return NextResponse.json({
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      items,
    });
  } catch (err) {
    console.error("GET /api/questions error:", err);
    return NextResponse.json(
      { error: "Không thể tải danh sách câu hỏi." },
      { status: 500 }
    );
  }
}
