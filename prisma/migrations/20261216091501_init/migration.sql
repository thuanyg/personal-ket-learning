-- CreateTable
CREATE TABLE "SourceDocument" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fileName" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileSizeBytes" INTEGER NOT NULL DEFAULT 0,
    "fileHash" TEXT NOT NULL,
    "totalPages" INTEGER NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "isSampleData" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "PdfPage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "documentId" TEXT NOT NULL,
    "pageNumber" INTEGER NOT NULL,
    "imagePath" TEXT,
    "thumbnailPath" TEXT,
    "hasEmbeddedText" BOOLEAN NOT NULL DEFAULT false,
    "embeddedText" TEXT,
    "ocrText" TEXT,
    "ocrEngine" TEXT,
    "ocrConfidence" REAL,
    "pageCategory" TEXT,
    "extractedJson" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "errorMessage" TEXT,
    "processedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "PdfPage_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "SourceDocument" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ProcessingLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "documentId" TEXT NOT NULL,
    "pageId" TEXT,
    "stage" TEXT NOT NULL,
    "level" TEXT NOT NULL DEFAULT 'INFO',
    "message" TEXT NOT NULL,
    "durationMs" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProcessingLog_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "SourceDocument" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProcessingLog_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "PdfPage" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Exam" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sourceDocumentId" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "level" TEXT NOT NULL DEFAULT 'A2_KET',
    "timeLimitMinutes" INTEGER NOT NULL DEFAULT 70,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "isSampleData" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Exam_sourceDocumentId_fkey" FOREIGN KEY ("sourceDocumentId") REFERENCES "SourceDocument" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExamPart" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "examId" TEXT NOT NULL,
    "partNumber" INTEGER NOT NULL,
    "skill" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "instructionsEn" TEXT,
    "instructionsVi" TEXT,
    "passageText" TEXT,
    "audioPath" TEXT,
    "pageStart" INTEGER,
    "pageEnd" INTEGER,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ExamPart_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Question" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "examPartId" TEXT,
    "sourceDocumentId" TEXT,
    "pdfPageId" TEXT,
    "sourcePageNumber" INTEGER,
    "questionNumber" TEXT,
    "questionType" TEXT NOT NULL,
    "promptEn" TEXT NOT NULL,
    "promptViHint" TEXT,
    "mediaPath" TEXT,
    "gradingMethod" TEXT NOT NULL DEFAULT 'AUTO',
    "metadataJson" TEXT,
    "ocrRawText" TEXT,
    "explanationVi" TEXT,
    "confidenceScore" REAL,
    "reviewStatus" TEXT NOT NULL DEFAULT 'NEEDS_REVIEW',
    "isOfficialAnswer" BOOLEAN NOT NULL DEFAULT false,
    "contentOrigin" TEXT NOT NULL DEFAULT 'SOURCE_CONTENT',
    "isSampleData" BOOLEAN NOT NULL DEFAULT false,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Question_examPartId_fkey" FOREIGN KEY ("examPartId") REFERENCES "ExamPart" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Question_sourceDocumentId_fkey" FOREIGN KEY ("sourceDocumentId") REFERENCES "SourceDocument" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Question_pdfPageId_fkey" FOREIGN KEY ("pdfPageId") REFERENCES "PdfPage" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AnswerOption" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "questionId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "contentEn" TEXT NOT NULL,
    "matchKey" TEXT,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "AnswerOption_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CorrectAnswer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "questionId" TEXT NOT NULL,
    "answerText" TEXT NOT NULL,
    "acceptedVariantsJson" TEXT,
    "isOfficial" BOOLEAN NOT NULL DEFAULT false,
    "sourceNote" TEXT,
    CONSTRAINT "CorrectAnswer_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Course" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titleVi" TEXT NOT NULL,
    "description" TEXT,
    "level" TEXT NOT NULL DEFAULT 'A2_KET',
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "isSampleData" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "LearningUnit" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "courseId" TEXT NOT NULL,
    "examId" TEXT,
    "titleVi" TEXT NOT NULL,
    "description" TEXT,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LearningUnit_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "LearningUnit_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LearningModule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "unitId" TEXT NOT NULL,
    "titleVi" TEXT NOT NULL,
    "description" TEXT,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LearningModule_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "LearningUnit" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Lesson" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "moduleId" TEXT NOT NULL,
    "titleVi" TEXT NOT NULL,
    "summaryVi" TEXT,
    "level" TEXT NOT NULL DEFAULT 'A2_KET',
    "estimatedMinutes" INTEGER NOT NULL DEFAULT 15,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "contentOrigin" TEXT NOT NULL DEFAULT 'SOURCE_CONTENT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Lesson_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "LearningModule" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LessonContent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "sectionType" TEXT NOT NULL,
    "titleVi" TEXT NOT NULL,
    "bodyMarkdown" TEXT NOT NULL,
    "englishExample" TEXT,
    "vietnameseExplanation" TEXT,
    "contentOrigin" TEXT NOT NULL DEFAULT 'SOURCE_CONTENT',
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LessonContent_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "GuidedPractice" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "promptEn" TEXT NOT NULL,
    "hintVi" TEXT,
    "answerKey" TEXT NOT NULL,
    "explanationVi" TEXT NOT NULL,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "GuidedPractice_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LearningConcept" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameVi" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "descriptionVi" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "QuestionConcept" (
    "questionId" TEXT NOT NULL,
    "conceptId" TEXT NOT NULL,

    PRIMARY KEY ("questionId", "conceptId"),
    CONSTRAINT "QuestionConcept_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "QuestionConcept_conceptId_fkey" FOREIGN KEY ("conceptId") REFERENCES "LearningConcept" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LessonConcept" (
    "lessonId" TEXT NOT NULL,
    "conceptId" TEXT NOT NULL,

    PRIMARY KEY ("lessonId", "conceptId"),
    CONSTRAINT "LessonConcept_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "LessonConcept_conceptId_fkey" FOREIGN KEY ("conceptId") REFERENCES "LearningConcept" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "QuizAttempt" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "mode" TEXT NOT NULL,
    "examId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'IN_PROGRESS',
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" DATETIME,
    "durationSeconds" INTEGER NOT NULL DEFAULT 0,
    "autoScore" REAL,
    "maxScore" REAL,
    "currentQuestionIndex" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "QuizAttempt_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "UserAnswer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "answerJson" TEXT NOT NULL,
    "isCorrect" BOOLEAN,
    "score" REAL,
    "maxScore" REAL NOT NULL DEFAULT 1,
    "timeSpentSeconds" INTEGER NOT NULL DEFAULT 0,
    "isBookmarked" BOOLEAN NOT NULL DEFAULT false,
    "gradingSource" TEXT NOT NULL DEFAULT 'AUTO',
    "answeredAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "UserAnswer_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "QuizAttempt" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "UserAnswer_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MistakeRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "questionId" TEXT NOT NULL,
    "wrongCount" INTEGER NOT NULL DEFAULT 1,
    "consecutiveCorrectCount" INTEGER NOT NULL DEFAULT 0,
    "masteryTarget" INTEGER NOT NULL DEFAULT 3,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "lastWrongAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastReviewedAt" DATETIME,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "MistakeRecord_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "WritingSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "questionId" TEXT NOT NULL,
    "attemptId" TEXT,
    "contentText" TEXT NOT NULL,
    "wordCount" INTEGER NOT NULL DEFAULT 0,
    "submittedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "WritingSubmission_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "WritingSubmission_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "QuizAttempt" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AiFeedback" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "writingSubmissionId" TEXT,
    "userAnswerId" TEXT,
    "grammarScore" REAL,
    "vocabularyScore" REAL,
    "spellingScore" REAL,
    "sentenceStructureScore" REAL,
    "meaningScore" REAL,
    "taskCompletionScore" REAL,
    "feedbackVi" TEXT NOT NULL,
    "correctedTextEn" TEXT,
    "userAdjustedNotes" TEXT,
    "isUserReviewed" BOOLEAN NOT NULL DEFAULT false,
    "modelUsed" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "AiFeedback_writingSubmissionId_fkey" FOREIGN KEY ("writingSubmissionId") REFERENCES "WritingSubmission" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "AiFeedback_userAnswerId_fkey" FOREIGN KEY ("userAnswerId") REFERENCES "UserAnswer" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "VocabularyItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "wordEn" TEXT NOT NULL,
    "phonetic" TEXT,
    "partOfSpeech" TEXT,
    "meaningVi" TEXT NOT NULL,
    "exampleEn" TEXT,
    "exampleVi" TEXT,
    "lessonId" TEXT,
    "questionId" TEXT,
    "sourceNote" TEXT,
    "personalNote" TEXT,
    "srsStage" INTEGER NOT NULL DEFAULT 0,
    "nextReviewAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "easeFactor" REAL NOT NULL DEFAULT 2.5,
    "correctStreak" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "VocabularyItem_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "VocabularyItem_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FlashcardReview" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "vocabularyId" TEXT NOT NULL,
    "rating" TEXT NOT NULL,
    "intervalDays" INTEGER NOT NULL,
    "reviewedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "FlashcardReview_vocabularyId_fkey" FOREIGN KEY ("vocabularyId") REFERENCES "VocabularyItem" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LessonProgress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NOT_STARTED',
    "guidedScore" REAL,
    "timeSpentSeconds" INTEGER NOT NULL DEFAULT 0,
    "completedAt" DATETIME,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "LessonProgress_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PersonalNote" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "lessonId" TEXT,
    "questionId" TEXT,
    "content" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "PersonalNote_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "PersonalNote_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AiCache" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "cacheKey" TEXT NOT NULL,
    "featureType" TEXT NOT NULL,
    "responseJson" TEXT NOT NULL,
    "modelUsed" TEXT,
    "tokensUsed" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "AppSetting" (
    "key" TEXT NOT NULL PRIMARY KEY,
    "value" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "DailyStudyLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studyDate" TEXT NOT NULL,
    "studySeconds" INTEGER NOT NULL DEFAULT 0,
    "questionsAnswered" INTEGER NOT NULL DEFAULT 0,
    "questionsCorrect" INTEGER NOT NULL DEFAULT 0,
    "lessonsCompleted" INTEGER NOT NULL DEFAULT 0,
    "vocabReviewed" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "SourceDocument_fileHash_key" ON "SourceDocument"("fileHash");

-- CreateIndex
CREATE INDEX "PdfPage_documentId_status_idx" ON "PdfPage"("documentId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "PdfPage_documentId_pageNumber_key" ON "PdfPage"("documentId", "pageNumber");

-- CreateIndex
CREATE INDEX "ProcessingLog_documentId_createdAt_idx" ON "ProcessingLog"("documentId", "createdAt");

-- CreateIndex
CREATE INDEX "Exam_isSampleData_orderIndex_idx" ON "Exam"("isSampleData", "orderIndex");

-- CreateIndex
CREATE INDEX "ExamPart_examId_orderIndex_idx" ON "ExamPart"("examId", "orderIndex");

-- CreateIndex
CREATE INDEX "Question_examPartId_orderIndex_idx" ON "Question"("examPartId", "orderIndex");

-- CreateIndex
CREATE INDEX "Question_questionType_reviewStatus_idx" ON "Question"("questionType", "reviewStatus");

-- CreateIndex
CREATE INDEX "Question_isSampleData_idx" ON "Question"("isSampleData");

-- CreateIndex
CREATE INDEX "AnswerOption_questionId_orderIndex_idx" ON "AnswerOption"("questionId", "orderIndex");

-- CreateIndex
CREATE INDEX "CorrectAnswer_questionId_idx" ON "CorrectAnswer"("questionId");

-- CreateIndex
CREATE INDEX "LearningUnit_courseId_orderIndex_idx" ON "LearningUnit"("courseId", "orderIndex");

-- CreateIndex
CREATE INDEX "LearningModule_unitId_orderIndex_idx" ON "LearningModule"("unitId", "orderIndex");

-- CreateIndex
CREATE INDEX "Lesson_moduleId_orderIndex_idx" ON "Lesson"("moduleId", "orderIndex");

-- CreateIndex
CREATE INDEX "LessonContent_lessonId_orderIndex_idx" ON "LessonContent"("lessonId", "orderIndex");

-- CreateIndex
CREATE INDEX "GuidedPractice_lessonId_orderIndex_idx" ON "GuidedPractice"("lessonId", "orderIndex");

-- CreateIndex
CREATE UNIQUE INDEX "LearningConcept_slug_key" ON "LearningConcept"("slug");

-- CreateIndex
CREATE INDEX "LearningConcept_category_idx" ON "LearningConcept"("category");

-- CreateIndex
CREATE INDEX "QuizAttempt_mode_status_idx" ON "QuizAttempt"("mode", "status");

-- CreateIndex
CREATE INDEX "QuizAttempt_startedAt_idx" ON "QuizAttempt"("startedAt");

-- CreateIndex
CREATE INDEX "UserAnswer_attemptId_idx" ON "UserAnswer"("attemptId");

-- CreateIndex
CREATE INDEX "UserAnswer_questionId_answeredAt_idx" ON "UserAnswer"("questionId", "answeredAt");

-- CreateIndex
CREATE UNIQUE INDEX "MistakeRecord_questionId_key" ON "MistakeRecord"("questionId");

-- CreateIndex
CREATE INDEX "MistakeRecord_status_wrongCount_idx" ON "MistakeRecord"("status", "wrongCount");

-- CreateIndex
CREATE INDEX "WritingSubmission_questionId_submittedAt_idx" ON "WritingSubmission"("questionId", "submittedAt");

-- CreateIndex
CREATE INDEX "VocabularyItem_nextReviewAt_idx" ON "VocabularyItem"("nextReviewAt");

-- CreateIndex
CREATE INDEX "VocabularyItem_wordEn_idx" ON "VocabularyItem"("wordEn");

-- CreateIndex
CREATE INDEX "FlashcardReview_vocabularyId_reviewedAt_idx" ON "FlashcardReview"("vocabularyId", "reviewedAt");

-- CreateIndex
CREATE UNIQUE INDEX "LessonProgress_lessonId_key" ON "LessonProgress"("lessonId");

-- CreateIndex
CREATE UNIQUE INDEX "AiCache_cacheKey_key" ON "AiCache"("cacheKey");

-- CreateIndex
CREATE INDEX "AiCache_featureType_idx" ON "AiCache"("featureType");

-- CreateIndex
CREATE UNIQUE INDEX "DailyStudyLog_studyDate_key" ON "DailyStudyLog"("studyDate");
