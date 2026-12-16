import { NextResponse } from "next/server";
import { getAppSettings, saveAppSettings, appSettingsSchema } from "@/lib/settings";
import { getEnv, hasOpenAiKey } from "@/lib/env";
import { getStorageStats } from "@/lib/storage";
import { listBackups } from "@/lib/backup";

export async function GET() {
  try {
    const settings = await getAppSettings();
    const env = getEnv();
    const storage = getStorageStats();
    const backups = listBackups();

    return NextResponse.json({
      settings,
      system: {
        hasOpenAiKey: hasOpenAiKey(),
        envModel: env.OPENAI_MODEL,
        databaseMode: env.DATABASE_URL.startsWith("file:") ? "SQLite (Local)" : "PostgreSQL",
        storage,
        backups,
      },
    });
  } catch (err) {
    console.error("GET /api/system/settings error:", err);
    return NextResponse.json(
      { error: "Không thể tải cài đặt hệ thống." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const parsed = appSettingsSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dữ liệu cài đặt không hợp lệ.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await saveAppSettings(parsed.data);
    return NextResponse.json({ settings: updated });
  } catch (err) {
    console.error("PUT /api/system/settings error:", err);
    return NextResponse.json(
      { error: "Không thể lưu cài đặt hệ thống." },
      { status: 500 }
    );
  }
}
