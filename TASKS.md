# TASKS — PERSONAL KET LEARNING SYSTEM

> Tài liệu này được cập nhật liên tục sau mỗi bước triển khai.

---

## PHASE 0 — PHÂN TÍCH VÀ LẬP KẾ HOẠCH
- [x] Kiểm tra workspace hiện tại và chuyển dự án sang `E:\Workspaces\personal-ket-learning`.
- [x] Khảo sát trực tiếp file `C:\Users\ThuanHT\Downloads\KET-đầy đủ.pdf` (105.5 MB, 300 trang: 153 trang ảnh scan + 147 trang text layer).
- [x] Tạo tài liệu `PRD.md`, `ARCHITECTURE.md`, `DATABASE_SCHEMA.md`, `IMPLEMENTATION_PLAN.md`, `TASKS.md`.
- [x] Cập nhật bỏ web PDF Import Engine & Python FastAPI server theo yêu cầu người dùng.

---

## PHASE 1 — FOUNDATION
- [x] Khởi tạo dự án Next.js 15 (App Router, TypeScript, Tailwind CSS v4) tại `E:\Workspaces\personal-ket-learning`.
- [x] Xây dựng Design System (`Button`, `Card`, `Badge`, `Input`, `Progress`, font `Be Vietnam Pro` tiếng Việt).
- [x] Xây dựng Navigation chính (`AppShell`: Sidebar desktop + Drawer mobile) cho toàn bộ 10 mục điều hướng.
- [x] Thiết lập Prisma ORM v6 + SQLite (`schema.prisma` đầy đủ 27 bảng chuẩn hóa + migration `init`).
- [x] Cấu hình Local Storage (`storage/` paths qua `.env`, API phục vụ ảnh trang PDF gốc `/api/storage/pages/[fileName]`).
- [x] Xây dựng màn hình **Settings** (`/settings`) + API đọc/lưu `AppSetting`, kiểm tra kết nối OpenAI/Local Storage, **Backup (`VACUUM INTO`) & Restore an toàn**.
- [x] Xây dựng **Dashboard** (`/`) lấy 100% số liệu thực tế từ SQLite (không số liệu giả).
- [x] Kiểm thử Phase 1 (`tsc --noEmit`, `next build` 14/14 routes, Prisma migration `init`, smoke test Settings + `VACUUM INTO` Backup + 300 OCR/WebP storage).

---

## PHASE 2 — DỮ LIỆU OCR & IMPORT VÀO DATABASE (ĐÃ ĐƠN GIẢN HÓA THEO YÊU CẦU)
> Ghi chú: Không xây dựng web UI PDF Import Engine & Python FastAPI server. Agent chạy OCR cục bộ trực tiếp bằng `scripts/ocr_ket_pdf.py` (PyMuPDF + RapidOCR), lưu ảnh trang gốc + JSON/Markdown OCR, rồi chuẩn hóa và nạp trực tiếp vào SQLite.

- [x] Chạy OCR toàn bộ 300 trang `KET-đầy đủ.pdf` (lưu ảnh WebP gốc + JSON từng trang + `full_ocr_text.md`). — **Hoàn tất 300/300 trang, 0 lỗi, độ tin cậy TB 96.17%**.
- [x] Phân tích cấu trúc mục lục thực tế của 300 trang (từ vựng, ngữ pháp, các bộ đề Reading/Writing/Listening, đáp án). — **Đã ánh xạ đầy đủ Reading & Writing Parts 1–9 (trang 1–212) và Listening Parts 1–3 (trang 213–300)**.
- [x] Chuyển hóa dữ liệu OCR sang dữ liệu chuẩn hóa (`scripts/import_ocr_to_db.ts`): nạp **300 `PdfPage`**, **14 `LearningConcept`**, **1 `Course`**, **12 `Exam` (theo Part)**, **240 `ExamPart`**, **240 `Question`** (giữ nguyên `NEEDS_REVIEW`, không tự bịa đáp án, gắn đầy đủ ảnh gốc & concept).
- [x] Xây dựng trang **Khóa học & Bộ đề KET** (`/courses`), API `/api/questions` & `/api/questions/[id]`, và màn hình **Kiểm duyệt 2 cột kèm ảnh trang PDF gốc** (`/courses/review`).

---

## PHASE 3 — LEARNING ENGINE
- [x] Xây dựng cấu trúc `Course → LearningUnit → LearningModule → Lesson` và nạp 10 bài học nền tảng A2 KET (`scripts/seed_ket_lessons.ts`: 10 Modules, 10 Lessons, 23 khối Theory/Example/Tip/Common Mistake, 18 Guided Practices).
- [x] Xây dựng màn hình **Danh sách Kiến thức & Bài học** (`/lessons`) và liên kết trực tiếp từ `/courses` ("Học lý thuyết trước").
- [x] Xây dựng màn hình **Chi tiết bài học** (`/lessons/[lessonId]`): Theory Markdown, Ví dụ tiếng Anh giữ nguyên kèm giải thích tiếng Việt, gắn nhãn nguồn rõ ràng (`OriginBadge`: `SOURCE_CONTENT` / `AI_SUPPLEMENT` / `VERIFIED_CONTENT`), nút xác nhận `VERIFIED_CONTENT`, và Ghi chú cá nhân (`PersonalNote`).
- [x] Xây dựng **Luyện tập có hướng dẫn** (Guided Practice) ngay trong bài học: gợi ý tiếng Việt, kiểm tra đáp án & giải thích tức thì, tự động lưu điểm `guidedScore`.
- [x] Kết nối Concept Graph (quan hệ M-N `LessonConcept` ↔ `QuestionConcept`) hiển thị trực tiếp các câu hỏi gốc từ `KET-đầy đủ.pdf` liên quan đến từng bài học.
- [x] Theo dõi tiến độ `LessonProgress` và đồng bộ thời gian học thật vào `DailyStudyLog` cho Dashboard.
- [x] Kiểm thử Phase 3 (`tsc --noEmit`, `next build`, kiểm tra DB) & báo cáo.

---

## PHASE 4 — QUIZ & EXAM ENGINE
- [x] Xây dựng 11 Question Renderer components (`QuestionInputRenderer.tsx`): `MULTIPLE_CHOICE`, `TRUE_FALSE`, `FILL_IN_THE_BLANK`, `MATCHING`, `SENTENCE_REORDERING`, `SENTENCE_TRANSFORMATION`, `SHORT_ANSWER`, `READING_COMPREHENSION`, `LISTENING_COMPREHENSION`, `WRITING`, `FREE_TEXT`.
- [x] Xây dựng AI Service Wrapper (`src/lib/ai/client.ts` có `AiCache` SHA-256 + offline fallback) và Grading Engine 3 chế độ (`src/lib/grading/engine.ts`: Tự động, Kết hợp, AI 6 tiêu chí Writing) + `mistake-tracker.ts`.
- [x] Xây dựng **Practice Mode** (`/practice`): kiểm tra ngay, giải thích, gợi ý, xem ảnh trang PDF gốc, auto-save, Previous/Next/Bỏ qua, bookmark, điều hướng bàn phím (`Alt+←/→`).
- [x] Xây dựng **Exam Mode** (`/exam`, `/exam/[examId]`): đồng hồ đếm ngược, bảng câu hỏi, ẩn đáp án cho đến khi nộp, khôi phục bài làm dở.
- [x] Xây dựng màn hình **Kết quả bài thi** (`/exam/results/[attemptId]`).
- [x] Xây dựng module **Luyện viết** (`/writing`): 16 đề thật Part 9, đếm từ, chấm AI 6 tiêu chí (ghi rõ điểm tham khảo), cho phép người học tự chỉnh sửa nhận xét AI.
- [x] Kiểm thử Phase 4 (`tsc --noEmit`, `next build`, 10/10 E2E tests) & báo cáo.

---

## PHASE 5 — PERSONAL LEARNING FEATURES
- [ ] Xây dựng module **Vocabulary** (`/vocabulary`): thêm từ từ bài học/câu hỏi/thủ công, Flashcards + SRS (1, 3, 7, 14, 30 ngày).
- [ ] Xây dựng module **Smart Review** (`/review`): tự động gom câu sai, lọc đa chiều, cơ chế thành thạo nhiều lần đúng liên tiếp, liên kết bài học cần ôn.
- [ ] Xây dựng **Personal AI Tutor** (Drawer ngữ cảnh + `AiCache` + fallback offline).
- [ ] Xây dựng **Learning Analytics** (`/analytics`): 6 biểu đồ dữ liệu thực + gợi ý hành động cá nhân hóa.
- [ ] Hoàn thiện **Dashboard** (`/`) với dữ liệu thực tế đầy đủ & Daily Learning Goals.
- [ ] Kiểm thử Phase 5 & báo cáo.

---

## PHASE 6 — TESTING VÀ TỐI ƯU
- [ ] Kiểm thử hiệu năng xử lý PDF 105.5 MB (300 trang), độ chính xác OCR và cơ chế Resume/Retry.
- [ ] Kiểm thử toàn vẹn dữ liệu, chấm điểm đủ 11 dạng câu hỏi, đánh giá Writing.
- [ ] Kiểm thử khôi phục bài làm dở sau khi tắt/mở ứng dụng và kiểm thử chế độ Offline (không có AI API).
- [ ] Kiểm thử Backup & Restore database.
- [ ] Kiểm thử Responsive UI (Desktop & Mobile) và tối ưu trải nghiệm người học.
- [ ] Báo cáo nghiệm thu hoàn tất dự án.
