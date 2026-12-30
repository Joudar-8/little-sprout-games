# Engine-Level Findings — Fourth Batch

**Branch:** `phase-content-roadmap-and-game-audit`  
**Reviewed source:** `src/engines.js`, `src/signatureEngines.js`  
**Review type:** static implementation review; no child observation, educator approval, runtime experiment, or accessibility validation is implied.

This batch closes several gaps in the first-pass engine inventory. It records what the current implementation actually asks a child to do, separates that from catalogue skill labels, and identifies the next evidence needed. These are provisional product/learning judgments, not formal curriculum approvals.

## Games reviewed

### #2 — Rainbow Jellyfish Colors (`jellyfish-colors`)
- Each round chooses four colour keys from a fixed seven-colour palette, displays one coloured jellyfish and asks the child to select the named colour.
- The visual target and the verbal colour name provide two cues; options are coloured blobs with labels.
- **What it currently practises:** matching a colour word to a colour swatch.
- **Limitations:** the task is a single-step recognition quiz. It does not test colour discrimination in varied objects, sorting by colour, colour constancy across different shades, or generalisation beyond the swatch. The random four-colour set is not a documented progression and may produce inconsistent difficulty.
- **Disposition:** retain provisionally as a simple colour-word recognition activity, but do not claim broad colour mastery. Add a controlled progression, varied object contexts, repeated exposure without speed pressure, and checks for colour-vision/accessibility (never rely on colour alone).

### #4 — Shape Rocket (`shape-rocket`)
- Chooses four of five fixed shape SVGs (circle, triangle, square, star, heart), names one shape and asks the child to select its matching visual.
- **What it currently practises:** matching a shape label to a canonical isolated shape.
- **Limitations:** no variation in orientation, size, outline/fill, real-world examples, or distinguishing features. A child may memorise the canonical icon rather than recognise the shape across contexts. Five rounds are not a meaningful documented learning progression.
- **Disposition:** retain provisionally but narrow the claim to basic shape-name recognition. A stronger design should ask children to recognise the same shape across different rotations, sizes and objects, with distractors chosen to reveal likely confusions.

### #7 — Space Cat / Odd One Out (`odd-one-out`)
- Uses three fixed sets: three fruits vs rocket, three animals vs car, and sun/moon/star vs pizza. One item is the only member outside the displayed semantic group.
- **What it currently practises:** identifying an obvious category outlier.
- **Limitations:** all three rounds use highly obvious, fixed groupings and do not vary the category rule. No explanation or feedback teaches why the item differs. Some sets rely on culturally familiar emoji/object interpretation. A child can answer by spotting the most visually unusual item without understanding the category.
- **Disposition:** keep only as an introductory classification task if redesigned with a broader item bank, explicit category language, balanced visual salience, and multiple valid grouping perspectives where appropriate. Include caregiver conversation prompts ("How are these alike?") rather than treating one answer as evidence of general reasoning.

### #8 — Jungle Patterns (`jungle-pattern`)
- Uses three fixed visual sequences: ABAB with monkey/banana, ABAB with lion/palm, and AAB with parrot/flower; the missing next item is selected from three choices.
- **What it currently practises:** completing very short repeating or grouped visual patterns.
- **Limitations:** only three fixed sequences; no controlled progression from AB to AAB/ABB/ABC, no child construction of a pattern, and no explanation of the repeating unit. Some pairs are thematic associations rather than neutral pattern elements, which may let children use story/association cues instead of identifying structure.
- **Disposition:** retain as a prototype but rebuild the content progression. Begin with concrete AB patterns, then vary attributes and sequence lengths; require children to identify or create the repeating unit. Keep pattern learning separate from the alphabet-train sequence engine (#27), even though both currently share an implementation branch.

### #9 — Submarine Size Sort (`submarine-size`)
- Each round selects one of three creatures (whale, octopus, fish), displays three copies of that same emoji at small/medium/large CSS scales, and asks for the biggest or smallest.
- **What it currently practises:** selecting the largest or smallest of three visually scaled instances.
- **Limitations:** the medium option is labelled with the creature's name while the extremes are labelled "big"/"small"; the three sizes are not compared as distinct objects in a common scene. The fixed three-round sequence asks biggest, smallest, biggest, and does not teach comparative language in context. Scaling a single icon may be sufficient for a perceptual discrimination exercise but not for understanding real-world animal size.
- **Disposition:** retain only if described narrowly as relative-size discrimination. Redesign with three clearly comparable objects in a shared frame, explicit comparative vocabulary (larger/smaller/same), varied order and objects, and a progression that avoids misleading real-world size claims.

### #11 — Opposites Match (`opposites-match`)
- Uses three fixed pairs: hot/cold, day/night, and big/small. The prompt presents one concept and asks the child to choose its opposite among two distractors.
- **What it currently practises:** recognising three familiar opposite-word pairs.
- **Limitations:** no sentence/context demonstrates the meaning; the fixed pairs are limited and the distractors are not systematically designed to probe understanding. "Opposite" can be context-dependent (for example, hot/cold is a temperature contrast, not a universal binary).
- **Disposition:** retain provisionally as introductory vocabulary matching. Add varied everyday contexts, audio and image support, and avoid presenting every concept as having one absolute opposite. Review translations for natural child-facing antonym pairs in each locale.

### #12 — Puppy Path (`puppy-path`)
- Displays five numbered paw-print buttons in random positions and requires taps in ascending order from 1 to 5. The same 1–5 task is used for all rounds.
- **What it currently practises:** numeral recognition and ordered sequence selection from 1 to 5.
- **Limitations:** it does not ask the child to count objects or connect numerals to cardinality. Spatial arrangement changes, but cognitive difficulty does not. There is no graduated sequence (e.g. 1–3 before 1–5, missing-number reasoning, or counting real objects). The engine completes independently of the signature #26 star sequence, which shares the same basic mechanic.
- **Disposition:** retain only as an introductory numeral-order activity. Differentiate the two themed catalogue entries or consolidate them; add an intentional progression and avoid claiming counting/number sense from numeral ordering alone.

### #31 — Color & Shape Detective (`color-shape-detective`)
- Combines a colour and a shape in one prompt (for example, find the red triangle). Level 1 offers two shapes and three choices; higher levels expand to four shapes and four choices. Colours are drawn from a fixed four-colour set.
- **What it currently practises:** attending to two visual attributes simultaneously and selecting the item matching their conjunction.
- **Limitations:** it is not a pattern task despite the catalogue skill label "Colors & Patterns". The distractor generator creates random non-target combinations rather than deliberately testing one-attribute errors (right shape/wrong colour, right colour/wrong shape). It therefore does not reliably reveal which attribute the child is confusing. The code uses level to change shape variety and number of choices, but does not document prerequisite checks or an age-appropriate progression. Colour must not be the only distinguishing cue.
- **Disposition:** retain provisionally as a two-attribute discrimination task, not as evidence of pattern learning. Redesign distractors systematically, include a shape-only warm-up before conjunction trials, use varied sizes/orientations and object contexts, and offer non-colour cues/accessibility support. Educator review should determine whether and when the dual-attribute task is appropriate for each age band.

## Cross-game conclusions
1. The #2 and #4 tasks are valid narrow recognition exercises, but they should not be marketed as broad mastery of colours or shapes.
2. #7 and #8 need deeper reasoning than fixed obvious selection. Add explanation, pattern construction, and varied examples rather than merely increasing the number of rounds.
3. #9 should be framed as relative-size discrimination, not real-world animal-size knowledge.
4. #11 is a useful vocabulary seed, but context and locale-specific semantic review matter.
5. #12 is numeral-order practice, not cardinality/counting. It overlaps mechanically with #26 and should be differentiated by learning outcome or consolidated.
6. Across this batch, three rounds and randomized options are presentation structure, not proof of progression or learning.

## Required next steps before implementation
- Map each retained or redesigned game to one observable, age-appropriate learning objective and a small set of success indicators.
- Have an early-years educator review the progression and misconception risks.
- Validate all language/audio content with native early-literacy or child-language reviewers; translation quality alone is insufficient.
- Test with caregivers and children using consent, short sessions, no coercion, and observation of comprehension rather than completion rate alone.
- Recheck accessibility: shape and colour tasks must not rely on colour alone; audio must not be the only route; tap targets and feedback must support varied motor and sensory needs.
- Do not assign exact age bands based only on `minLevel`; keep age suitability provisional until reviewed.

## Scope and status
- Static source inspection only.
- No game logic, catalogue metadata, locale data, assets, Firebase configuration, or production settings were changed.
- No game is declared fully approved, deleted, or production-ready by this document.
