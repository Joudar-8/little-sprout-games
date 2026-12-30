# Pattern, letter-order and spatial-sequence games: redesign decision (v1)

**Status:** evidence-based design proposal; not approved or implemented.  
**Repository review:** `src/engines.js`, `src/i18nGameData.js`, `src/games.js`, and `src/gameCatalogMeta.js` on `phase-content-roadmap-and-game-audit`.  
**Scope:** #8 Jungle Patterns, #27 Alphabet Train, #12 Puppy Paw Path and #26 Star Constellations.

## 1. Findings from the current implementation

### #8 Jungle Patterns and #27 Alphabet Train

Both route through the same `jungle-pattern || train-letters` engine branch. The engine displays a fixed sequence followed by a question mark, then asks the child to choose the missing next item.

- #8 contains three fixed picture sequences: two alternating pairs (monkey/banana and lion/palm) and one repeated-group pattern (parrot/parrot/flower).
- #27 reads `trainSeqs` from localized game data and uses the same missing-next-item interaction. The English data currently contains three letter sequences (A–B–C, C–D–E, M–N–O) with a single missing next letter and three choices.
- The interaction does not ask the child to build or extend a pattern, explain the repeating unit, or distinguish a repeating pattern from a simple alphabet/letter-order sequence.
- A shared rendering mechanic is acceptable, but the learning objective and item bank must be distinct and accurately localized.

### #12 Puppy Paw Path and #26 Star Constellations

Both route through the same `puppy-path || star-connect` engine branch.

- Both show the numerals 1–5 in a shuffled arrangement.
- The child taps them in ascending order, with the same expected sequence and completion rule.
- The only material differences are theme, icon and container presentation.
- #26 is titled Star Constellations, but the current task is not constellation recognition, spatial reasoning or star-pattern construction; it is the same 1–5 number-order task as #12.

The different artwork does not justify two separate catalogue slots.

## 2. Recommended catalogue decisions

### #8 Jungle Patterns — retain as a genuine repeating-pattern task

**Primary objective:** recognise and extend a repeating unit.

**Provisional age fit:** 4–5, subject to educator review.

Redesign the task so that:
- The child sees a clearly marked pattern with a missing position, then can choose or place the next item.
- The progression begins with a simple AB unit, then introduces AAB or ABB only when the child is ready.
- Later tasks may ask the child to identify the smallest repeating unit or build a short pattern independently.
- Use shape, object, position or sound features as appropriate; do not make colour the only distinguishing cue.
- Vary the objects and order so the child learns the rule, not memorises three fixed examples.
- Include a “show me the repeating part” scaffold and a replay option.
- Ensure each item has one unambiguous intended rule; avoid patterns that support multiple reasonable continuations unless the prompt explicitly accepts them.

**Do not:** label an arbitrary sequence as a pattern without a repeatable rule, or treat a one-time sequence as proof of pattern understanding.

### #27 Alphabet Train — retain only as a letter-sequence and alphabet-order experience

**Primary objective:** recognise a locally valid sequence of letters in the relevant writing system.

**Provisional age fit:** determine separately by locale and curriculum; do not assume the same age or letter sequence works across languages.

Redesign the data and interaction so that:
- The sequence is sourced from a reviewed locale-specific alphabet/orthography dataset, not copied from English.
- Each task clearly states whether the child is completing an alphabet sequence, a taught subset, or a specific letter-order activity.
- Distractors are plausible but do not introduce untaught letters or orthographic forms without explanation.
- Diacritics, digraphs, accented letters, alphabet order and locale-specific conventions are reviewed by native early-literacy specialists.
- For Arabic, define the intended alphabet-order convention, letter forms and right-to-left layout explicitly; do not reuse Latin assumptions.
- The game does not claim phonemic awareness or letter-sound mastery unless it actually tests those skills with appropriate audio and locale-specific evidence.
- Support a visual-only route and optional accurate letter-name audio.

**Release blocker:** verify that every supported locale has a complete, educator-reviewed sequence bank. A fallback to English letter order is not acceptable.

### #12 Puppy Paw Path — retain as the single number-order game

**Primary objective:** order a small set of numerals from least to greatest.

**Provisional age fit:** 4–5, subject to educator review.

Potential progression:
- Begin with a short, familiar sequence such as 1–3.
- Expand to 1–5 and then to a small missing-number or before/after task only after validation.
- Keep number direction and glyph conventions clear in each locale.
- Provide a visible sequence guide when needed; do not punish exploratory taps.
- Avoid claiming counting or quantity understanding unless objects or quantities are also part of the task.

This is a narrow ordering objective and should not be confused with counting sets, comparing quantities or addition.

### #26 Star Constellations — replace duplicate number-order mechanic with spatial construction

**Working title:** Star Map Builder  
**Primary objective:** reproduce a simple spatial arrangement by connecting marked points in relation to a visible model.

**Provisional age fit:** 5–6, pending educator and accessibility review.

Core interaction:
1. Show a small, uncluttered constellation-like arrangement of 3–5 large points joined by clear lines.
2. Keep the model visible beside or above the workspace.
3. Invite the child to connect the same points in the same spatial arrangement.
4. Give immediate, calm feedback on whether the selected next point matches the model's intended path.
5. Offer a trace/reveal scaffold and allow the child to restart without penalty.
6. Progress from a straight or angled path to a simple closed shape only after children understand the interaction.

Design safeguards:
- The task is a visual-spatial copying activity, not an astronomy lesson. Do not label invented arrangements as real constellations.
- If the product wants to teach actual constellations, use astronomically accurate, culturally reviewed content and distinguish scientific facts from stories/traditions.
- Do not require precise dragging if tap-to-connect is more accessible.
- Use large hit areas, clear line contrast, shape and position cues, keyboard/switch support, screen-reader instructions and a non-colour-only representation.
- Avoid starfield clutter, tiny points, time limits, speed scoring or flashing effects.
- Ensure the child can compare the finished drawing with the model.

If a spatial-construction task cannot be made accessible and clearly distinct from existing shape/pattern games, replace #26 with a different validated spatial-reasoning objective rather than keeping a duplicate.

## 3. Shared progression and boundaries

These four catalogue entries should serve distinct purposes:

| Game | Intended learning outcome |
|---|---|
| #8 Jungle Patterns | Recognise and extend repeating units |
| #27 Alphabet Train | Follow a locally valid letter-order sequence |
| #12 Puppy Paw Path | Order numerals |
| #26 Star Map Builder | Reproduce a simple spatial arrangement |

Do not treat these skills as interchangeable:
- Pattern recognition is not alphabet knowledge.
- Alphabet order is not phonemic awareness.
- Numeral order is not cardinality or counting.
- Connecting points in a spatial model is not number sequencing.

## 4. Quality gates before implementation

### Curriculum and age fit
- An early-mathematics/early-literacy educator must review the objective and progression for each game.
- Assign age bands only after checking task complexity, language demands, motor demands and expected prior knowledge.
- Check overlap with the other catalogue games and merge where the distinction is not meaningful.

### Localization
- Native early-literacy reviewers must validate each locale's alphabet order, letter names, diacritics, digraphs, glyph rendering and audio.
- Arabic must receive specific RTL, glyph-shape and sequence-direction review.
- No locale should silently inherit English data or prompts.
- Pattern prompts must be naturally translated and must preserve the intended rule.

### Accessibility and formative testing
- Provide replay, scaffolding and clear stopping points.
- Use large touch targets, sufficient contrast, non-colour cues, reduced motion and accessible focus/reading order.
- Test with children and caregivers in each intended age band; record misunderstandings and caregiver intervention without treating a small pilot as efficacy proof.
- No timer, leaderboard, punitive failure loop, manipulative streak, advertisement or child-facing purchase prompt.

## 5. Implementation boundary

This document does not modify runtime code, localization data, game metadata, age assignments, catalogue counts, subscription promises or release status. The proposals remain editorial design directions until reviewed and tested. No game is educator-approved, child-tested, localized or production-ready solely because this specification exists.
