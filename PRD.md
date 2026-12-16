# PRD — PERSONAL KET LEARNING SYSTEM
**Hệ thống học tiếng Anh KET (A2 Key) cá nhân tích hợp AI**

---

## 1. Tổng quan sản phẩm

### 1.1. Tầm nhìn & Mục tiêu
Chuyển đổi tài liệu luyện thi KET dạng PDF scan (`KET-đầy đủ.pdf`, 105.5 MB, 300 trang) thành một **hệ thống học tập tương tác cá nhân hoàn chỉnh** — không phải một ứng dụng xem PDF hay website làm quiz đơn thuần.

Hệ thống phải đảm bảo luồng học tập chuẩn sư phạm:
> **Học kiến thức nền tảng (Lý thuyết + Ví dụ) → Luyện tập có hướng dẫn → Làm bài tập / Đề thi thật → Chấm điểm & Giải thích AI → Ôn tập câu sai thông minh & Từ vựng SRS → Phân tích lỗ hổng kiến thức.**

### 1.2. Đối tượng sử dụng & Ràng buộc
- **Người dùng duy nhất (Single-user)**: Phục vụ riêng 1 người học.
- **Không SaaS / Không Multi-tenant**: Không đăng ký, không đăng nhập phức tạp, không phân quyền, không thanh toán/subscription.
- **Ưu tiên Local-first**: Chạy ổn định trên máy tính cá nhân (Windows), dữ liệu lưu cục bộ lâu dài (SQLite + Local Filesystem), không mất tiến độ khi tắt/mở lại.
- **Sẵn sàng mở rộng Online**: Kiến trúc và schema thiết kế sạch để có thể chuyển sang PostgreSQL + cloud storage trong tương lai nếu cần.
- **Offline-resilient**: Khi không có kết nối OpenAI API (hoặc hết quota), toàn bộ nội dung đã nhập, bài học, luyện tập, thi thử, từ vựng và chấm điểm tự động vẫn hoạt động bình thường.

---

## 2. Yêu cầu Ngôn ngữ Giao diện (Bắt buộc)

| Thành phần | Ngôn ngữ bắt buộc | Ghi chú |
|---|---|---|
| Giao diện website, nút bấm, menu, thông báo | **Tiếng Việt** | Tự nhiên, rõ ràng, chuẩn EdTech |
| Hướng dẫn làm bài, giải thích ngữ pháp | **Tiếng Việt** | Dễ hiểu cho trình độ A2 KET |
| Nghĩa từ vựng, ghi chú cá nhân | **Tiếng Việt** | Kèm phiên âm/loại từ tiếng Anh |
| Nội dung câu hỏi, đoạn văn đọc hiểu, đề thi gốc | **Giữ nguyên Tiếng Anh** | **Tuyệt đối không tự ý dịch hay sửa đề gốc** |
| Câu ví dụ tiếng Anh | **Giữ nguyên Tiếng Anh** | Kèm giải thích / dịch nghĩa tiếng Việt bên dưới khi cần |

---

## 3. Phân tích Tài liệu Đầu vào Thực tế

Kết quả khảo sát file `C:\Users\ThuanHT\Downloads\KET-đầy đủ.pdf`:
- **Dung lượng**: 110,659,069 bytes (~105.5 MB).
- **Số trang**: 300 trang (khổ A4: 595 × 842 pt), định dạng PDF 1.4, không có mục lục (TOC = 0), không mã hóa.
- **Cấu trúc hỗn hợp (Hybrid PDF)**:
  - **153 trang chỉ có ảnh scan** (không có text layer).
  - **147 trang có text layer nhúng sẵn**, nhưng nhiều trang có lỗi thứ tự đọc cột/OCR cũ (ví dụ: `"Doesn't say Wrong C •A Right B 27..."`) và có cả trang ghi chú từ vựng tiếng Việt xen kẽ đề tiếng Anh.
- **Hệ quả thiết kế**: Pipeline phải luôn render và lưu ảnh trang gốc, hỗ trợ OCR chuẩn bố cục (layout-aware), không tin tưởng mù quáng text layer cũ, và bắt buộc có màn hình **Human Review** đối chiếu ảnh gốc trước khi duyệt vào ngân hàng câu hỏi chính thức.

---

## 4. Phạm vi 10 Module Chức năng

### Module 1: Dashboard (Tổng quan học tập)
- Thống kê thực tế từ DB (tuyệt đối không số liệu giả): tổng thời gian học, số câu đã làm, tỷ lệ đúng, điểm các đề gần nhất, chuỗi ngày học liên tiếp (streak), số từ vựng đã học, số bài học đã hoàn thành.
- Gợi ý hành động cá nhân hóa dựa trên dữ liệu lỗi sai thực tế (ví dụ: *"Bạn thường xuyên sai Comparative Adjectives — Hãy ôn lại bài học và làm thêm 5 câu luyện tập"*).
- Nút tiếp tục nhanh bài học / bài thi đang làm dở.

### Module 2: My Courses (Khóa học & Bộ đề)
- Tổ chức theo cấu trúc: `Course → Exam / Learning Unit → Learning Modules → Lessons → Guided Practice → Quiz → Review`.
- Hiển thị tiến độ hoàn thành từng khóa học / bộ đề KET.

### Module 3: Learning Materials (Kiến thức & Bài học)
- Không ép làm quiz khi chưa học kiến thức nền.
- Mỗi bài học gồm 4 phần:
  1. **Theory (Lý thuyết)**: Ngữ pháp, từ vựng, cấu trúc câu, khái niệm cốt lõi (A2 KET).
  2. **Examples (Ví dụ)**: Ví dụ đúng/sai, ngữ cảnh thực tế, giải thích tiếng Việt.
  3. **Guided Practice (Luyện tập có hướng dẫn)**: Bài tập nhỏ, gợi ý từng bước, phản hồi ngay.
  4. **Assessment (Kiểm tra)**: Liên kết câu hỏi thực tế từ PDF gốc.
- **Gắn nhãn nguồn rõ ràng (Bắt buộc)**:
  - `SOURCE_CONTENT`: Trực tiếp từ PDF.
  - `AI_SUPPLEMENT`: Do AI biên soạn bổ sung (không bao giờ trình bày như nội dung gốc từ PDF).
  - `VERIFIED_CONTENT`: Đã được người dùng kiểm duyệt/xác nhận.

### Module 4: Practice (Luyện tập từng câu)
- Hiển thị từng câu hỏi với giao diện chuyên biệt cho 11 dạng câu hỏi.
- Kiểm tra đáp án ngay lập tức, giải thích đúng/sai, xem gợi ý.
- Tự động lưu câu trả lời, Previous/Next, bỏ qua câu, đánh dấu cần xem lại (bookmark).
- Hiển thị tham chiếu nguồn: tên file PDF, số trang gốc, và nút xem ảnh trang gốc đối chiếu.
- Nút hỏi **AI Tutor** ngay trong câu hỏi và nút lưu từ vựng nhanh.

### Module 5: Exam Mode (Thi thử)
- Mô phỏng cấu trúc đề KET gốc (Reading & Writing, Listening theo từng Part).
- Đồng hồ đếm ngược, bảng điều hướng câu hỏi (đã làm / chưa làm / đánh dấu).
- Không hiển thị đáp án trước khi nộp bài; tự động lưu bài làm dở để khôi phục khi tắt/mở trình duyệt.
- Chấm tự động cho các câu khách quan, gửi chấm kết hợp/AI cho câu tự luận/viết, hiển thị báo cáo kết quả chi tiết theo từng Part và từng kiến thức (Concept).

### Module 6: Vocabulary (Học từ vựng & SRS)
- Lưu từ vựng từ bài học, từ câu hỏi đang làm, hoặc tự thêm thủ công.
- Thông tin mỗi từ: từ tiếng Anh, phiên âm (tùy chọn), loại từ, nghĩa tiếng Việt, câu ví dụ, bài học/nguồn liên quan, ghi chú cá nhân.
- Chế độ học **Flashcards** kết hợp **Spaced Repetition (SRS)** với mốc ôn: `Mới → 1 ngày → 3 ngày → 7 ngày → 14 ngày → 30 ngày`, tự động điều chỉnh theo mức độ nhớ (Quên / Khó / Tốt / Dễ).

### Module 7: Review Mistakes (Ôn tập câu sai thông minh)
- Tự động gom mọi câu trả lời sai vào hàng đợi ôn tập.
- Lọc theo: Đề thi, Part, Dạng câu hỏi, Kiến thức (Concept).
- Thống kê lỗi lặp lại nhiều nhất.
- **Cơ chế thành thạo (Mastery Rule)**: Không xóa câu hỏi khỏi danh sách ôn tập chỉ sau 1 lần làm đúng; yêu cầu **tối thiểu 3 lần trả lời đúng liên tiếp** (có thể cấu hình trong Settings) mới đánh dấu đã thành thạo.

### Module 8: Writing Practice (Luyện viết KET)
- Hỗ trợ viết email, tin nhắn ngắn, câu chuyện theo tranh (KET Writing Part 6 & Part 7) và câu trả lời tự do.
- Đếm số từ (word counter) theo chuẩn KET (ví dụ: 25+ từ / 35+ từ).
- **AI đánh giá theo 6 tiêu chí**: Ngữ pháp, Từ vựng, Chính tả, Cấu trúc câu, Ý nghĩa, Mức độ hoàn thành yêu cầu.
- Ghi rõ nhận xét AI chỉ mang tính tham khảo (không phải điểm thi chính thức) và cho phép người học tự chỉnh sửa/ghi chú lại đánh giá của AI.

### Module 9: Learning Analytics (Phân tích tiến độ)
- Biểu đồ trực quan từ dữ liệu thực:
  - Tỷ lệ trả lời đúng theo thời gian.
  - Tiến độ theo từng bộ đề.
  - Kết quả theo từng Part.
  - Kết quả theo 11 dạng câu hỏi.
  - Bản đồ kiến thức ngữ pháp yếu nhất.
  - Tỷ lệ ghi nhớ từ vựng SRS.

### Module 10: Settings & PDF Import (Cài đặt & Nhập tài liệu)
- Quản lý cấu hình: OpenAI API Key (qua `.env` hoặc thiết lập cục bộ an toàn), đường dẫn thư mục lưu trữ, mục tiêu học hàng ngày, số lần đúng liên tiếp để thành thạo, Backup & Restore database.
- **Dashboard xử lý PDF**:
  - Import file PDF mới hoặc quét file sẵn trên máy.
  - Hiển thị tiến độ: Tổng trang, Đã xử lý, Trang lỗi, Câu hỏi đã trích xuất, Bài học đã tạo, Thời gian ước tính còn lại.
  - Trạng thái từng trang: `PENDING → PROCESSING → OCR_COMPLETED → EXTRACTION_COMPLETED → NEEDS_REVIEW → APPROVED / FAILED`.
  - Hỗ trợ **Batch processing**, **Resume** sau khi tắt ứng dụng, **Retry** riêng các trang lỗi.
  - **Màn hình Human Review**: Xem ảnh trang PDF gốc song song với kết quả OCR & JSON câu hỏi đã trích xuất; cho phép sửa tay, gán đáp án, gắn nhãn `APPROVED` hoặc giữ `NEEDS_REVIEW`.

---

## 5. Hệ thống 11 Dạng Câu hỏi & 3 Cơ chế Chấm điểm

| # | Loại câu hỏi (`QuestionType`) | Cơ chế chấm điểm |
|---|---|---|
| 1 | `MULTIPLE_CHOICE` (Trắc nghiệm) | Tự động (so sánh option đúng) |
| 2 | `TRUE_FALSE` (Đúng / Sai / Doesn't say) | Tự động |
| 3 | `FILL_IN_THE_BLANK` (Điền từ vào chỗ trống) | Tự động (chuẩn hóa chữ hoa/thường, khoảng trắng, tập đáp án chấp nhận) |
| 4 | `MATCHING` (Nối đáp án) | Tự động (so khớp cặp) |
| 5 | `SENTENCE_REORDERING` (Sắp xếp từ thành câu) | Tự động (chuẩn hóa dấu câu & chuỗi) |
| 6 | `SENTENCE_TRANSFORMATION` (Viết lại câu) | Kết hợp (so khớp đáp án chuẩn + AI chấm tương đương ngữ nghĩa) |
| 7 | `SHORT_ANSWER` (Trả lời ngắn) | Kết hợp (từ khóa/mẫu + AI chấm tương đương) |
| 8 | `READING_COMPREHENSION` (Đọc hiểu — nhóm câu theo đoạn văn) | Tự động / Kết hợp tùy câu con |
| 9 | `LISTENING_COMPREHENSION` (Nghe hiểu — hỗ trợ audio đính kèm/transcript) | Tự động / Kết hợp |
| 10 | `WRITING` (Viết email, đoạn văn) | AI đánh giá 6 tiêu chí + người học tự điều chỉnh |
| 11 | `FREE_TEXT` (Trả lời tự do) | AI đánh giá + người học tự điều chỉnh |

---

## 6. Nguyên tắc Dữ liệu & AI (Không vi phạm)
1. **Không bịa đáp án**: Nếu PDF không có đáp án hoặc AI không chắc chắn (confidence thấp), bắt buộc đặt `reviewStatus = NEEDS_REVIEW` và `isOfficialAnswer = false`.
2. **Bảo toàn dữ liệu gốc**: Mọi câu hỏi đều lưu `sourceDocumentId`, `pageNumber`, đường dẫn ảnh trang gốc, văn bản OCR gốc, độ tin cậy.
3. **Kiểm soát chi phí AI**: Bắt buộc có bảng `AiCache` theo hash nội dung; giới hạn context gửi lên OpenAI; hỏi xác nhận người dùng trước khi chạy AI trích xuất hàng loạt trên nhiều trang.
4. **Tách biệt dữ liệu mẫu**: Dữ liệu seed/test phải gắn cờ `isSampleData = true` và tuyệt đối không trộn lẫn vào ngân hàng đề thi thực tế.
