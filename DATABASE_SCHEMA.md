# DATABASE SCHEMA — PERSONAL KET LEARNING SYSTEM

## 1. Nguyên tắc Thiết kế Dữ liệu
- **Chuẩn hóa & Toàn vẹn**: Đầy đủ khóa chính, khóa ngoại, index, cascade hợp lý dù chỉ phục vụ 1 người dùng.
- **Tương thích SQLite → PostgreSQL**: Sử dụng `cuid()` làm ID, kiểu dữ liệu chuẩn (`String`, `Int`, `Float`, `Boolean`, `DateTime`), lưu cấu trúc động (như đáp án cho 11 dạng câu hỏi, rubric viết) dưới dạng JSON string chuẩn hóa có Zod schema kiểm định.
- **Bảo toàn nguồn gốc**: Mọi câu hỏi đều liên kết `SourceDocument` và `PdfPage` (số trang gốc + ảnh trang gốc).
- **Phân biệt rõ nguồn kiến thức**: Enum `ContentOrigin` (`SOURCE_CONTENT`, `AI_SUPPLEMENT`, `VERIFIED_CONTENT`).
- **Tách biệt dữ liệu mẫu**: Cờ `isSampleData` trên các thực thể gốc (`Course`, `Exam`, `Question`, `SourceDocument`) để đảm bảo dữ liệu test không bao giờ trộn với đề thi thật.

---

## 2. Sơ đồ ERD (Entity-Relationship Diagram)

```mermaid
erDiagram
    SourceDocument ||--o{ PdfPage : "contains"
    SourceDocument ||--o{ Exam : "produces"
    SourceDocument ||--o{ Question : "sourced_from"
    PdfPage ||--o{ Question : "extracted_on"
    PdfPage ||--o{ ProcessingLog : "logs"

    Course ||--o{ LearningUnit : "has"
    LearningUnit ||--o{ LearningModule : "contains"
    LearningUnit ||--o| Exam : "links_exam"
    LearningModule ||--o{ Lesson : "has"
    Lesson ||--o{ LessonContent : "structured_by"
    Lesson ||--o{ GuidedPractice : "includes"
    Lesson ||--o{ LessonProgress : "tracks"

    Exam ||--o{ ExamPart : "divided_into"
    ExamPart ||--o{ Question : "contains"
    Question ||--o{ AnswerOption : "has_options"
    Question ||--o{ CorrectAnswer : "has_answers"
    Question ||--o{ QuestionConcept : "tagged_with"
    LearningConcept ||--o{ QuestionConcept : "linked_to"
    LearningConcept ||--o{ LessonConcept : "taught_in"
    Lesson ||--o{ LessonConcept : "covers"

    Exam ||--o{ QuizAttempt : "attempted_in"
    QuizAttempt ||--o{ UserAnswer : "records"
    Question ||--o{ UserAnswer : "answered_by"
    Question ||--o| MistakeRecord : "tracked_in"

    Question ||--o{ WritingSubmission : "prompt_for"
    WritingSubmission ||--o{ AiFeedback : "evaluated_by"

    VocabularyItem ||--o{ FlashcardReview : "reviewed_in"
    Lesson ||--o{ VocabularyItem : "introduces"
    Question ||--o{ VocabularyItem : "extracted_from"

    PersonalNote }o--o| Lesson : "attached_to"
    PersonalNote }o--o| Question : "attached_to"
```

---

## 3. Phân nhóm 22 Bảng Dữ liệu

### Nhóm A: PDF Import & Processing (3 bảng)
1. **`SourceDocument`**: Thông tin file PDF (`id`, `fileName`, `filePath`, `fileSizeBytes`, `fileHash`, `totalPages`, `status`, `isSampleData`, `createdAt`).
2. **`PdfPage`**: Từng trang PDF (`id`, `documentId`, `pageNumber`, `imagePath`, `thumbnailPath`, `hasEmbeddedText`, `embeddedText`, `ocrText`, `ocrEngine`, `ocrConfidence`, `pageCategory`, `extractedJson`, `status` [`PENDING | PROCESSING | OCR_COMPLETED | EXTRACTION_COMPLETED | NEEDS_REVIEW | APPROVED | FAILED`], `errorMessage`, `processedAt`).
3. **`ProcessingLog`**: Nhật ký xử lý PDF/OCR/AI (`id`, `documentId`, `pageId`, `stage`, `level`, `message`, `durationMs`, `createdAt`).

### Nhóm B: Question Engine — 11 Dạng Câu hỏi (4 bảng)
4. **`Exam`**: Bộ đề thi KET (`id`, `sourceDocumentId`, `title`, `description`, `level`, `timeLimitMinutes`, `isSampleData`).
5. **`ExamPart`**: Từng phần trong đề (ví dụ: Reading Part 1, Writing Part 6, Listening Part 1) (`id`, `examId`, `partNumber`, `skill` [`READING | WRITING | LISTENING | GRAMMAR_VOCAB`], `title`, `instructionsEn`, `instructionsVi`, `passageText`, `audioPath`, `pageStart`, `pageEnd`).
6. **`Question`**: Câu hỏi chuẩn hóa (`id`, `examPartId`, `sourceDocumentId`, `pdfPageId`, `sourcePageNumber`, `questionNumber`, `questionType` [11 loại], `promptEn`, `promptViHint`, `mediaPath`, `gradingMethod` [`AUTO | HYBRID | AI_EVAL`], `metadataJson` [chứa cấu trúc riêng cho Matching/Reordering/FillBlank/WordLimit], `ocrRawText`, `explanationVi`, `confidenceScore`, `reviewStatus` [`NEEDS_REVIEW | APPROVED | REJECTED`], `isOfficialAnswer`, `contentOrigin`, `isSampleData`).
7. **`AnswerOption`**: Các lựa chọn cho trắc nghiệm/matching (`id`, `questionId`, `label`, `contentEn`, `matchKey`, `orderIndex`).
8. **`CorrectAnswer`**: Đáp án đúng hoặc tập đáp án chấp nhận (`id`, `questionId`, `answerText`, `acceptedVariantsJson`, `isOfficial`, `sourceNote`).

### Nhóm C: Learning Engine & Concept Graph (6 bảng)
9. **`Course`**: Khóa học lớn (ví dụ: *Lộ trình KET A2 Toàn diện*).
10. **`LearningUnit`**: Đơn vị học tập (gắn với 1 bộ đề hoặc 1 chủ đề lớn).
11. **`LearningModule`**: Nhóm bài học nhỏ trong Unit (Ngữ pháp, Từ vựng, Kỹ năng đọc/viết).
12. **`Lesson`**: Bài học chi tiết (`id`, `moduleId`, `titleVi`, `summaryVi`, `level`, `estimatedMinutes`, `orderIndex`, `contentOrigin`).
13. **`LessonContent`**: Các khối nội dung trong bài học (`id`, `lessonId`, `sectionType` [`THEORY | EXAMPLE | TIP | COMMON_MISTAKE`], `titleVi`, `bodyMarkdown`, `englishExample`, `vietnameseExplanation`, `contentOrigin` [`SOURCE_CONTENT | AI_SUPPLEMENT | VERIFIED_CONTENT`], `orderIndex`).
14. **`GuidedPractice`**: Bài luyện tập có hướng dẫn gắn với bài học (`id`, `lessonId`, `promptEn`, `hintVi`, `answerKey`, `explanationVi`, `orderIndex`).
15. **`LearningConcept`**: Đơn vị kiến thức (ví dụ: `Weather Vocabulary`, `Comparative Adjectives`, `WILL + Verb`).
16. **`QuestionConcept` & `LessonConcept`**: Bảng trung gian quan hệ **Nhiều-Nhiều (M-N)** giữa Câu hỏi ↔ Kiến thức và Bài học ↔ Kiến thức.

### Nhóm D: Quiz Attempts, Smart Review & Writing (5 bảng)
17. **`QuizAttempt`**: Một lượt làm Practice hoặc Exam (`id`, `mode` [`PRACTICE | EXAM | SMART_REVIEW`], `examId`, `status` [`IN_PROGRESS | COMPLETED | ABANDONED`], `startedAt`, `completedAt`, `durationSeconds`, `autoScore`, `maxScore`, `currentQuestionIndex`).
18. **`UserAnswer`**: Chi tiết câu trả lời từng câu (`id`, `attemptId`, `questionId`, `answerJson`, `isCorrect`, `score`, `maxScore`, `timeSpentSeconds`, `isBookmarked`, `gradingSource` [`AUTO | HYBRID | AI | MANUAL`], `answeredAt`).
19. **`MistakeRecord`**: Trạng thái ôn tập thông minh của câu từng làm sai (`id`, `questionId`, `wrongCount`, `consecutiveCorrectCount`, `masteryTarget` [mặc định 3], `status` [`ACTIVE | MASTERED`], `lastWrongAt`, `lastReviewedAt`).
20. **`WritingSubmission`**: Bài viết của người học (`id`, `questionId`, `attemptId`, `contentText`, `wordCount`, `submittedAt`).
21. **`AiFeedback`**: Nhận xét của AI cho bài viết/câu tự luận (`id`, `writingSubmissionId`, `userAnswerId`, `grammarScore`, `vocabularyScore`, `spellingScore`, `sentenceStructureScore`, `meaningScore`, `taskCompletionScore`, `feedbackVi`, `correctedTextEn`, `userAdjustedNotes`, `isUserReviewed`, `modelUsed`, `createdAt`).

### Nhóm E: Vocabulary SRS, Progress, Notes, Cache & Settings (5 bảng)
22. **`VocabularyItem`**: Từ vựng cá nhân (`id`, `wordEn`, `phonetic`, `partOfSpeech`, `meaningVi`, `exampleEn`, `exampleVi`, `lessonId`, `questionId`, `sourceNote`, `personalNote`, `srsStage` [0..5 ứng với 0, 1, 3, 7, 14, 30 ngày], `nextReviewAt`, `easeFactor`, `correctStreak`).
23. **`FlashcardReview`**: Lịch sử ôn flashcard (`id`, `vocabularyId`, `rating` [`AGAIN | HARD | GOOD | EASY`], `intervalDays`, `reviewedAt`).
24. **`LessonProgress`**: Tiến độ hoàn thành bài học (`id`, `lessonId`, `status` [`NOT_STARTED | IN_PROGRESS | COMPLETED`], `guidedScore`, `timeSpentSeconds`, `completedAt`).
25. **`PersonalNote`**: Ghi chú cá nhân gắn với bài học hoặc câu hỏi.
26. **`AiCache`**: Lưu cache phản hồi AI (`id`, `cacheKey` [unique SHA-256], `featureType`, `responseJson`, `modelUsed`, `tokensUsed`, `createdAt`).
27. **`AppSetting`**: Cấu hình cục bộ (mục tiêu ngày, số lần đúng liên tiếp để thành thạo, cấu hình OCR, streak học tập, nhật ký học hàng ngày `DailyStudyLog`).

---

## 4. Quy ước Chuyển đổi SQLite → PostgreSQL
- Trong Phase 1 dùng `provider = "sqlite"` với `DATABASE_URL="file:./dev.db"`.
- Không dùng SQL raw đặc thù SQLite ngoài lệnh `VACUUM INTO` ở module Backup (được cô lập trong `src/lib/backup.ts`).
- Các trường enum dùng `String` kèm kiểm định bằng TypeScript/Zod (vì SQLite trong Prisma không hỗ trợ native `enum`, nhờ đó chuyển sang PostgreSQL hoàn toàn mượt mà không cần viết lại code).
