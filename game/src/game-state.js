// Run state for one postcard: what is found, what it cost, what remains.

import { sceneByIndex } from "./scenes-data.js";

export const WRONG_TIME_PENALTY = 5;
export const HINT_SCORE_COST = 150;

export function createRun(sceneIndex) {
  const scene = sceneByIndex(sceneIndex);
  return {
    sceneIndex,
    scene,
    found: new Set(),
    misses: 0,
    combo: 0,
    bestCombo: 0,
    score: 0,
    hintsLeft: scene.hints,
    hintsUsed: 0,
    timeLeft: scene.timeLimit,
    elapsed: 0,
    hintTarget: null,
    hintUntil: 0,
    lastGuess: null,
    finished: false,
    won: false,
  };
}

export function remainingCount(run) {
  return run.scene.differences.length - run.found.size;
}

export function nearestDifference(run, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const entry of run.scene.differences) {
    const distance = Math.hypot(entry.x - x, entry.y - y);
    if (distance < bestDistance) {
      best = entry;
      bestDistance = distance;
    }
  }
  return { entry: best, distance: bestDistance };
}

// A guess in panel coordinates. Generous radius: the registered circle
// plus a small grace margin, so a click on the visible change counts.
export function guessAt(run, x, y, nowMs) {
  if (run.finished) return { kind: "ignored" };
  const { entry, distance } = nearestDifference(run, x, y);
  if (entry && distance <= entry.radius + 14) {
    if (run.found.has(entry.id)) {
      run.lastGuess = { kind: "already", entry, x, y, at: nowMs };
      return run.lastGuess;
    }
    run.found.add(entry.id);
    run.combo += 1;
    run.bestCombo = Math.max(run.bestCombo, run.combo);
    const points = 100 + (run.combo - 1) * 25;
    run.score += points;
    if (run.hintTarget && run.hintTarget.id === entry.id) run.hintTarget = null;
    run.lastGuess = { kind: "found", entry, x, y, at: nowMs, points };
    if (remainingCount(run) === 0) finishRun(run, true);
    return run.lastGuess;
  }
  run.misses += 1;
  run.combo = 0;
  run.timeLeft = Math.max(0, run.timeLeft - WRONG_TIME_PENALTY);
  run.lastGuess = { kind: "wrong", entry: null, x, y, at: nowMs };
  if (run.timeLeft <= 0) finishRun(run, false);
  return run.lastGuess;
}

export function useHint(run, nowMs) {
  if (run.finished || run.hintsLeft <= 0) return null;
  const unfound = run.scene.differences.filter((entry) => !run.found.has(entry.id));
  if (!unfound.length) return null;
  // Deterministic choice: the unfound difference nearest the picture centre
  // is rarely the one players miss, so point at the farthest instead.
  const target = unfound.reduce((far, entry) => {
    const d = Math.hypot(entry.x - 304, entry.y - 280);
    return d > far.d ? { entry, d } : far;
  }, { entry: unfound[0], d: -1 }).entry;
  run.hintsLeft -= 1;
  run.hintsUsed += 1;
  run.score = Math.max(0, run.score - HINT_SCORE_COST);
  run.combo = 0;
  run.hintTarget = target;
  run.hintUntil = nowMs + 2600;
  return target;
}

export function tickRun(run, deltaSeconds) {
  if (run.finished) return;
  run.elapsed += deltaSeconds;
  run.timeLeft = Math.max(0, run.timeLeft - deltaSeconds);
  if (run.timeLeft <= 0) finishRun(run, false);
}

export function finishRun(run, won) {
  if (run.finished) return;
  run.finished = true;
  run.won = won;
  if (won) run.score += Math.round(run.timeLeft) * 4;
}

export function starRating(run) {
  if (!run.won) return 0;
  let stars = 3;
  if (run.misses >= 4 || run.hintsUsed >= 2) stars -= 1;
  if (run.misses >= 9 || run.hintsUsed >= 3) stars -= 1;
  return Math.max(1, stars);
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${String(rest).padStart(2, "0")}`;
}
