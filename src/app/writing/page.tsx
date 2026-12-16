import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function WritingPage() {
  return (
    <ModulePlaceholder
      title="Luyện viết KET (Writing Practice)"
      description="Luyện viết email, ghi chú ngắn (Part 9) và bài tự do kèm bộ đếm từ và nhận xét AI theo 6 tiêu chí."
      phaseLabel="Phase 4 – Quiz Engine"
      highlights={[
        "Đánh giá theo 6 tiêu chí: Ngữ pháp, Từ vựng, Chính tả, Cấu trúc câu, Ý nghĩa, Mức độ hoàn thành yêu cầu.",
        "Ghi rõ nhận xét AI chỉ mang tính tham khảo (không phải điểm thi chính thức).",
        "Cho phép bạn tự chỉnh sửa và lưu ghi chú riêng trên nhận xét của AI.",
      ]}
    />
  );
}
