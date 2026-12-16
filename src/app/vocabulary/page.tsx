import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function VocabularyPage() {
  return (
    <ModulePlaceholder
      title="Từ vựng & Flashcards SRS"
      description="Kho từ vựng cá nhân trích từ bài học & câu hỏi KET, ôn tập theo thuật toán lặp lại ngắt quãng."
      phaseLabel="Phase 5 – Personal Learning"
      highlights={[
        "Lưu từ trực tiếp từ bài học, câu hỏi đang làm hoặc thêm thủ công.",
        "Lịch ôn tập Spaced Repetition: Mới → 1 ngày → 3 ngày → 7 ngày → 14 ngày → 30 ngày.",
        "Tự động điều chỉnh chu kỳ ôn dựa trên mức độ ghi nhớ thực tế.",
      ]}
    />
  );
}
