import { Badge } from "@/components/ui/badge";
import { CheckCircle2, FileText, Sparkles } from "lucide-react";

export function OriginBadge({ origin }: { origin: string }) {
  if (origin === "SOURCE_CONTENT") {
    return (
      <Badge variant="info">
        <FileText className="h-3 w-3" />
        Nguồn PDF gốc (SOURCE_CONTENT)
      </Badge>
    );
  }
  if (origin === "VERIFIED_CONTENT") {
    return (
      <Badge variant="default">
        <CheckCircle2 className="h-3 w-3" />
        Đã xác nhận (VERIFIED_CONTENT)
      </Badge>
    );
  }
  return (
    <Badge variant="warning">
      <Sparkles className="h-3 w-3" />
      Kiến thức bổ sung (AI_SUPPLEMENT)
    </Badge>
  );
}
