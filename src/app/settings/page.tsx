import { getAppSettings } from "@/lib/settings";
import { getEnv, hasOpenAiKey } from "@/lib/env";
import { getStorageStats } from "@/lib/storage";
import { listBackups } from "@/lib/backup";
import { SettingsClient } from "@/components/settings/SettingsClient";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await getAppSettings();
  const env = getEnv();
  const storage = getStorageStats();
  const backups = listBackups();

  return (
    <SettingsClient
      initialSettings={settings}
      system={{
        hasOpenAiKey: hasOpenAiKey(),
        envModel: env.OPENAI_MODEL,
        databaseMode: env.DATABASE_URL.startsWith("file:") ? "SQLite (Local)" : "PostgreSQL",
        storage,
        backups,
      }}
    />
  );
}
