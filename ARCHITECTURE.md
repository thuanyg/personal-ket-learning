# ARCHITECTURE — PERSONAL KET LEARNING SYSTEM

## 1. Tổng quan Kiến trúc Hệ thống

Hệ thống được thiết kế theo mô hình **Modular Monolith (Next.js App Router) + SQLite/Prisma**, cực kỳ gọn nhẹ cho 1 người dùng chạy local trên Windows. Việc OCR file `KET-đầy đủ.pdf` được thực hiện trực tiếp bằng **script Python cục bộ chạy một lần** (`scripts/ocr_ket_pdf.py` dùng PyMuPDF + RapidOCR), không cần xây dựng web UI PDF Import Engine hay chạy thêm FastAPI server song song.

```mermaid
flowchart TB
    User["Người học (Trình duyệt Desktop / Mobile)"]

    subgraph WebApp["Next.js App (TypeScript + Tailwind + shadcn/ui)"]
        UI["UI Modules (10 Modules, Tiếng Việt)"]
        API["Next.js Route Handlers & Server Actions"]
        Core["Domain Services (Grading, Learning, SRS, Smart Review, Analytics)"]
        AIClient["AI Service Layer (OpenAI Structured JSON + AiCache + Offline Fallback)"]
    end

    subgraph DataLayer["Lưu trữ Cục bộ (Configurable Paths)"]
        DB[("SQLite DB via Prisma ORM\n(Migration-ready cho PostgreSQL)")]
        FS["Local Filesystem\n(/storage/pdfs, /storage/pages, /storage/audio, /storage/backups)"]
    end

    subgraph PyWorker["Python PDF/OCR Processing Service (FastAPI / CLI Worker)"]
        Inspect["PDF Inspector (PyMuPDF)"]
        Render["Page Renderer (PNG theo batch)"]
        OCR["OCR Engine (PaddleOCR + Fallback)"]
        JobMgr["Batch & Resume State Sync"]
    end

    OpenAI["OpenAI API (Structured Output / Tutor / Writing Eval)"]

    User <--> UI
    UI <--> API
    API <--> Core
    Core <--> DB
    Core <--> FS
    Core <--> AIClient
    AIClient <--> DB
    AIClient -. "Khi có mạng & API Key" .-> OpenAI
    API <--> PyWorker
    PyWorker <--> FS
    PyWorker <--> DB
```

---

## 2. Stack Công nghệ & Lý do Lựa chọn

| Lớp | Công nghệ | Lý do |
|---|---|---|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Lucide Icons, Recharts | UI hiện đại chuẩn EdTech, tốc độ cao, component module hóa, biểu đồ trực quan |
| **Backend Web** | Next.js API Route Handlers + Zod validation | Gọn nhẹ, dùng chung TypeScript types với Frontend, không cần thêm server Node riêng |
| **Database** | SQLite (dev/local) + Prisma ORM | Không cần cài DB server khi chạy local, 1 file DB dễ backup/restore; đổi `provider` sang PostgreSQL dễ dàng |
| **PDF & OCR Worker** | Python 3.12 + PyMuPDF (`pymupdf`) + PaddleOCR (hoặc RapidOCR/ONNX nhẹ cho CPU Windows) + FastAPI | PyMuPDF đọc PDF 100MB cực nhanh; chạy tách tiến trình để không block Node.js |
| **AI Service** | OpenAI SDK (`openai`) với Structured Outputs (JSON Schema / Zod) | Trích xuất cấu trúc câu hỏi chính xác, chấm bài viết và làm AI Tutor |
| **Storage** | Local Filesystem (cấu hình qua `STORAGE_ROOT` trong `.env`) | Lưu PDF gốc, ảnh trang PNG/WebP, audio, bản backup SQLite |

> **Lưu ý tối ưu cho Windows CPU**: PaddleOCR bản đầy đủ (`paddlepaddle`) khá nặng (~1-2GB). Ta sẽ hỗ trợ kiến trúc OCR dạng **Adapter** (`OcrEngine` interface) trong Python Worker: mặc định dùng `PaddleOCR` (hoặc `rapidocr-onnxruntime` — dùng chính model PaddleOCR chạy qua ONNX siêu nhẹ, không lỗi DLL trên Windows), và có thể bật Google Cloud Vision / OpenAI Vision làm phương án thay thế cho các trang khó.

---

## 3. Tách biệt Trách nhiệm (Module Boundaries)

```text
personal-ket-learning/
├── docs/                           # Tài liệu thiết kế (PRD, ARCHITECTURE, ...)
├── prisma/
│   ├── schema.prisma               # Database schema chuẩn hóa
│   ├── migrations/                 # Database migrations
│   └── seed.ts                     # Chỉ dùng cho test/dev (gắn cờ isSampleData)
├── src/
│   ├── app/                        # Next.js App Router pages & API routes
│   │   ├── (dashboard)/            # Layout chính có Sidebar + Topbar
│   │   │   ├── page.tsx            # 1. Dashboard
│   │   │   ├── courses/            # 2. My Courses & Learning Path
│   │   │   ├── lessons/            # 3. Learning Materials & Guided Practice
│   │   │   ├── practice/           # 4. Practice Mode
│   │   │   ├── exam/               # 5. Exam Mode & Exam Results
│   │   │   ├── vocabulary/         # 6. Vocabulary & Flashcards SRS
│   │   │   ├── review/             # 7. Smart Review Mistakes
│   │   │   ├── writing/            # 8. Writing Practice
│   │   │   ├── analytics/          # 9. Learning Analytics
│   │   │   ├── import/             # 10. PDF Import Dashboard & Human Review
│   │   │   └── settings/           # Cài đặt & Backup/Restore
│   │   └── api/                    # REST API Endpoints
│   │       ├── pdf/                # Upload/register, inspect, batch OCR, extract, review
│   │       ├── courses/            # Courses, Units, Lessons
│   │       ├── questions/          # CRUD, lọc câu hỏi, liên kết concept
│   │       ├── attempts/           # Practice & Exam attempts, auto-save, grading
│   │       ├── vocabulary/         # CRUD từ vựng, SRS review
│   │       ├── review/             # Hàng đợi câu sai, thống kê lỗi
│   │       ├── writing/            # Nộp bài viết, đánh giá AI, chỉnh sửa nhận xét
│   │       ├── tutor/              # Personal AI Tutor (có cache)
│   │       ├── analytics/          # Thống kê thực tế từ DB
│   │       └── system/             # Settings, Backup, Restore, Healthcheck
│   ├── components/
│   │   ├── ui/                     # shadcn/ui base components
│   │   ├── layout/                 # Sidebar, Header, MobileNav, ProgressPill
│   │   ├── questions/              # 11 Question Renderers tách riêng từng loại
│   │   ├── learning/               # LessonViewer, SourceBadge, GuidedExercise
│   │   ├── pdf-review/             # SplitView (Ảnh gốc <-> OCR/JSON Editor)
│   │   ├── tutor/                  # AI Tutor Drawer / Contextual Helper
│   │   └── charts/                 # Biểu đồ Analytics (Recharts)
│   ├── lib/
│   │   ├── db.ts                   # Prisma singleton client
│   │   ├── env.ts                  # Validate environment variables (Zod)
│   │   ├── storage.ts              # Local filesystem helper (an toàn path traversal)
│   │   ├── grading/                # Engine chấm tự động, kết hợp, và gọi AI
│   │   ├── srs/                    # Thuật toán Spaced Repetition (1, 3, 7, 14, 30 ngày)
│   │   ├── smart-review/           # Logic mastery streak & gợi ý bài học yếu
│   │   └── ai/                     # OpenAI wrapper + AiCache + Prompt templates
│   └── types/                      # Shared TypeScript interfaces & Zod schemas
├── python-worker/                  # Python PDF & OCR Processing Service
│   ├── main.py                     # FastAPI local service (port 8001)
│   ├── inspector.py                # PyMuPDF inspect metadata, text layer, image detection
│   ├── renderer.py                 # Render trang theo batch (on-demand, DPI cấu hình)
│   ├── ocr_engine.py               # Adapter: PaddleOCR / RapidOCR / Cloud Vision
│   ├── classifier.py               # Phân loại sơ bộ trang (Cover/Vocab/Reading/Listening/AnswerKey)
│   └── requirements.txt
├── storage/                        # Dữ liệu cục bộ (gitignored)
│   ├── pdfs/                       # File PDF nguồn (hoặc tham chiếu)
│   ├── pages/<docId>/              # Ảnh PNG/WebP từng trang + thumbnail
│   ├── audio/                      # File audio Listening (nếu có)
│   └── backups/                    # File backup SQLite + metadata
└── .env.example
```

---

## 4. Quy trình Xử lý PDF Import (`KET-đầy đủ.pdf`)

Pipeline chạy theo từng bước độc lập, lưu trạng thái vào bảng `PdfPage` sau mỗi bước để đảm bảo **idempotent** (không xử lý trùng) và **resumable** (tiếp tục khi tắt app/lỗi):

```mermaid
flowchart LR
    A["1. Register PDF\n(Copy/Link file)"] --> B["2. Inspect\n(PyMuPDF: 300 trang,\ntext vs scan)"]
    B --> C["3. Batch Render\n(Theo nhóm 5-10 trang,\nDPI 200 WebP/PNG)"]
    C --> D["4. OCR\n(Lưu kết quả vào DB,\nkhông OCR lại)"]
    D --> E["5. AI Extraction\n(Structured JSON theo\nnhóm 1-3 trang)"]
    E --> F["6. Validation\n(Check schema, confidence,\ngắn NEEDS_REVIEW)"]
    F --> G["7. Human Review\n(Đối chiếu ảnh gốc,\nsửa OCR/đáp án)"]
    G --> H["8. Approve & Import\n(Đưa vào ngân hàng\ncâu hỏi & bài học)"]
```

### Quy tắc kiểm soát chi phí & bộ nhớ cho file 105.5 MB (300 trang):
1. **Không render cả 300 trang cùng lúc**: Chỉ render ảnh độ phân giải trung bình (`180-200 DPI`, định dạng WebP/JPEG nén tốt ~150-300KB/trang) cho batch đang xử lý (ví dụ: trang 1–10), kèm thumbnail nhỏ để duyệt nhanh.
2. **Xử lý Hybrid PDF thông minh**:
   - Với 153 trang ảnh scan: Chạy OCR bắt buộc.
   - Với 147 trang có text layer: Lưu `rawEmbeddedText` để tham khảo, nhưng vẫn cho phép chạy OCR chuẩn bố cục (vì khảo sát thực tế cho thấy text layer gốc bị đảo thứ tự cột).
3. **Hỏi xác nhận trước khi gọi AI hàng loạt**: Trước khi chạy bước 5 (AI Extraction) trên một phạm vi trang, UI hiển thị ước tính số token/chi phí và yêu cầu người dùng bấm xác nhận.
4. **Cơ chế Retry riêng trang lỗi**: Trang có trạng thái `FAILED` được lọc riêng và chạy lại độc lập mà không đụng đến các trang đã `OCR_COMPLETED` hoặc `APPROVED`.

---

## 5. Thiết kế AI Service & Chiến lược Offline / Caching

- **AiCache**: Mọi yêu cầu AI (giải thích câu hỏi, phân tích ngữ pháp, giải nghĩa từ vựng) được hash bằng `SHA-256(promptType + entityId + promptVersion + normalizedInput)`. Nếu đã có trong bảng `AiCache`, trả về ngay lập tức (0 chi phí, 0 độ trễ).
- **Chế độ Offline / Không có API Key**:
  - Các tính năng vẫn chạy 100%: Dashboard, Courses, Lessons đã tạo, Practice Mode (chấm tự động), Exam Mode (chấm tự động), Vocabulary Flashcards SRS, Smart Review, Analytics, PDF Inspect & Local OCR.
  - Các tính năng cần AI (AI Tutor tạo giải thích mới, AI Extraction, AI Writing Evaluation): Hiển thị thông báo tiếng Việt thân thiện (*"Chưa cấu hình OpenAI API Key hoặc mất kết nối — Đang hiển thị giải thích đã lưu sẵn nếu có"*), không crash ứng dụng.

---

## 6. Bảo mật, Sao lưu & Khôi phục (Backup & Restore)

- **Không hardcode API key**: Đọc từ `.env.local` (gitignored).
- **Backup 1-click**: Endpoint `POST /api/system/backup` thực hiện `VACUUM INTO` (an toàn khi SQLite đang mở) để tạo bản sao SQLite kèm timestamp trong `storage/backups/`.
- **Restore an toàn**: Tự động tạo bản backup dự phòng của DB hiện tại trước khi khôi phục file backup được chọn, và yêu cầu xác nhận từ người dùng.
- **Lộ trình lên Cloud (tương lai)**: Prisma schema tránh dùng kiểu dữ liệu đặc thù SQLite; các trường mảng/JSON dùng cấu trúc chuẩn; mọi đường dẫn file đi qua `StorageAdapter` để dễ thay bằng S3/R2 sau này.
