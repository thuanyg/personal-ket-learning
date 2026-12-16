import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const createAttemptSchema = z.object({
  mode: z.enum(["PRACTICE", "EXAM", "SMART_REVIEW"]),
  examId: z.string().optional(),
  resumeIfInProgress: z.boolean().optional().default(true),
});

export async function GET() {
  try {
    const attempts = await prisma.quizAttempt.findMany({
      orderBy: { startedAt: "desc" },
      take: 30,
      include: {
        exam: { select: { id: true, title: true } },
        _count: { select: { userAnswers: true } },
      },
    });
    return NextResponse.json({ attempts });
  } catch (err) {
    console.error("GET /api/attempts error:", err);
    return NextResponse.json({ error: "Không thể tải lịch sử làm bài." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createAttemptSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dữ liệu tạo phiên làm bài không hợp lệ." }, { status: 400 });
    }

    if (parsed.data.resumeIfInProgress) {
      const existing = await prisma.quizAttempt.findFirst({
        where: {
          mode: parsed.data.mode,
          examId: parsed.data.examId ?? null,
          status: "IN_PROGRESS",
        },
        orderBy: { updatedAt: "desc" },
        include: { userAnswers: true },
      });
      if (existing) {
        return NextResponse.json({ attempt: existing, resumed: true });
      }
    }

    const attempt = await prisma.quizAttempt.create({
      data: {
        mode: parsed.data.mode,
        examId: parsed.data.examId ?? null,
        status: "IN_PROGRESS",
      },
      include: { userAnswers: true },
    });

    return NextResponse.json({ attempt, resumed: false });
  } catch (err) {
    console.error("POST /api/attempts error:", err);
    return NextResponse.json({ error: "Không thể khởi tạo phiên làm bài." }, { status: 500 });
  }
}
