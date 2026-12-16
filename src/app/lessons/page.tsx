import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function LessonsPage() {
  return (
    <ModulePlaceholder
      title="Kiến thức & Bài học"
      description="Học ngữ pháp, từ vựng, ví dụ đúng/sai và luyện tập có hướng dẫn trước khi làm bài kiểm tra."
      phaseLabel="Phase 3 – Learning Engine"
      highlights={[
        "Cấu trúc bài học chuẩn: Theory (Lý thuyết) → Examples (Ví dụ) → Guided Practice → Assessment.",
        "Gắn nhãn nguồn rõ ràng: SOURCE_CONTENT (từ PDF), AI_SUPPLEMENT (AI bổ sung), VERIFIED_CONTENT (đã kiểm duyệt).",
        "Liên kết nhiều-nhiều với ngân hàng câu hỏi qua LearningConcept.",
      ]}
    />
  );
}
