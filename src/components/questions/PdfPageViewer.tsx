"use client";

import React, { useEffect, useState } from "react";
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  pageFile: string | null;
  pageNumber: number | null;
}

const ZOOM_STEPS = [100, 125, 150, 180, 220];

export function PdfPageViewer({ pageFile, pageNumber }: Props) {
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);

  // Close fullscreen on Escape
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  const zoomIn = () => {
    const next = ZOOM_STEPS.find((z) => z > zoom);
    setZoom(next ?? ZOOM_STEPS[ZOOM_STEPS.length - 1]);
  };

  const zoomOut = () => {
    const prev = [...ZOOM_STEPS].reverse().find((z) => z < zoom);
    setZoom(prev ?? ZOOM_STEPS[0]);
  };

  const imgSrc = pageFile ? `/api/storage/pages/${pageFile}` : null;

  return (
    <>
      <Card className="lg:sticky lg:top-5">
        <CardContent className="p-4 space-y-3">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-800">
              Ảnh gốc PDF — Trang {pageNumber ?? "?"}
            </p>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={zoomOut}
                disabled={zoom <= ZOOM_STEPS[0]}
                title="Thu nhỏ"
                className="h-8 px-2"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </Button>
              <span className="text-xs font-semibold text-slate-600 w-11 text-center">
                {zoom}%
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={zoomIn}
                disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
                title="Phóng to"
                className="h-8 px-2"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </Button>
              {zoom !== 100 && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setZoom(100)}
                  title="Về 100%"
                  className="h-8 px-2"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </Button>
              )}
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => setFullscreen(true)}
                title="Mở toàn màn hình"
                className="h-8 px-2.5 text-xs"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Phóng đại</span>
              </Button>
            </div>
          </div>

          {/* Image Viewport */}
          {imgSrc ? (
            <div className="overflow-auto max-h-[82vh] rounded-xl border border-slate-200 bg-slate-100 p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgSrc}
                alt={`Trang PDF gốc ${pageNumber}`}
                onClick={() => setFullscreen(true)}
                style={{ width: `${zoom}%` }}
                className="max-w-none mx-auto rounded-lg shadow-xs cursor-zoom-in transition-[width] duration-150"
              />
            </div>
          ) : (
            <p className="text-xs text-slate-500 py-8 text-center">
              Không tìm thấy ảnh trang gốc.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Fullscreen Lightbox Modal */}
      {fullscreen && imgSrc && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex flex-col"
          onClick={() => setFullscreen(false)}
        >
          <div
            className="flex items-center justify-between px-5 py-3 bg-slate-900/90 border-b border-slate-800 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-semibold">
              KET-đầy đủ.pdf — Trang {pageNumber ?? "?"} ({zoom}%)
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={zoomOut}
                disabled={zoom <= ZOOM_STEPS[0]}
              >
                <ZoomOut className="h-4 w-4" /> Thu nhỏ
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={zoomIn}
                disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
              >
                <ZoomIn className="h-4 w-4" /> Phóng to
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => setZoom(100)}
              >
                100%
              </Button>
              <Button
                type="button"
                size="sm"
                variant="destructive"
                onClick={() => setFullscreen(false)}
              >
                <X className="h-4 w-4" /> Đóng (ESC)
              </Button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc}
              alt={`Trang PDF gốc ${pageNumber} toàn màn hình`}
              style={{ width: `${Math.max(zoom, 100)}%`, maxWidth: zoom === 100 ? "900px" : "none" }}
              className="mx-auto rounded-xl shadow-2xl bg-white"
            />
          </div>
        </div>
      )}
    </>
  );
}
