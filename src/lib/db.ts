import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * On Vercel Serverless, the deployment filesystem is read-only except /tmp.
 * If running on Vercel with SQLite, copy the bundled prisma/ket.db to /tmp/ket.db
 * once per cold start so reads AND writes (attempts, progress, notes) work cleanly.
 */
function resolveRuntimeDatabaseUrl(): string | undefined {
  if (process.env.VERCEL === "1" && (!process.env.DATABASE_URL || process.env.DATABASE_URL.startsWith("file:"))) {
    const tmpDb = "/tmp/ket.db";
    if (!fs.existsSync(tmpDb)) {
      const candidates = [
        path.join(process.cwd(), "prisma", "ket.db"),
        path.join(process.cwd(), "prisma", "dev.db"),
      ];
      const source = candidates.find((p) => fs.existsSync(p));
      if (source) {
        fs.copyFileSync(source, tmpDb);
      }
    }
    return `file:${tmpDb}`;
  }
  return process.env.DATABASE_URL;
}

const runtimeUrl = resolveRuntimeDatabaseUrl();

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    ...(runtimeUrl ? { datasources: { db: { url: runtimeUrl } } } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
