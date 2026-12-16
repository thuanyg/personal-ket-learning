import { NextResponse } from "next/server";
import { createSqliteBackup, listBackups } from "@/lib/backup";

export async function GET() {
  try {
    return NextResponse.json({ backups: listBackups() });
  } catch (err) {
    console.error("GET /api/system/backup error:", err);
    return NextResponse.json({ error: "Không thể đọc danh sách backup." }, { status: 500 });
  }
}

export async function POST() {
  try {
    const entry = await createSqliteBackup();
    return NextResponse.json({
      message: "Đã tạo bản sao lưu cơ sở dữ liệu thành công.",
      backup: entry,
      backups: listBackups(),
    });
  } catch (err) {
    console.error("POST /api/system/backup error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Không thể tạo bản sao lưu." },
      { status: 500 }
    );
  }
}
