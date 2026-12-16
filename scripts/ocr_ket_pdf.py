"""
Fast, resumable, parallel OCR pipeline for KET-đầy đủ.pdf.
- Renders each page to WebP in storage/pages/
- Runs RapidOCR (PP-OCR via ONNX Runtime) across worker processes
- Preserves embedded PDF text (for reference), OCR text, bounding blocks, and confidence
- Saves per-page JSON in storage/ocr/pages/page_XXX.json (resumable)
- Generates combined storage/ocr/full_ocr_text.md and storage/ocr/summary.json
"""

import argparse
import io
import json
import os
import sys
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import pymupdf
from PIL import Image
from rapidocr_onnxruntime import RapidOCR

DEFAULT_PDF = Path(r"C:\Users\ThuanHT\Downloads\KET-đầy đủ.pdf")
PROJECT_ROOT = Path(__file__).resolve().parent.parent
STORAGE_ROOT = PROJECT_ROOT / "storage"
PAGES_IMG_DIR = STORAGE_ROOT / "pages"
OCR_PAGES_DIR = STORAGE_ROOT / "ocr" / "pages"
SUMMARY_PATH = STORAGE_ROOT / "ocr" / "summary.json"
COMBINED_MD_PATH = STORAGE_ROOT / "ocr" / "full_ocr_text.md"

_WORKER_OCR = None
_WORKER_DOC = None
_WORKER_PDF_NAME = None


def _init_worker(pdf_path_str: str):
    global _WORKER_OCR, _WORKER_DOC, _WORKER_PDF_NAME
    _WORKER_DOC = pymupdf.open(pdf_path_str)
    _WORKER_PDF_NAME = Path(pdf_path_str).name
    # Limit per-worker ONNX threads to avoid CPU oversubscription
    _WORKER_OCR = RapidOCR(intra_op_num_threads=2, inter_op_num_threads=1)


def sort_ocr_blocks(results):
    if not results:
        return []
    blocks = []
    for box, text, score in results:
        xs = [pt[0] for pt in box]
        ys = [pt[1] for pt in box]
        x_min, y_min = float(min(xs)), float(min(ys))
        x_max, y_max = float(max(xs)), float(max(ys))
        blocks.append({
            "text": str(text),
            "confidence": round(float(score), 4),
            "bbox": [round(x_min, 1), round(y_min, 1), round(x_max, 1), round(y_max, 1)],
            "y_center": (y_min + y_max) / 2.0,
            "x_min": x_min,
        })
    blocks.sort(key=lambda b: (round(b["y_center"] / 12.0), b["x_min"]))
    return blocks


def _process_single_page(args):
    page_num, dpi = args
    json_path = OCR_PAGES_DIR / f"page_{page_num:03d}.json"
    img_path = PAGES_IMG_DIR / f"page_{page_num:03d}.webp"
    page_t0 = time.time()
    try:
        page = _WORKER_DOC[page_num - 1]
        embedded_text = page.get_text("text").strip()

        zoom = dpi / 72.0
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
        pil_img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        pil_img.save(str(img_path), format="WEBP", quality=80, method=4)

        buf = io.BytesIO()
        pil_img.save(buf, format="PNG")
        ocr_result, _ = _WORKER_OCR(buf.getvalue())

        blocks = sort_ocr_blocks(ocr_result)
        ocr_text = "\n".join(b["text"] for b in blocks)
        avg_conf = round(sum(b["confidence"] for b in blocks) / len(blocks), 4) if blocks else 0.0

        payload = {
            "sourceFile": _WORKER_PDF_NAME,
            "pageNumber": page_num,
            "imagePath": f"storage/pages/page_{page_num:03d}.webp",
            "width": pix.width,
            "height": pix.height,
            "hasEmbeddedText": len(embedded_text) > 30,
            "embeddedTextLength": len(embedded_text),
            "embeddedText": embedded_text,
            "ocrEngine": "rapidocr-onnxruntime",
            "ocrText": ocr_text,
            "ocrLineCount": len(blocks),
            "avgConfidence": avg_conf,
            "ocrBlocks": [
                {"text": b["text"], "confidence": b["confidence"], "bbox": b["bbox"]}
                for b in blocks
            ],
            "status": "OCR_COMPLETED",
            "elapsedSec": round(time.time() - page_t0, 2),
        }
        json_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
        return (page_num, True, avg_conf, len(blocks), "")
    except Exception as exc:
        err_payload = {
            "sourceFile": _WORKER_PDF_NAME,
            "pageNumber": page_num,
            "status": "FAILED",
            "error": str(exc),
        }
        json_path.write_text(json.dumps(err_payload, ensure_ascii=False, indent=2), encoding="utf-8")
        return (page_num, False, 0.0, 0, str(exc))


def build_combined_outputs(source_name: str, total_pages: int):
    completed = 0
    failed = 0
    conf_sum = 0.0
    md_parts = [f"# OCR Output — {source_name}\n\nTổng số trang: {total_pages}\n"]

    for page_num in range(1, total_pages + 1):
        json_path = OCR_PAGES_DIR / f"page_{page_num:03d}.json"
        if not json_path.exists():
            continue
        data = json.loads(json_path.read_text(encoding="utf-8"))
        if data.get("status") == "OCR_COMPLETED":
            completed += 1
            conf_sum += data.get("avgConfidence", 0.0)
            md_parts.append(
                f"\n---\n## Trang {page_num} (Confidence: {data.get('avgConfidence', 0):.2f} | Lines: {data.get('ocrLineCount', 0)})\n\n"
                f"{data.get('ocrText', '').strip()}\n"
            )
        else:
            failed += 1
            md_parts.append(f"\n---\n## Trang {page_num} (FAILED: {data.get('error', 'unknown')})\n")

    COMBINED_MD_PATH.write_text("\n".join(md_parts), encoding="utf-8")
    summary = {
        "sourceFile": source_name,
        "totalPages": total_pages,
        "completedPages": completed,
        "failedPages": failed,
        "avgConfidence": round(conf_sum / completed, 4) if completed else 0.0,
        "combinedMarkdownPath": str(COMBINED_MD_PATH),
        "pagesDir": str(OCR_PAGES_DIR),
        "imagesDir": str(PAGES_IMG_DIR),
    }
    SUMMARY_PATH.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return summary


def process_pdf(pdf_path: Path, start_page: int, end_page: int, dpi: int, workers: int, force: bool):
    PAGES_IMG_DIR.mkdir(parents=True, exist_ok=True)
    OCR_PAGES_DIR.mkdir(parents=True, exist_ok=True)

    if not pdf_path.exists():
        print(f"ERROR: PDF not found at {pdf_path}", file=sys.stderr)
        sys.exit(1)

    doc = pymupdf.open(str(pdf_path))
    total_pages = len(doc)
    doc.close()

    start_idx = max(1, start_page)
    end_idx = min(total_pages, end_page) if end_page > 0 else total_pages

    tasks = []
    skipped = 0
    for page_num in range(start_idx, end_idx + 1):
        json_path = OCR_PAGES_DIR / f"page_{page_num:03d}.json"
        img_path = PAGES_IMG_DIR / f"page_{page_num:03d}.webp"
        if json_path.exists() and img_path.exists() and not force:
            skipped += 1
        else:
            tasks.append((page_num, dpi))

    print(
        f"PDF: {pdf_path.name} | Total: {total_pages} | Range: {start_idx}..{end_idx} | "
        f"To process: {len(tasks)} | Skipped: {skipped} | Workers: {workers} | DPI: {dpi}",
        flush=True,
    )

    t0 = time.time()
    done = 0
    failed = 0

    if tasks:
        with ProcessPoolExecutor(
            max_workers=workers,
            initializer=_init_worker,
            initargs=(str(pdf_path),),
        ) as ex:
            futures = [ex.submit(_process_single_page, t) for t in tasks]
            for fut in as_completed(futures):
                page_num, ok, conf, lines, err = fut.result()
                if ok:
                    done += 1
                else:
                    failed += 1
                    print(f"[ERROR page {page_num}] {err}", file=sys.stderr, flush=True)

                total_finished = done + failed
                if total_finished % 20 == 0 or total_finished == len(tasks):
                    elapsed = time.time() - t0
                    rate = total_finished / elapsed if elapsed > 0 else 0
                    eta = (len(tasks) - total_finished) / rate if rate > 0 else 0
                    print(
                        f"[{total_finished}/{len(tasks)}] ok={done} fail={failed} | "
                        f"last=p{page_num}(conf={conf:.2f},lines={lines}) | {rate:.2f} pg/s | ETA ~{eta:.0f}s",
                        flush=True,
                    )

    summary = build_combined_outputs(pdf_path.name, total_pages)
    print(
        f"FINISHED in {time.time() - t0:.1f}s | completed={summary['completedPages']}/{total_pages} "
        f"| failed={summary['failedPages']} | avgConf={summary['avgConfidence']:.4f}",
        flush=True,
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--pdf", type=Path, default=DEFAULT_PDF)
    parser.add_argument("--start", type=int, default=1)
    parser.add_argument("--end", type=int, default=0)
    parser.add_argument("--dpi", type=int, default=150)
    parser.add_argument("--workers", type=int, default=min(4, max(1, (os.cpu_count() or 4) // 2)))
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()
    process_pdf(args.pdf, args.start, args.end, args.dpi, args.workers, args.force)
