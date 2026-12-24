import { isComplete, questions, type Answers } from "./questions";

/**
 * Keeps your last finished plan in this browser (localStorage), so it's still there after a
 * reload. Nothing leaves the device: there's no account and no server.
 */

// Bump the version if the saved shape changes; older saves are then ignored.
const KEY = "black-holiday:last-plan:v1";

export interface SavedPlan {
  answers: Answers;
  festivalId: string | null;
  travelMode: string | null;
  /** When the plan was saved (ISO date). */
  savedAt: string;
}

export function loadPlan(): SavedPlan | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<SavedPlan>;
    const answers = cleanAnswers(data.answers);
    if (!answers || !isComplete(answers)) return null;
    return {
      answers,
      festivalId: typeof data.festivalId === "string" ? data.festivalId : null,
      travelMode: typeof data.travelMode === "string" ? data.travelMode : null,
      savedAt: typeof data.savedAt === "string" ? data.savedAt : new Date().toISOString(),
    };
  } catch {
    // Storage blocked (private mode, browser settings) or broken data: start fresh.
    return null;
  }
}

export function savePlan(plan: Omit<SavedPlan, "savedAt">): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...plan, savedAt: new Date().toISOString() }));
  } catch {
    // Storage full or blocked: the plan still works, it just won't be remembered.
  }
}

export function clearPlan(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}

/** Keeps only answers that still match today's questions and options. */
function cleanAnswers(value: unknown): Answers | null {
  if (!value || typeof value !== "object") return null;
  const answers: Answers = {};
  for (const question of questions) {
    const saved = (value as Record<string, unknown>)[question.id];
    if (!Array.isArray(saved)) continue;
    const valid = saved.filter(
      (item): item is string => typeof item === "string" && question.options.some((option) => option.value === item),
    );
    const kept = question.type === "multi" ? [...new Set(valid)] : valid.slice(0, 1);
    if (kept.length > 0) answers[question.id] = kept;
  }
  return answers;
}
