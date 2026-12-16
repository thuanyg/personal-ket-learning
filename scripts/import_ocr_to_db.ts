/**
 * Idempotent importer: reads all 300 OCR JSON files from storage/ocr/pages/
 * and imports SourceDocument, PdfPages, LearningConcepts, Course, Exams,
 * ExamParts, and Questions into SQLite via Prisma.
 *
 * Rules strictly enforced:
 * - Never invents official answers (isOfficialAnswer = false, reviewStatus = NEEDS_REVIEW).
 * - Preserves original sourceDocumentId, pdfPageId, sourcePageNumber, imagePath, ocrRawText.
 * - Marks all imported records as isSampleData = false (real KET data).
 */

import crypto from "crypto";
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PROJECT_ROOT = process.cwd();
const OCR_PAGES_DIR = path.join(PROJECT_ROOT, "storage", "ocr", "pages");

interface OcrPageJson {
  sourceFile: string;
  pageNumber: number;
  imagePath: string;
  hasEmbeddedText: boolean;
  embeddedText?: string;
  ocrEngine?: string;
  ocrText: string;
  ocrLineCount: number;
  avgConfidence: number;
  status: string;
}

interface PartSpec {
  key: string;
  partNumber: number;
  skill: "READING" | "WRITING" | "LISTENING";
  titleVi: string;
  titleEn: string;
  questionType: string;
  gradingMethod: "AUTO" | "HYBRID" | "AI_EVAL";
  startPage: number;
  endPage: number;
  pagesPerSet: number;
  conceptSlugs: string[];
  instructionsVi: string;
}

const PART_SPECS: PartSpec[] = [
  {
    key: "READING_PART_1",
    partNumber: 1,
    skill: "READING",
    titleVi: "Reading Part 1 — Đọc hiểu Biển báo & Thông báo (Notices A–H)",
    titleEn: "Reading & Writing — Part 1 (Notices Matching)",
    questionType: "MATCHING",
    gradingMethod: "AUTO",
    startPage: 1,
    endPage: 20,
    pagesPerSet: 1,
    conceptSlugs: ["notices-signs-vocab", "modal-verbs-a2"],
    instructionsVi: "Đọc 5 câu mô tả (1–5) và nối với biển báo (A–H) có ý nghĩa tương ứng.",
  },
  {
    key: "READING_PART_2",
    partNumber: 2,
    skill: "READING",
    titleVi: "Reading Part 2 — Chọn từ điền vào câu (Vocabulary A/B/C)",
    titleEn: "Reading & Writing — Part 2 (Sentence Vocabulary)",
    questionType: "MULTIPLE_CHOICE",
    gradingMethod: "AUTO",
    startPage: 21,
    endPage: 40,
    pagesPerSet: 1,
    conceptSlugs: ["everyday-vocab-collocations", "present-past-tenses"],
    instructionsVi: "Đọc 5 câu theo cùng chủ đề và chọn từ phù hợp nhất (A, B hoặc C) cho mỗi chỗ trống.",
  },
  {
    key: "READING_PART_3",
    partNumber: 3,
    skill: "READING",
    titleVi: "Reading Part 3 — Hội thoại ngắn & Nối hội thoại",
    titleEn: "Reading & Writing — Part 3 (Conversations)",
    questionType: "MULTIPLE_CHOICE",
    gradingMethod: "AUTO",
    startPage: 41,
    endPage: 60,
    pagesPerSet: 1,
    conceptSlugs: ["everyday-conversations", "functional-responses"],
    instructionsVi: "Hoàn thành các đoạn hội thoại ngắn giao tiếp hàng ngày.",
  },
  {
    key: "READING_PART_4",
    partNumber: 4,
    skill: "READING",
    titleVi: "Reading Part 4 — Đọc hiểu bài báo (Right / Wrong / Doesn't say)",
    titleEn: "Reading & Writing — Part 4 (Reading Comprehension)",
    questionType: "READING_COMPREHENSION",
    gradingMethod: "AUTO",
    startPage: 61,
    endPage: 100,
    pagesPerSet: 2,
    conceptSlugs: ["reading-for-detail", "present-past-tenses"],
    instructionsVi: "Đọc đoạn văn tiếng Anh và xác định các phát biểu là Đúng (A), Sai (B) hay Không đề cập (C).",
  },
  {
    key: "READING_PART_5",
    partNumber: 5,
    skill: "READING",
    titleVi: "Reading Part 5 — Đọc điền từ ngữ pháp (Cloze A/B/C)",
    titleEn: "Reading & Writing — Part 5 (Grammar Cloze)",
    questionType: "MULTIPLE_CHOICE",
    gradingMethod: "AUTO",
    startPage: 101,
    endPage: 140,
    pagesPerSet: 2,
    conceptSlugs: ["prepositions-conjunctions", "pronouns-determiners", "present-past-tenses"],
    instructionsVi: "Đọc đoạn văn ngắn và chọn từ ngữ pháp đúng nhất (A, B hoặc C) cho mỗi chỗ trống.",
  },
  {
    key: "READING_PART_6",
    partNumber: 6,
    skill: "WRITING",
    titleVi: "Writing Part 6 — Hoàn thành từ theo định nghĩa (Spelling)",
    titleEn: "Reading & Writing — Part 6 (Word Completion)",
    questionType: "FILL_IN_THE_BLANK",
    gradingMethod: "AUTO",
    startPage: 141,
    endPage: 155,
    pagesPerSet: 1,
    conceptSlugs: ["spelling-everyday-nouns", "everyday-vocab-collocations"],
    instructionsVi: "Đọc mô tả định nghĩa tiếng Anh và điền đúng chính tả từ vựng bắt đầu bằng chữ cái cho sẵn.",
  },
  {
    key: "READING_PART_7",
    partNumber: 7,
    skill: "WRITING",
    titleVi: "Writing Part 7 — Điền 1 từ vào đoạn văn (Open Cloze)",
    titleEn: "Reading & Writing — Part 7 (Open Cloze)",
    questionType: "FILL_IN_THE_BLANK",
    gradingMethod: "AUTO",
    startPage: 156,
    endPage: 174,
    pagesPerSet: 1,
    conceptSlugs: ["open-cloze-grammar", "prepositions-conjunctions", "pronouns-determiners"],
    instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống trong bức thư/đoạn văn.",
  },
  {
    key: "READING_PART_8",
    partNumber: 8,
    skill: "WRITING",
    titleVi: "Writing Part 8 — Điền thông tin vào biểu mẫu (Information Transfer)",
    titleEn: "Reading & Writing — Part 8 (Information Transfer)",
    questionType: "SHORT_ANSWER",
    gradingMethod: "HYBRID",
    startPage: 175,
    endPage: 196,
    pagesPerSet: 1,
    conceptSlugs: ["information-transfer"],
    instructionsVi: "Đọc thông tin nguồn (thư, vé, tờ rơi) và điền chính xác thông tin vào biểu mẫu.",
  },
  {
    key: "READING_PART_9",
    partNumber: 9,
    skill: "WRITING",
    titleVi: "Writing Part 9 — Viết Email / Bưu thiếp ngắn (25–35 từ)",
    titleEn: "Reading & Writing — Part 9 (Guided Writing)",
    questionType: "WRITING",
    gradingMethod: "AI_EVAL",
    startPage: 197,
    endPage: 212,
    pagesPerSet: 1,
    conceptSlugs: ["writing-short-messages", "present-past-tenses"],
    instructionsVi: "Viết email, ghi chú hoặc bưu thiếp dài 25–35 từ trả lời đầy đủ cả 3 yêu cầu trong đề.",
  },
  {
    key: "LISTENING_PART_1",
    partNumber: 1,
    skill: "LISTENING",
    titleVi: "Listening Part 1 — Nghe hội thoại ngắn chọn tranh (A/B/C)",
    titleEn: "Listening — Part 1 (Picture Multiple Choice)",
    questionType: "LISTENING_COMPREHENSION",
    gradingMethod: "AUTO",
    startPage: 213,
    endPage: 252,
    pagesPerSet: 2,
    conceptSlugs: ["listening-specific-info"],
    instructionsVi: "Nghe 5 đoạn hội thoại ngắn (2 lần) và chọn đáp án đúng A, B hoặc C theo hình minh họa gốc.",
  },
  {
    key: "LISTENING_PART_2",
    partNumber: 2,
    skill: "LISTENING",
    titleVi: "Listening Part 2 — Nghe nối thông tin (Matching A–H)",
    titleEn: "Listening — Part 2 (Matching)",
    questionType: "LISTENING_COMPREHENSION",
    gradingMethod: "AUTO",
    startPage: 253,
    endPage: 272,
    pagesPerSet: 1,
    conceptSlugs: ["listening-specific-info"],
    instructionsVi: "Nghe đoạn hội thoại dài hơn và nối từng mục (6–10) với phương án tương ứng (A–H).",
  },
  {
    key: "LISTENING_PART_3",
    partNumber: 3,
    skill: "LISTENING",
    titleVi: "Listening Part 3 — Nghe chọn đáp án đúng (A/B/C)",
    titleEn: "Listening — Part 3 (Multiple Choice)",
    questionType: "LISTENING_COMPREHENSION",
    gradingMethod: "AUTO",
    startPage: 273,
    endPage: 300,
    pagesPerSet: 1,
    conceptSlugs: ["listening-specific-info"],
    instructionsVi: "Nghe đoạn hội thoại và chọn phương án đúng A, B hoặc C cho mỗi câu hỏi (11–15).",
  },
];

const CORE_CONCEPTS = [
  {
    slug: "notices-signs-vocab",
    nameEn: "Notices & Signs Vocabulary",
    nameVi: "Từ vựng Biển báo & Thông báo công cộng",
    category: "VOCABULARY",
    descriptionVi: "Cách diễn đạt đồng nghĩa trên biển báo, quy định, giảm giá, giờ mở cửa trong KET Part 1.",
  },
  {
    slug: "modal-verbs-a2",
    nameEn: "Modal Verbs (can, must, have to, should)",
    nameVi: "Động từ khuyết thiếu (can, must, have to, should)",
    category: "GRAMMAR",
    descriptionVi: "Diễn đạt sự cho phép, cấm đoán, nghĩa vụ và lời khuyên ở trình độ A2.",
  },
  {
    slug: "everyday-vocab-collocations",
    nameEn: "Everyday Vocabulary & Collocations",
    nameVi: "Từ vựng đời sống & Cụm từ cố định (Collocations)",
    category: "VOCABULARY",
    descriptionVi: "Các cụm động từ/danh từ thường gặp trong KET Part 2 và Part 6.",
  },
  {
    slug: "present-past-tenses",
    nameEn: "Present Simple, Present Continuous & Past Simple",
    nameVi: "Các thì cơ bản (Hiện tại đơn, Hiện tại tiếp diễn, Quá khứ đơn)",
    category: "GRAMMAR",
    descriptionVi: "Nền tảng chia động từ quan trọng nhất xuất hiện xuyên suốt đề thi KET.",
  },
  {
    slug: "everyday-conversations",
    nameEn: "Everyday Conversations & Social Functions",
    nameVi: "Hội thoại giao tiếp hàng ngày",
    category: "READING_SKILL",
    descriptionVi: "Cách chào hỏi, mời mọc, xin lỗi, cảm ơn và phản hồi tự nhiên trong KET Part 3.",
  },
  {
    slug: "functional-responses",
    nameEn: "Question-Response Matching",
    nameVi: "Kỹ năng ghép câu hỏi và câu trả lời phù hợp",
    category: "READING_SKILL",
    descriptionVi: "Nhận diện từ để hỏi (Wh-questions, Yes/No) và thì để chọn câu hồi đáp chính xác.",
  },
  {
    slug: "reading-for-detail",
    nameEn: "Reading for Detail (Right / Wrong / Doesn't say)",
    nameVi: "Đọc hiểu chi tiết (Đúng / Sai / Không đề cập)",
    category: "READING_SKILL",
    descriptionVi: "Phân biệt rõ thông tin trái ngược (Wrong) với thông tin không xuất hiện trong bài (Doesn't say).",
  },
  {
    slug: "prepositions-conjunctions",
    nameEn: "Prepositions & Conjunctions",
    nameVi: "Giới từ (in/on/at/to/for) & Liên từ (and/but/because/so)",
    category: "GRAMMAR",
    descriptionVi: "Nhóm kiến thức hay sai nhất trong bài điền từ Part 5 và Part 7.",
  },
  {
    slug: "pronouns-determiners",
    nameEn: "Pronouns, Articles & Quantifiers",
    nameVi: "Đại từ, Mạo từ (a/an/the) & Lượng từ (some/any/much/many)",
    category: "GRAMMAR",
    descriptionVi: "Sử dụng đúng đại từ sở hữu, tân ngữ, mạo từ và lượng từ theo danh từ đếm được/không đếm được.",
  },
  {
    slug: "spelling-everyday-nouns",
    nameEn: "A2 Spelling & Topic Definitions",
    nameVi: "Chính tả từ vựng A2 theo định nghĩa",
    category: "VOCABULARY",
    descriptionVi: "Đoán và viết đúng chính tả danh từ/tính từ quen thuộc theo chữ cái gợi ý (Part 6).",
  },
  {
    slug: "open-cloze-grammar",
    nameEn: "Open Cloze Grammar Patterns",
    nameVi: "Cấu trúc ngữ pháp điền 1 từ (Open Cloze)",
    category: "GRAMMAR",
    descriptionVi: "Nhận diện trợ động từ, giới từ, so sánh, đại từ quan hệ để điền đúng 1 từ (Part 7).",
  },
  {
    slug: "information-transfer",
    nameEn: "Information Transfer (Dates, Times, Prices, Names)",
    nameVi: "Trích xuất thông tin vào biểu mẫu",
    category: "WRITING_SKILL",
    descriptionVi: "Đọc quét nhanh ngày giờ, địa điểm, giá tiền và thông tin cá nhân (Part 8).",
  },
  {
    slug: "writing-short-messages",
    nameEn: "Writing Short Messages, Notes & Emails (25–35 words)",
    nameVi: "Viết email, ghi chú & bưu thiếp ngắn (25–35 từ)",
    category: "WRITING_SKILL",
    descriptionVi: "Cấu trúc mở đầu, trả lời đủ 3 ý yêu cầu và kết thư ngắn gọn chuẩn KET Part 9.",
  },
  {
    slug: "listening-specific-info",
    nameEn: "Listening for Specific Information & Distractors",
    nameVi: "Nghe tìm thông tin chi tiết & tránh bẫy gây nhiễu",
    category: "LISTENING_SKILL",
    descriptionVi: "Kỹ năng nắm từ khóa, số đếm, thời gian và nhận diện thông tin bị sửa lại trong hội thoại.",
  },
];

function getPartSpecForPage(pageNum: number): PartSpec {
  const found = PART_SPECS.find((s) => pageNum >= s.startPage && pageNum <= s.endPage);
  return found ?? PART_SPECS[0];
}

function cleanPromptPreview(ocrText: string, maxLen = 1400): string {
  const lines = ocrText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  const joined = lines.join("\n");
  return joined.length > maxLen ? `${joined.slice(0, maxLen)}\n...` : joined;
}

/**
 * Extract lightweight A/B/C options if clearly present in OCR text for MC questions.
 * Otherwise return empty array so Human Review can refine against the original page image.
 */
function extractBasicOptions(ocrText: string): Array<{ label: string; contentEn: string }> {
  const lines = ocrText.split(/\r?\n/).map((l) => l.trim());
  const found: Array<{ label: string; contentEn: string }> = [];
  for (const label of ["A", "B", "C"]) {
    const match = lines.find((l) => new RegExp(`^${label}[.)\\s]+(.{2,80})$`).test(l));
    if (match) {
      const m = match.match(new RegExp(`^${label}[.)\\s]+(.{2,80})$`));
      if (m) found.push({ label, contentEn: m[1].trim() });
    }
  }
  return found.length >= 2 ? found : [];
}

async function main() {
  if (!fs.existsSync(OCR_PAGES_DIR)) {
    throw new Error(`Không tìm thấy thư mục OCR tại ${OCR_PAGES_DIR}`);
  }

  const pageFiles = fs
    .readdirSync(OCR_PAGES_DIR)
    .filter((f) => /^page_\d+\.json$/.test(f))
    .sort();

  console.log(`Tìm thấy ${pageFiles.length} file OCR JSON. Bắt đầu nạp vào SQLite...`);

  const allPages: OcrPageJson[] = pageFiles.map((f) =>
    JSON.parse(fs.readFileSync(path.join(OCR_PAGES_DIR, f), "utf-8"))
  );

  // 1. Upsert SourceDocument
  const docHash = crypto
    .createHash("sha256")
    .update(`KET-đầy đủ.pdf::${allPages.length}`)
    .digest("hex");

  const sourceDoc = await prisma.sourceDocument.upsert({
    where: { fileHash: docHash },
    update: {
      totalPages: allPages.length,
      status: "COMPLETED",
    },
    create: {
      fileName: "KET-đầy đủ.pdf",
      filePath: "C:\\Users\\ThuanHT\\Downloads\\KET-đầy đủ.pdf",
      fileSizeBytes: 110659069,
      fileHash: docHash,
      totalPages: allPages.length,
      status: "COMPLETED",
      isSampleData: false,
    },
  });

  // 2. Upsert all 300 PdfPage records
  const pageIdByNumber = new Map<number, string>();
  for (const p of allPages) {
    const spec = getPartSpecForPage(p.pageNumber);
    const saved = await prisma.pdfPage.upsert({
      where: {
        documentId_pageNumber: {
          documentId: sourceDoc.id,
          pageNumber: p.pageNumber,
        },
      },
      update: {
        imagePath: p.imagePath,
        hasEmbeddedText: p.hasEmbeddedText,
        embeddedText: p.embeddedText ?? null,
        ocrText: p.ocrText,
        ocrEngine: p.ocrEngine ?? "rapidocr-onnxruntime",
        ocrConfidence: p.avgConfidence,
        pageCategory: spec.key,
        status: "OCR_COMPLETED",
        processedAt: new Date(),
      },
      create: {
        documentId: sourceDoc.id,
        pageNumber: p.pageNumber,
        imagePath: p.imagePath,
        hasEmbeddedText: p.hasEmbeddedText,
        embeddedText: p.embeddedText ?? null,
        ocrText: p.ocrText,
        ocrEngine: p.ocrEngine ?? "rapidocr-onnxruntime",
        ocrConfidence: p.avgConfidence,
        pageCategory: spec.key,
        status: "OCR_COMPLETED",
        processedAt: new Date(),
      },
    });
    pageIdByNumber.set(p.pageNumber, saved.id);
  }
  console.log(`Đã nạp ${pageIdByNumber.size} bản ghi PdfPage.`);

  // 3. Upsert Core LearningConcepts
  const conceptIdBySlug = new Map<string, string>();
  for (const c of CORE_CONCEPTS) {
    const saved = await prisma.learningConcept.upsert({
      where: { slug: c.slug },
      update: {
        nameEn: c.nameEn,
        nameVi: c.nameVi,
        category: c.category,
        descriptionVi: c.descriptionVi,
      },
      create: c,
    });
    conceptIdBySlug.set(c.slug, saved.id);
  }
  console.log(`Đã nạp ${conceptIdBySlug.size} LearningConcepts.`);

  // 4. Check if Exams from this SourceDocument already exist (idempotency)
  const existingExams = await prisma.exam.count({
    where: { sourceDocumentId: sourceDoc.id },
  });

  if (existingExams > 0) {
    console.log(
      `Đã có ${existingExams} bộ đề (Exam) cho tài liệu này. Bỏ qua tạo trùng câu hỏi.`
    );
    return;
  }

  // 5. Create Main Course
  const course = await prisma.course.create({
    data: {
      titleVi: "Lộ trình Luyện thi KET (A2 Key) — Bộ tài liệu KET-đầy đủ.pdf",
      description:
        "Toàn bộ 300 trang đề luyện thi Cambridge KET A2 (Reading & Writing Parts 1–9 và Listening Parts 1–3) kèm ảnh trang PDF gốc và kiến thức nền tảng.",
      level: "A2_KET",
      orderIndex: 1,
      isSampleData: false,
    },
  });

  // 6. Create 12 Exams (1 per KET Part section), ExamParts, LearningUnits, and Questions
  let totalPartsCreated = 0;
  let totalQuestionsCreated = 0;

  for (let idx = 0; idx < PART_SPECS.length; idx++) {
    const spec = PART_SPECS[idx];
    const sectionPages = allPages.filter(
      (p) => p.pageNumber >= spec.startPage && p.pageNumber <= spec.endPage
    );

    const exam = await prisma.exam.create({
      data: {
        sourceDocumentId: sourceDoc.id,
        title: spec.titleVi,
        description: `${spec.titleEn} · Trang ${spec.startPage}–${spec.endPage} (${sectionPages.length} trang gốc). ${spec.instructionsVi}`,
        level: "A2_KET",
        timeLimitMinutes: spec.skill === "LISTENING" ? 30 : 45,
        orderIndex: idx + 1,
        isSampleData: false,
      },
    });

    // Link LearningUnit inside Course
    await prisma.learningUnit.create({
      data: {
        courseId: course.id,
        examId: exam.id,
        titleVi: spec.titleVi,
        description: spec.instructionsVi,
        orderIndex: idx + 1,
      },
    });

    // Group pages into ExamParts (each test in this Part)
    let setIndex = 0;
    for (let i = 0; i < sectionPages.length; i += spec.pagesPerSet) {
      setIndex++;
      const chunk = sectionPages.slice(i, i + spec.pagesPerSet);
      const firstPage = chunk[0];
      const lastPage = chunk[chunk.length - 1];
      const combinedOcr = chunk.map((p) => p.ocrText).join("\n\n");

      const examPart = await prisma.examPart.create({
        data: {
          examId: exam.id,
          partNumber: spec.partNumber,
          skill: spec.skill,
          title: `Đề ${setIndex} — ${spec.titleEn} (Trang ${firstPage.pageNumber}${
            lastPage.pageNumber !== firstPage.pageNumber ? `–${lastPage.pageNumber}` : ""
          })`,
          instructionsEn: spec.titleEn,
          instructionsVi: spec.instructionsVi,
          passageText:
            spec.key === "READING_PART_4" || spec.key === "READING_PART_5"
              ? cleanPromptPreview(firstPage.ocrText, 2400)
              : null,
          pageStart: firstPage.pageNumber,
          pageEnd: lastPage.pageNumber,
          orderIndex: setIndex,
        },
      });
      totalPartsCreated++;

      // Create structured Question record preserving exact OCR + source page reference
      const targetPage = chunk[chunk.length - 1];
      const basicOptions =
        spec.questionType === "MULTIPLE_CHOICE" ? extractBasicOptions(targetPage.ocrText) : [];

      const metadataObj: Record<string, unknown> = {
        ketPart: spec.key,
        testNumber: setIndex,
        pageNumbers: chunk.map((p) => p.pageNumber),
        imagePaths: chunk.map((p) => p.imagePath),
      };
      if (spec.questionType === "WRITING") {
        metadataObj.minWords = 25;
        metadataObj.maxWords = 35;
      }

      const question = await prisma.question.create({
        data: {
          examPartId: examPart.id,
          sourceDocumentId: sourceDoc.id,
          pdfPageId: pageIdByNumber.get(targetPage.pageNumber) ?? null,
          sourcePageNumber: firstPage.pageNumber,
          questionNumber: `Test ${setIndex} · Part ${spec.partNumber}`,
          questionType: spec.questionType,
          promptEn: cleanPromptPreview(combinedOcr, 2500),
          promptViHint: spec.instructionsVi,
          mediaPath: firstPage.imagePath,
          gradingMethod: spec.gradingMethod,
          metadataJson: JSON.stringify(metadataObj),
          ocrRawText: combinedOcr,
          confidenceScore: targetPage.avgConfidence,
          reviewStatus: "NEEDS_REVIEW",
          isOfficialAnswer: false,
          contentOrigin: "SOURCE_CONTENT",
          isSampleData: false,
          orderIndex: 1,
        },
      });
      totalQuestionsCreated++;

      if (basicOptions.length > 0) {
        await prisma.answerOption.createMany({
          data: basicOptions.map((opt, optIdx) => ({
            questionId: question.id,
            label: opt.label,
            contentEn: opt.contentEn,
            orderIndex: optIdx,
          })),
        });
      }

      // Link LearningConcepts (M-N)
      const conceptLinks = spec.conceptSlugs
        .map((slug) => conceptIdBySlug.get(slug))
        .filter((id): id is string => Boolean(id));

      if (conceptLinks.length > 0) {
        await prisma.questionConcept.createMany({
          data: conceptLinks.map((conceptId) => ({
            questionId: question.id,
            conceptId,
          })),
        });
      }
    }
  }

  await prisma.processingLog.create({
    data: {
      documentId: sourceDoc.id,
      stage: "IMPORT",
      level: "INFO",
      message: `Đã nạp ${allPages.length} trang OCR, ${PART_SPECS.length} bộ đề theo Part, ${totalPartsCreated} ExamParts và ${totalQuestionsCreated} bản ghi Question (NEEDS_REVIEW).`,
    },
  });

  console.log(
    `HOÀN TẤT! SourceDocument=${sourceDoc.fileName} | PdfPages=${pageIdByNumber.size} | Exams=${PART_SPECS.length} | ExamParts=${totalPartsCreated} | Questions=${totalQuestionsCreated}`
  );
}

main()
  .catch((err) => {
    console.error("Import error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
