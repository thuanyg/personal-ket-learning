import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { resolveStoragePath } from "@/lib/storage";

export async function GET(
  _request: Request,
  context: { params: Promise<{ fileName: string }> }
) {
  try {
    const { fileName } = await context.params;
    if (!/^[a-zA-Z0-9._-]+\.(webp|png|jpg|jpeg)$/i.test(fileName)) {
      return NextResponse.json({ error: "Tên tệp ảnh không hợp lệ." }, { status: 400 });
    }

    const publicPath = path.join(process.cwd(), "public", "pages", fileName);
    const fullPath = fs.existsSync(publicPath)
      ? publicPath
      : resolveStoragePath(`pages/${fileName}`);

    if (!fs.existsSync(fullPath)) {
      return NextResponse.json({ error: "Không tìm thấy ảnh trang PDF." }, { status: 404 });
    }

    const buffer = fs.readFileSync(fullPath);
    const ext = fileName.split(".").pop()?.toLowerCase();
    const contentType =
      ext === "webp"
        ? "image/webp"
        : ext === "png"
          ? "image/png"
          : "image/jpeg";

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("GET /api/storage/pages error:", err);
    return NextResponse.json({ error: "Lỗi đọc ảnh trang gốc." }, { status: 500 });
  }
}
