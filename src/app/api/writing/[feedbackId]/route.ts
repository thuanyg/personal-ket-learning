import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const adjustSchema = z.object({
  userAdjustedNotes: z.string().max(4000),
  isUserReviewed: z.boolean().optional().default(true),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ feedbackId: string }> }
) {
  try {
    const { feedbackId } = await context.params;
    const body = await request.json();
    const parsed = adjustSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Ghi chú điều chỉnh không hợp lệ." }, { status: 400 });
    }

    const updated = await prisma.aiFeedback.update({
      where: { id: feedbackId },
      data: {
        userAdjustedNotes: parsed.data.userAdjustedNotes,
        isUserReviewed: parsed.data.isUserReviewed,
      },
    });
    return NextResponse.json({ feedback: updated });
  } catch (err) {
    console.error("PATCH /api/writing/[feedbackId] error:", err);
    return NextResponse.json({ error: "Không thể lưu điều chỉnh nhận xét." }, { status: 500 });
  }
}
