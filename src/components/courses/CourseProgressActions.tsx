"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  getPracticeProgressSummary,
  type PracticeProgressSummary,
} from "@/lib/quiz-storage";

interface Props {
  examId: string;
  totalQuestions: number;
}

export function CourseProgressActions({ examId, totalQuestions }: Props) {
  const [summary, setSummary] = useState<PracticeProgressSummary | null>(null);

  useEffect(() => {
    setSummary(getPracticeProgressSummary(examId, totalQuestions));
  }, [examId, totalQuestions]);

  const pct =
    summary && summary.totalQuestions > 0
      ? Math.min(100, Math.round((summary.answeredCount / summary.totalQuestions) * 100))
      : 0;

  return (
    <div className="space-y-2.5">
      {summary && (
        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 px-3 py-2 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-800">
            <span>
              Đang làm dở: {summary.answeredCount}/{summary.totalQuestions} câu
              {summary.checkedCount > 0 ? ` · Đúng ${summary.correctCount}/${summary.checkedCount}` : ""}
            </span>
            <span>{pct}%</span>
          </div>
          <Progress value={pct} className="h-1.5" />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
        <Link
          href={`/practice?examId=${examId}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          {summary ? (
            <>
              <PlayCircle className="h-3.5 w-3.5" />
              Tiếp tục (Câu {summary.currentIndex + 1})
            </>
          ) : (
            <>
              Làm Quiz từng câu <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </Link>
        <Link
          href={`/exam/${examId}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Thi thử bấm giờ
        </Link>
      </div>
    </div>
  );
}
