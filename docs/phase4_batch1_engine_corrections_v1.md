# Phase 4 — Batch 1 Targeted Engine Corrections

**Status:** Implemented on feature branch; CI verification pending.  
**Branch:** `phase4-batch1-engine-corrections`  
**Scope:** Game IDs 1–5 only. Existing catalog, engine identifiers, assets, translations and Firebase contracts are preserved.

## Changes made

### 1. Bubble Letter Pop (ID 1)
- Corrected the mismatch between the singular prompt (“Pop the letter…”) and the previous requirement to pop two duplicate target bubbles.
- Each round now contains one target and age-adjusted distractors.
- Choice count: 2 for level 1, 3 for level 2, 4 for level 3, capped by available locale alphabet entries.
- Correct selection enters the shared transition lock immediately; repeated taps cannot advance twice.

### 2. Rainbow Jellyfish (ID 2)
- Choice count now progresses 2 / 3 / 4 across levels 1 / 2 / 3.
- Added a distinct geometric mark inside each color sample so color is not the only visual signal.
- Existing localized color labels and audio prompts are retained.

### 3. Magic Laundry Sort (ID 3)
- Choice count now progresses 2 / 3 / 3 across levels 1 / 2 / 3.
- Added a geometric marker to each colored basket to reinforce distinction beyond hue.
- Kept the existing clothing-color classification objective and content IDs. This is still a small three-item activity; broader clothing variety and practical-life extensions remain future design work rather than being silently invented here.

### 4. Shape Rocket (ID 4)
- Choice count now progresses 2 / 3 / 4 across levels 1 / 2 / 3.
- Shape identity remains independent of decorative color; the target and options continue to use the existing SVG shape set.

### 5. Soup Pot Counting (ID 5)
- Removed uncontrolled random target quantities.
- Target sequence is deterministic and age-banded:
  - Level 1: 1, 2, 3
  - Level 2: 2, 3, 4
  - Level 3: 3, 4, 5
- Number buttons now expose localized spoken labels to assistive technology.

## Shared interaction reliability
- Added a per-mounted-game transition guard. Only one successful answer can begin a round transition; completed sessions cannot complete again.
- Choice-grid controls and direct bubble/count controls ignore input during a locked transition.
- Pending round timers are tracked and cancelled when the game is unmounted, preventing a delayed completion callback after exit.
- Existing three-round session length, progress callback contract and completion pipeline are unchanged.

## Regression tests
Added `src/gameDifficulty.js` with pure helpers for level normalization, choice counts, deterministic count targets, and exactly-once transition gating. Added `scripts/test-game-difficulty.mjs` and wired it into CI.

Coverage includes:
- valid, invalid and out-of-range levels;
- level-to-choice-count mapping;
- all three count sequences and upper-bound behavior;
- duplicate transition prevention;
- unlocking for the next round;
- exactly-once session completion.

## Known limitations — not claimed as resolved
- Browser/Android UI tests have not yet been added for rendered game interactions.
- No physical Android device test has been performed.
- Full Arabic/RTL and language-specific phonics review is still required.
- Laundry Sort still has only three fixed clothing stimuli; a broader item set needs approved content and localization rather than arbitrary additions.
- The curriculum and game-design documents remain reconstructed drafts pending owner/educational review.

## Acceptance status
These are targeted implementation changes, not Phase 4 completion. Batch 1 must still pass CI, game UI tests, locale/RTL review, accessibility review, and Android runtime smoke testing before being marked complete.


## Session duration and pacing guardrails

Initial target durations for a complete session: 4–6 minutes (ages 3–4), 5–8 minutes (ages 4–5), and 7–10 minutes (ages 5–6). These are targets for design and later validation, not required minimum play times. Do not pad rounds to fill time. Give the child a meaningful learning task, feedback, and a calm completion point; allow safe exit and optional replay/extension. No autoplay, countdown pressure, or reward loops intended to prolong play. If the learning task needs more time, divide it into independently completable sessions.

## Product-owner requirement: different games for each age level


## Product-owner requirement: different games for each age level

**Important acceptance limitation:** the product owner requires different, age-appropriate games/activities for Little Sprout (3–4), Curious Explorer (4–5), and Little Builder (5–6). Reusing the same game in every level with only different choice counts, target quantities, or difficulty parameters is not acceptable. The code changes in this branch are provisional technical corrections; they do not meet or prove this product requirement by themselves.

The next educational design pass must define distinct age-band experiences, including different learning outcomes, scenarios/rules, interaction patterns and reasoning demands. Shared internal engine utilities may be reused, but the child-facing activities must be meaningfully different. Some existing games may be assigned to only one age band; others may be redesigned, split, merged, replaced or supplemented. Catalog size and preservation of old game IDs are secondary to developmental suitability. Any ID changes require an explicit progress/entitlement migration map.

CI for this branch passed on commit `89a52e09768b2dd383230dbd1d636016c59ad9ea` (workflow run `52749266223`), including the new difficulty/transition regression tests, Firebase emulator checks, frontend build, Capacitor sync and Android Debug APK/unit tests. This is technical verification only. It does not validate the age-band design, actual play duration, child comprehension, or physical-device behavior. Keep the PR unmerged until the age-specific redesign and subsequent acceptance checks are complete.
