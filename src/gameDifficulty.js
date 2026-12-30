export function normalizeGameLevel(level) {
  const numeric = Number(level);
  if (!Number.isFinite(numeric)) return 1;
  return Math.min(3, Math.max(1, Math.trunc(numeric)));
}

export function getChoiceCountForLevel(level, { min = 2, max = 4 } = {}) {
  const safeMin = Math.max(1, Math.trunc(min));
  const safeMax = Math.max(safeMin, Math.trunc(max));
  return Math.min(safeMax, safeMin + normalizeGameLevel(level) - 1);
}

const COUNT_TARGETS_BY_LEVEL = {
  1: [1, 2, 3],
  2: [2, 3, 4],
  3: [3, 4, 5]
};

export function getCountTargetForLevelRound(level, round) {
  const sequence = COUNT_TARGETS_BY_LEVEL[normalizeGameLevel(level)];
  const numericRound = Number(round);
  const index = Number.isFinite(numericRound) ? Math.trunc(numericRound) - 1 : 0;
  return sequence[Math.min(sequence.length - 1, Math.max(0, index))];
}

export function createGameTransitionGuard() {
  let locked = false;
  let completed = false;

  return {
    lock() {
      if (locked || completed) return false;
      locked = true;
      return true;
    },
    unlock() {
      if (completed) return;
      locked = false;
    },
    complete() {
      if (completed) return false;
      completed = true;
      locked = true;
      return true;
    },
    isLocked() {
      return locked || completed;
    },
    isCompleted() {
      return completed;
    }
  };
}
