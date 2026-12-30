# MontiSprout — Game Interaction Design Specifications (Reconstructed Draft v1, Batch 1)

> **Document status: PROPOSED RECONSTRUCTION — NOT THE RECOVERED ORIGINAL AND NOT YET APPROVED.**
>
> The original Phase 3 game design document and technical reviews were not found in the independent recovery search dated 2026-12-30. These specifications are reconstructed from the current game catalog, `src/montessori.js`, `src/gameCatalogMeta.js`, and the proposed curriculum draft. They define acceptance intent for review; they do not assert that the current implementation already meets it.

## 1. Scope and implementation approach

This document specifies the first five currently free numbered games:

1. ID 1 — Bubble Letter Pop
2. ID 2 — Rainbow Jellyfish
3. ID 3 — Magic Laundry Sort
4. ID 4 — Shape Rocket
5. ID 5 — Soup Pot Counting

The repository already has game engines for these IDs, but code presence is not a reason to preserve a weak learning design. Work should be **learning-outcome-led**: verify what works, correct what does not, and redesign or replace a game when the educational case supports it. Preserve IDs, engine identifiers, assets, mascot and UI conventions only where they remain useful; when a game is retired or replaced, provide a reviewed compatibility plan for progress history, entitlements and analytics.

Each game must support:
- the three parent-selected levels (Little Sprout 3–4, Curious Explorer 4–5, Little Builder 5–6);
- child-selected interface, content and audio language independently;
- accessible touch interaction, optional audio, reduced motion and non-color-only cues;
- pause/exit/resume without losing or double-submitting progress;
- guest and registered profiles with the same safe local gameplay semantics;
- one completion event per completed session, safely deduplicated by the existing progress pipeline.

## 2. Shared interaction contract

**Design authority:** the learning objective and developmental suitability take precedence over the existing theme, mechanic or catalog position. If a proposed change to IDs 1–5 is educationally justified, update the specification and engine. If a new game better serves an unmet objective, add it with a new stable ID and documented entitlement/analytics handling. Do not retain a game merely to preserve a count of 36.

### 2.1 Screen states

Every game should have explicit states:
1. `intro` — title, concise objective, optional replayable spoken prompt.
2. `ready` — task presented, no timer pressure.
3. `playing` — accept valid input and provide immediate response.
4. `feedback` — short success acknowledgement or supportive correction.
5. `roundComplete` — show next task or end-of-session state.
6. `sessionComplete` — calm celebration, exit/replay options, one progress completion.
7. `paused` — preserve task and input state.
8. `exiting` — stop audio/animation/listeners and persist safe state.

A state transition must be idempotent where repeated taps could otherwise double-award progress. Ignore input while a transition/feedback lock is active. Do not create a second completion event for a repeated completion tap.

### 2.2 Feedback and retry

- Correct response: immediate positive but restrained acknowledgement; avoid reward inflation.
- Incorrect response: neutral hint, gentle prompt, or visual demonstration; do not use red-only error cues, buzzer sounds, or “wrong” shaming language.
- Permit retries. A retry should not erase already earned progress.
- Hints must not silently count as a correct independent response.
- Do not auto-advance so quickly that the child cannot perceive feedback; respect reduced motion.

### 2.3 Session model

Proposed default: 5 meaningful tasks per short session, with the option to stop earlier and resume. This is a design target, not a hard time limit. Do not force a child to finish a session.

Progress event fields must use the existing schema and identifiers. Do not introduce new client-writable entitlements or parent profile fields. Verify the event contract with existing progress service before implementation.

### 2.4 Audio and language

- Use the selected content language for prompts, labels and examples.
- Use the selected audio language for narration/voice independently.
- Provide mute and replay controls.
- Important information must also be visible.
- Language-specific alphabet and phonics content must be selected by locale, not merely translated labels.
- Arabic UI must be RTL; alphabet activity order and glyph forms require Arabic-specific validation, not generic mirroring.
- If an audio asset is missing, remain fully playable with visual instructions and a safe language fallback.

### 2.5 Accessibility

- Minimum touch target should meet the app's accessibility standard (target 48dp or larger).
- No time-based penalty.
- Color must not be the only discriminating signal.
- Provide sufficient contrast, visible focus/pressed state and screen-reader labels for controls.
- Respect reduced motion and avoid flashing.
- Provide a parent-facing exit path and predictable pause/resume.

---

## 3. Game 1 — Bubble Letter Pop

**Catalog:** ID 1  
**Engine:** `bubble-letters`  
**Existing aim:** phonemic awareness and letter–sound association.  
**Primary domain:** language.

### Learning objective

The child notices a target letter or sound and selects the matching letter. The game supports early phonological awareness; it must not imply that letter recognition alone equals reading proficiency.

### Core loop

1. Present one target letter or a spoken/visual sound prompt.
2. Show a small field of floating letter bubbles.
3. Child taps the matching bubble.
4. Provide positive feedback on a match; otherwise offer a gentle replay/hint and allow another attempt.
5. After a small set of tasks, present a session-complete state.

### Level variants

| Level | Suggested content |
|---|---|
| Little Sprout | familiar initial sounds and a very small set of clearly distinct letters; optional adult-guided audio; avoid requiring independent phoneme production |
| Curious Explorer | expand the letter set; match a displayed letter to its corresponding sound or familiar picture cue |
| Little Builder | mixed review of familiar letters, initial-sound association and simple sequencing where appropriate to the selected language |

### Language rules

- English: use validated English letter names and phonemes; distinguish letter name from sound.
- Slovak/Czech/German/French/Hungarian: use locale-specific letter inventory, diacritics and sound examples.
- Arabic: use Arabic letter forms and validated MSA phoneme/audio content; consider isolated/initial/medial/final forms only if the learning objective explicitly teaches positional forms. Do not simply transliterate English examples.
- Never shuffle grapheme/phoneme mappings across locales.

### Acceptance criteria

- Correct target selection increments the task exactly once.
- Incorrect selection does not advance or penalize; hint/replay remains available.
- Multiple rapid taps cannot complete two tasks or double-count one answer.
- Locale changes update the letter set and spoken content, not only translated UI labels.
- Missing audio does not block play.
- The activity remains usable without color as a cue.
- Exit/reopen does not create duplicate completion events.

---

## 4. Game 2 — Rainbow Jellyfish

**Catalog:** ID 2  
**Engine:** `jellyfish-colors`  
**Existing aim:** visual discrimination of primary and secondary colors.  
**Primary domain:** sensorial.

### Learning objective

The child discriminates and matches colors using clear, accessible visual samples. The activity must not assume color perception is identical for every child.

### Core loop

1. Present a target color sample and a simple spoken/visual prompt.
2. Present a small group of jellyfish choices.
3. Child selects the matching color.
4. Confirm the match and move to a new sample after feedback.
5. End after a short set or when the child chooses to stop.

### Level variants

| Level | Suggested content |
|---|---|
| Little Sprout | match identical high-contrast color samples from two choices; use distinct patterns/icons as secondary cues |
| Curious Explorer | choose among three or four colors; introduce common color names and simple sorting |
| Little Builder | compare a wider set including secondary colors and carefully selected shades; introduce simple color grouping |

### Acceptance criteria

- Every task has one unambiguous correct answer.
- Choices remain distinguishable without relying solely on color (e.g. stable pattern, symbol or label when appropriate).
- Do not use color combinations that are difficult to distinguish at small sizes.
- Avoid culturally variable color naming assumptions; use locale-reviewed color words.
- Reduced-motion mode removes unnecessary jellyfish movement without removing task information.
- Audio can be replayed and is never the only instruction.
- Correct and incorrect taps behave consistently with the shared feedback contract.

---

## 5. Game 3 — Magic Laundry Sort

**Catalog:** ID 3  
**Engine:** `laundry-sort`  
**Existing aim:** order, classification and daily care of clothing.  
**Primary domain:** practical life.

### Learning objective

The child classifies familiar clothing items using one clearly stated property and practices care-related vocabulary. The game should avoid reinforcing stereotypes about clothing, gender or household roles.

### Core loop

1. Show one or more baskets labelled by a visible attribute.
2. Present a clothing item.
3. Child places or taps the appropriate basket.
4. Give feedback and show the item in its destination.
5. Continue with a short set of items.

### Level variants

| Level | Suggested content |
|---|---|
| Little Sprout | sort a few familiar items by one obvious attribute, with a demonstrated example |
| Curious Explorer | sort by color, clothing type or clean/dirty status, one rule per round |
| Little Builder | switch between clearly explained sorting rules or identify the rule; do not combine multiple hidden rules |

### Acceptance criteria

- The sorting rule is explicit and stable for the round.
- An item has one correct destination under the current rule.
- Drag-and-drop has an equivalent tap-to-select/tap-to-place interaction for motor accessibility.
- Invalid drop targets provide gentle feedback and do not lose the item.
- Do not imply that household care is the responsibility of one gender or family role.
- A child can pause and resume without duplicated or missing items.
- Round completion is emitted once only.

---

## 6. Game 4 — Shape Rocket

**Catalog:** ID 4  
**Engine:** `shape-rocket`  
**Existing aim:** geometric shape recognition and spatial perception.  
**Primary domain:** sensorial.

### Learning objective

The child identifies and matches basic geometric shapes, gradually attending to shape rather than incidental size, color or orientation.

### Core loop

1. Present a target shape in a clear, uncluttered area.
2. Show candidate shapes.
3. Child selects the matching shape.
4. Confirm with a calm visual effect and optional shape name.
5. Repeat with a short progression.

### Level variants

| Level | Suggested content |
|---|---|
| Little Sprout | match identical circles, squares and triangles with obvious differences |
| Curious Explorer | identify shapes when color/size/orientation vary; add rectangle and other familiar shapes |
| Little Builder | classify by defining properties and compare similar shapes; avoid requiring formal geometry vocabulary beyond the intended objective |

### Acceptance criteria

- Correctness is based on geometric identity, not color.
- Rotation or scale does not accidentally change correctness unless orientation/size is the explicit learning objective.
- Shape labels and examples are reviewed for each locale.
- Shape names are available as text and optional audio.
- Candidate hit areas are generous and do not overlap.
- The game can be completed without relying on motion or animation.
- Correct/incorrect responses and session completion follow the shared contract.

---

## 7. Game 5 — Soup Pot Counting

**Catalog:** ID 5  
**Engine:** `soup-count`  
**Existing aim:** one-to-one correspondence between quantity and numeral 1–5.  
**Primary domain:** math.

### Learning objective

The child counts a small set by matching one object to one count and associates the resulting quantity with a numeral. The initial range is 1–5 as described in existing Montessori metadata.

### Core loop

1. Present a target numeral or a quantity request.
2. Show a pot and a set of countable ingredients.
3. Child adds or selects the requested number of items.
4. Provide feedback that supports one-to-one counting.
5. Repeat with a short sequence of quantities.

### Level variants

| Level | Suggested content |
|---|---|
| Little Sprout | count 1–3 objects with clear spacing and optional spoken counting |
| Curious Explorer | count and match quantities 1–5; use one-to-one placement |
| Little Builder | compare quantities and practise a larger range only after 1–5 is secure; any extension beyond 5 must be separately reviewed and tested |

### Number and locale rules

- Use locale-appropriate numeral glyphs and spoken number words.
- Arabic language support requires a reviewed decision on Arabic-Indic versus Western digits per locale/content setting; do not switch glyph systems inconsistently within a task.
- Keep mathematical quantity invariant when text direction changes.
- Ensure objects are spatially separated enough to count individually.
- Avoid ambiguous overlap, decorative items that look countable, or animations that obscure objects.

### Acceptance criteria

- Each countable object can be selected/placed only once.
- The task verifies both quantity and numeral association where intended.
- Tapping rapidly cannot add the same object twice.
- If the child loses count, allow recounting and visual one-to-one support.
- No timer or penalty for slow counting.
- The game remains understandable with audio muted.
- Session completion is emitted exactly once.

---

## 8. First-batch shared test matrix

Implement deterministic unit tests for pure game rules where possible, then interaction tests against the actual UI/controller. Do not write tests that merely restate implementation details.

| Test area | Required cases |
|---|---|
| Core answer rules | valid answer, invalid answer, boundary values, no-answer state |
| Input resilience | rapid repeated taps, tap during feedback, duplicate drag/drop, double completion |
| Round lifecycle | next round, last round, restart, pause/resume, exit during feedback |
| Persistence | interrupted session, retry after reconnect, no duplicate progress completion |
| Localization | all supported locales have safe fallback; locale changes affect game content where linguistically relevant |
| Arabic/RTL | layout direction, mixed text/numerals, target ordering, touch coordinates |
| Accessibility | no color-only cue, large hit targets, reduced motion, audio muted/replayed |
| Child safety | no forced timer, no external links/ads/purchase prompts in play flow |

## 9. Definition of done for Batch 1

A game is not “done” solely because it builds or renders. For each of IDs 1–5:

- [ ] Product/education reviewer approves the objective and the single primary age-band assignment.
- [ ] Current implementation is mapped to this spec; defects are logged before code edits.
- [ ] Unit tests cover core answer logic and boundaries.
- [ ] UI tests cover lifecycle and repeated-input protection.
- [ ] Supported locales have verified content and safe fallback.
- [ ] Arabic RTL and locale-specific phonics/number behavior reviewed where applicable.
- [ ] Accessibility checks pass.
- [ ] Existing Firebase progress event is emitted once, safely deduplicated.
- [ ] CI passes.
- [ ] Android emulator test passes.
- [ ] Physical-device smoke test is recorded before release sign-off.

**Current decision:** Batch 1 specifications are draft proposals. No game is approved or declared complete by this document.


## Session duration and pacing requirements

The initial target for a complete play session is 4–6 minutes for ages 3–4, 5–8 minutes for ages 4–5, and 7–10 minutes for ages 5–6. These are design targets to validate with child usability testing, not mandatory minimums or maximums. Each game must reach a meaningful learning-and-feedback cycle before its natural ending, avoid padding rounds merely to fill time, and offer optional replay/extension rather than forced continuation. Provide a clear exit and safe progress handling. Do not add countdown pressure or autoplay. If a learning objective needs more time, split it into independently completable short sessions.

## Mandatory age-specific game design contract


## Mandatory age-specific game design contract

The product owner has clarified that **each age level must have different games/activities**. It is not acceptable to present the same game in every level and merely increase the number of choices or difficulty. This requirement overrides any earlier assumption in this draft that all five numbered games should be delivered unchanged to all three levels.

For every proposed game, specify:
1. Exact target age band(s) and developmental rationale.
2. A distinct learning objective and observable evidence of learning.
3. The actual child-facing scenario, rules, actions and reasoning demand.
4. Why this activity is different from the corresponding activities in the other age bands.
5. Entry support, hints, feedback and how scaffolding is reduced appropriately.
6. Expected session duration, meaningful task count and a natural stopping point.
7. Accessibility, localization, audio, parent extension and off-screen transfer.

A shared technical engine is permitted, but reuse of an engine does not justify reuse of the same game experience. Differences must be educationally substantive: objective, mechanic, scenario, complexity of reasoning and/or independence. Merely changing distractor count, target quantity, speed, or artwork is insufficient.

The current Batch 1 engine corrections are therefore **provisional technical work only**. They demonstrate transition reliability and some parameterized complexity, but they do not prove compliance with age-specific game differentiation. Before Batch 1 is accepted, redesign the age-band catalogue and either assign each game to suitable age band(s) or create genuinely distinct activities for the bands. Do not retain IDs or game count at the expense of age suitability. If IDs are retired or split, provide a migration mapping for historical progress and entitlements.
