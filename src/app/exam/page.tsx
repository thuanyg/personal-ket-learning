import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function ExamPage() {
  return (
    <ModulePlaceholder
      title="Thi thử KET (Exam Mode)"
      description="Mô phỏng cấu trúc đề thi thật với đồng hồ đếm ngược, bảng điều hướng câu và báo cáo kết quả chi tiết."
      phaseLabel="Phase 4 – Quiz Engine"
      highlights={[
        "Ẩn đáp án cho đến khi nộp bài, hỗ trợ bỏ qua câu và quay lại kiểm tra.",
        "Tự động lưu tiến độ thi thử vào SQLite — tắt/mở lại trình duyệt vẫn tiếp tục đúng vị trí.",
        "Phân tích điểm theo từng Part và chỉ ra các kiến thức ngữ pháp cần ôn lại.",
      ]}
    />
  );
}
