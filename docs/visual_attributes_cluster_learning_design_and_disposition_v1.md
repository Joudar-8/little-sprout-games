# MontiSprout — Visual Attributes Cluster Learning Design and Disposition v1

**Branch:** `phase-content-roadmap-and-game-audit`  
**Status:** Source-informed design proposal. Not educator approval, age-band assignment, child-test evidence, or implementation sign-off.  
**Games in scope:** #2 Rainbow Jellyfish Colors, #4 Shape Rocket, #9 Submarine Size Sort, #31 Color & Shape Detective.

## 1. Source findings

### #2 Rainbow Jellyfish Colors — `jellyfish-colors`
The engine selects four colour keys, chooses one target, presents a coloured jellyfish and four labelled colour options. It asks for the named colour. This is a straightforward colour-word/visual recognition task. It does not yet test sorting, colour mixing, noticing colour in varied contexts, or distinguishing similar shades.

### #4 Shape Rocket — `shape-rocket`
The engine selects four shape keys and asks the child to identify the named shape. Shape SVGs are filled with the same blue colour, which usefully reduces colour as a competing cue. However, the task remains shape naming/recognition; it does not ask children to compare attributes, construct shapes, or notice shapes in objects.

### #9 Submarine Size Sort — `submarine-size`
The engine shows one of three sea creatures in three CSS-scaled sizes and asks for the biggest or smallest. It tests relative visual size in a forced-choice display. It does not yet test ordering several objects, conservation of object identity across scale, or size comparison in a consistent real-world context. The same animal is shown at three sizes, which is an artificial visual scaling exercise and should not be described as animal knowledge.

### #31 Color & Shape Detective — `color-shape-detective`
The signature engine asks for a particular colour AND shape. It creates one target and random distractor combinations. It has a two-shape set at level 1 and a wider set at level 2. A wrong answer does not identify which attribute was missed or scaffold the child to inspect one attribute at a time. Its catalogue skill label currently says “Colors & Patterns” although the mechanic tests colour-shape conjunction, not patterns.

## 2. Proposed learning distinctions

These four games can remain distinct, but only with explicit boundaries:

| Game | Primary objective | What it must not claim |
|---|---|---|
| #2 Colours | Recognise and name a small set of colour categories across varied objects | Colour mixing, broad colour science, or reliable colour vision assessment |
| #4 Shapes | Recognise common 2D shapes by defining visual features across varied orientations and examples | Geometry mastery, 3D solids, or construction skills unless those are actually taught |
| #9 Size | Compare and order objects by one measurable dimension in a common visual context | Real-world measurement, animal-size facts, or conservation unless explicitly taught |
| #31 Attribute conjunction | Select an object matching two stated attributes simultaneously, then explain/check each attribute separately | Pattern recognition or a general measure of intelligence/attention |

## 3. Individual redesign requirements

### #2 Rainbow Jellyfish Colors

**Retain as a narrow colour-recognition game**, subject to the following changes:

1. Use several different objects and scenes for each target colour so success cannot depend on memorising one jellyfish or one icon.
2. Keep the target colour visually prominent, but provide spoken and text labels where appropriate.
3. Do not rely on colour alone for category identification: use labels, symbols, patterns, or shapes as supporting cues. The task itself may still ask for a colour.
4. Include contrast checks and colour-vision accessibility review. Never make a child feel they failed because a colour distinction is difficult.
5. Introduce similar shades only after basic categories have been established and reviewed for the intended age band.
6. Do not add a colour-mixing quiz and count it as progression; mixing requires a separate, accurate, interactive learning design.

**Progression candidate:** familiar high-contrast colour categories → same colours on different objects → find a target colour in a less predictable scene. The number of colours and distractor similarity must be age-reviewed.

### #4 Shape Rocket

**Retain as shape recognition**, but develop it beyond a fixed icon-name match:

1. Use authored, geometrically consistent shape assets. Ensure shape identity is not accidentally altered by decorative styling.
2. Present familiar shapes in varied sizes, rotations and contexts. A rotated square remains a square; avoid teaching orientation as a new shape category.
3. Ask the child to notice a defining feature when developmentally appropriate (e.g. straight sides versus curved boundary), without requiring formal vocabulary too early.
4. Use non-examples carefully: a rounded square, oval, or irregular polygon must not be used as a distractor unless the distinction is intentionally taught.
5. Include an accessible tap response and large touch targets.
6. Keep colour constant across choices during shape-recognition rounds so colour does not reveal the answer.

**Progression candidate:** match identical shapes → recognise the same shape across rotation/scale → identify a familiar shape among varied real-world illustrations. Construction or composing shapes should be a separate later objective, not silently folded into this game.

### #9 Submarine Size Sort

**Rebuild the mechanic** so it teaches comparison, not just selection among CSS-scaled copies:

1. Present two or three different objects drawn to a consistent visual scale within a shared scene.
2. Ask one clear comparative question: larger/smaller, longer/shorter, taller/shorter, or wider/narrower. Do not mix dimensions in one round.
3. Begin with clearly different sizes; gradually reduce the difference only after success and age review.
4. Where the objects differ in shape, keep the target dimension visually unambiguous. For example, compare height using objects aligned on the same baseline.
5. Later, ask the child to order three objects by the same dimension, if appropriate for the age band.
6. Avoid false real-world scale claims. If whales, fish, or octopuses are depicted at fictional sizes, label the activity as a visual comparison puzzle and do not imply zoological facts.
7. Do not introduce rulers, units, or measurement claims unless the game actually teaches measurement.

**Progression candidate:** compare two obvious lengths/heights → choose the largest/smallest among three aligned objects → order three objects by one dimension. Keep the comparison dimension stable within a round.

### #31 Color & Shape Detective

**Retain as a compound-attribute challenge**, with diagnostic scaffolding:

1. First ensure the child can identify the colour and shape independently; do not assume #31 itself can teach both from scratch.
2. State both target attributes clearly and keep the prompt visible.
3. Construct distractors deliberately:
   - same colour, wrong shape;
   - same shape, wrong colour;
   - both attributes wrong.
4. When a child chooses incorrectly, provide a gentle cue that isolates one attribute (“Look at the colour first”) rather than only saying “try again.”
5. Include a short single-attribute warm-up when the child struggles, then return to the two-attribute task.
6. Ensure target and distractor combinations are balanced; random generation must not accidentally omit an important distractor type or produce ambiguous visual differences.
7. Update the skill label from “Colors & Patterns” to a truthful label such as “Colour and Shape Matching” in every supported locale after translation review. This is not a pattern-recognition game.

**Progression candidate:** two attributes with high-contrast examples → distractors sharing one target attribute → varied object outlines and positions. Do not add a third attribute until the two-attribute task is reliable and educator-reviewed.

## 4. Age-band and accessibility gates

No exact age band should be assigned from `minLevel` or catalogue order alone. An early-years educator must review the cognitive demand, language load, visual discrimination and expected attention span for each game.

Across the four games:
- Provide large touch targets and tap alternatives; no drag-only completion.
- Do not use time pressure, countdowns, speed bonuses, punitive resets or streak pressure.
- Use spoken instructions where available, but never let audio reveal an answer that the visual task is meant to assess.
- Keep prompts short and concrete. Localise colour and shape terms naturally, not literally where grammar or educational terminology differs.
- Review Arabic right-to-left layout and glyph rendering, plus locale-specific vocabulary and pronunciation in Slovak, Czech, German, Hungarian, French and English.
- Do not treat incorrect colour choices as a developmental diagnosis or infer a disability.
- Use original/licensed illustrations rather than emoji as final learning-critical assets.

## 5. Catalogue disposition proposal

| Game | Proposed direction | Condition to retain |
|---|---|---|
| #2 Rainbow Jellyfish Colors | Retain and strengthen colour recognition | Varied contexts, clear labels, accessibility review; no inflated claims |
| #4 Shape Rocket | Retain and strengthen shape recognition | Rotation/scale transfer and consistent geometric assets |
| #9 Submarine Size Sort | Rebuild | Consistent comparison dimension, shared baseline/context, meaningful progression |
| #31 Color & Shape Detective | Retain with diagnostic scaffolding and corrected skill label | Deliberate distractor matrix and attribute-specific feedback |

If #2 and #31 remain indistinguishable in formative sessions, redesign #31 as a more advanced compound-attribute challenge or replace it. If #4 cannot move beyond memorising five fixed SVG icons, consider replacing it with a genuinely different spatial-construction objective. Catalogue counts do not justify duplicates.

## 6. Implementation acceptance criteria

Before code changes:
- Approve the objective and intended age band with an early-years educator.
- Approve the content bank, visual asset rules and locale terminology.
- Define deterministic seeded content selection for reproducible tests.
- Specify expected distractor classes and feedback for #31.
- Specify baseline and dimension rules for #9.

Before release:
- Test whether children can transfer the skill to unfamiliar examples, not just repeat memorised answers.
- Check whether prompts are understood without adult explanation, while allowing caregiver support.
- Conduct consent-based caregiver-led formative sessions; do not collect unnecessary child personal data.
- Verify keyboard/screen-reader semantics where applicable, touch target size, contrast, reduced motion and audio controls.
- Treat automated tests as technical evidence only; they do not replace educator review or child testing.

## 7. Explicit non-decisions

This document does not approve any age band, final art, palette, font, translations, audio, production content, or release. It does not change runtime code, catalogue counts, unlock rules, or subscriptions. It is a design gate for subsequent implementation.
