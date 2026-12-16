import fs from "fs";
import path from "path";
import { getStorageRoot } from "./env";

export const STORAGE_SUBDIRS = {
  pages: "pages",
  ocr: "ocr",
  audio: "audio",
  backups: "backups",
  pdfs: "pdfs",
} as const;

export type StorageSubdir = keyof typeof STORAGE_SUBDIRS;

export function ensureStorageDirs(): Record<StorageSubdir, string> {
  const root = getStorageRoot();
  const result = {} as Record<StorageSubdir, string>;
  for (const key of Object.keys(STORAGE_SUBDIRS) as StorageSubdir[]) {
    const dir = path.join(root, STORAGE_SUBDIRS[key]);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    result[key] = dir;
  }
  return result;
}

/**
 * Resolve a path safely inside STORAGE_ROOT (blocks path traversal).
 */
export function resolveStoragePath(relativePath: string): string {
  const root = path.resolve(getStorageRoot());
  const cleaned = relativePath.replace(/^storage[\\/]/i, "");
  const resolved = path.resolve(root, cleaned);
  if (!resolved.startsWith(root)) {
    throw new Error("Đường dẫn lưu trữ không hợp lệ.");
  }
  return resolved;
}

export function getStorageStats() {
  const dirs = ensureStorageDirs();
  const countFiles = (dir: string, ext?: string) => {
    if (!fs.existsSync(dir)) return 0;
    return fs.readdirSync(dir).filter((f) => (ext ? f.endsWith(ext) : true)).length;
  };
  const ocrPagesDir = path.join(dirs.ocr, "pages");
  return {
    storageRoot: getStorageRoot(),
    pageImagesCount: countFiles(dirs.pages, ".webp"),
    ocrJsonCount: countFiles(ocrPagesDir, ".json"),
    audioFilesCount: countFiles(dirs.audio),
    backupsCount: countFiles(dirs.backups, ".db"),
  };
}
