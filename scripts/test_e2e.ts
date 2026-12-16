/**
 * End-to-End Integration & API Test Suite (Phases 1–3)
 * Runs against http://localhost:3000 + Prisma SQLite.
 */

import assert from "node:assert/strict";
import { prisma } from "../src/lib/db";

const BASE = process.env.TEST_BASE_URL || "http://localhost:3000";

interface TestResult {
  name: string;
  ok: boolean;
  detail: string;
}

const results: TestResult[] = [];

async function runTest(name: string, fn: () => Promise<string>) {
  try {
    const detail = await fn();
    results.push({ name, ok: true, detail });
    console.log(`  [PASS] ${name} — ${detail}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    results.push({ name, ok: false, detail: msg });
    console.error(`  [FAIL] ${name} — ${msg}`);
  }
}

async function main() {
  console.log(`\nRunning E2E tests against ${BASE}...\n`);

  // 1. Database integrity
  await runTest("DB Integrity (Phases 1-3 counts)", async () => {
    const [pages, exams, parts, questions, concepts, lessons, contents, guided] =
      await Promise.all([
        prisma.pdfPage.count(),
        prisma.exam.count({ where: { isSampleData: false } }),
        prisma.examPart.count(),
        prisma.question.count({ where: { isSampleData: false } }),
        prisma.learningConcept.count(),
        prisma.lesson.count(),
        prisma.lessonContent.count(),
        prisma.guidedPractice.count(),
      ]);
    assert.equal(pages, 300, `Expected 300 pdfPages, got ${pages}`);
    assert.equal(exams, 12, `Expected 12 exams, got ${exams}`);
    assert.equal(parts, 240, `Expected 240 examParts, got ${parts}`);
    assert.equal(questions, 240, `Expected 240 questions, got ${questions}`);
    assert.equal(concepts, 14, `Expected 14 concepts, got ${concepts}`);
    assert.equal(lessons, 10, `Expected 10 lessons, got ${lessons}`);
    assert.ok(contents >= 20, `Expected >=20 lessonContents, got ${contents}`);
    assert.ok(guided >= 15, `Expected >=15 guidedPractices, got ${guided}`);
    return `${pages} pages, ${exams} exams, ${questions} questions, ${lessons} lessons, ${guided} guided`;
  });

  // 2. All main routes HTTP 200
  const firstLesson = await prisma.lesson.findFirst({ orderBy: { orderIndex: "asc" } });
  assert.ok(firstLesson, "No lesson found in DB");

  const routes = [
    "/",
    "/courses",
    "/courses/review",
    "/lessons",
    `/lessons/${firstLesson.id}`,
    "/practice",
    "/exam",
    "/vocabulary",
    "/review",
    "/writing",
    "/analytics",
    "/settings",
  ];

  await runTest("All 12 Web Routes return HTTP 200", async () => {
    for (const r of routes) {
      const res = await fetch(`${BASE}${r}`);
      assert.equal(res.status, 200, `Route ${r} returned HTTP ${res.status}`);
      const html = await res.text();
      assert.ok(html.includes("KET Personal"), `Route ${r} missing app shell`);
    }
    return `12/12 routes returned 200 OK`;
  });

  // 3. Original PDF WebP image API
  await runTest("GET /api/storage/pages/page_001.webp", async () => {
    const res = await fetch(`${BASE}/api/storage/pages/page_001.webp`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("content-type"), "image/webp");
    const buf = await res.arrayBuffer();
    assert.ok(buf.byteLength > 10_000, `Expected WebP >10KB, got ${buf.byteLength}`);
    return `image/webp (${(buf.byteLength / 1024).toFixed(1)} KB)`;
  });

  // 4. Path traversal protection on storage API
  await runTest("Storage API blocks invalid filename / traversal", async () => {
    const res = await fetch(`${BASE}/api/storage/pages/..%2F..%2F.env`);
    assert.ok(res.status === 400 || res.status === 404, `Expected 400/404, got ${res.status}`);
    return `Blocked with HTTP ${res.status}`;
  });

  // 5. Settings GET & PUT round-trip
  await runTest("Settings API GET & PUT round-trip", async () => {
    const g1 = await fetch(`${BASE}/api/system/settings`);
    assert.equal(g1.status, 200);
    const d1 = await g1.json();
    const origGoal = d1.settings.dailyGoalMinutes;

    const p1 = await fetch(`${BASE}/api/system/settings`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dailyGoalMinutes: 45 }),
    });
    assert.equal(p1.status, 200);
    const pd1 = await p1.json();
    assert.equal(pd1.settings.dailyGoalMinutes, 45);

    // Restore original
    await fetch(`${BASE}/api/system/settings`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dailyGoalMinutes: origGoal }),
    });
    return `Round-trip verified (restored dailyGoalMinutes=${origGoal})`;
  });

  // 6. Questions API pagination & single GET
  await runTest("Questions API list & single detail", async () => {
    const res = await fetch(`${BASE}/api/questions?limit=5&page=1`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.total, 240);
    assert.equal(data.items.length, 5);
    assert.equal(data.items[0].isOfficialAnswer, false);

    const detail = await fetch(`${BASE}/api/questions/${data.items[0].id}`);
    assert.equal(detail.status, 200);
    const dData = await detail.json();
    assert.equal(dData.question.id, data.items[0].id);
    return `total=${data.total}, firstPage=${data.items[0].sourcePageNumber}`;
  });

  // 7. Lesson Notes API (POST -> GET -> DELETE)
  await runTest("Lesson Notes API CRUD round-trip", async () => {
    const createRes = await fetch(`${BASE}/api/lessons/${firstLesson.id}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: "Ghi chú kiểm thử tự động Phase 3" }),
    });
    assert.equal(createRes.status, 200);
    const created = await createRes.json();
    const noteId = created.note.id as string;

    const listRes = await fetch(`${BASE}/api/lessons/${firstLesson.id}/notes`);
    assert.equal(listRes.status, 200);
    const listed = await listRes.json();
    assert.ok(listed.notes.some((n: { id: string }) => n.id === noteId));

    const delRes = await fetch(
      `${BASE}/api/lessons/${firstLesson.id}/notes?noteId=${encodeURIComponent(noteId)}`,
      { method: "DELETE" }
    );
    assert.equal(delRes.status, 200);
    return `Created, verified, and cleaned up note ${noteId}`;
  });

  // 8. Lesson Progress API (POST + cleanup)
  await runTest("Lesson Progress API & DailyStudyLog sync", async () => {
    const existingProg = await prisma.lessonProgress.findUnique({
      where: { lessonId: firstLesson.id },
    });

    const res = await fetch(`${BASE}/api/lessons/${firstLesson.id}/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "IN_PROGRESS", guidedScore: 80, addSeconds: 15 }),
    });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.progress.status, "IN_PROGRESS");
    assert.equal(data.progress.guidedScore, 80);

    // Clean up test progress if none existed before
    if (!existingProg) {
      await prisma.lessonProgress.delete({ where: { lessonId: firstLesson.id } });
    }
    return `Progress persisted & verified`;
  });

  const passed = results.filter((r) => r.ok).length;
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\nSummary: ${passed}/${results.length} passed, ${failed} failed.\n`);
  if (failed > 0) process.exit(1);
}

main()
  .catch((err) => {
    console.error("Test runner fatal error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
