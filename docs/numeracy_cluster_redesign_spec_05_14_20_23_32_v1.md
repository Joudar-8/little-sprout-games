# Numeracy cluster: games 5, 14, 20, 23 and 32 (v1)

**Status:** curriculum and redesign proposal; not approved or implemented.  
**Repository review:** `src/engines.js`, `src/signatureEngines.js`, `src/games.js`, and `src/gameCatalogMeta.js` on `phase-content-roadmap-and-game-audit`.  
**Purpose:** give overlapping number games distinct, observable learning objectives rather than keeping several versions of “look at a number and tap the answer”.

## 1. What the current code actually does

| Game | Current engine | Observed mechanic | Main limitation |
|---|---|---|---|
| #5 Soup Pot Counting | `soup-count` | Shows 2–5 repeated objects and asks the child to choose a numeral. | Does not require touching/counting each object or demonstrate one-to-one correspondence. |
| #14 Hatching Dino Egg | `egg-hatch` | Child taps an egg a target number of times (3, 4, then 5); dots fill with each tap. | Counts taps, not objects. The target is already stated, and the child can complete the task without understanding quantity. |
| #20 Firefly Night Jar | `firefly-count` | Same count-and-select implementation as #5, with a different theme. | Duplicate mechanic; no distinct objective. |
| #23 Number Bubbles | `bubble-numbers` | Shows a target numeral and asks the child to pop two bubbles carrying that same numeral among distractors 1–9. | Recognises a printed numeral; duplicate bubbles do not connect symbol to quantity. |
| #32 Little Number Garden | `little-number-garden` | Levels 1–2 show repeated seed icons and ask for the numeral; level 3 presents a symbolic addition equation and answer choices. | Abrupt progression; early levels repeat counting games and level 3 does not require children to compose or manipulate quantities. |

The current game catalogue's `minLevel` field is an unlock threshold, not a validated age-band assignment. The provisional age recommendations below require educator review and formative testing.

## 2. Recommended distinct roles

### #5 Soup Pot Counting — one-to-one counting and cardinality

**Provisional age fit:** 3–4.

Retain the soup theme only if the task is rebuilt around deliberate counting:
- Present a small, well-spaced set, starting with 1–3 objects.
- Let the child touch or select each object once; visibly mark counted objects without hiding them.
- Prevent accidental double-counting through a clear interaction state.
- Ask “How many altogether?” only after the child has had a chance to count.
- Gradually vary object positions and quantities up to 5; do not make quantity depend on visual density or object size.
- Offer a “count together” scaffold and allow replay.

**Evidence of the objective:** the child coordinates one count word/number with each distinct object and understands that the final count names the total set. A correct numeral tap alone is insufficient evidence.

### #20 Firefly Night Jar — compare quantities

**Provisional age fit:** 4–5.

Use the jar theme for a genuinely different objective:
- Show two groups side by side, with quantities chosen from a carefully controlled range.
- Ask which group has more, fewer, or whether they have the same number.
- Vary spacing and arrangement so the child cannot rely only on which group looks wider or denser.
- Allow the child to count either group as a strategy; do not require speed or mental calculation.
- Include equal groups and near comparisons, not only obvious differences.
- Use spoken and visual representations of “more”, “fewer” and “same”; validate every locale's natural wording.

**Evidence of the objective:** the child compares cardinalities, including when spatial arrangement changes. If #20 cannot be made distinct and tested, merge it with #5 and use the freed catalogue slot for another numeracy objective.

### #14 Hatching Dino Egg — subitizing small quantities

**Provisional age fit:** 3–4, subject to educator review.

Replace tap-counting with a short “quick look” quantity-recognition experience:
- Show a small arrangement of 1–3 objects or dots briefly but comfortably; do not use a speed timer.
- Hide or cover the set, then ask “How many did you see?”
- Offer numeral and/or quantity choices appropriate to the child's current learning stage.
- Begin with familiar, recognisable arrangements; later vary dot positions while keeping the quantity small.
- Include an optional replay and an alternative count-it-together route.
- Never imply that a child must answer instantly or that slower counting is failure.

**Evidence of the objective:** the child recognises a small quantity without needing to count each item. A child who chooses to count still receives supportive feedback, but the activity should not claim to measure innate ability or cognitive speed.

### #23 Number Bubbles — numeral-symbol recognition

**Provisional age fit:** 4–5 or 5–6; determine through local curriculum mapping.

Keep this as the narrow symbol-recognition game, not a quantity-counting game:
- Present a spoken number word or a small quantity representation, then ask the child to find the matching numeral.
- Do not display the target numeral in the prompt if the objective is to retrieve that symbol from a word/quantity cue.
- Start with a small, familiar numeral range and expand only after validation.
- Ensure distractors are visually distinguishable and do not depend on confusing glyph forms.
- Localize numeral glyphs, directionality, number words and audio; check Arabic-Indic versus Western digits and locale expectations rather than assuming one convention.
- Provide a non-audio path and replay where supported.

**Evidence of the objective:** the child connects a numeral symbol with its spoken number word or an already-understood quantity. If the task only asks the child to match an identical printed glyph, label it strictly as visual numeral matching, not number sense.

### #32 Little Number Garden — compose and decompose quantities

**Provisional age fit:** 5–6, pending curriculum review.

Redesign the whole progression around part–whole understanding:
- Start with a visible whole group that can be split into two parts.
- Let the child move objects between two spaces and see that the total stays the same when objects are rearranged.
- Ask “How many here, and how many there?” and then “How many altogether?”
- Progress to joining two small groups using objects, images or a number line before introducing a symbolic equation.
- Introduce addition notation only after the concrete and pictorial representations are secure.
- Vary the parts while keeping the total small; include more than one way to make the same total.
- Keep the child's objects visible during reasoning and allow a count-all strategy.

**Evidence of the objective:** the child understands a quantity as composed of parts and can connect the concrete/pictorial model to an addition statement. A correct answer to a bare symbolic equation is not enough to validate the full objective.

## 3. Cluster-wide progression (provisional)

1. **Recognise small quantities:** #14 (subitizing 1–3).
2. **Count a set accurately:** #5 (one-to-one correspondence and cardinality).
3. **Compare sets:** #20 (more, fewer, same).
4. **Connect number representations:** #23 (spoken number / quantity cue to numeral).
5. **Compose and decompose:** #32 (part–whole and early addition).

This is a design map, not a compulsory linear curriculum. Children may encounter these skills in different orders, and all games must support repetition without penalty.

## 4. Cross-cutting quality and localization gates

- Numeracy educators must review the distinction between subitizing, counting, comparing, numeral recognition and part–whole reasoning.
- Check quantity arrays for perceptual bias: size, spacing, density, alignment and object grouping must not accidentally reveal or obscure the answer.
- Use consistent one-to-one touch feedback and prevent duplicate or missed selections.
- Check number words, plural forms, numeral glyphs, reading direction, audio pronunciation and early-math conventions with native reviewers in en-US, en-GB, fr-FR, sk-SK, cs-CZ, de-DE, hu-HU and Arabic.
- For Arabic, explicitly validate digit conventions and right-to-left layout with educators; do not mechanically mirror mathematical notation without testing.
- Use accessible shapes and labels; never rely on colour alone.
- No speed timer, leaderboard, punitive score, shame language, ads or child-facing purchase prompts.
- Do not collect or infer cognitive/educational diagnoses from gameplay telemetry.
- Use original, consistent illustrations rather than emoji as final learning-critical objects.

## 5. Acceptance and decision gates

Before implementation, each game needs:
- a one-sentence observable learning objective;
- a documented progression with examples and counterexamples;
- a defined scaffold and a non-punitive recovery path;
- locale-specific content and audio review;
- educator sign-off and formative child/caregiver sessions;
- automated tests for quantity correctness, distractor uniqueness, progression boundaries and localization fallbacks.

After testing:
- Merge #20 into #5 if quantity comparison does not produce a distinct, usable experience.
- Replace #14 if “quick look” is too abstract or stressful for the intended age band.
- Keep #23 narrowly labelled if it only assesses symbol matching; do not overstate its learning outcome.
- Rebuild #32 rather than preserving its current mixed progression if concrete part–whole reasoning cannot be demonstrated.

## 6. Implementation boundary

This document does not modify runtime code, game metadata, age assignments, catalogue counts, subscription promises or release status. No item is educator-approved, child-tested, localized or production-ready solely because this specification exists.
