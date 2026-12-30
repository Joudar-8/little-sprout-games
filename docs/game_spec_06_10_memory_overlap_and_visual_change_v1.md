# Game 6 and 10: memory-pair overlap and redesign decision (v1)

**Status:** design decision for review; not an approved curriculum item or production implementation.  
**Repository review:** `src/engines.js`, `src/games.js`, and `src/gameCatalogMeta.js` on `phase-content-roadmap-and-game-audit`.  
**Scope:** Game #6 Dino Fossil Dig and Game #10 Cupcake Match.

## 1. Evidence from the current implementation

Both catalogue entries route to the same branch in `src/engines.js`:

- #6 uses three dinosaur-themed symbols: bone, dinosaur and egg.
- #10 uses three dessert-themed symbols: cupcake, doughnut and cookie.
- Each creates a six-card deck containing three duplicated symbols, shuffles it, and asks the child to turn over two cards at a time.
- A matching pair stays revealed; a non-matching pair is hidden again after a fixed delay.
- The round completes after all three pairs are matched.
- The implementation does not vary pair count by level, introduce a deliberate progression, offer a child-controlled replay/scaffold, or assess a distinct learning objective between the two games.

The different theme and artwork do not make these two separate learning experiences. They are functionally duplicate implementations with the same interaction and success condition.

## 2. Recommended catalogue decision

### Game #6 — retain provisionally as the single pair-memory experience

**Working title:** Dino Fossil Pairs  
**Provisional age fit:** 4–5, subject to educator and child testing; do not infer age suitability from `minLevel`.

**Primary objective:** practise visual recognition and recall of the location of matching pictures.

**Design direction**
- Keep a small, calm matching-pairs task with a clear visual model.
- Begin with two pairs and increase only when observation shows the child can manage the task without frustration; three pairs may be an appropriate later step.
- Use varied, non-ambiguous original illustrations rather than relying on emoji as final assets.
- Provide an optional brief preview of all pictures before cards are covered.
- Let the child reveal a card again or request a reminder; do not penalise, rush or grade memory.
- Use accessible card sizes, clear focus states, non-colour-only distinctions, reduced motion and a non-audio completion cue.
- Keep the theme factual and gentle: avoid implying that a fossil is a living dinosaur or that all fossils are bones.

**Claim boundary:** this is a simple visual matching and recall activity. Do not market it as measuring intelligence, diagnosing memory ability, or teaching broad science concepts.

### Game #10 — replace the duplicate mechanic with a visual-change investigation

**Working title:** Cupcake Bakery: What Changed?  
**Provisional age fit:** 4–5 or 5–6, to be determined through educator review and formative testing.

**Primary objective:** compare two versions of a familiar scene and identify a visible change, supporting careful observation and descriptive language.

**Core interaction**
1. Show a calm bakery counter with a small number of clearly separated objects.
2. Allow the child to look at the first scene for as long as needed.
3. Transition to a second scene in which exactly one meaningful feature has changed.
4. Ask a neutral prompt such as “What looks different?”
5. Offer a small set of visual choices or let the child point/tap the changed object.
6. After a response, reveal a side-by-side comparison and describe the difference in plain language.
7. Later levels may include two changes only after child testing demonstrates that one-change tasks are understood.

**Suitable change types**
- An object is present in one scene and absent in the other.
- One object's position changes clearly.
- A simple, high-contrast attribute changes (for example, a plain decoration becomes striped), provided the difference is not conveyed by colour alone.

**Do not**
- Add hidden changes that depend on cultural knowledge, reading, colour naming or tiny visual details.
- Use a countdown, speed score, punitive wrong-answer animation or repeated failure loop.
- Treat a child's response as a diagnostic measure of attention or memory.
- Make food preference, dietary rules or nutrition claims part of the task.
- Use rapid flashing, startling transitions or cluttered scenes.

## 3. Shared quality requirements

- Each round must have one defensible answer; distractors must be visibly distinct and not accidentally correct.
- Provide a replay or comparison scaffold without requiring an adult to rescue the interaction.
- Use spoken prompts only when the localized audio is accurate; text and image must remain sufficient to understand the task.
- Support keyboard/switch navigation, screen-reader labels, large touch targets, reduced motion and appropriate contrast.
- Keep the child-facing experience calm: no timer, streak pressure, leaderboard, ads or purchase prompt.
- Localize prompts and descriptions naturally; have native reviewers check meaning and reading level in every supported locale.
- Use original or properly licensed illustration assets with consistent character/object design.
- Track only the minimum interaction data needed for product functionality; do not infer a child's cognitive ability.

## 4. Acceptance gates before implementation

### Educator review
- Confirm the objective is age-appropriate and distinguishable from other observation, matching and pattern games.
- Confirm the sequence of difficulty is meaningful rather than merely adding more objects.
- Check whether the language prompt measures the intended visual task or introduces an unintended literacy barrier.

### Formative child/caregiver sessions
- Observe whether children understand what they are being asked to compare.
- Check whether the first scene remains available long enough and whether replay/comparison helps.
- Record confusion, frustration, accidental taps and caregiver intervention; do not interpret a small pilot as proof of learning efficacy.
- Verify that the two games feel meaningfully different in purpose, not just appearance.

### Product decision
- Keep #6 as the only matching-pairs game unless a separate, evidence-backed objective is approved.
- Replace #10 only after the visual-change investigation passes educator, accessibility, localization and formative-testing gates.
- If the visual-change concept overlaps too strongly with another approved observation game, retire #10 and allocate the catalogue slot to a genuinely different objective instead of forcing a weak distinction.

## 5. Implementation boundary

This document is a design specification only. It does not change runtime code, game metadata, age assignments, catalogue counts, subscription promises or release status. No game should be presented as educator-approved, child-tested, localized or production-ready until the relevant evidence exists.
