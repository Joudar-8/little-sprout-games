import assert from 'node:assert/strict';
import {
  normalizeGameLevel,
  getChoiceCountForLevel,
  getCountTargetForLevelRound,
  createGameTransitionGuard
} from '../src/gameDifficulty.js';

assert.equal(normalizeGameLevel(0), 1);
assert.equal(normalizeGameLevel(2), 2);
assert.equal(normalizeGameLevel(3), 3);
assert.equal(normalizeGameLevel(99), 3);
assert.equal(normalizeGameLevel('invalid'), 1);

assert.deepEqual(
  [1, 2, 3].map((level) => getChoiceCountForLevel(level, { min: 2, max: 5 })),
  [2, 3, 4]
);
assert.deepEqual(
  [1, 2, 3].map((level) => getChoiceCountForLevel(level, { min: 2, max: 4 })),
  [2, 3, 4]
);
assert.equal(getChoiceCountForLevel(3, { min: 2, max: 3 }), 3);
assert.equal(getChoiceCountForLevel(1, { min: 2, max: 3 }), 2);

assert.deepEqual(
  [1, 2, 3].map((round) => getCountTargetForLevelRound(1, round)),
  [1, 2, 3]
);
assert.deepEqual(
  [1, 2, 3].map((round) => getCountTargetForLevelRound(2, round)),
  [2, 3, 4]
);
assert.deepEqual(
  [1, 2, 3].map((round) => getCountTargetForLevelRound(3, round)),
  [3, 4, 5]
);
assert.equal(getCountTargetForLevelRound(3, 99), 5);

const gate = createGameTransitionGuard();
assert.equal(gate.lock(), true, 'first correct answer may begin a transition');
assert.equal(gate.lock(), false, 'rapid repeated input must not start a second transition');
assert.equal(gate.isLocked(), true);
gate.unlock();
assert.equal(gate.isLocked(), false, 'next round unlocks input');
assert.equal(gate.lock(), true, 'next round accepts a new answer');
assert.equal(gate.complete(), true, 'first completion is accepted');
assert.equal(gate.complete(), false, 'completion can only be emitted once');
assert.equal(gate.lock(), false, 'completed session cannot transition again');
assert.equal(gate.isCompleted(), true);

console.log('Game difficulty and transition tests passed.');
