# MontiSprout — 30-Game Acceptance Criteria Audit (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Scope:** Editorial/structural audit of the acceptance tests in the three level production handoffs.  
**Status:** E1 — internal QA-design audit.  
**Launch scope:** 30 games only (10 Little Sprout, 10 Curious Explorer, 10 Little Builder).  
**Evidence boundary:** This audit reads and assesses written test specifications. It does not report executed tests, usability results, educator approval, child testing, device validation or release readiness.

---

## 1. Executive finding

All 30 launch-game specifications contain a primary objective, a dedicated acceptance-test section and a pass-condition statement. Many already include valuable controls: transfer to a new example, changed answer positions, support/retry, alternative response modes, scientific or factual review, accessibility cues and interruption recovery.

That is a strong design foundation. However, the current handoffs are not yet a complete executable QA pack:
- Several pass conditions depend on qualitative phrases such as “clear”, “understandable”, “plausible” or “visually distinct” without a measurable threshold or reviewer rubric.
- Negative-path coverage (invalid selection, repeated input, undo, no response, interrupted animation, missing assets/audio) is explicit in some games but not consistently mapped to every game.
- A number of tests require content-specialist approval, but the evidence record/template and exact sign-off artefact are not always attached to the individual content items.
- Language acceptance is not equivalent to translation presence. Arabic literacy content, native-language naturalness, pronunciation and RTL shaping remain unapproved.
- The current acceptance tests are written specifications, not test results. No game can be labelled passed or implementation-ready on this basis alone.

**Recommendation:** retain the 30-game catalogue and strengthen one shared programme-wide acceptance suite, then add a small number of game-specific measurable checks. Do not inflate every game with unrelated tests or duplicate the same generic checklist thirty times.

## 2. Game-by-game audit

The “current strength” column describes what is already present in the handoff. “Tighten before implementation” identifies the most useful additional precision. None of the rows is marked as executed or passed.

### Little Sprout (ages 3–4)

| Game | Current acceptance coverage | Tighten before implementation |
|---|---|---|
| LS-G01 Sound Garden | Source selection from two choices; position transfer; replay/mute; audio-load recovery; EN/AR layout; pause/background recovery | Define the approved sound-pair inventory and the minimum audio/source-artwork review record. Test rapid repeated taps and two overlapping audio requests. |
| LS-G02 Shape Basket | Four shape matches; object-silhouette mapping; size/colour transfer; no rotation/fine-motor demand; colour-vision review; distinction from LS-G11 | Define the allowed shape exemplars and reject visually ambiguous silhouettes. Verify answer remains identifiable at the smallest supported viewport. |
| LS-G03 Little Counting Picnic | One-to-one count 1–5; spatial rearrangement; repeated-tap protection; slow recount; numerals not mandatory; CE retrieval link | Define how a missed object, double tap or accidental tap is recovered without changing the quantity. Record exact expected count for every content set. |
| LS-G04 Big and Small Friends | Like-category size comparison; side-position transfer; category transfer; stable perspective; no formal measurement | Define object-pair scale and visual baseline rules so perspective does not create a false size cue. |
| LS-G05 Colour Around Us | Cross-object colour matching; redundant cues; no colour-only rule; display-brightness check; bounded learning claim | Add a defined accessible test set and record which non-colour cue supports each item. Test hue/brightness variation on real devices, not simulation alone. |
| LS-G07 Pattern Train | AB continuation; position transfer; picture-context transfer; no AAB/ABB; progression distinction | Add a check that each item has exactly one intended continuation and that distractors cannot also satisfy the visible pattern. |
| LS-G09 Feelings Faces and Bodies | Context-based plausible feelings; multiple interpretations; tentative language; privacy/no voice capture; support options | Define scenario review rubric and verify feedback never implies that one facial expression proves a person's emotion. Test all accepted alternatives. |
| LS-G11 Where Does It Fit? | Direct fit; tap alternative; orientation change; forgiving hint; distinction from LS-G02 | Define the allowed orientation transformations and test that tap targets remain large and forgiving on small screens. |
| LS-G12 Animal Homes — First Clues | Evidence note; sufficient clue; flexible/ambiguous answers; safety; transfer to a second pair | Attach source/reviewer evidence to every animal-home fact and define which alternative habitats are accepted. |
| LS-G15 Shadow Peekaboo | Simple silhouette matching; physical plausibility; non-startling presentation; muted mode; distinction from CE-G05 | Confirm the final mechanic remains observation/matching only. Do not import the Gentle Shadow Garden prediction mechanic without owner-approved mapping. |

### Curious Explorer (ages 4–5)

| Game | Current acceptance coverage | Tighten before implementation |
|---|---|---|
| CE-G01 Sorting Studio | Explicitly stated sorting rules; re-sort same objects; unambiguous membership; no penalty; distinction from LB-G03 | Define a complete property/item truth table and test that no item accidentally fits both or neither group. |
| CE-G02 Pattern Makers' Meadow | AB retrieval; AAB/ABB with modelling; unit construction; non-verbal response; small-screen layout; LB distinction | Define the minimum number of repeated units needed for a valid pattern and ensure feedback highlights the repeating unit, not just the next item. |
| CE-G03 Measure With Footprints | Equal informal units; gap/overlap correction; path comparison; equal/longer count relationship; fixed unit size; no formal units | Add explicit tests for partial units, path endpoints and accidental unit resizing. Keep classified as measurement, not geometry. |
| CE-G04 Number Trail to Ten | Retrieval 1–5; count 6–10; numeral mapping; arrangement transfer; more/fewer/same; locale numerals | Add per-item quantity/numeral test fixtures and verify Arabic/English numeral display follows the selected locale without changing the quantity. |
| CE-G05 Shadow Scientists | One-variable change; fixed light/surface; physically coherent prediction; “not sure”; reduced motion; safety | Add a reviewed state table linking object position to expected shadow state. Test all positions and both directions of movement; do not rely on one animation example. |
| CE-G06 Weather Watchers | Observable weather clues; context-appropriate choices; changed-condition reconsideration; multiple sensible choices; safety | Define scenario-specific accepted choices and reject deterministic claims that a single weather clue always requires one preparation. |
| CE-G07 Story Clue Detectives | Two clues; supported explanation; observation/inference distinction; alternative explanations; no cultural/reading dependency | Attach a clue-to-inference map to every mystery and test all accepted alternatives and “not enough information” cases. |
| CE-G09 Rhyme, Syllable & Sound Detectives | Separate rhyme/syllable tasks; independent EN/AR word banks; specialist validation; non-verbal response; optional initial sound; audio recovery | Keep implementation blocked until owner approves redesign scope and specialists approve the language-specific sequence. Add a validated phonological analysis record for every word/pair. |
| CE-G11 Feelings and Helpful Choices | Possible need; boundary-respecting response; ask-first/adult support; multiple valid choices; no personal disclosure | Define a scenario matrix covering consent, refusal, uncertainty and trusted-adult escalation; ensure no response is framed as universally correct without context. |
| CE-G13 Mix, Observe, Describe | Labelled pigment model; visible starting colours; scientific review; pigment/light distinction; reduced motion/mute; redundant cues | Add a complete input-pair → expected model-output table, with explicit model limits and a science sign-off per result. Test same-colour and unsupported input states. |

### Little Builder (ages 5–6)

| Game | Current acceptance coverage | Tighten before implementation |
|---|---|---|
| LB-G01 Letter–Sound Workshop | Grapheme/sound match; transfer to a second word; independent language banks; Arabic forms/diacritics; non-verbal response; distinction from LB-G09 | Keep Arabic content blocked pending the independent pathway and specialist approval. Attach approved grapheme, sound, positional form and word dependency data to every item. |
| LB-G02 Number Garden: Parts and Wholes | Split/recombine; alternative decompositions; missing part; valid solutions; CE prerequisite | Define exhaustive expected decompositions for every target total and test that all mathematically valid answers are accepted. |
| LB-G03 Logic Rule Machine | Infer, apply and revise rule; unique intended rule; reject ambiguity; distinction from CE-G01/CE-G02 | Add a truth table for every round and prove distractors do not satisfy the intended rule. Test rule change without carrying stale feedback forward. |
| LB-G04 Design a Playground | Constraints; path connection; second constraint; revision; multiple valid layouts; distinction from route optimisation | Add a machine-checkable constraint table for each board and list all accepted layouts or validation rules. Test undo and preservation of unaffected placements. |
| LB-G05 Equal Parts Pizza Studio | Equal halves; recombination; supported quarters; exact geometry; transfer to non-food context | Add geometry fixtures with equal-area verification and test rotations/resizing so visually equal parts remain mathematically equal. |
| LB-G06 Nature Evidence Quest | Two observable clues; evidence-based inference; “not enough information”; subject review | Add evidence maps per scene and a negative test where the clues are insufficient; ensure the game accepts uncertainty rather than forcing a guess. |
| LB-G08 The Fair Test Lab | One changed factor; controlled conditions; compare outcomes; limitation statement; science review; safety | Add a variable matrix showing changed factor, controlled factors and expected observation for every experiment. Test that no second factor changes inadvertently. |
| LB-G09 Word Builders' Workshop | Meaningful words from taught units; meaning/picture link; transfer; independent language banks; Arabic shaping; distinction from LB-G01 | Block Arabic word items until LB-G01 dependencies and the Arabic pathway are approved. Test every word's unit sequence, joining, diacritics, audio and image label. |
| LB-G11 Community Choices | Need/helper matching; multiple helpers; trusted-adult support; no child-alone emergency response; inclusive representation | Add a safety scenario matrix distinguishing ordinary help, urgent danger and situations requiring an adult. Review all accepted helpers for local context. |
| LB-G12 Materials and Recycling Detective | Observable properties; stated sorting rule; local rule verification; adult fallback; hazard avoidance; colour redundancy | Add country/market-specific source and review date for each recycling claim. Test mixed/unknown material and “ask an adult” paths. |

## 3. Shared acceptance suite required for all 30 games

The following suite should be executed against every implemented game, with results recorded per game and supported language/device combination.

### A. Learning validity
- The primary objective is stated in one sentence and is observable in the child's action.
- The first round includes a clear demonstration or worked example where the handoff requires it.
- A transfer test changes the surface context, object, arrangement or answer position while preserving the target concept.
- A child can request or receive support without being labelled wrong or losing progress.
- No speed, streak, ranking or punitive failure mechanic is introduced.
- The game does not claim mastery from a single tap or from merely reaching the end screen.

### B. Content integrity
- Every item has a unique content ID and an approved expected-answer record.
- All valid answers are accepted; ambiguous items are removed or explicitly allow alternatives.
- Incorrect distractors are genuinely incorrect for the stated objective.
- Images, labels, spoken prompts and feedback describe the same thing.
- Science, maths, nature, safety, SEL and local factual claims have a named reviewer and evidence note where relevant.
- No unapproved placeholder, generated voice or unlicensed asset reaches a release build.

### C. Interaction and recovery
- Tap, drag, undo, replay and retry behave as specified for that game.
- Repeated taps do not duplicate counts, trigger multiple transitions or create unintended completion.
- No selection, delayed response and invalid action each have a calm, recoverable state.
- Pause/resume, app backgrounding, incoming interruption, exit/re-entry and asset-load failure preserve the last valid checkpoint.
- Audio does not overlap or unexpectedly restart after resume.
- Parent timer returns the child only at the specified natural checkpoint and preserves progress.

### D. Accessibility and localization
- Essential information is not conveyed by colour alone.
- Large-target/tap alternatives exist wherever fine-motor precision or dragging would otherwise be required.
- Muted and reduced-motion modes preserve the learning information.
- EN/LTR and AR/RTL display the same intended task without clipping, reversed logical order or accidental mirroring of diagrams.
- Arabic shaping, joining, diacritics, punctuation and mixed-direction text are correct on target devices.
- Text expansion, small-screen layout and common display scaling are checked.
- The child is not required to speak; no child voice recording or speech analytics is used.

### E. Evidence and release record
For each test execution, record:
- game ID and content item ID;
- build/commit identifier;
- device model, Android version, screen size/viewport and display scaling;
- language/locale and direction (LTR/RTL);
- test case ID and setup;
- expected result and observed result;
- pass/fail/blocked/not applicable;
- issue ID, severity and reproduction steps;
- reviewer role and date;
- evidence attachment/reference where appropriate.

A game is not “passed” because the test is written. It is passed only when the required tests have been executed on the specified build and evidence has been reviewed.

## 4. Measurable acceptance language

Replace subjective acceptance language with observable criteria wherever possible.

| Vague wording | Better acceptance form |
|---|---|
| “The task is clear” | A first-time reviewer can identify the intended action from the prompt and demonstration without extra verbal explanation; any child usability claim still requires formative testing. |
| “Visually distinct” | The target remains distinguishable at the smallest supported viewport and under the approved contrast/display checks. |
| “The answer is plausible” | The item has a documented accepted-answer set and a reviewer-approved reason for each accepted answer. |
| “Works on a small phone” | The test record names the device/viewport; all targets remain tappable, no essential text is clipped, and no unintended horizontal scrolling occurs. |
| “Progress is preserved” | After each interruption scenario, the same active task or last completed checkpoint is restored, with no duplicated count, lost completion or unintended selection. |
| “Audio is correct” | The exact recording is linked to an approved script and pronunciation review; replay, mute and load-failure recovery are tested. |

## 5. Priority blockers before implementation

1. **CE-G09:** Owner approval of redesign scope is still required; Arabic and English content banks need independent review.
2. **Arabic literacy:** LB-G01 and LB-G09 require the Arabic pathway, approved grapheme/sound sequence, word dependencies, positional forms and audio before content lock.
3. **Science simulations:** CE-G05 and CE-G13 require reviewed state/output tables; LB-G08 requires a variable map and controlled-result review.
4. **Spatial progression:** LB-G04 prerequisites need an explicit spatial vocabulary bridge; CE-G03 remains measurement, not geometry.
5. **Local safety/factual content:** LB-G12 recycling rules and any localised safety/weather/community content require market-specific review.
6. **Device and accessibility validation:** RTL/LTR, audio, reduced motion, colour alternatives, small screens and interruptions cannot be signed off from text documents alone.

## 6. Recommended workflow

1. Product owner resolves the open scope decisions (including CE-G09 and prototype mapping).
2. Content specialists approve language banks, science/math facts, safety scenarios and accepted-answer sets.
3. Design produces screens and interaction states from the approved handoffs.
4. Engineering implements one representative game first, then a small vertical slice of each interaction family.
5. QA executes the shared acceptance suite and game-specific tests on target phones.
6. Caregiver/child formative review is conducted with appropriate consent and privacy protections.
7. Defects are corrected and regression-tested before expanding implementation to the full 30-game set.

Do not implement all 30 in parallel before the first representative games prove the interaction, content and device assumptions.

## 7. Decisions

| ID | Decision | Recommendation | Status |
|---|---|---|---|
| QA-01 | Adopt shared acceptance suite | Apply to every game and every supported language/device combination | Proposed |
| QA-02 | Define test evidence record | Require build, device, locale, test ID, result and reviewer for every execution | Proposed |
| QA-03 | Add item-level expected-answer records | Required for games with multiple valid/ambiguous answers or generated arrangements | Proposed |
| QA-04 | Resolve CE-G09 and Arabic literacy gates | Do not mark the affected games implementation-ready until approvals exist | Open |
| QA-05 | Require representative vertical slice | Build and test a small set before scaling to all 30 | Proposed |
| QA-06 | Preserve launch scope | No 31st game or catalogue change is implied by this audit | Confirmed planning constraint |

**Non-authorisation:** This audit does not authorise code changes, prototype construction, artwork, audio production, catalogue/runtime changes, Firebase changes, Play Store submission or release.
