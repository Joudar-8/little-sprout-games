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
