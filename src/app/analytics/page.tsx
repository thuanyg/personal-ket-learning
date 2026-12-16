import { ModulePlaceholder } from "@/components/layout/ModulePlaceholder";

export default function AnalyticsPage() {
  return (
    <ModulePlaceholder
      title="Phân tích tiến độ (Learning Analytics)"
      description="Biểu đồ trực quan 100% từ dữ liệu thực tế: tỷ lệ đúng theo thời gian, điểm theo Part và lỗ hổng kiến thức."
      phaseLabel="Phase 5 – Personal Learning"
      highlights={[
        "6 biểu đồ dữ liệu thực: Tỷ lệ đúng theo thời gian, Tiến độ theo đề, Kết quả theo Part, Kết quả theo dạng câu hỏi, Kiến thức yếu nhất, Độ ghi nhớ từ vựng.",
        "Đề xuất hành động học tập cá nhân hóa dựa trên dữ liệu lỗi sai thực tế.",
      ]}
    />
  );
}
