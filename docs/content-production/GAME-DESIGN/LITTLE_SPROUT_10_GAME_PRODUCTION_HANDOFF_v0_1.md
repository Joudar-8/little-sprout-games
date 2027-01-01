# MontiSprout — Little Sprout Game Production Handoff (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Scope:** Little Sprout (ages 3–4), all 10 approved launch games  
**Source:** `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md`  
**Owner review:** The 30-game catalogue and bilingual content have owner approval. This handoff translates the approved concepts into production-ready interaction requirements; it does not change the catalogue or approve implementation.  
**Evidence status:** E1 — structured production-design handoff and desk-test criteria. The product owner confirms that subject-area content across the programme has been reviewed by specialists. This handoff does not itself constitute implementation or release approval. Final audio recording/pronunciation playback, accessibility and device validation, and child/caregiver formative testing are separate evidence activities and are not claimed as complete here.

---

## 1. Purpose and boundaries

This document is the implementation handoff for the ten Little Sprout games. It defines what the child does, what the app displays, how the game responds, which assets are needed, and how the experience is checked before implementation.

It does **not** authorise runtime code, catalogue/database changes, Firebase changes, artwork commissioning, final voice recording, or release. The product owner must review this handoff before those activities begin.

### Little Sprout design target

- Age band: 3–4 years. Age is a design guide, not a mastery gate.
- Typical guided-play target: 4–6 minutes, with a natural stopping point sooner if needed.
- Core interaction: large tap targets and simple selection. Dragging is never the only way to respond.
- Reading and speech are never prerequisites. A child may respond by tapping, pointing with a caregiver, or using supported selection.
- Demonstrate each unfamiliar interaction before inviting the child to try.
- Keep one primary learning objective per game. Do not turn optional vocabulary or discussion into a scored requirement.

### Shared non-negotiable rules

1. No countdown, speed bonus, streak, score ranking, leaderboard, lives, punitive sound, shame language or forced retry.
2. Feedback describes the object, clue, pattern or possible next action; it never judges the child.
3. No child voice recording, speech analytics, face capture, emotion detection or behavioural profiling.
4. Sound can be replayed and muted. Important audio information has a visual equivalent.
5. Reduced-motion mode avoids parallax, bouncing, flashing, rapid movement and continuous animation.
6. No essential instruction depends on colour alone, independent reading, precise dragging or a spoken answer.
7. Save progress at meaningful round/checkpoint boundaries. Pause, backgrounding or a caregiver timer must not erase completed work.
8. The caregiver timer is optional and caregiver-controlled. It must not interrupt an active child task. Return to the parent area only at a natural checkpoint, preserving progress.
9. The parent gate is a simple navigation boundary, not strong authentication.
10. Support offline/asset-load failure gracefully where the app architecture permits; never leave the child on a blank or broken screen.

---

## 2. Shared screen and interaction model

Each game should use the same high-level shell but retain a distinct play identity.

### Standard states

| State | Required behaviour |
|---|---|
| Entry / ready | Show game identity, one short spoken/visual invitation, and a clear Start action. |
| Demonstration | Model one complete example. Allow replay. Do not assume the child understood a text instruction. |
| Active task | Present one clear task, large choices, and only the controls needed now. |
| Support | Offer a subtle hint or repeat the model after an unproductive attempt; never label an answer “wrong”. |
| Reveal / explanation | Show the relationship or result clearly. Avoid celebratory overload. |
| Checkpoint | Save completed round; allow continue, replay or exit. |
| Pause | Freeze interaction and audio; provide Resume and Exit. |
| Interrupted / backgrounded | Return to the last safe checkpoint or the same active task without loss or accidental selection. |
| Complete | Calmly acknowledge the exploration and offer replay/exit. No score screen or pressure to continue. |
| Recoverable error | Explain simply, keep the child in context, and provide Retry/Replay or a safe return. |

### Common input rules

- Primary target size: aim for at least 48 dp, with generous spacing; critical choices should be larger where practical.
- Provide tap-to-select alternatives for any drag, rotation or placement gesture.
- Prevent accidental double taps from submitting two answers.
- Do not require multi-finger gestures, long-press precision, device tilt or microphone permission.
- Make the active target visually obvious without relying on colour alone.
- Keep the back/exit action stable and separated from play targets.
- Use forgiving hit areas and avoid edge-positioned essential controls.

### Shared accessibility and localization rules

- LTR English and RTL Arabic must preserve logical order, readable spacing and correct icon direction. Do not mirror universally understood symbols or object artwork automatically.
- Arabic text must be shaped correctly, right-aligned where appropriate, and tested with punctuation, diacritics and mixed numerals. Avoid splitting connected Arabic words across lines.
- Text must expand without clipping. Instructions should remain short and may be spoken, but speech is optional.
- Audio controls must be reachable by touch and have accessible labels.
- Reduced-motion mode must preserve all learning information.
- Use high contrast, uncluttered backgrounds and redundant cues (shape, outline, pattern, position, icon or spoken label).
- All audio is optional and replayable. Muted play must remain possible.
- No rapid flashes, startling effects or loud reward sounds.

---

## 3. Game production specifications

## LS-G01 — Sound Garden

**Age:** 3–4  
**Primary objective:** Match one familiar everyday sound to its source from two clear visual choices.  
**Secondary opportunity:** Receptive vocabulary and naming, with no spoken response required.  
**Prerequisites:** None beyond a short demonstration.  
**Progression:** Builds listening discrimination and vocabulary that can later support Curious Explorer listening/clue activities and language-specific sound play. It is not phonics or a hearing test.

### Child journey and loop
1. Entry: a calm garden scene with two or three visible sound-source objects.
2. Demonstration: highlight one source, play its sound, and show the source-to-sound connection.
3. Active round: play one target recording; show two large picture choices.
4. Child taps a choice. Keep Replay available.
5. Reveal the matched source with a short, neutral description.
6. Transfer round: retain the same sound but change the positions of the choices.
7. Complete after 3–4 rounds; optional replay.

### Screens and interaction details
- Sound-source introduction: one object at a time; no simultaneous competing sounds.
- Choice screen: two large cards, equal visual prominence, clear separation.
- Replay control: visible speaker icon plus text label where space allows.
- Feedback: if matched, softly highlight the source and play the sound once more. If not matched, do not flash red or play a negative tone; offer “Let's listen once more” and replay the model.
- Do not auto-play multiple sounds after a selection.

### Content and asset inventory
- Background: quiet garden, low-detail, no moving decorative distractions.
- Objects: hand bell, pouring water, bird, footsteps. Optional later assets: paper rustle and cat purr after recognisability review.
- Each sound-source pair: source illustration, isolated audio file, transcript/label, rights/source metadata, normalized loudness.
- UI: two choice cards, replay control, progress dots (non-score, optional), pause/exit.
- Audio must be original or licensed, rights documented, clean and non-startling.

### Audio/localization
- Recordings must be recognisable on ordinary phone speakers and at low volume.
- EN/AR labels must be authored separately where natural naming differs.
- Spoken prompt should be brief; audio must not be the only clue.
- Arabic UI/audio manuscript lines have received specialist review per owner confirmation. Final recording and phone QA should verify pronunciation, naturalness, gendered forms and RTL rendering; preserve reviewed neutral constructions and do not rewrite without review.

### Edge cases
- If audio is muted, show a clear visual demonstration and let the child match the visible source to a simple visual sound cue; do not make the round impossible.
- If an audio file fails to load, show a retry option and a visual fallback; do not silently mark the task complete.
- Backgrounding during playback stops or safely pauses audio; returning must not replay unexpectedly at high volume.
- Repeated taps on Replay must not overlap sound files.

### Acceptance tests
- **SG-01:** After demonstration, the child can select the sound source from two choices; the result is revealed without a score.
- **SG-02:** Reorder the same two choices; the correct source remains identifiable (transfer, not position memory).
- **SG-03:** Replay works and never overlaps audio.
- **SG-04:** Muted mode provides a meaningful visual alternative.
- **SG-05:** Failed audio load produces a recoverable state.
- **SG-06:** EN/LTR and AR/RTL layouts show the same task meaning without clipped labels.
- **SG-07:** Pause/background/resume does not lose a completed round or trigger an unintended sound.
- **Pass condition:** All four initial sound pairs have reviewed, distinguishable audio and unambiguous source artwork; all tests above pass on a small phone screen.

---

## LS-G02 — Shape Basket

**Age:** 3–4  
**Primary objective:** Match a simple 2D shape to the same shape token or a familiar object silhouette.  
**Secondary opportunity:** Shape vocabulary.  
**Prerequisites:** Visual exploration and a demonstration.  
**Progression:** Establishes shape identity. LS-G11 separately develops fit/orientation; later games use shape properties and spatial layout.

### Child journey and loop
1. Present one large shape token on a neutral mat.
2. Demonstrate matching it to an identical outline.
3. Offer two large shape choices.
4. After a successful match, connect the shape to one familiar object silhouette.
5. Transfer: show the same shape in a different size or colour.
6. Collect 3–4 shapes in the basket and finish calmly.

### Screens and interaction details
- Explore screen: one token with a clear outline and optional spoken name.
- Match screen: target token at top/left depending on locale; two choices below/adjacent.
- Object connection screen: one simple object silhouette and the matching shape.
- Do not require rotation to recognise a shape here; rotation/fit belongs to LS-G11.
- Feedback should name the property: “This has a round edge” rather than “You are clever”.

### Content and asset inventory
- Shapes: circle, square, triangle, rectangle.
- Object examples: plate/wheel face, window/tile, simple roof/sign, book/door. Use culturally broad, easily recognisable objects.
- Assets: shape tokens, high-contrast outlines, four object silhouettes, basket, calm background.
- Avoid rotated squares/diamonds until the initial concept is stable.

### Audio/localization
- Shape names and object examples must be checked in EN and MSA; do not assume every English example maps naturally to Arabic.
- Spoken labels are optional; icon/outline must carry the task.
- Avoid gendered imperative where a natural neutral Arabic phrase is available.

### Edge cases
- If a shape is partially obscured or rendered incorrectly, do not present it as a valid choice.
- If a child taps repeatedly, accept one selection and prevent duplicate collection.
- Keep the same shape geometry across colour/size variants; do not distort proportions.

### Acceptance tests
- **SB-01:** Match circle/square/triangle/rectangle to identical shapes without colour cues.
- **SB-02:** Match one familiar object silhouette to its shape; content reviewer confirms the mapping is unambiguous.
- **SB-03:** Identify the same shape after a modest size or colour change.
- **SB-04:** No task requires rotation or fine motor dragging.
- **SB-05:** Colour-vision simulation/redundant-cue review confirms outline and shape carry the answer.
- **SB-06:** LS-G02 and LS-G11 have visibly different actions: recognition/classification versus fitting/orientation.
- **Pass condition:** Every shape is geometrically consistent, visually distinct at phone size and recognisable without colour.

---

## LS-G03 — Little Counting Picnic

**Age:** 3–4  
**Primary objective:** Count concrete groups from 1 to 5 using one-to-one correspondence and cardinality.  
**Secondary opportunity:** Quantity vocabulary and optional comparison of clearly different small groups.  
**Prerequisites:** Demonstration of touching/selecting each item once.  
**Progression:** CE-G04 must revisit quantities 1–5 before extending to 10; LB-G02 later explores part-whole relationships.

### Child journey and loop
1. Show a small picnic scene and model counting three objects one at a time.
2. Present a group of 1–5 objects.
3. Child taps each item once; each selected item receives a subtle “counted” state.
4. Ask “How many are there?” and show a small set of spoken/visual quantity choices only if appropriate.
5. Reveal the total by recounting slowly.
6. Repeat with a different arrangement; finish after 3–5 groups.

### Screens and interaction details
- Keep objects spatially separated and large enough to tap.
- Do not automatically count all items before the child has a chance to act.
- Prevent the same object from being counted twice unless the child deliberately resets.
- Avoid scattered layouts that require difficult visual tracking.
- Numerals are optional supporting labels, not the primary objective.

### Content and asset inventory
- Picnic cloth/background, large objects and states: cup, pears, napkins, berries, plates.
- Quantity sets: 1, 2, 3, 4, 5.
- Use safe, screen-based illustrations; do not depict tiny food as a real-life feeding instruction.
- Include count-state outline/marker, replay/model control and checkpoint.

### Audio/localization
- Count words and grammatical forms must be reviewed separately in EN and MSA.
- Arabic number agreement can be linguistically complex; for this age, prefer a natural spoken count sequence and avoid unnecessary written grammatical explanations.
- Do not force the child to repeat number words.

### Edge cases
- If the child taps an already-counted item, do not increment the count again; offer a gentle visual reminder.
- If a tap lands between items, no item should be counted.
- If the app is interrupted mid-group, restore the current group or return to the last completed group without silently changing the total.

### Acceptance tests
- **CP-01:** Count 1, 2, 3, 4 and 5 objects with one tap per object.
- **CP-02:** Re-present the same quantity in a different spatial arrangement; total remains the same.
- **CP-03:** Repeated taps on one object do not inflate the count.
- **CP-04:** Demonstration and slow recount are available.
- **CP-05:** Numerals do not become mandatory reading tasks.
- **CP-06:** CE-G04 content plan includes retrieval of 1–5 before 6–10.
- **Pass condition:** One-to-one correspondence is observable, all set sizes are correct, and no score or speed measure is displayed.

---

## LS-G04 — Big and Small Friends

**Age:** 3–4  
**Primary objective:** Compare two same-category objects using relative size (big/bigger and small/smaller).  
**Secondary opportunity:** Comparative language.  
**Prerequisites:** Two objects shown side by side.  
**Progression:** Prepares for CE-G03 informal measurement; it does not teach units or measurement.

### Child journey and loop
1. Present two like objects together (e.g., two leaves).
2. Demonstrate “big” and “small”.
3. Ask the child to select the bigger or smaller item.
4. Reveal both side by side with a short description.
5. Change object identity while keeping the size difference clear.
6. Optionally present a less obvious pair only if the child has had a clear demonstration.
7. Finish with a “same kind, different size” recap.

### Screens and interaction details
- Always compare same-category objects with comparable orientation.
- Keep both objects at the same apparent depth and on the same baseline.
- Avoid perspective tricks, zoom animation or objects partially hidden behind others.
- Alternate prompt direction so the child does not learn to always tap the left/right or largest object.

### Content and asset inventory
- Pairs: leaves, toy bears, cups, blocks.
- Two object variants per pair with measured display bounds.
- Simple background and large choice hit areas.
- Optional size labels use both spoken language and visual size contrast.

### Audio/localization
- Preserve the reviewed EN comparative forms (“bigger”, “smaller”) and MSA forms («أكبر»، «أصغر»); verify full prompt context and recorded pronunciation during phone QA.
- Avoid a literal translation if it sounds unnatural to a caregiver speaking to a young child.

### Edge cases
- If asset scaling changes due to screen ratio, preserve the intended relative size difference.
- Do not compare unrelated shapes (e.g., long pencil versus round ball).
- If the child taps both objects rapidly, accept the first valid selection only.

### Acceptance tests
- **BS-01:** Correctly identify the larger and smaller member of a like-for-like pair.
- **BS-02:** Switch which side contains the larger object; correct response is not position-dependent.
- **BS-03:** Change from leaves to cups; task remains understandable.
- **BS-04:** Perspective and baseline remain stable across device sizes.
- **BS-05:** The game does not introduce measurement units, rulers or ordering long series.
- **Pass condition:** Size is the only intended comparison variable and remains visually clear.

---

## LS-G05 — Colour Around Us

**Age:** 3–4  
**Primary objective:** Match a small set of familiar colours across different objects, with redundant non-colour cues.  
**Secondary opportunity:** Colour vocabulary.  
**Prerequisites:** Two-colour demonstration.  
**Progression:** CE-G13 later explores a simplified pigment-mixing model. Colour matching and pigment mixing must not be represented as the same skill.

### Child journey and loop
1. Introduce two contrasting colours with named example objects.
2. Model placing an object beside the same-colour target.
3. Offer two large choices.
4. Repeat with a different object carrying the target colour.
5. Add a third colour only after the simpler task is clear.
6. End with a calm colour-garden recap.

### Screens and interaction details
- Colour swatches include a distinct shape, pattern or icon; never rely on hue alone.
- Avoid gradients, shadows or lighting that materially alter the target colour.
- Use high contrast between choices and background.
- Do not ask a child to identify a colour by name if the objective is matching.

### Content and asset inventory
- Initial palette: red, yellow, blue, green.
- Example objects: apple, sun, cup, leaf; do not imply objects in nature have only one fixed colour.
- Swatches with stable pattern/shape labels, object cards and simple garden background.
- Do not include colour-mixing as a core LS task.

### Audio/localization
- Check colour names in EN and MSA with child-language reviewers.
- Audio label is optional; matching remains possible in muted mode.
- Check Arabic adjective agreement in complete phrases, not isolated word lists.

### Edge cases
- If display rendering changes hue, the pattern/shape cue still makes the task accessible.
- Do not use two near-identical shades in the initial set.
- In reduced-motion mode, colour transitions must be static or gently cross-faded.

### Acceptance tests
- **CA-01:** Match each initial colour across two different object types.
- **CA-02:** Task remains solvable with colour perception differences using redundant cues.
- **CA-03:** No colour-only rule is used.
- **CA-04:** No claim that pigment mixing is fully taught at this level.
- **CA-05:** Test under common low-brightness phone display settings.
- **Pass condition:** Colour is the intended attribute, but shape/pattern/position/audio alternatives remain available and no colour-only decision is required.

---

## LS-G07 — Pattern Train

**Age:** 3–4  
**Primary objective:** Copy and continue a visible AB repeating pattern.  
**Secondary opportunity:** Notice the repeating unit by pointing or listening.  
**Prerequisites:** Recognise two clearly contrasting elements.  
**Progression:** CE-G02 moves from copying/continuing AB to constructing a short unit such as AAB/ABB; LB-G03 later infers and tests rules.

### Child journey and loop
1. Show a train with a visible AB sequence and one empty carriage.
2. Model the sequence slowly: A, B, A, B.
3. Offer two possible next carriages.
4. Child selects the next item.
5. Present a short 4–6 position sequence with a new pair.
6. Transfer to leaf/flower or circle/triangle; finish by visually grouping the repeated pair.

### Screens and interaction details
- The whole pattern must remain visible on a phone screen; scroll only if necessary and preserve context.
- The missing position is clearly marked.
- Do not change the rule midway through a round.
- Avoid hidden-rule inference, long sequences or speed.
- Provide tap selection; dragging carriages is optional decoration, not required.

### Content and asset inventory
- Train scene, carriage states, AB sequence templates.
- Initial pairs: red/blue carriages; circle/triangle; leaf/flower.
- Ensure each pair differs by more than colour alone.
- Include selected/unselected state and a calm pattern highlight.

### Audio/localization
- Spoken pattern sequence must use natural language in EN and MSA.
- Arabic noun gender/plural forms must be reviewed in the full spoken sequence.
- No requirement for the child to recite the pattern.

### Edge cases
- If screen width is small, reduce decorative train length before reducing target size.
- If an item fails to render, do not leave a misleading empty carriage.
- Repeated taps should not create multiple carriages in one slot.

### Acceptance tests
- **PT-01:** Continue AB from a clear model.
- **PT-02:** Change the left/right position of A and B; rule is unchanged.
- **PT-03:** Transfer from colour-plus-shape to picture pair (leaf/flower).
- **PT-04:** No AAB/ABB or hidden rule is required at LS level.
- **PT-05:** CE-G02 clearly adds unit construction rather than merely longer patterns.
- **Pass condition:** The child can use the visible repeated pair to select the next item without speed pressure or position guessing.

---

## LS-G09 — Feelings Faces and Bodies

**Age:** 3–4  
**Primary objective:** Notice face, body and simple context clues and connect them with a possible feeling.  
**Secondary opportunity:** Consider a supportive response (comfort, space or adult help).  
**Prerequisites:** A simple pictured situation; no personal disclosure.  
**Progression:** CE-G11 develops perspective, boundaries and helpful choices; LB-G11 connects needs with appropriate community support. This game does not diagnose emotion.

### Child journey and loop
1. Introduce a character in a low-intensity everyday situation.
2. Invite the child to notice face, body posture and context.
3. Offer two plausible feeling options.
4. Explain using “might”: “They might feel disappointed.”
5. Offer an optional helpful response choice where context supports more than one answer.
6. Finish by reminding the child that people can feel different things.

### Screens and interaction details
- Use calm, non-stereotyped facial/body expressions.
- Never claim one face always means one emotion.
- Where more than one answer is reasonable, accept multiple choices or use a discussion prompt rather than a single scored answer.
- Do not ask “Are you feeling this?” or store a child's response.
- Do not depict intense distress, danger or frightening scenes.

### Content and asset inventory
- Situations: dropped block; friend arrives; loud unexpected noise; waiting for a turn.
- Character expressions/body poses with context props.
- Emotion choice cards, optional helper choices (comfort, space, trusted adult), neutral background.
- Diverse characters without gender/role stereotypes.

### Audio/localization
- Use “might” and equivalent uncertainty in both languages.
- Arabic phrasing must not turn a possibility into a certainty. Review pronouns and gender forms consistently.
- Avoid sound effects that simulate frightening noises; represent the context visually and describe it gently.

### Edge cases
- If two answers are defensible, do not mark one as wrong.
- If no answer is selected, offer a gentle prompt or allow exit.
- Never infer or record the child's own emotional state.

### Acceptance tests
- **FF-01:** Match a context to at least one plausible feeling.
- **FF-02:** Accept multiple reasonable interpretations where context is ambiguous.
- **FF-03:** Feedback uses tentative language (“might”) rather than certainty.
- **FF-04:** No personal emotion question, analytics or voice capture.
- **FF-05:** Optional support choices include space and adult help, not only comfort.
- **Pass condition:** All scenarios are reviewed for emotional appropriateness and the game never presents facial expressions as a diagnostic code.

---

## LS-G11 — Where Does It Fit?

**Age:** 3–4  
**Primary objective:** Orient and place a familiar shape into a matching opening or outline.  
**Secondary opportunity:** Spatial words such as “turn”, “fit” and “edges”.  
**Prerequisites:** A demonstration of direct alignment.  
**Progression:** Builds on LS-G02 shape identity. Later spatial planning should add relationships and constraints, not repeat a simple shape-slot puzzle.

### Child journey and loop
1. Show one large shape and its matching opening.
2. Demonstrate aligning the edges and placing the shape.
3. Child taps a suggested position or uses a simple drag gesture.
4. If needed, show a subtle outline or one-step rotation hint.
5. Gradually introduce a different orientation only after direct alignment is understood.
6. Complete a small board and offer replay.

### Screens and interaction details
- Large piece and large opening; no tiny targets.
- Provide tap-to-place and tap-to-rotate alternatives. Drag is optional.
- Rotation must be discrete and forgiving; no continuous fine-angle adjustment.
- A hint should show the next useful action, not solve the whole board instantly.
- Keep the opening and piece visually distinguishable without colour-only cues.

### Content and asset inventory
- Circle, triangle, square, rectangle pieces and matching cut-outs.
- Board/background, alignment outline, rotation hint, placed state.
- Keep geometry consistent across screen sizes; do not distort shapes.

### Audio/localization
- “Turn it a little”, “look at the edges” and “it fits” require natural EN/MSA child-directed phrasing.
- Spoken hint is optional; visual outline/rotation indicator provides equivalent support.

### Edge cases
- If drag is interrupted, return the piece to its starting point or retain a safe snapped state.
- If the device is rotated/resized, preserve the piece and target relationship.
- Prevent a piece from being placed into a non-matching opening due to overlapping hit areas.

### Acceptance tests
- **WF-01:** Complete direct circle-to-circle, square-to-square and other simple matches.
- **WF-02:** Use tap controls without dragging.
- **WF-03:** Complete a simple orientation change with a forgiving hint.
- **WF-04:** No fine-motor precision or speed is required.
- **WF-05:** Clear distinction from LS-G02's recognition/classification objective.
- **Pass condition:** Every shape can be placed with a large-target tap path and the task remains usable on a small phone.

---

## LS-G12 — Animal Homes: First Clues

**Age:** 3–4  
**Primary objective:** Match a familiar animal to a plausible shelter/home using one simple, accurate clue.  
**Secondary opportunity:** Animal and habitat vocabulary.  
**Prerequisites:** A short model showing an animal, a clue and a possible home.  
**Progression:** Introduces clue-based matching; LB-G06 later combines multiple evidence clues. This is not a comprehensive biology lesson.

### Child journey and loop
1. Introduce one familiar animal and a possible home.
2. Highlight one simple clue (nest, burrow, hive or den).
3. Model the match and give one short reason.
4. Offer two possible homes.
5. Repeat with a different animal/home pair.
6. Finish with the idea that animals need suitable places to live.

### Screens and interaction details
- Keep each round to one clue and two choices.
- Use “may” or “can” where animal behaviour varies by species.
- Do not imply that every member of a species always uses one identical shelter.
- Avoid close-up stinging insects, predation, danger or frightening wildlife imagery.
- Do not invite children to approach, touch or collect wild animals.

### Content and asset inventory
- Candidate pairs: bird/nest; rabbit/burrow; bee/hive; bear/den or a more locally accurate shelter example.
- One clue illustration per pair, two home choices, calm nature background.
- Species and habitat facts must be reviewed by a suitable subject reviewer; select species appropriate to launch markets.

### Audio/localization
- Animal names, shelter terms and “may/can” wording reviewed in EN and MSA.
- Avoid sound effects that could be mistaken for required clues.
- No child speech required.

### Edge cases
- If more than one habitat could be correct for the chosen animal, revise the question or accept multiple plausible choices.
- If an image depicts an inaccurate species/habitat relationship, block that content item from release.
- Keep the task answerable without recognising a region-specific species.

### Acceptance tests
- **AH-01:** Each animal/home pair has a documented, accurate source/reviewer note.
- **AH-02:** The clue is sufficient to support the intended match.
- **AH-03:** Ambiguous or species-variable answers are phrased flexibly or accepted.
- **AH-04:** No dangerous animal handling or wildlife approach is suggested.
- **AH-05:** Transfer to a second reviewed animal/home pair works.
- **Pass condition:** All factual claims are reviewed, culturally broad and non-hazardous; no ambiguous forced single answer remains.

---

## LS-G15 — Shadow Peekaboo

**Age:** 3–4  
**Primary objective:** Match a familiar object to its visible shadow under a fixed light setup.  
**Secondary opportunity:** Notice silhouette and shape.  
**Prerequisites:** A demonstration showing object and shadow together.  
**Progression:** CE-G05 advances to prediction/comparison of shadow changes. The LS game does not explain light physics or measure shadow size.

### Child journey and loop
1. Show one familiar object with its shadow on a simple surface.
2. Briefly fade or cover the object while keeping the shadow visible.
3. Offer two large object choices.
4. Child selects the source object.
5. Reveal object and shadow together.
6. Repeat with a second clearly different silhouette; finish calmly.

### Screens and interaction details
- Fixed, consistent light direction and surface within a round.
- The object may fade gently; never use a sudden blackout or frightening dark scene.
- Keep silhouette pairs clearly different in the initial content bank.
- Reveal is explanatory, not a reward animation.
- No shadow movement prediction, size measurement or variable light source at this level.

### Content and asset inventory
- Candidate objects: ball, watering can, leaf, toy boat.
- Each object requires a physically plausible silhouette under the chosen light direction.
- Assets: neutral tabletop/ground, soft light source cue, object sprite, shadow mask, two-choice cards, reveal state.
- Gentle Shadow Garden prototype may inform the interaction, but it must be mapped to this approved game and scope before visual production.

### Audio/localization
- Use the reviewed EN prompt “Which object made this shadow?” and its MSA equivalent; confirm the rendered sentence and recorded pronunciation during phone QA.
- Keep the scene understandable when muted through object/shadow visuals.
- Do not use spooky music or dramatic sound.

### Edge cases
- If shadow rendering fails, show a static reviewed object-shadow pair and allow a safe retry.
- If the display contrast is low, strengthen silhouette contrast without distorting the shape.
- Backgrounding during reveal must not leave the object hidden indefinitely.

### Acceptance tests
- **SH-01:** Match a ball and a clearly different object to their silhouettes after demonstration.
- **SH-02:** Shadow geometry is plausible for the displayed object and fixed light.
- **SH-03:** No frightening darkness, flashing or sudden audio.
- **SH-04:** Task is possible with muted audio.
- **SH-05:** Distinguish LS matching from CE-G05 prediction/comparison.
- **Pass condition:** Every initial silhouette is recognisable, physically plausible and tested at phone size; no shadow is misleadingly presented.

---

## 4. Cross-game progression and overlap controls

| Learning strand | LS contribution | Next step | Boundary to preserve |
|---|---|---|---|
| Listening/language | LS-G01 familiar sound-source matching | CE-G07 clue listening; CE-G09 language-specific sound awareness | LS-G01 is not phonics or phoneme instruction. |
| Shape/space | LS-G02 shape identity; LS-G11 fit/orientation | CE shape properties/spatial language; later LB-G04 layout | Recognition and fitting are separate actions. |
| Number | LS-G03 one-to-one counting/cardinality 1–5 | CE-G04 quantities to 10; LB-G02 part-whole | Revisit 1–5 before extending. |
| Measurement | LS-G04 relative size comparison | CE-G03 equal informal units | Bigger/smaller is not measurement. |
| Colour | LS-G05 matching | CE-G13 simplified pigment observation | Matching and pigment mixing are different concepts. |
| Pattern/logic | LS-G07 copy/continue AB | CE-G02 construct AAB/ABB; LB-G03 infer/test rules | Do not introduce hidden rules at LS. |
| SEL | LS-G09 possible feelings from context | CE-G11 perspective/boundaries; LB-G11 help-seeking | No diagnosis or collection of child's feelings. |
| Nature/evidence | LS-G12 one-clue animal/home match | LB-G06 combine evidence | Avoid overgeneralised animal facts. |
| Light/shadow | LS-G15 object-shadow match | CE-G05 predict/compare | LS is matching under fixed conditions only. |

## 5. Asset and content production checklist

Before any art or audio is commissioned, each game must have:
- Stable asset IDs and a versioned asset manifest.
- Phone-first composition with minimum supported viewport documented by engineering.
- Normal, pressed, selected, disabled, hint, reveal and error states where relevant.
- EN and MSA text/audio script mapping with stable content IDs.
- Rights/source records for all audio and third-party material.
- Contrast, colour-redundancy and reduced-motion notes.
- RTL/LTR layout specification and text-expansion checks.
- Fallback artwork/audio for recoverable load failures.
- A review record for subject facts (especially animal habitats and physical shadows).

No final images or voice recordings are included in this handoff. The next design step, after owner review, is to prototype one game at a time and validate its interaction before producing the remaining art set.

## 6. Test strategy and evidence records

### Device and layout checks
- Small supported phone viewport, typical phone viewport and one larger display.
- LTR English and RTL Arabic.
- Text expansion, Arabic shaping, punctuation and mixed numeral rendering.
- Low brightness, muted audio and reduced-motion mode.
- Interrupted app, incoming call/background, pause/resume, exit/re-entry.
- Slow asset loading and failed audio/image resource.

### Per-game evidence record
For each test, record:
- Game ID and build/content version.
- Test case ID and device/OS/viewport.
- Language and direction.
- Setup and exact action.
- Expected result and observed result.
- Pass/fail, issue reference and severity.
- Whether the issue is content, interaction, accessibility, localization or technical.

### Child/caregiver formative review
This handoff's desk tests are not a substitute for testing with families. Any child observation must be consent-based, age-appropriate, non-coercive and reviewed under the project's privacy/safeguarding process. Do not collect voice, face or unnecessary personal data. Do not interpret one child's performance as a developmental diagnosis or mastery label.

## 7. Definition of ready for implementation review

The Little Sprout handoff may be considered ready for a separate implementation decision only when:
1. Product owner approves this handoff.
2. An early-childhood educator reviews developmental fit and play duration.
3. Relevant subject facts are reviewed (especially LS-G12 animal habitats and LS-G15 shadow geometry).
4. EN and MSA manuscript content has received specialist review per owner confirmation; final recordings and phone QA verify the spoken prompts and pronunciation.
5. Accessibility and RTL/LTR design checks are documented.
6. Screen-by-screen wireframes and asset manifests are prepared for each game.
7. Acceptance tests are agreed and can be run on target phones.
8. The engineering team separately reviews technical feasibility and data persistence.

Approval of this document does not itself authorise code changes, catalogue updates, artwork commissioning, audio recording or release.

---

**Document status:** E1 production-design handoff draft for product-owner review.  
**Next planned work:** Prepare the Curious Explorer handoff after this Little Sprout handoff is reviewed; then prepare Little Builder. Keep all work on this content branch until separately approved.
