import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: lessonId } = await context.params;
    const updated = await prisma.$transaction(async (tx) => {
      await tx.lessonContent.updateMany({
        where: { lessonId },
        data: { contentOrigin: "VERIFIED_CONTENT" },
      });
      return tx.lesson.update({
        where: { id: lessonId },
        data: { contentOrigin: "VERIFIED_CONTENT" },
      });
    });
    return NextResponse.json({ lesson: updated });
  } catch (err) {
    console.error("POST /api/lessons/[id]/verify error:", err);
    return NextResponse.json(
      { error: "Không thể xác nhận nội dung bài học." },
      { status: 500 }
    );
  }
}
