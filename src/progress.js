import { RANKS, SKILLS, passMark } from './data.js';

const KEY = 'pythonQuest.progress.v2';

let state = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode). Progress then lasts for the session only.
  }
}

const empty = () => ({ points: 0, correct: 0, total: 0, passed: false, played: false });

export function getBest(skillId, testId) {
  return state[`${skillId}:${testId}`] ?? empty();
}

export function isPassed(skillId, testId) {
  return getBest(skillId, testId).passed;
}

/** 'new' -> 'learned' (Practice passed) -> 'mastered' (Challenge passed too). */
export function skillStatus(skillId) {
  if (isPassed(skillId, 'challenge') && isPassed(skillId, 'practice')) return 'mastered';
  if (isPassed(skillId, 'practice')) return 'learned';
  return 'new';
}

/** Stores a result and keeps only the best score. Returns what changed. */
export function record(skillId, testId, correct, total, points) {
  const prev = getBest(skillId, testId);
  const passed = correct >= passMark(total);
  state[`${skillId}:${testId}`] = {
    points: Math.max(prev.points, points),
    correct: Math.max(prev.correct, correct),
    total,
    passed: prev.passed || passed,
    played: true,
  };
  persist();
  return { newBest: points > prev.points, firstPass: passed && !prev.passed, passed };
}

/** XP is the sum of best scores, so replaying a test can't farm points. */
export function totalXp() {
  return Object.values(state).reduce((sum, r) => sum + (r.points || 0), 0);
}

/** Counts for a level: how many skills are learned and mastered. */
export function levelStats(levelNum) {
  const skills = SKILLS.filter((s) => s.level === levelNum);
  const learned = skills.filter((s) => skillStatus(s.id) !== 'new').length;
  const mastered = skills.filter((s) => skillStatus(s.id) === 'mastered').length;
  return { total: skills.length, learned, mastered };
}

/** The first skill, in suggested order, whose Practice test hasn't been passed. */
export function recommendedSkill() {
  return SKILLS.find((s) => !isPassed(s.id, 'practice')) ?? SKILLS.find((s) => !isPassed(s.id, 'challenge')) ?? null;
}

export function rankFor(xp) {
  let idx = 0;
  RANKS.forEach((r, i) => {
    if (xp >= r.min) idx = i;
  });
  const current = RANKS[idx];
  const next = RANKS[idx + 1] ?? null;
  return {
    name: current.name,
    next,
    ratio: next ? (xp - current.min) / (next.min - current.min) : 1,
  };
}

export function resetProgress() {
  state = {};
  persist();
}

