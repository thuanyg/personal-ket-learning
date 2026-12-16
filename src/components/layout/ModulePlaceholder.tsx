import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  title: string;
  description: string;
  phaseLabel: string;
  highlights: string[];
}

export function ModulePlaceholder({ title, description, phaseLabel, highlights }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="text-sm text-slate-500 mt-1">{description}</p>
        </div>
        <Badge variant="info" className="w-fit">
          <Layers className="h-3.5 w-3.5" />
          {phaseLabel}
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Module đã sẵn sàng khung điều hướng & cơ sở dữ liệu</CardTitle>
          <CardDescription>
            Cơ sở dữ liệu SQLite cho module này đã được tạo trong Phase 1. Giao diện tương tác đầy
            đủ sẽ được kích hoạt ở {phaseLabel}.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800"
          >
            <ArrowLeft className="h-4 w-4" /> Quay lại Tổng quan
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
