import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function CoursesPage() {
  return (
    <ModulePlaceholder
      title="Khóa học & Bộ đề KET"
      description="Lộ trình học tập cấu trúc theo Course → Unit → Module → Lesson → Guided Practice → Quiz."
      phaseLabel="Phase 2 & 3"
      highlights={[
        "20 bộ đề Cambridge KET từ KET-đầy đủ.pdf được phân tách theo từng Part (Reading & Writing Parts 1–9, Listening Parts 1–3).",
        "Theo dõi phần trăm hoàn thành kiến thức nền tảng trước khi vào làm đề.",
        "Hỗ trợ xem ảnh trang PDF gốc trực tiếp cho mọi bài học và câu hỏi.",
      ]}
    />
  );
}
