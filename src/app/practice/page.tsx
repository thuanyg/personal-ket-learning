import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function PracticePage() {
  return (
    <ModulePlaceholder
      title="Luyện tập từng câu"
      description="Làm từng câu hỏi thuộc 11 dạng bài KET, kiểm tra đáp án ngay, xem giải thích và ảnh trang PDF gốc."
      phaseLabel="Phase 4 – Quiz Engine"
      highlights={[
        "Hỗ trợ đủ 11 dạng câu hỏi: Trắc nghiệm, Đúng/Sai, Điền từ, Nối, Sắp xếp câu, Viết lại câu, Đọc hiểu, Nghe hiểu, Viết...",
        "Tự động lưu câu trả lời, đánh dấu câu cần xem lại, xem ảnh trang PDF gốc và hỏi AI Tutor.",
        "Hoạt động mượt mà ngay cả khi không có kết nối OpenAI API.",
      ]}
    />
  );
}
