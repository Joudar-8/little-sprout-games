import assert from 'node:assert/strict';
import { GAMES, getGamesForAgeBand } from '../src/games.js';

const expectedCounts = { 1: 10, 2: 14, 3: 12 };
const allAssignedIds = [];

for (const band of [1, 2, 3]) {
  const games = getGamesForAgeBand(band);
  assert.equal(games.length, expectedCounts[band], `age band ${band} catalog count`);
  assert.ok(games.every((game) => game.ageBand === band), `age band ${band} contains only its own games`);
  assert.ok(games.every((game) => game.minLevel <= band), `age band ${band} games are not locked above their cohort`);
  allAssignedIds.push(...games.map((game) => game.id));
}

assert.equal(GAMES.length, 36, 'all existing catalogue entries remain present');
assert.equal(new Set(allAssignedIds).size, 36, 'each game belongs to exactly one age band');
assert.deepEqual([...allAssignedIds].sort((a, b) => a - b), GAMES.map((game) => game.id).sort((a, b) => a - b));
assert.equal(getGamesForAgeBand(0).length, expectedCounts[1], 'invalid low band safely normalizes to youngest cohort');
assert.equal(getGamesForAgeBand(4).length, expectedCounts[3], 'invalid high band safely normalizes to oldest cohort');

console.log('Age-specific catalogue tests passed (36 games assigned exactly once across 3 cohorts).');
