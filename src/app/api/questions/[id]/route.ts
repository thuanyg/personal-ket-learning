import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { QUESTION_TYPES } from "@/types/domain";

const updateQuestionSchema = z.object({
  promptEn: z.string().min(1).optional(),
  promptViHint: z.string().nullable().optional(),
  questionType: z.enum(QUESTION_TYPES).optional(),
  gradingMethod: z.enum(["AUTO", "HYBRID", "AI_EVAL"]).optional(),
  explanationVi: z.string().nullable().optional(),
  reviewStatus: z.enum(["NEEDS_REVIEW", "APPROVED", "REJECTED"]).optional(),
  isOfficialAnswer: z.boolean().optional(),
  contentOrigin: z.enum(["SOURCE_CONTENT", "AI_SUPPLEMENT", "VERIFIED_CONTENT"]).optional(),
  correctAnswerText: z.string().optional(),
  options: z
    .array(
      z.object({
        label: z.string().min(1).max(10),
        contentEn: z.string().min(1),
      })
    )
    .optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const question = await prisma.question.findUnique({
      where: { id },
      include: {
        examPart: { include: { exam: true } },
        pdfPage: true,
        options: { orderBy: { orderIndex: "asc" } },
        correctAnswers: true,
        concepts: { include: { concept: true } },
      },
    });
    if (!question) {
      return NextResponse.json({ error: "Không tìm thấy câu hỏi." }, { status: 404 });
    }
    return NextResponse.json({ question });
  } catch (err) {
    console.error("GET /api/questions/[id] error:", err);
    return NextResponse.json({ error: "Lỗi tải chi tiết câu hỏi." }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = updateQuestionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dữ liệu cập nhật không hợp lệ.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { correctAnswerText, options, ...fields } = parsed.data;

    const updated = await prisma.$transaction(async (tx) => {
      if (options !== undefined) {
        await tx.answerOption.deleteMany({ where: { questionId: id } });
        if (options.length > 0) {
          await tx.answerOption.createMany({
            data: options.map((opt, idx) => ({
              questionId: id,
              label: opt.label,
              contentEn: opt.contentEn,
              orderIndex: idx,
            })),
          });
        }
      }

      if (correctAnswerText !== undefined) {
        await tx.correctAnswer.deleteMany({ where: { questionId: id } });
        const trimmed = correctAnswerText.trim();
        if (trimmed.length > 0) {
          await tx.correctAnswer.create({
            data: {
              questionId: id,
              answerText: trimmed,
              isOfficial: fields.isOfficialAnswer ?? false,
              sourceNote: "Người học xác nhận qua màn hình kiểm duyệt",
            },
          });
        }
      }

      return tx.question.update({
        where: { id },
        data: {
          ...fields,
          ...(fields.reviewStatus === "APPROVED" ? { contentOrigin: "VERIFIED_CONTENT" } : {}),
        },
        include: {
          examPart: { include: { exam: { select: { id: true, title: true } } } },
          options: { orderBy: { orderIndex: "asc" } },
          correctAnswers: true,
          concepts: { include: { concept: true } },
        },
      });
    });

    return NextResponse.json({ question: updated });
  } catch (err) {
    console.error("PATCH /api/questions/[id] error:", err);
    return NextResponse.json({ error: "Không thể cập nhật câu hỏi." }, { status: 500 });
  }
}
