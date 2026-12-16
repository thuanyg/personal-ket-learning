import { NextResponse } from "next/server";
import { z } from "zod";
import { restoreSqliteBackup, listBackups } from "@/lib/backup";

const restoreSchema = z.object({
  fileName: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = restoreSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Thiếu tên file backup cần khôi phục." }, { status: 400 });
    }

    const result = await restoreSqliteBackup(parsed.data.fileName);
    return NextResponse.json({
      message: `Đã khôi phục dữ liệu từ ${parsed.data.fileName}. Bản dự phòng an toàn trước khi khôi phục: ${result.safetyBackup}`,
      safetyBackup: result.safetyBackup,
      backups: listBackups(),
    });
  } catch (err) {
    console.error("POST /api/system/restore error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Không thể khôi phục cơ sở dữ liệu." },
      { status: 500 }
    );
  }
}
