# Phase 4 — Age-Specific Catalogue Implementation v1

**Branch:** `phase4-age-specific-catalogue`  
**Base:** `phase-game-readiness-audit`  
**Status:** implementation draft; CI and product review required.

## Implemented in this branch

1. Added an explicit `ageBand` assignment to all 30 numbered games and six signature games.
2. Assigned each catalogue entry to exactly one primary cohort:
   - `1` — Little Sprout, ages 3–4: 10 games.
   - `2` — Curious Explorer, ages 4–5: 14 games.
   - `3` — Little Builder, ages 5–6: 12 games.
3. Added `getGamesForAgeBand()` to return only the selected cohort's games.
4. Changed the games hub to show only the active child's age-band catalogue.
5. Category chips are now limited to categories that actually contain games in that cohort; a stale category selection safely resets to All.
6. Game-tile launch resolves IDs only inside the active child's age-band catalogue, preventing a stale/hidden ID from launching another cohort's game.
7. The post-completion Next Game action cycles only within the active child's cohort.
8. Removed the confusing `Lx` suffix from game tiles; age-band membership is now a separate concept from the retained `minLevel` unlock threshold.
9. Added `test:age-catalog` and a CI step to check that all 36 IDs are assigned exactly once, cohort counts match the approved draft mapping, and no game is locked above its assigned band.

## Current allocation

| Cohort | IDs | Count |
|---|---|---:|
| 3–4 | 2, 4, 5, 9, 10, 14, 16, 22, 30, 34 | 10 |
| 4–5 | 3, 6, 8, 11, 13, 15, 17, 18, 19, 24, 25, 31, 35, 36 | 14 |
| 5–6 | 1, 7, 12, 20, 21, 23, 26, 27, 28, 29, 32, 33 | 12 |

This is the first proposed allocation from `docs/game_catalog_pedagogical_review_v1.md`; it is not an immutable catalog or an educator-approved curriculum.

## Compatibility and safety

- No game IDs were changed, deleted or reassigned.
- Existing completion history, progress records and entitlement IDs remain intact.
- Paid-game checks still operate against the global catalog, so existing entitlements are not silently removed.
- `minLevel` remains in place for existing unlock behavior; it is no longer treated as the age-band assignment.
- No Firebase production resources, Play Store configuration, account deletion behavior or production data were changed.

## Important limitation — not yet educationally complete

This change fixes catalogue exposure and prevents the same catalogue item from appearing in every age group. It does **not** by itself prove that each current engine is developmentally appropriate. Several games still use generic mechanics or shared templates (sorting, memory pairs, counting, sequence taps, and choice grids). Their content, rules, scaffolding and task structures still require age-specific redesign according to the pedagogical review.

The universal three-round lifecycle also remains a pacing concern. The initial duration targets are 4–6 minutes (3–4), 5–8 minutes (4–5), and 7–10 minutes (5–6), but they must be validated with representative child usability sessions. No timer or artificial padding should be introduced.

## Required next work

1. Run CI on this branch and correct any regression.
2. Verify the cohort-specific hub, category chips, next-game navigation and locked/paid behavior on Android emulator and physical device.
3. Write and implement distinct age-specific task specifications for each retained game; redesign, merge, retire or add games when warranted.
4. Add explicit progress/report/entitlement migration rules before any game ID is retired, split or repurposed.
5. Complete educator review, accessibility/localization checks and age-appropriate usability sessions.

**Release decision: NOT READY.** This is a catalogue-isolation foundation, not a finished educational game collection.
