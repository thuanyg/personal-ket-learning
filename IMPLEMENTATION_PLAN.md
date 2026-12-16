# IMPLEMENTATION PLAN — PERSONAL KET LEARNING SYSTEM

## 1. Tổng quan Lộ trình 6 Phase

Dự án được triển khai tuần tự theo 6 giai đoạn sau khi Phase 0 được phê duyệt. Kết thúc mỗi phase đều có kiểm thử thực tế, cập nhật `TASKS.md`, và báo cáo rõ phần đã xong / phần tiếp theo.

| Phase | Tên giai đoạn | Mục tiêu cốt lõi | Kết quả bàn giao |
|---|---|---|---|
| **Phase 0** | Phân tích & Lập kế hoạch | Khảo sát workspace & PDF, thiết kế kiến trúc, DB, kế hoạch | 5 file tài liệu thiết kế (Đang hoàn tất) |
| **Phase 1** | Foundation | Dựng khung Next.js + Prisma SQLite + Design System + Settings + Backup | App chạy local, DB migrate, Navigation 10 module, Settings & Backup/Restore |
| **Phase 2** | OCR cục bộ & Nạp dữ liệu | Chạy script OCR cục bộ cho 300 trang `KET-đầy đủ.pdf`, chuẩn hóa và nạp trực tiếp vào SQLite (bỏ web PDF Import Engine & FastAPI server) | Ảnh trang gốc WebP, JSON/Markdown OCR, ngân hàng câu hỏi & từ vựng thật trong DB |
| **Phase 3** | Learning Engine | Courses → Units → Modules → Lessons (Theory, Examples, Guided Practice) + Concept Graph | Lộ trình học hoàn chỉnh, phân biệt nguồn `SOURCE_CONTENT` / `AI_SUPPLEMENT` / `VERIFIED_CONTENT` |
| **Phase 4** | Quiz & Exam Engine | 11 dạng câu hỏi + Practice Mode + Exam Mode + 3 cơ chế chấm + Writing Evaluation | Làm bài mượt, auto-save, chấm tự động/kết hợp/AI, báo cáo kết quả chi tiết |
| **Phase 5** | Personal Learning Features | Vocabulary SRS + Smart Review + Personal AI Tutor (có cache) + Analytics thật | Hệ sinh thái học tập cá nhân khép kín dựa trên dữ liệu thực |
| **Phase 6** | Testing & Optimization | Kiểm thử hiệu năng PDF 105MB, độ chính xác OCR, resume, backup/restore, responsive, offline | Hệ thống ổn định, sẵn sàng sử dụng hàng ngày lâu dài |

---

## 2. Danh sách Thư viện & Dependencies

### 2.1. Node.js / Frontend & Web Backend (`package.json`)
- **Core**: `next` (App Router), `react`, `react-dom`, `typescript`
- **UI & Styling**: `tailwindcss`, `shadcn/ui` (Radix primitives), `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`
- **Data & Validation**: `prisma`, `@prisma/client`, `zod`
- **Charts & Markdown**: `recharts` (biểu đồ Analytics), `react-markdown`, `remark-gfm` (hiển thị lý thuyết bài học)
- **AI**: `openai` (Structured JSON Output, Tutor, Writing Eval)
- **Drag & Drop / Interaction**: `@dnd-kit/core`, `@dnd-kit/sortable` (cho `MATCHING` và `SENTENCE_REORDERING`, hỗ trợ cả click/keyboard để dễ dùng trên mobile)

### 2.2. Python Processing Service (`python-worker/requirements.txt`)
- **PDF Engine**: `pymupdf` (đã có sẵn trên máy)
- **Image Processing**: `pillow` (đã có sẵn trên máy)
- **OCR Engine**: `rapidocr-onnxruntime` (nhẹ, chạy chính model PaddleOCR trên CPU Windows không lỗi thư viện C++), tùy chọn cài thêm `paddleocr` nếu cần
- **API Bridge**: `fastapi`, `uvicorn[standard]`, `pydantic`

---

## 3. Quy trình Cụ thể Import File `KET-đầy đủ.pdf`

Dựa trên kết quả kiểm tra thực tế (`300 trang`, `105.5 MB`, `153 trang ảnh scan`, `147 trang text layer có lỗi thứ tự cột`):

1. **Bước 1 — Đăng ký tài liệu (Không copy trùng lãng phí)**:
   - Cho phép nhập đường dẫn local trực tiếp (`C:\Users\ThuanHT\Downloads\KET-đầy đủ.pdf`) hoặc copy vào `storage/pdfs/` (tùy chọn). Tính SHA-256 hash để chống import trùng.
2. **Bước 2 — Inspect nhanh (PyMuPDF, < 3 giây)**:
   - Quét toàn bộ 300 trang, tạo 300 bản ghi `PdfPage` với trạng thái `PENDING`.
   - Lưu metadata mỗi trang: có text layer hay không, độ dài text, số lượng ảnh.
3. **Bước 3 — Chọn phạm vi Batch để xử lý (ví dụ: Trang 1–20 trước để kiểm chứng)**:
   - Render ảnh trang gốc dạng WebP (~180-200 DPI) + thumbnail nhỏ vào `storage/pages/<docId>/`.
   - Chạy OCR cục bộ (miễn phí, không tốn API) cho từng trang, lưu `ocrText` + `ocrConfidence` vào DB, chuyển trạng thái `OCR_COMPLETED`.
4. **Bước 4 — Trích xuất AI có xác nhận chi phí**:
   - Hiển thị số trang sẵn sàng trích xuất và ước lượng token trước khi chạy.
   - Gửi từng nhóm 1–2 trang (text OCR + ngữ cảnh Part) lên OpenAI Structured Output để tách: `ExamPart`, `Questions` (11 loại), `AnswerOptions`, `CorrectAnswers` (chỉ khi thấy rõ trong trang đáp án), `LearningConcepts`.
   - Nếu AI không chắc chắn → tự động gắn `NEEDS_REVIEW`, tuyệt đối không bịa đáp án.
5. **Bước 5 — Human Review (Giao diện đối chiếu 2 cột)**:
   - Cột trái: Ảnh trang PDF gốc (có zoom).
   - Cột phải: Văn bản OCR + Form chỉnh sửa câu hỏi / lựa chọn / đáp án / loại câu hỏi / liên kết kiến thức.
   - Bấm **Duyệt (Approve)** để đưa câu hỏi vào ngân hàng chính thức.
6. **Bước 6 — Tạo lộ trình học từ đề đã duyệt**:
   - Từ tập `LearningConcepts` và `Questions` đã duyệt, hệ thống đề xuất tạo các `LearningUnits` và `Lessons` (phân tách rõ `SOURCE_CONTENT` và `AI_SUPPLEMENT`).

---

## 4. Rủi ro Kỹ thuật & Giải pháp

| # | Rủi ro | Mức độ | Giải pháp kỹ thuật |
|---|---|---|---|
| 1 | **File PDF 105.5 MB, 300 trang gây tràn RAM hoặc treo trình duyệt** | Cao | Không xử lý PDF trong Next.js; tách sang Python Worker dùng PyMuPDF mở theo từng trang (`doc[i]`), render batch 5–10 trang, lưu ảnh WebP nén nhẹ. |
| 2 | **147 trang có text layer nhưng bị đảo thứ tự cột** (`"Doesn't say Wrong C •A Right B"`) | Cao | Không dùng mặc định embedded text; lưu embedded text để tham chiếu nhưng mặc định chạy layout-aware OCR (PaddleOCR/RapidOCR) và luôn đối chiếu ảnh gốc ở bước Human Review. |
| 3 | **Cài đặt `paddlepaddle` trên Windows 3.12 dễ lỗi tương thích wheel/DLL** | Trung bình | Xây dựng `OcrEngine` dạng Adapter trong Python Worker; ưu tiên `rapidocr-onnxruntime` (sử dụng cùng bộ model PP-OCR nhưng chạy qua ONNX Runtime ổn định trên Python 3.12 Windows), giữ tùy chọn chuyển sang PaddleOCR hoặc Google Cloud Vision. |
| 4 | **Chi phí OpenAI API tăng cao khi trích xuất 300 trang hoặc dùng AI Tutor nhiều** | Cao | (1) Xử lý theo batch nhỏ có màn hình ước tính chi phí & xác nhận; (2) Dùng model nhẹ/rẻ (`gpt-4o-mini`) cho trích xuất & giải thích cơ bản, model mạnh hơn khi cần; (3) Bắt buộc cache mọi phản hồi AI vào bảng `AiCache`. |
| 5 | **AI tự bịa đáp án khi trang đề không có Answer Key** | Cao | Prompt cứng cấm suy diễn đáp án chính thức; schema bắt buộc tách `isOfficialAnswer` và `confidenceScore`; mọi câu thiếu đáp án hoặc confidence < 0.85 tự động vào `NEEDS_REVIEW`. |
| 6 | **Tắt máy / crash giữa chừng khi đang OCR hoặc đang làm bài thi** | Trung bình | (1) Pipeline lưu trạng thái từng trang trong SQLite ngay sau mỗi bước → Resume chính xác trang tiếp theo; (2) Practice & Exam auto-save mỗi câu trả lời + timer vào DB. |
| 7 | **Đề Listening trong PDF không kèm file audio** | Trung bình | Thiết kế `ExamPart.audioPath` tùy chọn: cho phép người học gắn file MP3 audio ngoài vào từng Part Listening, hoặc luyện dựa trên tapescript nếu tài liệu có. |
| 8 | **Mất dữ liệu học tập cục bộ** | Trung bình | Tích hợp nút Backup SQLite an toàn (`VACUUM INTO`) và Restore có tạo bản dự phòng tự động ngay trong Settings. |

---

## 5. Các Màn hình Chính (14 Màn hình)
1. **Dashboard** (`/`) — Tổng quan học tập, streak, gợi ý hành động thực tế, tiếp tục bài dở.
2. **Tổng quan khóa học** (`/courses`) — Danh sách bộ đề & khóa học KET.
3. **Lộ trình học tập** (`/courses/[courseId]`) — Cây tiến độ `Unit → Module → Lesson → Guided Practice → Quiz`.
4. **Chi tiết bài học** (`/lessons/[lessonId]`) — Lý thuyết, Ví dụ, gắn nhãn nguồn (`SOURCE_CONTENT` / `AI_SUPPLEMENT` / `VERIFIED_CONTENT`), lưu từ vựng & ghi chú.
5. **Luyện tập có hướng dẫn** (`/lessons/[lessonId]/guided`) — Bài tập nhỏ có gợi ý & phản hồi tức thì.
6. **Practice Quiz** (`/practice`) — Luyện từng câu (11 dạng), xem ảnh PDF gốc, gọi AI Tutor, bookmark.
7. **Exam Mode** (`/exam/[examId]`) — Mô phỏng đề thi thật, đếm ngược, bảng điều hướng câu, auto-save.
8. **Kết quả bài thi** (`/exam/results/[attemptId]`) — Điểm theo Part, phân tích câu sai & kiến thức yếu.
9. **Ôn tập câu sai** (`/review`) — Lọc theo Đề/Part/Dạng/Kiến thức, theo dõi chuỗi đúng liên tiếp (Mastery).
10. **Từ vựng & Flashcards** (`/vocabulary`) — Quản lý từ cá nhân + chế độ ôn Flashcard SRS (1/3/7/14/30 ngày).
11. **Luyện viết** (`/writing`) — Editor đếm từ, chấm AI 6 tiêu chí, tự điều chỉnh nhận xét AI.
12. **Phân tích tiến độ** (`/analytics`) — 6 biểu đồ dữ liệu thực tế + khuyến nghị học tập.
13. **Import & Xử lý PDF** (`/import`) — Dashboard tiến độ 300 trang, batch OCR/AI, retry trang lỗi, log.
14. **Kiểm tra & Chỉnh sửa nội dung trích xuất** (`/import/[docId]/review`) — Màn hình 2 cột: Ảnh trang gốc ↔ OCR & Form duyệt câu hỏi.
