import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const noteSchema = z.object({
  content: z.string().trim().min(1).max(4000),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: lessonId } = await context.params;
    const notes = await prisma.personalNote.findMany({
      where: { lessonId },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ notes });
  } catch (err) {
    console.error("GET /api/lessons/[id]/notes error:", err);
    return NextResponse.json({ error: "Không thể tải ghi chú." }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id: lessonId } = await context.params;
    const body = await request.json();
    const parsed = noteSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Nội dung ghi chú không được trống." }, { status: 400 });
    }

    const note = await prisma.personalNote.create({
      data: {
        lessonId,
        content: parsed.data.content,
      },
    });
    return NextResponse.json({ note });
  } catch (err) {
    console.error("POST /api/lessons/[id]/notes error:", err);
    return NextResponse.json({ error: "Không thể lưu ghi chú." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const noteId = searchParams.get("noteId");
    if (!noteId) {
      return NextResponse.json({ error: "Thiếu noteId." }, { status: 400 });
    }
    await prisma.personalNote.delete({ where: { id: noteId } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/lessons/[id]/notes error:", err);
    return NextResponse.json({ error: "Không thể xóa ghi chú." }, { status: 500 });
  }
}
