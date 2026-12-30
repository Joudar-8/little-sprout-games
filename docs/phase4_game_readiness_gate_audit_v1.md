# Phase 4 — Educational Game Readiness Audit (Gate A)

**Audit date:** 2026-12-30  
**Repository:** `Joudar-8/little-sprout-games`  
**Audit base:** `7a73517f21f4e12457ba86a06501e5f6aabf7f5e`  
**Branch:** `phase-game-readiness-audit`  
**Scope:** Read-only inventory of the current game catalog, engine dispatch, curriculum metadata, and test evidence. No game implementation or production configuration was changed.

## Executive decision

**Gate A: NOT PASSED — implementation must not start yet.**

The repository already contains substantial game code. This audit is not treating the 30 numbered games as blank work. It found 30 catalog entries with 30 distinct engine identifiers, plus six signature-game entries (IDs 31–36). The existing engine dispatch contains handlers for the numbered game engines and delegates the six signature engines to `src/signatureEngines.js`.

Code presence is not evidence that learning progression, age suitability, accessibility, localization, and gameplay behavior have been validated. Prior project work records that Phase 2 and Phase 3 deliverables were authored as separate artifacts (`phase2_curriculum_and_games_framework.md`, `phase3_game_design_document.md`, and `phase3_technical_reviews.md`). An independent recovery search reported NOT FOUND across the local workspace/project directories, conversation artifact directory, all Git branches/history, and Google Drive. There is no evidence these exact files were committed. Their complete original contents are therefore unavailable and cannot be treated as approved acceptance criteria. This is a confirmed recovery failure, not proof that no related planning work ever occurred. Existing `minLevel` values (1–3) do not, by themselves, define the three intended age bands (3–4, 4–5, and 5–6) or demonstrate age-appropriate progression.

No dedicated automated gameplay test suite was found in the repository tree. Recent CI validates platform, Firebase, sync, migration, and Android build paths; it must not be interpreted as proof that all game mechanics are correct.

## Catalog inventory

### Numbered core catalog (IDs 1–30)

| ID | Existing catalog title | Engine | Current free flag |
|---:|---|---|---|
| 1 | Bubble Letter Pop | `bubble-letters` | Yes |
| 2 | Rainbow Jellyfish | `jellyfish-colors` | Yes |
| 3 | Magic Laundry Sort | `laundry-sort` | Yes |
| 4 | Shape Rocket | `shape-rocket` | Yes |
| 5 | Soup Pot Counting | `soup-count` | Yes |
| 6 | Dino Fossil Dig | `fossil-dig` | No |
| 7 | Space Cat Logic | `odd-one-out` | No |
| 8 | Jungle Patterns | `jungle-pattern` | No |
| 9 | Submarine Size Sort | `submarine-size` | No |
| 10 | Cupcake Match | `cupcake-memory` | No |
| 11 | Opposites Hourglass | `opposites-match` | No |
| 12 | Puppy Paw Path | `puppy-path` | No |
| 13 | Ice Cream Stack | `ice-cream-stack` | No |
| 14 | Hatching Dino Egg | `egg-hatch` | No |
| 15 | Bunny Vet Clinic | `bunny-vet` | No |
| 16 | Meadow Xylophone | `piano-meadow` | No |
| 17 | Weather Dress-Up | `weather-bear` | No |
| 18 | Shadow Safari | `shadow-safari` | No |
| 19 | Farm Harvest Basket | `harvest-sort` | No |
| 20 | Firefly Night Jar | `firefly-count` | No |
| 21 | Traffic Light Bus | `traffic-light` | No |
| 22 | Emotion Monsters | `emotion-monsters` | No |
| 23 | Number Bubbles | `bubble-numbers` | No |
| 24 | Garden Bug Homes | `bug-habitat` | No |
| 25 | Color Mixing Lab | `color-mix` | No |
| 26 | Star Constellations | `star-connect` | No |
| 27 | Alphabet Train | `train-letters` | No |
| 28 | Recycling Heroes | `recycle-sort` | No |
| 29 | Mirror Butterfly | `butterfly-mirror` | No |
| 30 | Sleepy Owl Bedtime | `bedtime-owl` | No |

### Signature catalog (IDs 31–36)

| ID | Existing title | Engine |
|---:|---|---|
| 31 | Color & Shape Detective | `color-shape-detective` |
| 32 | Little Number Garden | `little-number-garden` |
| 33 | Sound Detective | `sound-detective` |
| 34 | My Daily Routine | `my-daily-routine` |
| 35 | Feelings Garden | `feelings-garden` |
| 36 | Nature Explorer | `nature-explorer` |

**Catalog review status:** the 36 existing entries are the current inventory, not a fixed educational ceiling or a requirement to keep every game. Games may be redesigned, renamed, replaced, retired or supplemented when curriculum review shows a better option. Preserve stable IDs and historical progress/entitlements where practical; any retirement or replacement requires an explicit compatibility and entitlement decision. Do not silently reassign an old ID to a different learning objective.

## First implementation batch candidate

The existing first five free entries are the logical first batch for controlled verification, not because their current implementation is presumed correct:

1. **ID 1 — Bubble Letter Pop:** letter recognition and letter–sound/word association.
2. **ID 2 — Rainbow Jellyfish:** visual color discrimination.
3. **ID 3 — Magic Laundry Sort:** practical-life classification and sorting.
4. **ID 4 — Shape Rocket:** geometric shape recognition.
5. **ID 5 — Soup Pot Counting:** quantity-to-numeral matching.

The current engine code already contains handlers for these mechanics. The next work should therefore be a learning-outcome-led review. Retain and test existing mechanics when they are sound; redesign or replace them when they fail the approved educational objective. Do not rewrite solely for novelty, and do not preserve code solely because it already exists.

## Gate A blockers

| Gate requirement | Current evidence | Status |
|---|---|---|
| Authoritative curriculum for ages 3–4, 4–5, and 5–6 | Phase 2 framework was previously authored, but its source artifact is not present in the repository or accessible Library | BLOCKED — RECOVER SOURCE |
| Per-game learning objective, prerequisites, difficulty progression, and success criteria | Some Montessori aim metadata exists in `src/montessori.js`; no complete acceptance spec | PARTIAL |
| Per-game interaction states, rules, feedback, retry, completion, and edge cases | Phase 3 GDD was previously authored, but its source artifact is not present in the repository or accessible Library | BLOCKED — RECOVER SOURCE |
| Language and audio behavior per child profile, including Arabic RTL and independent audio language | Localization/audio infrastructure exists; game-by-game acceptance matrix not found | PARTIAL |
| Game-specific automated tests for the first batch | No dedicated game-engine test suite found in repository tree | BLOCKED |
| Catalog integrity and preservation | IDs 1–30 plus signature IDs 31–36 found in source | PASS (inventory only) |

## Required work before Gate A can pass

1. Approve the reconstructed Phase 2 curriculum framework, including Montessori-inspired and other suitable evidence-informed early-childhood approaches, explicitly mapping learning objectives and progression to the three age bands.
2. Review and approve Phase 3 interaction specifications for the current game inventory, beginning with IDs 1–5; allow redesign, retirement and new games where the learning case warrants it. Each specification must define objective, age-band variants, round structure, input, feedback, retry behavior, completion, accessibility, and localization/audio requirements.
3. Reconcile each specification against the current engine implementation. Record defects and decisions before changing game code.
4. Add deterministic tests for game rules and progression. Tests must cover correct and incorrect answers, repeated taps, completion exactly once, cleanup between rounds, language fallback, and RTL-sensitive layout behavior where relevant.
5. Re-run the complete existing CI suite after game-specific changes.

## Non-goals and safety boundaries

- This audit does not implement, redesign, or remove any game.
- It does not merge to `master`, deploy Firebase, create production resources, publish the app, or change account deletion behavior.
- It does not certify Montessori accreditation or claim educational effectiveness.
- It does not treat passing platform CI as proof of child usability or real-device runtime quality.

## Evidence locations

- Catalog and numbered game definitions: `src/games.js`
- Numbered game category/level metadata and six signature game definitions: `src/gameCatalogMeta.js`
- Numbered engine dispatch: `src/engines.js`
- Signature engine dispatch: `src/signatureEngines.js`
- Existing Montessori area/aim metadata: `src/montessori.js`
- Localization/game content: `src/i18n.js`, `src/i18nGameData.js`, `src/i18nPlatform.js`
- Existing platform/CI checks: `.github/workflows/ci.yml`

**Updated status (2026-12-30):** The independent recovery search confirmed the original Phase 2/3 files were not found. Three clearly labelled replacement working drafts have now been created on this audit branch: `docs/phase2_curriculum_and_games_framework_reconstructed_v1.md`, `docs/phase3_game_design_batch1_reconstructed_v1.md`, and `docs/phase3_technical_review_batch1_reconstructed_v1.md`. These are new proposals, not recovered originals or approved historical decisions. Gate A remains closed pending product/educational review, confirmation of the P0 technical questions, and dedicated batch-one tests.


## Product-owner clarification — distinct games by age band (2026-12-30)

The product owner explicitly requires different games for each age group. It is not acceptable to expose the same game in all three levels and merely increase the number of choices, quantities, speed or difficulty. Each retained game must have one primary age-band assignment and a distinct child-facing objective, scenario, rules, interaction and reasoning demand. Shared code/rendering helpers may be reused, but the child experience must be meaningfully different. The catalogue may be restructured, merged, replaced or expanded based on educational merit.

A code-informed first allocation and risk review is recorded in `docs/game_catalog_pedagogical_review_v1.md`. This is a proposal, not educational approval. It flags generic mechanics currently reused across multiple titles (sorting baskets, memory pairs, pattern completion, object counting and number-sequence tapping) for redesign or consolidation.

### Additional mandatory Phase 4 readiness checks

- Every retained/new game has exactly one primary band: Little Sprout 3–4, Curious Explorer 4–5, or Little Builder 5–6.
- No cross-band duplication with parameter-only difficulty changes.
- Each game has a written observable learning objective, prerequisites, distinct interaction/rules, scaffolding, feedback/retry, accessibility and language/audio requirements.
- Session pacing is justified by meaningful task structure, not by padding or a forced timer. Initial design targets are 4–6 minutes (3–4), 5–8 minutes (4–5), and 7–10 minutes (5–6); these are hypotheses to validate, not guaranteed durations or minimum quotas.
- Each session has a natural stopping point, optional continuation/replay and no countdown pressure.
- Game-specific tests and full CI are required for code correctness; educator review and age-appropriate child usability testing are separate evidence and cannot be replaced by CI.
- Any game ID retirement, split, merge or reassignment must include explicit progress, parent-report, offline-sync, guest-migration and entitlement compatibility rules. Historical progress must not silently become mastery of a different learning objective.

**Gate A remains NOT PASSED.** Passing technical tests or fixing existing engines does not demonstrate age appropriateness or pedagogical quality. PR #3's initial engine corrections remain provisional technical work and do not satisfy this age-specific catalogue requirement.
