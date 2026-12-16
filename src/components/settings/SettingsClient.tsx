"use client";

import React, { useState } from "react";
import {
  Save,
  HardDrive,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatBytes } from "@/lib/utils";
import type { AppSettingsData } from "@/types/domain";
import type { BackupEntry } from "@/lib/backup";

interface Props {
  initialSettings: AppSettingsData;
  system: {
    hasOpenAiKey: boolean;
    envModel: string;
    databaseMode: string;
    storage: {
      storageRoot: string;
      pageImagesCount: number;
      ocrJsonCount: number;
      audioFilesCount: number;
      backupsCount: number;
    };
    backups: BackupEntry[];
  };
}

export function SettingsClient({ initialSettings, system }: Props) {
  const [settings, setSettings] = useState<AppSettingsData>(initialSettings);
  const [backups, setBackups] = useState<BackupEntry[]>(system.backups);
  const [saving, setSaving] = useState(false);
  const [backingUp, setBackingUp] = useState(false);
  const [restoringFile, setRestoringFile] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/system/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Lưu thất bại");
      setSettings(data.settings);
      setNotice({ type: "success", text: "Đã lưu cài đặt học tập thành công." });
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Lỗi lưu cài đặt.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleCreateBackup() {
    setBackingUp(true);
    setNotice(null);
    try {
      const res = await fetch("/api/system/backup", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể sao lưu");
      setBackups(data.backups);
      setNotice({ type: "success", text: data.message });
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Lỗi tạo bản sao lưu.",
      });
    } finally {
      setBackingUp(false);
    }
  }

  async function handleRestore(fileName: string) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn khôi phục cơ sở dữ liệu từ "${fileName}"?\nHệ thống sẽ tự động tạo 1 bản dự phòng an toàn cho dữ liệu hiện tại trước khi ghi đè.`
    );
    if (!confirmed) return;

    setRestoringFile(fileName);
    setNotice(null);
    try {
      const res = await fetch("/api/system/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Khôi phục thất bại");
      setBackups(data.backups);
      setNotice({ type: "success", text: data.message });
    } catch (err) {
      setNotice({
        type: "error",
        text: err instanceof Error ? err.message : "Lỗi khôi phục dữ liệu.",
      });
    } finally {
      setRestoringFile(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Cài đặt & Quản lý dữ liệu
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Tùy chỉnh mục tiêu học cá nhân, kiểm tra trạng thái lưu trữ cục bộ và sao lưu / khôi phục
          cơ sở dữ liệu SQLite.
        </p>
      </div>

      {notice && (
        <div
          className={`rounded-xl border p-4 text-sm flex items-start gap-2.5 ${
            notice.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-rose-200 bg-rose-50 text-rose-900"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Learning Preferences */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tùy chỉnh học tập cá nhân</CardTitle>
            <CardDescription>
              Các thiết lập này được lưu trong bảng <code>AppSetting</code> của SQLite.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Mục tiêu học mỗi ngày (phút)
                  </label>
                  <Input
                    type="number"
                    min={5}
                    max={300}
                    value={settings.dailyGoalMinutes}
                    onChange={(e) =>
                      setSettings({ ...settings, dailyGoalMinutes: Number(e.target.value) })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Mục tiêu số câu mỗi ngày
                  </label>
                  <Input
                    type="number"
                    min={1}
                    max={200}
                    value={settings.dailyGoalQuestions}
                    onChange={(e) =>
                      setSettings({ ...settings, dailyGoalQuestions: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Số lần đúng liên tiếp để thành thạo câu sai
                  </label>
                  <Input
                    type="number"
                    min={2}
                    max={10}
                    value={settings.masteryConsecutiveCorrect}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        masteryConsecutiveCorrect: Number(e.target.value),
                      })
                    }
                  />
                  <p className="text-xs text-slate-500">
                    Mặc định: 3 lần trả lời đúng liên tiếp mới xóa khỏi danh sách cần ôn.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Model OpenAI ưu tiên
                  </label>
                  <Input
                    type="text"
                    value={settings.openaiModel}
                    onChange={(e) => setSettings({ ...settings, openaiModel: e.target.value })}
                  />
                  <p className="text-xs text-slate-500">
                    Khuyến nghị: <code>gpt-4o-mini</code> để tiết kiệm chi phí API.
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.showVietnameseHints}
                  onChange={(e) =>
                    setSettings({ ...settings, showVietnameseHints: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-sm text-slate-700">
                  Hiển thị gợi ý tiếng Việt trong chế độ Luyện tập (Practice Mode)
                </span>
              </label>

              <div className="pt-2">
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Lưu cài đặt
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>Trạng thái hệ thống</CardTitle>
            <CardDescription>Cấu hình cục bộ qua biến môi trường</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Cơ sở dữ liệu</span>
              <Badge variant="default">{system.databaseMode}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">OpenAI API Key</span>
              {system.hasOpenAiKey ? (
                <Badge variant="default">
                  <Sparkles className="h-3 w-3" /> Đã cấu hình
                </Badge>
              ) : (
                <Badge variant="warning">Chưa cấu hình (Offline OK)</Badge>
              )}
            </div>
            <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
              <p className="font-semibold text-slate-700 flex items-center gap-1.5">
                <HardDrive className="h-3.5 w-3.5 text-emerald-600" /> Dữ liệu lưu cục bộ
              </p>
              <p>Ảnh trang PDF gốc: <strong>{system.storage.pageImagesCount}</strong> tệp WebP</p>
              <p>Kết quả OCR JSON: <strong>{system.storage.ocrJsonCount}</strong> trang</p>
              <p>Tệp Audio Listening: <strong>{system.storage.audioFilesCount}</strong> tệp</p>
              <p className="break-all text-slate-400 pt-1">{system.storage.storageRoot}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Backup & Restore */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <CardTitle>Sao lưu & Khôi phục dữ liệu (Backup & Restore)</CardTitle>
            <CardDescription>
              Tạo bản sao SQLite an toàn bằng lệnh <code>VACUUM INTO</code>, đảm bảo không mất lịch
              sử học tập.
            </CardDescription>
          </div>
          <Button onClick={handleCreateBackup} disabled={backingUp}>
            {backingUp ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            Tạo bản sao lưu ngay
          </Button>
        </CardHeader>
        <CardContent>
          {backups.length === 0 ? (
            <p className="text-sm text-slate-500 py-4 text-center">
              Chưa có bản sao lưu nào trong <code>storage/backups/</code>. Nhấn &ldquo;Tạo bản sao
              lưu ngay&rdquo; để sao lưu lần đầu.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 border border-slate-200/80 rounded-xl overflow-hidden">
              {backups.map((b) => (
                <div
                  key={b.fileName}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 bg-white hover:bg-slate-50/70"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800">{b.fileName}</p>
                    <p className="text-xs text-slate-500">
                      {formatBytes(b.sizeBytes)} ·{" "}
                      {new Date(b.createdAt).toLocaleString("vi-VN")}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={restoringFile === b.fileName}
                    onClick={() => handleRestore(b.fileName)}
                  >
                    {restoringFile === b.fileName ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <RotateCcw className="h-3.5 w-3.5" />
                    )}
                    Khôi phục
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
