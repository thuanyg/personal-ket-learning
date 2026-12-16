import fs from "fs";
import path from "path";
import { prisma } from "./db";
import { getEnv } from "./env";
import { ensureStorageDirs } from "./storage";

export interface BackupEntry {
  fileName: string;
  sizeBytes: number;
  createdAt: string;
}

function getSqliteDbPath(): string {
  const { DATABASE_URL } = getEnv();
  if (!DATABASE_URL.startsWith("file:")) {
    throw new Error("Backup SQLite chỉ áp dụng cho DATABASE_URL dạng file:.");
  }
  const raw = DATABASE_URL.replace(/^file:/, "");
  return path.isAbsolute(raw) ? raw : path.resolve(process.cwd(), "prisma", raw);
}

export function listBackups(): BackupEntry[] {
  const { backups } = ensureStorageDirs();
  if (!fs.existsSync(backups)) return [];
  return fs
    .readdirSync(backups)
    .filter((f) => f.endsWith(".db"))
    .map((fileName) => {
      const stat = fs.statSync(path.join(backups, fileName));
      return {
        fileName,
        sizeBytes: stat.size,
        createdAt: stat.mtime.toISOString(),
      };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createSqliteBackup(prefix = "ket-backup"): Promise<BackupEntry> {
  const { backups } = ensureStorageDirs();
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const safePrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  const fileName = `${safePrefix}-${stamp}.db`;
  const targetPath = path.join(backups, fileName);

  // Use SQLite VACUUM INTO for a consistent hot backup without closing connections
  const escaped = targetPath.replace(/'/g, "''");
  await prisma.$executeRawUnsafe(`VACUUM INTO '${escaped}'`);

  const stat = fs.statSync(targetPath);
  return {
    fileName,
    sizeBytes: stat.size,
    createdAt: stat.mtime.toISOString(),
  };
}

export async function restoreSqliteBackup(fileName: string): Promise<{ safetyBackup: string }> {
  if (!/^[a-zA-Z0-9._-]+\.db$/.test(fileName)) {
    throw new Error("Tên file backup không hợp lệ.");
  }
  const { backups } = ensureStorageDirs();
  const sourcePath = path.join(backups, fileName);
  if (!fs.existsSync(sourcePath)) {
    throw new Error("Không tìm thấy file backup đã chọn.");
  }

  // Always create a safety backup before overwriting current DB
  const safety = await createSqliteBackup("pre-restore-safety");
  const dbPath = getSqliteDbPath();

  await prisma.$disconnect();
  fs.copyFileSync(sourcePath, dbPath);
  await prisma.$connect();

  return { safetyBackup: safety.fileName };
}
