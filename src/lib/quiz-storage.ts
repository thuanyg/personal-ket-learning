import type { GradingResult } from "@/lib/grading/engine";

export interface PracticeFeedbackItem {
  grading: GradingResult;
  explanationVi: string | null;
}

export interface PracticeSavedState {
  examId: string;
  currentIndex: number;
  answers: Record<string, string>;
  bookmarks: Record<string, boolean>;
  feedbackMap: Record<string, PracticeFeedbackItem>;
  totalQuestions: number;
  updatedAt: number;
}

export interface ExamSavedState {
  examId: string;
  attemptId: string | null;
  currentIndex: number;
  answers: Record<string, string>;
  bookmarks: Record<string, boolean>;
  secondsLeft: number;
  updatedAt: number;
}

export interface ExamResultItem {
  id: string;
  questionId: string;
  questionNumber: string | null;
  sourcePageNumber: number | null;
  promptEn: string;
  userText: string;
  expected: string | null;
  isCorrect: boolean | null;
  score: number | null;
  maxScore: number;
  gradingSource: string;
  feedbackVi: string | null;
  explanationVi: string | null;
  concepts: Array<{ id: string; title: string }>;
}

export interface ExamResultPayload {
  attemptId: string;
  examId: string | null;
  examTitle: string;
  completedAt: string;
  durationSeconds: number;
  autoScore: number;
  maxScore: number;
  totalQuestions: number;
  items: ExamResultItem[];
}

const PRACTICE_PREFIX = "ket_practice_state_v1:";
const EXAM_PREFIX = "ket_exam_state_v1:";
const EXAM_RESULT_PREFIX = "ket_exam_result_v1:";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadPracticeState(examId: string): PracticeSavedState | null {
  if (!isBrowser() || !examId) return null;
  try {
    const raw = window.localStorage.getItem(`${PRACTICE_PREFIX}${examId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PracticeSavedState>;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      examId,
      currentIndex: typeof parsed.currentIndex === "number" ? parsed.currentIndex : 0,
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
      bookmarks: parsed.bookmarks && typeof parsed.bookmarks === "object" ? parsed.bookmarks : {},
      feedbackMap:
        parsed.feedbackMap && typeof parsed.feedbackMap === "object" ? parsed.feedbackMap : {},
      totalQuestions: typeof parsed.totalQuestions === "number" ? parsed.totalQuestions : 0,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function savePracticeState(state: PracticeSavedState): void {
  if (!isBrowser() || !state.examId) return;
  try {
    window.localStorage.setItem(
      `${PRACTICE_PREFIX}${state.examId}`,
      JSON.stringify({
        ...state,
        updatedAt: Date.now(),
      })
    );
  } catch {
    // Ignore quota / private mode errors
  }
}

export function clearPracticeState(examId: string): void {
  if (!isBrowser() || !examId) return;
  try {
    window.localStorage.removeItem(`${PRACTICE_PREFIX}${examId}`);
  } catch {
    // Ignore
  }
}

export function loadExamState(examId: string): ExamSavedState | null {
  if (!isBrowser() || !examId) return null;
  try {
    const raw = window.localStorage.getItem(`${EXAM_PREFIX}${examId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ExamSavedState>;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      examId,
      attemptId: typeof parsed.attemptId === "string" ? parsed.attemptId : null,
      currentIndex: typeof parsed.currentIndex === "number" ? parsed.currentIndex : 0,
      answers: parsed.answers && typeof parsed.answers === "object" ? parsed.answers : {},
      bookmarks: parsed.bookmarks && typeof parsed.bookmarks === "object" ? parsed.bookmarks : {},
      secondsLeft: typeof parsed.secondsLeft === "number" ? parsed.secondsLeft : 0,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveExamState(state: ExamSavedState): void {
  if (!isBrowser() || !state.examId) return;
  try {
    window.localStorage.setItem(
      `${EXAM_PREFIX}${state.examId}`,
      JSON.stringify({
        ...state,
        updatedAt: Date.now(),
      })
    );
  } catch {
    // Ignore
  }
}

export function clearExamState(examId: string): void {
  if (!isBrowser() || !examId) return;
  try {
    window.localStorage.removeItem(`${EXAM_PREFIX}${examId}`);
  } catch {
    // Ignore
  }
}

export function saveExamResult(result: ExamResultPayload): void {
  if (!isBrowser() || !result.attemptId) return;
  try {
    window.localStorage.setItem(
      `${EXAM_RESULT_PREFIX}${result.attemptId}`,
      JSON.stringify(result)
    );
  } catch {
    // Ignore quota errors
  }
}

export function loadExamResult(attemptId: string): ExamResultPayload | null {
  if (!isBrowser() || !attemptId) return null;
  try {
    const raw = window.localStorage.getItem(`${EXAM_RESULT_PREFIX}${attemptId}`);
    if (!raw) return null;
    return JSON.parse(raw) as ExamResultPayload;
  } catch {
    return null;
  }
}

export interface PracticeProgressSummary {
  answeredCount: number;
  checkedCount: number;
  correctCount: number;
  currentIndex: number;
  totalQuestions: number;
}

export function getPracticeProgressSummary(
  examId: string,
  fallbackTotal: number
): PracticeProgressSummary | null {
  const saved = loadPracticeState(examId);
  if (!saved) return null;
  const answeredCount = Object.values(saved.answers).filter((v) => v.trim().length > 0).length;
  const feedbackEntries = Object.values(saved.feedbackMap);
  const checkedCount = feedbackEntries.length;
  const correctCount = feedbackEntries.filter((f) => f.grading?.isCorrect === true).length;
  if (answeredCount === 0 && checkedCount === 0 && saved.currentIndex === 0) {
    return null;
  }
  return {
    answeredCount,
    checkedCount,
    correctCount,
    currentIndex: saved.currentIndex,
    totalQuestions: saved.totalQuestions || fallbackTotal,
  };
}
