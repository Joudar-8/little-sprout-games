# MontiSprout — Little Builder Game Production Handoff (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Scope:** Little Builder (ages 5–6), 10 launch games  
**Source:** `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md` and the internal editorial audit  
**Owner review:** The 30-game launch catalogue and bilingual manuscript package received product-owner review. This handoff translates the Little Builder concepts into production-design requirements; it does not authorise implementation.  
**Evidence status:** E1 — structured production-design handoff and desk-test criteria. The product owner confirms that subject-area content, including literacy, science, mathematics and geometry/spatial topics, has been reviewed by specialists. This handoff does not itself constitute implementation or release approval. Final audio recording/pronunciation playback, accessibility and device validation, and child/caregiver formative testing are separate evidence activities and are not claimed as complete here.

---

## 1. Purpose, age design and boundaries

This document defines the intended child experience for the ten Little Builder games. It makes the learning action, game loop, screen states, content requirements, localization, accessibility, interruption behaviour and acceptance tests explicit so that later implementation does not drift from the educational design.

It does **not** authorise runtime code, catalogue/database changes, Firebase changes, artwork commissioning, final voice recording or release. The product owner must review this handoff before implementation is considered.

### Little Builder design target

- Age band: 5–6 years. Age is a design guide, not a mastery gate or school-readiness diagnosis.
- Typical guided-play target: approximately 7–10 minutes, with a natural stopping point sooner if the child is ready to stop.
- This level adds multi-step planning, combining evidence, reasoning about constraints, language-specific early literacy, part-whole relationships and comparing controlled trials.
- Greater complexity must come from the reasoning task, not smaller touch targets, time pressure, long text, fast animation or punitive correction.
- Demonstrate every unfamiliar interaction. Spoken explanation, independent reading and handwriting are never prerequisites unless explicitly part of an optional extension.
- One primary learning objective per game. Do not overload a game with several unrelated curriculum targets.

### Shared non-negotiable rules

1. No countdown, speed bonus, streak, score ranking, leaderboard, lives, punitive sound, shame language or forced retry.
2. Feedback describes evidence, a strategy, a constraint or a possible next step; it never judges the child.
3. No child voice recording, speech analytics, face capture, emotion detection or behavioural profiling.
4. Sound can be replayed and muted. Important audio information has a visual equivalent.
5. Reduced-motion mode avoids parallax, bouncing, flashing, rapid movement and continuous animation.
6. No essential instruction depends on colour alone, independent reading, precise dragging, spoken answers or microphone permission.
7. Save progress at meaningful round/checkpoint boundaries. Pause, backgrounding or a caregiver timer must not erase completed work.
8. The optional caregiver timer must not interrupt an active child task. Return to the parent area only at a natural checkpoint, preserving progress.
9. The parent gate is a simple navigation boundary, not strong authentication.
10. Real-world safety is always adult-led. The app must not encourage children to perform experiments, handle waste, approach strangers or manage emergencies alone.

---

## 2. Shared screen and interaction model

### Standard states

| State | Required behaviour |
|---|---|
| Entry / ready | Identify the game, show one concise invitation and a clear Start action. |
| Demonstration | Model one complete example and allow replay. |
| Active task | Present one clear task, large choices and only the controls needed now. |
| Support | Offer a visual hint, simplify the current choice or replay the model without judgement. |
| Review / reveal | Explain which evidence, rule or constraint supports the result. |
| Reflection | Offer optional pointing/selection prompts; never require a spoken explanation. |
| Checkpoint | Save completed work and offer continue, replay or exit. |
| Pause | Freeze interaction and audio; provide Resume and Exit. |
| Interrupted / backgrounded | Return to the last safe checkpoint or the same active task without loss or accidental selection. |
| Complete | Calmly acknowledge the exploration and offer replay/exit; no score screen. |
| Recoverable error | Preserve context and provide a safe retry or return path. |

### Interaction rules

- Aim for at least 48 dp touch targets, with larger targets for primary actions where practical.
- Provide tap-to-select alternatives for drag, arrangement and route/layout tasks.
- Support undo for multi-step construction and planning.
- Do not require multi-finger gestures, long-press precision, device tilt or microphone permission.
- Make all relevant objects visible together when comparing evidence or spatial arrangements.
- Avoid placing essential controls close to screen edges.
- Ensure a selected object is visibly selected and can be deselected or moved.
- Never use colour as the only identifier for a rule, material, route or answer.

### Localization and accessibility

- English LTR and Arabic RTL must preserve logical order and clear visual hierarchy. Do not mirror diagrams, letters, routes or object artwork automatically.
- Arabic must shape correctly and be tested with punctuation, diacritics and mixed numerals. Avoid splitting connected Arabic words across lines.
- EN and MSA manuscript content has received specialist review per owner confirmation. Final recordings and phone QA verify grammar in full context, naturalness and pronunciation; any new wording requires review.
- Arabic literacy is a separate authored track. Use the specialist-reviewed decisions for letter forms, short vowels, hamza, shadda, long vowels, syllable structure and word examples; do not extend beyond that reviewed scope without further review.
- English phonics examples require review for the chosen English variety; do not imply a one-letter-one-sound rule.
- Audio controls must be reachable and labelled. Muted play must remain possible.
- Reduced-motion mode must preserve all learning information through static states and clear before/after comparisons.
- Provide high contrast, uncluttered backgrounds, text expansion and redundant visual cues.
- Test on a small phone, typical phone and larger display.

---

## 3. Game production specifications

## LB-G01 — Letter–Sound Workshop

**Age:** 5–6  
**Primary objective:** Connect a small, validated set of locale-appropriate graphemes with their common sound values in familiar words.  
**Secondary opportunity:** Notice a taught sound-symbol relationship in a second familiar word.  
**Prerequisites:** Familiar spoken vocabulary and the language-specific sound sequence approved for this level.  
**Progression:** Builds on language-specific sound awareness. LB-G09 later uses already taught units to construct meaningful words; it must not repeat the same isolated matching task.

### Child journey and loop
1. Hear a familiar target word and notice the selected sound in it.
2. Model the written representation and its sound in that word.
3. Offer two large grapheme choices or two picture choices, depending on the reviewed sequence.
4. Child selects the representation that matches the target sound.
5. Revisit the same correspondence in a different familiar word.
6. Finish by noticing the sound/letter relationship in a short shared example.

### Screen and interaction details
- Present one target correspondence at a time.
- The sound is modelled in a meaningful word; avoid teaching an abstract letter name as if it were the sound.
- Use listening and picture support; reading fluency is not a prerequisite.
- Keep distractors controlled and clearly outside the taught set.
- Do not treat every grapheme as having one universal sound.
- For Arabic, introduce only the forms and vowel marks that are explicitly in the approved sequence; do not display confusing partial forms.

### Content and asset inventory
- Use only the controlled, specialist-reviewed English correspondences for the selected variety (for example, /m/ in moon, /s/ in sun, /t/ in tap if retained); verify final recorded pronunciation during phone QA.
- Arabic content: separately authored letter/sound sequence with reviewed familiar words, correct letter forms and explicit short-vowel policy.
- Assets: grapheme cards, picture cards, mouth/sound cue if approved, selected state, replay audio control and optional model strip.
- No decorative letters that may be mistaken for taught content.

### Audio/localization
- Native speakers must record clear, age-appropriate target sounds in meaningful words; avoid exaggerated isolated phonemes.
- English variety must be specified (en-US/en-GB where content differs).
- Use independently authored, specialist-reviewed Arabic examples; do not mechanically translate English words. Any new examples must follow the same review process.
- TTS may be used for internal placeholder testing only, not final child-facing audio.

### Edge cases
- If a sound has multiple common pronunciations in the selected variety, remove it from the initial set or explain the variation through reviewed content.
- If an audio clip fails, provide a retry and visual fallback; do not mark the item mastered.
- If a letter form is unsupported by the current sequence, do not show it as a distractor.
- Muted mode may permit visual exploration, but must not claim to measure listening.

### Acceptance tests
- **LSW-01:** Match each approved grapheme/sound pair in a familiar word.
- **LSW-02:** Transfer the taught correspondence to a second familiar word.
- **LSW-03:** EN and AR use independent, specialist-reviewed content banks.
- **LSW-04:** Arabic forms/diacritics match the approved sequence.
- **LSW-05:** Child can respond without speaking or handwriting.
- **LSW-06:** LB-G09 uses these taught units to build words rather than repeating isolated matching.
- **Pass condition:** Each language sequence, word list and grapheme rendering matches its specialist-reviewed content bank; final recorded audio is checked for pronunciation and clarity on target phones.

---

## LB-G02 — Number Garden: Parts and Wholes

**Age:** 5–6  
**Primary objective:** Compose and decompose quantities to 10 and show more than one way to make a total.  
**Secondary opportunity:** Recognise that the total stays the same when a group is split and recombined.  
**Prerequisites:** CE-G04 counting and quantity-to-numeral links to 10.  
**Progression:** Moves beyond counting to part-whole reasoning; it is not simply a larger-number game.

### Child journey and loop
1. Show a visible group of up to 5 and name the total.
2. Demonstrate splitting the group into two parts.
3. Recombine the parts and show that the total stays the same.
4. Invite the child to make the same target total in another way.
5. Present a missing-part arrangement with visible counters.
6. Transfer to a new visual context while keeping the quantity relationship.

### Screen and interaction details
- Concrete counters precede written equations.
- Keep all parts visible during split/recombine tasks.
- Accept multiple valid decompositions.
- Use tap-to-move counters and an undo action.
- Written numerals may support the activity but should not replace quantity.
- Do not introduce timed arithmetic or require memorised fact speed.

### Content and asset inventory
- Validated examples: 5 = 2+3 or 4+1; 6 = 3+3 or 5+1; 8 = 4+4 or 5+3; 10 = 6+4 or 7+3.
- Assets: garden board, counters, two part containers, whole/total display, missing-part prompt and replay model.
- Check every content record with arithmetic validation; do not hardcode unchecked answer combinations.

### Audio/localization
- EN/MSA wording must make “whole”, “part” and “total” understandable in child-directed context.
- Preserve the specialist-reviewed Arabic number agreement and dual/plural forms; verify full-prompt use and recorded pronunciation during phone QA.
- Numeral glyph style must follow locale configuration consistently.
- Spoken explanation is optional; the visual counters show the relationship.

### Edge cases
- If a counter is moved twice, it must belong to only one part at a time.
- If the child changes a part, recompute the total display.
- If multiple arrangements satisfy the target, accept them.
- Interruption restores the last valid arrangement or a safe checkpoint.

### Acceptance tests
- **NG-01:** Split a visible total into two parts.
- **NG-02:** Recombine parts and verify the total is unchanged.
- **NG-03:** Build the same total in a different valid way.
- **NG-04:** Complete a missing-part arrangement with visible counters.
- **NG-05:** Accept all valid decompositions in the content bank.
- **NG-06:** CE-G04 quantity-to-10 learning is a documented prerequisite.
- **Pass condition:** All totals and decompositions are mathematically verified and the child can reason with visible quantities without speed pressure.

---

## LB-G03 — The Logic Rule Machine

**Age:** 5–6  
**Primary objective:** Infer a simple rule from examples, apply it to a new case and revise when the rule changes.  
**Secondary opportunity:** Flexible thinking and noticing which property matters.  
**Prerequisites:** CE-G01 sorting under explicit rules and CE-G02 pattern construction.  
**Progression:** Changes the task from applying a told rule to inferring/testing a rule from examples.

### Child journey and loop
1. Show two or three items accepted by the machine.
2. Show one item not accepted, without revealing the rule immediately.
3. Invite the child to choose which new item might fit.
4. Reveal the simple rule with a clear property highlight.
5. Apply the rule to a new example.
6. Change the rule and invite the child to reconsider.
7. Ask “What changed?”; pointing to the relevant property is accepted.

### Screen and interaction details
- Each round uses one primary property.
- Examples must make the intended rule inferable; avoid underdetermined sets.
- The machine's accept/reject animation must be calm and non-punitive.
- Offer a hint that highlights the relevant property, not the answer.
- Allow the child to revise a choice.
- Distinguish rule inference from CE-G01, where the rule is explicitly stated.

### Content and asset inventory
- Candidate rules: has three corners; has two colours; has leaves; is larger than the sample.
- Assets: rule machine, accepted/rejected example slots, candidate cards, property highlight, hint and rule-change state.
- Avoid examples that accidentally satisfy multiple rules unless the prompt explicitly addresses that.

### Audio/localization
- EN/MSA prompts should distinguish “look at the examples” from “the rule is…”.
- Avoid abstract terminology such as “attribute” in child-facing prompts.
- Spoken hint is optional; visual highlighting must carry the clue.

### Edge cases
- If two rules fit the examples, the round is invalid and must be revised.
- If the child selects a plausible alternative under an ambiguous rule, do not mark it wrong; correct the content.
- If the rule changes during a selection, clear selection safely.
- Do not introduce multi-layer rules in the first sequence.

### Acceptance tests
- **LR-01:** Infer one simple property from at least two examples.
- **LR-02:** Apply the inferred rule to a new item.
- **LR-03:** Revise after the rule changes.
- **LR-04:** Every round has a unique, documented intended rule.
- **LR-05:** Ambiguous items/rules are rejected during content validation.
- **LR-06:** Clearly different from CE-G01 explicit sorting and CE-G02 pattern construction.
- **Pass condition:** Each rule is logically inferable, single-property and tested against distractors.

---

## LB-G04 — Design a Playground

**Age:** 5–6  
**Primary objective:** Plan a simple layout under two initial meaningful constraints and revise it when a requirement is not met. An optional third constraint may be introduced in a later extension.  
**Secondary opportunity:** Spatial language and iterative design.  
**Prerequisites:** Basic shape/position awareness and simple route understanding.  
**Progression:** Applies spatial reasoning in a design context. Keep it distinct from any future Map Makers route-planning game and from bridge-building story content.

### Child journey and loop
1. Introduce a small empty top-down playground plan with an entrance, a Noisy Play Area and a separate Quiet Area.
2. Present two clear constraints: a continuous path connects the entrance to the play-zone boundary; the quiet bench fits wholly inside the Quiet Area and does not overlap the Noisy Play Area.
3. Model one edge-to-edge path connection and one valid bench placement without completing the whole plan.
4. The child places three or four playground elements.
5. Review each constraint independently and point to the exact board relationship that is or is not satisfied.
6. The child revises the layout without losing unaffected placements.
7. Finish with a short recap. The optional open-play-area constraint is a later extension, not part of the first prototype.

### Screen and interaction details
- Show a simple top-down plan with authored board regions, not a perspective scene that confuses spatial relationships.
- Path segments connect only through shared cell edges (up/down/left/right); diagonal corner contact does not count. A valid path is a continuous chain from the entrance connector to an edge of the Noisy Play Area. The route may turn and is not scored for length.
- “Away from noisy play” is represented by two distinct, non-overlapping authored regions: the bench footprint must fit entirely inside Quiet Area and must not overlap Noisy Play Area. Do not invent a numeric distance threshold.
- Constraints are visible as icons/short phrases and can be replayed; region labels use patterns/outlines as well as colour.
- More than one layout may be valid; the evaluator must accept every arrangement satisfying the two authored rules.
- Use tap-select then tap-place, with optional drag.
- Include undo and reset-current-layout; do not erase all progress on one change.
- No aesthetic score, shortest route score or real-world safety certification.

### Content and asset inventory
- Elements: entrance, path, slide/play zone, quiet bench, tree/shade area and optional open play area (deferred from first prototype).
- Assets: top-down board with authored Quiet Area and Noisy Play Area regions, placement tiles, edge-connection cue, zone-boundary cue, requirement checklist and undo.
- Illustrations should be culturally broad and accessible; do not score mobility-aware route representation or imply accessibility certification without a separately reviewed rule.

### Audio/localization
- Use the specialist-reviewed EN/MSA spatial terms (near, away, connect, quiet, path); final audio and phone QA confirm naturalness and pronunciation in the complete prompt.
- Arabic directional terms and RTL plan navigation must be tested separately; do not mirror the spatial plan if it changes its meaning.
- Visual constraints remain available in muted mode.

### Edge cases
- If an item blocks a required path, show the blocked segment clearly and allow moving the item.
- If two valid layouts exist, accept both.
- If the board is resized, preserve spatial relationships and placements.
- Do not label a layout unsafe unless the rule is clear, reviewed and within the game's illustrative scope.

### Acceptance tests
- **DP-01:** Place required elements in a workable plan.
- **DP-02:** Satisfy a path connection constraint.
- **DP-03:** Respect a second constraint such as quiet-zone placement.
- **DP-04:** Revise one placement without losing the rest of the plan.
- **DP-05:** Accept more than one valid layout.
- **DP-06:** Distinguish design constraints from shortest-route optimisation and bridge construction.
- **Pass condition:** The child can create and revise a valid layout with clear visual constraint feedback and undo.

---

## LB-G05 — Equal Parts Pizza Studio

**Age:** 5–6  
**Primary objective:** Recognise and create equal parts in simple whole shapes using fair visual partitions.  
**Secondary opportunity:** Recompose two equal halves into the whole.  
**Prerequisites:** Shape recognition and simple quantity comparison.  
**Progression:** Introduces visual fraction foundations without formal fraction notation.

### Child journey and loop
1. Show one whole circular or rectangular shape.
2. Demonstrate dividing it into two equal parts.
3. Offer equal and unequal partition examples.
4. Child selects or constructs the equal division.
5. Recombine the two halves into the whole.
6. Introduce four equal parts only after the two-part concept is secure.
7. Transfer to a paper circle or garden patch so the concept is not tied only to food.

### Screen and interaction details
- Use top-down geometry with no perspective distortion.
- Equal partitions must be mathematically exact in the underlying geometry.
- Start with halves; quarters are an optional supported extension.
- Do not use formal numerator/denominator notation.
- Do not imply that equal sharing is always possible in every real-life context.
- Avoid food-pressure language or assumptions about family diet.

### Content and asset inventory
- Circular flatbread/pizza model, rectangle card, paper circle, garden patch.
- Assets: whole shape, partition overlays, equal/unequal comparison states, half pieces, recombine animation and optional quarter extension.
- All partitions need programmatic geometry checks, not only visual judgement.

### Audio/localization
- Preserve the specialist-reviewed EN/MSA wording for “whole”, “equal parts”, “same size” and “halves”; verify the full prompts and recorded pronunciation during phone QA.
- Preserve the specialist-reviewed Arabic dual forms and fraction-related vocabulary; do not introduce formal terminology prematurely, and verify recorded pronunciation during phone QA.
- Provide a visual demonstration and optional audio.

### Edge cases
- If a line is slightly off due to rendering, underlying geometry must remain correct.
- If the child selects two unequal parts, offer a visual compare hint.
- If the shape is resized, partition ratios remain exact.
- Accept alternative orientations that create genuinely equal parts.

### Acceptance tests
- **EP-01:** Identify two equal halves among equal/unequal alternatives.
- **EP-02:** Recombine two halves to form the whole.
- **EP-03:** Recognise equal quarters only after the supported extension is introduced.
- **EP-04:** Mathematical partition geometry is exact.
- **EP-05:** Transfer from food context to paper/shape context.
- **Pass condition:** Every displayed partition is mathematically correct, visually clear and free from formal fraction testing.

---

## LB-G06 — Nature Evidence Quest

**Age:** 5–6  
**Primary objective:** Combine at least two observable clues and distinguish what is seen from what is inferred.  
**Secondary opportunity:** Identify what additional evidence could help.  
**Prerequisites:** CE-G07 combining two story clues and basic observation vocabulary.  
**Progression:** Extends story inference into nature-science evidence; it does not test species trivia.

### Child journey and loop
1. Present a familiar nature scene.
2. Ask what can be seen directly.
3. Reveal a second clue.
4. Offer two possible explanations.
5. Child selects the explanation better supported by both clues.
6. Explain which clues support it and what remains uncertain.
7. Ask what additional evidence might help.

### Screen and interaction details
- Separate observation cards from inference cards.
- Do not make a guess look like a fact.
- Each explanation must be supported by both clues or clearly labelled as a possibility.
- Accept uncertainty when evidence is insufficient.
- Avoid hidden trivia, unsupported species identification or diagnosis from one clue.

### Content and asset inventory
- Candidate scenes: leaf shape + seed pod; bird beak illustration + food type; tracks + habitat; plant leaf condition + light/water context.
- Each scene requires a subject-review record explaining what is observable, what can be inferred and what remains unknown.
- Assets: nature scene, clue markers, observation/inference cards, explanation choices, evidence recap and optional “more evidence” card.
- Do not use a plant's appearance to diagnose disease or prescribe treatment.

### Audio/localization
- EN/MSA wording must clearly distinguish “I can see” from “I think/might”.
- Use the specialist-reviewed species and plant vocabulary; verify local naming clarity and final recorded pronunciation during phone QA.
- Audio is optional; clues must be visually inspectable.

### Edge cases
- If clues do not support a clear explanation, the task must allow “not enough information”.
- If a clue is visually ambiguous, remove or replace it.
- Do not imply that one bird-beak shape proves a single food source without specialist context.
- Avoid regional species that children in launch markets may not recognise unless the scene teaches the context.

### Acceptance tests
- **NE-01:** Identify two directly observable clues.
- **NE-02:** Select an explanation supported by both clues.
- **NE-03:** Distinguish observation from inference in feedback.
- **NE-04:** Accept “not enough information” where evidence is insufficient.
- **NE-05:** Subject reviewer validates all factual examples.
- **Pass condition:** Every scene has an evidence map and does not rely on unsupported biological generalisation.

---

## LB-G08 — The Fair Test Lab

**Age:** 5–6  
**Primary objective:** Compare two trials by changing one defined factor while keeping relevant conditions the same.  
**Secondary opportunity:** Identify what the comparison can and cannot tell us.  
**Prerequisites:** CE-G13 prediction/observation and LB-G06 evidence distinction.  
**Progression:** Moves from observing a modelled change to comparing controlled trials; it is not a formal scientific-method assessment.

### Child journey and loop
1. Present one simple investigation question.
2. Show two test objects that differ in one defined feature.
3. Ask what should stay the same.
4. Model the constant conditions.
5. Run both trials under the same simulated conditions.
6. Compare visible outcomes.
7. Ask what the comparison suggests and what it cannot prove.

### Screen and interaction details
- Exactly one intended factor changes per trial pair.
- All relevant constants are visible and remain fixed.
- Use a simulation with physically plausible outcomes and reviewed assumptions.
- Do not present noisy or random outcomes as definitive proof.
- Use a simple side-by-side comparison; no complex data tables.
- Include “not sure” and replay; do not score confidence.

### Content and asset inventory
- Candidate simulations: same paper type/size, different fold; same ramp/vehicle, different surface; same paper boat design, different sail size under identical simulated airflow.
- Each test requires a variable map: changed factor, controlled factors, outcome and limitations.
- Assets: investigation prompt, trial A/B scenes, fixed-condition indicators, outcome comparison and limitation explanation.
- Prefer simulations; never provide hazardous home-experiment instructions.

### Audio/localization
- EN/MSA prompts for “change one thing”, “stay the same”, “compare” and “clue, not every answer” require child-language review.
- Visual labels identify the changed and unchanged factors.
- Audio is optional and replayable.

### Edge cases
- If more than one factor changes, block the trial from release.
- If outcomes are inconsistent with the simulation model, remove the content item.
- If the child changes a constant accidentally, reset only the affected trial with a calm explanation.
- Reduced-motion mode presents static trial states.

### Acceptance tests
- **FT-01:** Identify the one changed factor.
- **FT-02:** Identify at least one relevant condition kept the same.
- **FT-03:** Compare outcomes under the same conditions.
- **FT-04:** Explain that the test gives a clue, not every answer.
- **FT-05:** Science reviewer approves the variable map and simulated result.
- **FT-06:** No unsafe real-world experiment instruction appears.
- **Pass condition:** Every trial pair changes exactly one intended factor and clearly displays its controls and limitations.

---

## LB-G09 — Word Builders' Workshop

**Age:** 5–6  
**Primary objective:** Construct a small set of meaningful, language-appropriate words from sound/letter units already taught.  
**Secondary opportunity:** Connect a constructed word to a picture or simple phrase.  
**Prerequisites:** LB-G01's approved language-specific sound-symbol units.  
**Progression:** Applies known correspondences to build meaningful words. It must remain distinct from LB-G01's isolated sound/grapheme recognition.

### Child journey and loop
1. Retrieve one or more previously taught sound-symbol units.
2. Hear a familiar target word.
3. Build the word from a small set of available units.
4. Model blending/listening to the constructed word.
5. Match it to a picture or simple phrase.
6. Transfer to another word sharing a previously taught unit.
7. Finish with a meaningful word recap, not a spelling score.

### Screen and interaction details
- Word bank is limited to correspondences already taught in LB-G01.
- The child selects/arranges units; tap-to-place is always available.
- For English, the sequence must define how digraphs, short vowels and irregular forms are handled; do not silently include untaught patterns.
- For Arabic, the sequence must define letter forms, joining behaviour, short vowels/diacritics and any excluded orthographic complexity.
- Meaningful words only; no random letter strings as successful outcomes.
- The picture confirms meaning but must not reveal the answer before the child has an opportunity to build it.

### Content and asset inventory
- English candidate words: sun, map, sit, only after the phonics sequence and target variety are approved.
- Arabic words: independently selected in the specialist-reviewed Arabic bank; do not mechanically translate English examples.
- Assets: letter/unit tiles, word-building rail, target picture, audio model, selected/placed states, blend playback and undo.
- Store each word with its exact taught-unit dependency map and locale-specific orthography metadata.

### Audio/localization
- Native speakers must model the whole word naturally; do not concatenate isolated phonemes in a way that creates unnatural pronunciation.
- English variety differences must be considered.
- Arabic joining, letter shape and diacritic rendering must be validated on actual phone fonts.
- TTS is prototype-only, not final release voice.

### Edge cases
- If a word requires an untaught correspondence, it must not appear.
- If a tile is moved, word state and audio must update coherently.
- If Arabic shaping fails or a letter form is incorrect, block the word item.
- If audio fails, offer replay/retry and a visual fallback without marking mastery.
- Do not infer a reading disability or store a child performance profile.

### Acceptance tests
- **WB-01:** Build a meaningful word using only previously taught units.
- **WB-02:** Match the completed word to its meaning/picture.
- **WB-03:** Transfer a shared unit to a second approved word.
- **WB-04:** EN and AR word banks are independently specialist-approved.
- **WB-05:** Arabic forms/joining/diacritics render correctly.
- **WB-06:** Distinct from LB-G01 isolated sound-symbol matching.
- **Pass condition:** Every word has a verified unit dependency map, orthography and meaning, matches the specialist-reviewed bank, and passes final recorded-audio QA.

---

## LB-G11 — Community Choices

**Age:** 5–6  
**Primary objective:** Match a simple community need to an appropriate helper and recognise when a trusted adult should be involved.  
**Secondary opportunity:** Explain or indicate why a helper is suitable.  
**Prerequisites:** CE-G11 perspective/boundary awareness and familiar community vocabulary.  
**Progression:** Extends interpersonal helpful choices to community roles and safe help-seeking. It never makes a child responsible for emergencies.

### Child journey and loop
1. Present a familiar community situation.
2. Identify the need: health, learning, safety, repair or a lost item.
3. Offer two or three possible helpers.
4. Child selects a plausible helper.
5. Show the helper's role respectfully and without stereotypes.
6. Ask which trusted adult can help the child decide what to do.
7. Finish with “You do not need to solve this alone.”

### Screen and interaction details
- Never instruct a child to approach an unknown adult alone.
- In public/lost scenarios, caregiver/trusted adult involvement is explicit.
- Emergency situations are handled by adults and local emergency services; no child-alone response sequence.
- Multiple helpers may be appropriate; accept reasonable alternatives.
- Avoid gender-coded occupations and assumptions about family structure.

### Content and asset inventory
- Scenarios: injured person → medical professional with adult; lost in public → trusted staff/police officer and caregiver; broken classroom item → teacher/caretaker; book question → librarian/teacher.
- Assets: community scene, need cards, helper cards, trusted-adult cue and calm outcome states.
- Local role names and public-service representations require launch-market review.

### Audio/localization
- EN/MSA wording must be respectful and culturally clear.
- Job titles and community roles vary by country; localize examples without changing the safety principle.
- Audio optional; role labels and visual scenes carry the task.

### Edge cases
- If several helpers are suitable, accept more than one.
- If a scenario could imply approaching a stranger alone, rewrite it.
- If the child selects an unsafe action, calmly direct the character to a trusted adult.
- Do not ask for the child's real location or personal safety history.

### Acceptance tests
- **CC-01:** Match a community need to a plausible helper.
- **CC-02:** Accept multiple suitable helpers where appropriate.
- **CC-03:** Trusted-adult involvement is clear in public/safety situations.
- **CC-04:** No child-alone emergency response is modelled.
- **CC-05:** Representation is inclusive and non-stereotyped.
- **Pass condition:** Safety and cultural reviewers approve each scenario and its helper options.

---

## LB-G12 — Materials and Recycling Detective

**Age:** 5–6  
**Primary objective:** Compare observable material properties and apply a stated, locally verified classification/reuse rule.  
**Secondary opportunity:** Recognise that recycling rules differ by place.  
**Prerequisites:** CE-G01 sorting by explicit rule and basic property vocabulary.  
**Progression:** Moves from sorting by visible properties to applying material knowledge and local context. It does not teach universal recycling rules.

### Child journey and loop
1. Explore two safe, familiar material samples.
2. Compare one observable property (flexible/rigid, absorbent/not).
3. State a simple sorting or reuse rule.
4. Child classifies a new clean sample.
5. Introduce a locally verified recycling example only after regional review.
6. Finish with “Ask a grown-up where this belongs.”

### Screen and interaction details
- Start with material properties before recycling-bin rules.
- Use clean, safe, familiar sample illustrations.
- Do not rely on bin colour alone; labels and symbols are required.
- Local recycling rules must be verified for each launch market.
- No child handling of batteries, chemicals, sharp cans, broken glass, e-waste or unknown waste.
- The child does not make final household waste decisions; adult checks local rules.

### Content and asset inventory
- Candidate materials: paper/card, clean plastic bottle, metal spoon, fabric scrap, wooden block.
- Assets: material samples, property comparison panel, explicit rule cue, sorting destinations, local adult-check note.
- Content metadata records the country/region and source/date for each recycling claim.
- Exclude hazardous waste categories from child-facing handling scenarios.

### Audio/localization
- Preserve the specialist-reviewed EN/MSA material names and property descriptions; verify full-prompt naturalness and recorded pronunciation during phone QA.
- Recycling vocabulary must be locally natural and technically accurate.
- Audio is optional; property labels and texture illustrations carry the task.

### Edge cases
- If an item is accepted differently across local authorities, do not present one universal answer.
- If material composition is mixed/unknown, label it as “ask an adult” rather than forcing a bin.
- If local rule data is unavailable or stale, keep the activity at material-property comparison only.
- Never imply that every paper or plastic item is recyclable everywhere.

### Acceptance tests
- **MR-01:** Compare two materials using one observable property.
- **MR-02:** Apply an explicitly stated sorting rule to a new sample.
- **MR-03:** Local recycling claim is verified for each supported market.
- **MR-04:** Ambiguous/mixed materials can be routed to “ask an adult”.
- **MR-05:** No hazardous waste or unsafe handling is shown.
- **MR-06:** Bin colour is never the only cue.
- **Pass condition:** All property claims are accurate, local rules are sourced and current, and child safety is explicit.

---

## 4. Cross-game progression and overlap controls

| Learning strand | LS foundation | CE contribution | LB contribution | Boundary |
|---|---|---|---|---|
| Early literacy | Sound listening/vocabulary | CE-G09 rhyme/syllable awareness (language-specific) | LB-G01 sound-symbol mapping; LB-G09 meaningful word construction | LB-G01 recognises a taught correspondence; LB-G09 combines known units into words. |
| Number | LS-G03 counts 1–5 | CE-G04 extends to 10 and numerals | LB-G02 composes/decomposes to 10 | Do not turn LB-G02 into faster or larger counting. |
| Logic/pattern | LS-G07 copies AB | CE-G02 constructs a repeating unit; CE-G01 switches explicit rules | LB-G03 infers and tests rules | Three different child actions: copy, apply, infer. |
| Spatial/design | LS-G02 shape identity; LS-G11 fit | CE-G03 informal measurement | LB-G04 layout under constraints | Do not confuse measurement with geometry or duplicate a future route-planning game. |
| Equal parts | Shape and quantity foundations | Number and visual comparison | LB-G05 equal halves/quarters | No formal fraction notation in the initial experience. |
| Science/evidence | LS-G12 one-clue nature match; LS-G15 shadow match | CE-G05 controlled shadow prediction; CE-G07 two-clue inference; CE-G13 pigment model | LB-G06 multiple evidence; LB-G08 fair comparison | Every scientific model requires subject review and clear limitations. |
| SEL/community | LS-G09 possible feelings | CE-G11 boundaries and helpful choices | LB-G11 community helpers and trusted adults | No child responsibility for adult/emergency problems. |
| Environment/materials | Familiar objects and sorting | Explicit classification and observation | LB-G12 material properties/local recycling | Recycling guidance is market-specific and adult-checked. |

### Distinctiveness controls
- LB-G01 must not become a generic letter tracing game; its primary task is sound-symbol connection.
- LB-G09 must not repeat isolated letter matching; its primary task is meaningful word construction from taught units.
- LB-G03 is not another pattern-completion activity; the child infers and tests a rule.
- LB-G04 is spatial layout under constraints, not bridge construction or shortest-path scoring.
- LB-G06 is evidence combination, not species trivia.
- LB-G08 compares controlled trials; it is not another colour-mixing activity.
- LB-G11 teaches help-seeking and role matching, not emergency management.
- LB-G12 starts with material properties and only then adds local recycling rules.

---

## 5. Asset and content production checklist

Before artwork or audio is commissioned, each game needs:
- Stable asset IDs and a versioned asset manifest.
- Phone-first composition and minimum supported viewport confirmed by engineering.
- Normal, pressed, selected, disabled, hint, reveal, undo and error states where relevant.
- EN and MSA text/audio script mapping with stable content IDs.
- Rights/source records for all audio and third-party material.
- Contrast, colour-redundancy and reduced-motion notes.
- RTL/LTR layout specification and text-expansion checks.
- Fallback artwork/audio for recoverable load failures.
- Preserve the completed specialist-review record and corrections for literacy, arithmetic, spatial geometry, science, safety and local recycling claims as relevant; new or changed claims require review.
- A content ambiguity review confirming whether more than one answer can be valid.
- Explicit prerequisites for every literacy word and every multi-step science trial.

No final images or voice recordings are included in this handoff. Visual design, Figma assets and audio production should begin only after product-owner review and resolution of game-specific decision gates.

---

## 6. Test strategy and evidence records

### Device and layout checks
- Small supported phone viewport, typical phone viewport and one larger display.
- LTR English and RTL Arabic.
- Arabic shaping, letter joining, diacritics, punctuation and mixed numeral rendering.
- Low brightness, muted audio and reduced-motion mode.
- Interrupted app, incoming call/background, pause/resume, exit/re-entry.
- Slow asset loading and failed audio/image resource.
- Tap target, undo, accidental double tap, object selection cancellation and layout restoration.

### Per-game evidence record
Record:
- Game ID and build/content version.
- Test case ID and device/OS/viewport.
- Language and direction.
- Setup and exact action.
- Expected result and observed result.
- Pass/fail, issue reference and severity.
- Whether the issue is content, interaction, accessibility, localization, subject accuracy or technical.

### Child/caregiver formative review
Desk tests do not replace testing with families. Any child observation must be consent-based, age-appropriate, non-coercive and reviewed under the project's privacy/safeguarding process. Do not collect voice, face or unnecessary personal data. Do not interpret one child's performance as a developmental diagnosis or school-readiness label.

---

## 7. Definition of ready for implementation review

The Little Builder handoff may be considered ready for a separate implementation decision only when:
1. Product owner approves this handoff.
2. An early-childhood educator reviews developmental fit, complexity and session duration.
3. Use the independently authored, specialist-reviewed EN and AR learning sequences, word banks and grapheme rendering; final recorded pronunciation is checked during phone QA.
4. Math reviewers verify number decompositions and equal-part geometry.
5. Science reviewers validate evidence maps, controlled trials, pigment-model limitations and material claims.
6. Safety/cultural reviewers approve community-helper and recycling scenarios for each launch market.
7. Accessibility and RTL/LTR design checks are documented.
8. Screen-by-screen wireframes and asset manifests are prepared for each game.
9. Acceptance tests are agreed and can be run on target phones.
10. Engineering separately reviews technical feasibility, state restoration and data persistence.

Approval of this document does not itself authorise code changes, catalogue updates, artwork commissioning, audio recording or release.

---

**Document status:** E1 production-design handoff draft for product-owner review.  
**Next planned work:** Review all three level handoffs together, resolve explicit decision gates and then prepare the consolidated implementation-readiness package. Keep all work on this content branch until separately approved.
