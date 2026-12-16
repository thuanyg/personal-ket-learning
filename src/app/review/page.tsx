import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function ReviewPage() {
  return (
    <ModulePlaceholder
      title="Ôn tập câu sai thông minh"
      description="Tự động tổng hợp mọi câu từng trả lời sai, lọc theo đề/Part/kiến thức và theo dõi chuỗi đúng liên tiếp."
      phaseLabel="Phase 5 – Personal Learning"
      highlights={[
        "Không xóa câu khỏi danh sách chỉ vì trả lời đúng 1 lần — cần tối thiểu 3 lần đúng liên tiếp (cấu hình được trong Cài đặt).",
        "Lọc theo Bộ đề, Part, Dạng câu hỏi và Kiến thức ngữ pháp.",
        "Gợi ý quay lại bài học kiến thức nền tảng tương ứng với lỗi lặp lại.",
      ]}
    />
  );
}
