# MontiSprout — Phase 3 Technical Review (Reconstructed, Batch 1)

> **Document status: NEW TECHNICAL REVIEW — NOT THE RECOVERED ORIGINAL.**
>
> The original `phase3_technical_reviews.md` was not found in the independent recovery search. This review is a fresh, source-based inspection of the current batch-one engine branches on `phase-firebase-security-upgrade-validation`. It is not a record of prior approval and is not a substitute for runtime testing.

**Reviewed source revision:** `7a73517f21f4e12457ba86a06501e5f6aabf7f5e`  
**Primary source:** `src/engines.js`  
**Supporting sources:** `src/games.js`, `src/gameCatalogMeta.js`, `src/montessori.js`  
**Review type:** static code inspection only; no source code modified.

## 1. Executive result

**Batch 1 is not ready for a “complete” or “validated” designation.** The five engine branches exist, but the inspected code reveals several design/implementation questions that must be resolved and covered by tests before changes are accepted.

This review identifies candidate defects and gaps from source inspection. They are not all confirmed runtime defects; some require checking helper behavior and actual rendering.

## 2. Findings

### F1 — Bubble Letter Pop uses duplicate target bubbles and requires two successful pops

**Evidence:** The `bubble-letters` branch constructs choices with `[targetObj, targetObj, ...distractors]`, sets `remaining = 2`, and only advances after two matching bubbles are popped.

**Risk:** The child is asked to identify the same target twice in one round. This may be an intentional “pop both” mechanic, but it is not stated in the current learning objective or reconstructed game specification. It may add repetition without a clear learning benefit and could make the interaction feel like a duplicate target bug.

**Required decision:** Confirm whether the intended mechanic is “find and pop both matching letters” or “find one target letter.” Align prompt language, spec and tests. Do not silently change behavior.

**Tests:** exactly one completion per round; tapping one matching target; tapping both; tapping the same popped bubble twice; rapid taps; distractor selection; all supported locale letter inventories.

### F2 — Bubble Letter Pop does not visibly apply the selected age-band level in the inspected branch

**Evidence:** The branch builds a pool from `content.alphabet`, selects a target and four distractors, but the shown logic does not use the `level` variable to constrain the letter pool or choice count.

**Risk:** The three age bands may receive effectively identical task complexity unless the content pool is already level-filtered upstream. That filtering was not established by this branch inspection.

**Required decision:** Trace the content provider and prove age-specific content is applied before engine selection. If not, add explicit reviewed level configuration.

### F3 — Rainbow Jellyfish always presents four color choices in the inspected branch

**Evidence:** The branch uses `pickRandom(keys, 4)` for every round. The handler itself does not vary choice count by `level`.

**Risk:** The Little Sprout experience may be unnecessarily difficult, and the three-level progression may not exist unless configured upstream.

**Required decision:** Trace upstream filtering/configuration; otherwise implement level-specific choice counts and a reviewed color sequence.

### F4 — Rainbow Jellyfish uses color as the principal answer signal

**Evidence:** Candidate options are colored blobs and labels; target is a color word/prompt.

**Risk:** Color-only discrimination can exclude or frustrate children with color-vision differences or low-contrast displays. A text label may help some children but is not a complete equivalent for pre-readers.

**Required decision:** Add a consistent non-color cue (shape, pattern, symbol or optional spoken label) that does not give away the answer. Verify contrast and color independence.

### F5 — Magic Laundry Sort currently cycles through a fixed set of three clothing/color pairs

**Evidence:** The `laundry-sort` branch defines three categories (red, blue, yellow) and three corresponding fixed clothing icons, then selects the current item by round index.

**Risk:** The apparent sorting task may reduce to matching a single pre-paired icon/color to a basket rather than a broader classification activity. The task has limited variety, and age progression is not visible in this branch.

**Required decision:** Confirm whether color sorting is the approved objective or whether the child is expected to classify clothing by type/attribute. Define item pools and one unambiguous rule per round. Keep the practical-life framing honest; a color matching game alone is not evidence of clothing-care learning.

**Accessibility note:** Current choice cards expose colored basket styling. Verify that color is not the only distinction.

### F6 — Shape Rocket uses a fixed four-choice set in the inspected branch

**Evidence:** The branch calls `pickRandom(shapeKeys, 4)`; no direct level-dependent choice count is visible.

**Risk:** The task complexity may be identical for all levels. Shape orientation, size and color invariance are not established by this code excerpt.

**Required decision:** Verify upstream level-specific shape filtering or define level variants. Add property-based tests that correctness depends on shape identity rather than decorative color. Confirm target/distractor shapes are distinct and accessible.

### F7 — Soup Pot Counting generates a randomized quantity and fixed numeral options 1–5

**Evidence:** The branch computes `round + 1 + Math.floor(Math.random() * 2)`, clamps the result to 1–5, renders that many repeated emoji objects, and always offers numeral buttons 1–5.

**Risk:** Randomness may produce uneven or repeated coverage; exact progression is not deterministic. The code excerpt does not show a level-specific range or a child-friendly one-to-one counting interaction (the task asks the child to identify a numeral after seeing a set).

**Required decision:** Confirm whether the objective is quantity-to-numeral recognition or physically matching one object to one count. Use deterministic seeded tests. Confirm that the random quantity distribution is balanced and all values in the intended range are reachable.

### F8 — Game completion and repeated-input protection need explicit verification

**Evidence:** Several branches call `showFeedback(true)` followed by `nextRoundOrWin()`; the soup counter also calls `nextRoundOrWin()` after a correct numeral selection. The engine includes asynchronous feedback/round transitions.

**Risk:** A rapid second tap or transition race could potentially cause duplicate advancement or completion unless the shared helper guards against it. Static excerpts do not prove the helper's lock semantics.

**Required tests:** double tap, rapid multi-touch, tap during success feedback, completion on final task, restart after completion, pause/exit during transition, and exactly-once progress event.

### F9 — No dedicated batch-one game test suite was identified in the repository inventory

**Evidence:** Existing CI validates platform/Firebase/Android foundation, but the audited source tree did not show a focused deterministic game-rule suite for IDs 1–5.

**Risk:** Changes to game mechanics can regress without the broader CI detecting them.

**Required action:** Extract pure deterministic rules/configuration where feasible and add engine/UI lifecycle tests. Tests should assert educational behavior, not merely source implementation details.

## 3. Prioritized remediation plan

| Priority | Work | Exit evidence |
|---|---|---|
| P0 | Confirm intended Bubble Letter Pop duplicate-target mechanic | Product/education decision recorded; tests match approved behavior |
| P0 | Trace level/content filtering for all five engines | Source path and tests prove all three levels receive approved configurations |
| P0 | Verify transition locking and exactly-once completion | Deterministic rapid-input and lifecycle tests pass |
| P1 | Add non-color cues to Jellyfish and verify basket accessibility | Accessibility review and UI tests |
| P1 | Clarify Laundry Sort's learning objective and item variation | Approved task model and test matrix |
| P1 | Verify Shape Rocket invariance and shape choice progression | Rule tests across size/color/orientation |
| P1 | Make Soup Pot Counting quantity generation deterministic in tests | Seeded tests and range coverage evidence |
| P2 | Add broader locale/RTL/audio test coverage | Locale matrix passes; phonics and numeral content reviewed by language specialists |

## 4. Runtime validation still required

This static review does not establish:
- Android emulator or physical-device usability;
- actual touch target sizes on small screens;
- screen-reader semantics;
- animation timing and reduced-motion behavior;
- audio routing and language independence;
- Arabic RTL behavior in rendered game scenes;
- correct progress event emission in a real gameplay session.

These require browser/game integration tests and Android emulator/device testing.

## 5. Review disposition

- **Code exists:** yes, all five engine branches are present.
- **Learning progression validated:** no.
- **Interaction specifications approved:** no.
- **Game-specific tests verified:** no.
- **Ready to declare Batch 1 complete:** no.

Do not rewrite the five engines wholesale. First resolve the P0 questions, add tests around current behavior, then make the smallest evidence-backed corrections.

## Product-owner clarification: age-specific experiences


## Product-owner clarification: age-specific experiences

The product owner has explicitly required different games/activities for the three age levels. A single activity reused across ages with only a larger choice set or harder values does **not** satisfy the requirement. Accordingly, the earlier candidate fixes that add level-based choice counts or target sequences are technical improvements only; they are not educational sign-off. The review must now compare the actual child-facing activity, objective, rules, cognitive demand, prompts and session pacing for each age band. Shared engine code is acceptable, but the experiences must be meaningfully distinct. Revisit all five games under this requirement before marking Batch 1 complete; redesign, reassign, split, merge or replace them where appropriate. Preserve progress/entitlement compatibility through an explicit migration plan rather than preserving unsuitable content.
