import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const progressSchema = z.object({
  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED"]),
  guidedScore: z.number().min(0).max(100).optional(),
  addSeconds: z.number().int().min(0).max(3600).optional().default(0),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: lessonId } = await context.params;
    const body = await request.json();
    const parsed = progressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dữ liệu tiến độ không hợp lệ." },
        { status: 400 }
      );
    }

    const existing = await prisma.lessonProgress.findUnique({
      where: { lessonId },
    });

    const newlyCompleted =
      parsed.data.status === "COMPLETED" && existing?.status !== "COMPLETED";

    const updated = await prisma.lessonProgress.upsert({
      where: { lessonId },
      update: {
        status: parsed.data.status,
        ...(parsed.data.guidedScore !== undefined
          ? { guidedScore: parsed.data.guidedScore }
          : {}),
        timeSpentSeconds: (existing?.timeSpentSeconds ?? 0) + parsed.data.addSeconds,
        completedAt:
          parsed.data.status === "COMPLETED"
            ? existing?.completedAt ?? new Date()
            : existing?.completedAt ?? null,
      },
      create: {
        lessonId,
        status: parsed.data.status,
        guidedScore: parsed.data.guidedScore ?? null,
        timeSpentSeconds: parsed.data.addSeconds,
        completedAt: parsed.data.status === "COMPLETED" ? new Date() : null,
      },
    });

    // Update DailyStudyLog for real Dashboard & Analytics metrics
    const today = new Date().toISOString().slice(0, 10);
    await prisma.dailyStudyLog.upsert({
      where: { studyDate: today },
      update: {
        studySeconds: { increment: parsed.data.addSeconds },
        lessonsCompleted: newlyCompleted ? { increment: 1 } : undefined,
      },
      create: {
        studyDate: today,
        studySeconds: parsed.data.addSeconds,
        lessonsCompleted: newlyCompleted ? 1 : 0,
      },
    });

    return NextResponse.json({ progress: updated });
  } catch (err) {
    console.error("POST /api/lessons/[id]/progress error:", err);
    return NextResponse.json(
      { error: "Không thể lưu tiến độ bài học." },
      { status: 500 }
    );
  }
}
