# MontiSprout — Curious Explorer Game Production Handoff (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Scope:** Curious Explorer (ages 4–5), 10 launch games  
**Source:** `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md` and the internal editorial audit  
**Owner review:** The 30-game launch catalogue and bilingual manuscript package received product-owner review. This document turns the Curious Explorer concepts into production-design requirements; it does not authorise implementation.  
**Evidence status:** E1 — structured production-design handoff and desk-test criteria. The product owner confirms that subject-area content, including language, science and geometry/spatial topics, has been reviewed by specialists. This handoff does not itself constitute an implementation or release approval. Native-speaker audio recording/phonetic validation, accessibility and device validation, and child/caregiver formative testing are separate evidence activities and are not claimed as complete here.

---

## 1. Purpose, age design and boundaries

This handoff specifies the ten Curious Explorer games so that design, content and engineering can later implement the same intended learning experience. It defines observable child actions, gameplay loops, screen states, assets, audio/localization, accessibility, interruptions and acceptance tests.

It does **not** authorise runtime code, catalogue/database changes, Firebase changes, artwork commissioning, final voice recording or release. The product owner must review the handoff and any explicit decision gates before those activities begin.

### Curious Explorer design target

- Age band: 4–5 years. Age is a design guide, not a mastery gate.
- Typical guided-play target: approximately 5–8 minutes, with a natural stopping point sooner if the child is ready to stop.
- Compared with Little Sprout, the level adds more deliberate sorting-rule changes, pattern construction, informal measurement, quantity-to-symbol connections, controlled prediction, clue-based inference and perspective taking.
- Increased complexity must come from reasoning and representation, not smaller targets, faster play, more distracting animation or longer instructions.
- Model every new interaction. A child should be able to respond by tapping, selecting or pointing with a caregiver; independent reading and spoken answers are not prerequisites.
- Keep one primary learning objective per game. Optional explanation is an opportunity, not a scored requirement.

### Shared non-negotiable rules

1. No countdown, speed bonus, streak, score ranking, leaderboard, lives, punitive sound, shame language or forced retry.
2. Feedback describes the evidence, action or relationship; it never judges the child.
3. No child voice recording, speech analytics, face capture, emotion detection or behavioural profiling.
4. Sound can be replayed and muted. Important audio information has a visual equivalent.
5. Reduced-motion mode avoids parallax, bouncing, flashing, rapid movement and continuous animation.
6. No essential instruction depends on colour alone, independent reading, precise dragging, a spoken answer or microphone permission.
7. Save progress at meaningful round/checkpoint boundaries. Pause, backgrounding or a caregiver timer must not erase completed work.
8. The caregiver timer is optional and caregiver-controlled. It must not interrupt an active child task. Return to the parent area only at a natural checkpoint, preserving progress.
9. The parent gate is a simple navigation boundary, not strong authentication.
10. No real-world experiment should be implied to be safe without adult supervision. In particular, weather, light, animal and pigment examples are screen-based learning scenes, not instructions to approach wildlife or handle materials.

---

## 2. Shared screen and interaction model

### Standard states

| State | Required behaviour |
|---|---|
| Entry / ready | Identify the game and show one short invitation plus a clear Start action. |
| Demonstration | Model one complete example. Allow replay. |
| Active task | Present one clear task, large choices and only the controls needed now. |
| Support | Offer a visual clue, repeat the model or simplify the current choice after an unproductive attempt. |
| Reveal / explanation | Show why the relationship or result fits. Do not rely on a celebratory animation. |
| Reflection | Offer an optional point/select prompt such as “What did you notice?”; never require speech. |
| Checkpoint | Save the completed round; allow continue, replay or exit. |
| Pause | Freeze interaction and audio; provide Resume and Exit. |
| Interrupted / backgrounded | Return to the last safe checkpoint or the same active task without loss or accidental selection. |
| Complete | Calmly acknowledge the exploration and offer replay/exit. No score screen or pressure to continue. |
| Recoverable error | Explain simply, preserve context and provide Retry/Replay or a safe return. |

### Input and layout rules

- Aim for at least 48 dp touch targets, with generous spacing; critical choices should be larger where practical.
- Provide tap-to-select alternatives for drag, object placement or any gesture.
- Prevent accidental double taps from submitting multiple answers.
- Do not require multi-finger gestures, long-press precision, device tilt or microphone permission.
- Keep all essential objects visible together when the task depends on comparing them.
- Use forgiving hit areas and avoid placing essential controls close to screen edges.
- Make the active target clear through shape, outline, label, position or icon; never rely only on colour.
- Keep the exit action stable and separated from play targets.

### Localization and accessibility

- English LTR and Arabic RTL must preserve logical reading/order and correct alignment. Do not mirror object artwork or universally understood symbols automatically.
- Arabic must shape correctly and be tested with punctuation, diacritics and mixed numerals. Avoid splitting connected Arabic words across lines.
- Text must expand without clipping. Instructions should be short, spoken optionally and visible.
- EN and MSA manuscript content has received specialist review per owner confirmation. Final recordings and phone QA must verify the spoken prompts, pronunciation, naturalness and replay behaviour; any new wording requires review.
- For CE-G09, English and Arabic phonological content must remain independently authored; preserve the specialist-reviewed word banks and never translate rhyme pairs mechanically.
- Audio controls must be reachable and labelled. Muted play must remain possible.
- Reduced-motion mode must preserve all learning information.
- Use uncluttered backgrounds, adequate contrast and redundant cues.
- Test on a small phone as well as a larger display.

---

## 3. Game production specifications

## CE-G01 — The Sorting Studio

**Age:** 4–5  
**Primary objective:** Sort the same set of objects by one explicitly stated property, then reorganise them using a different stated property.  
**Secondary opportunity:** Flexible thinking and category vocabulary.  
**Prerequisites:** Basic matching and recognition of the properties used in the round.  
**Progression:** Builds on LS shape/colour/size recognition. LB-G03 later asks the child to infer a rule from examples rather than being told the rule.

### Child journey and loop
1. Introduce a small set of familiar objects and name the sorting property.
2. Demonstrate placing two objects into the matching groups.
3. Child sorts the remaining objects using the same visible rule.
4. Pause and describe the rule in simple language.
5. Keep the same objects but change the sorting rule.
6. Child reorganises them; the category labels/cues change.
7. Invite the child to point to what changed, then complete the round.

### Screen and interaction details
- Use two clearly marked destination groups; do not begin with three or more categories.
- The active rule must be explicit in speech and a visual example.
- Use tap-object then tap-group as the reliable input. Dragging may be an optional shortcut.
- When switching rules, visibly clear or relabel the destination groups so the child knows the task changed.
- Do not introduce hidden-rule inference here; that is the LB-G03 distinction.
- If an item reasonably belongs to more than one category, exclude it from the round.

### Content and asset inventory
- Sets: circles/triangles; large/small items; carefully reviewed living/non-living picture cards only if the category is unambiguous and age-appropriate.
- Objects should be reusable across the two rule rounds.
- Assets: sorting mat, two group containers, object cards, rule cue/icon, selected state, placed state, optional hint.
- Avoid culturally narrow or unfamiliar objects in the first sequence.

### Audio/localization
- EN/MSA category labels need natural child-directed phrasing.
- Avoid translating “sort” mechanically if a more natural Arabic verb is clearer in context.
- Spoken rule is optional; the visual group example must communicate the property.

### Edge cases
- If an object has ambiguous membership, block that content item.
- If a child changes a previously placed item, allow it without penalty.
- If the rule switches while an object is selected, cancel the selection safely.
- Do not count a tap on a group as a failed answer if no object is selected.

### Acceptance tests
- **SO-01:** Sort one object set by a visible shape rule.
- **SO-02:** Re-sort the same objects by size; category membership changes correctly.
- **SO-03:** Rule is stated and demonstrated before the child acts.
- **SO-04:** No item has ambiguous membership in the selected rule.
- **SO-05:** Child can move an item again without penalty.
- **SO-06:** Distinct from LB-G03: CE tells the rule; LB asks the child to infer it.
- **Pass condition:** Two clear rule applications work with the same object set, and the changed rule is visually and verbally apparent.

---

## CE-G02 — Pattern Makers' Meadow

**Age:** 4–5  
**Primary objective:** Construct a short repeating pattern using a unit such as AB, AAB or ABB, with modelling and support.  
**Secondary opportunity:** Notice and identify the repeating unit by pointing or explaining.  
**Prerequisites:** Copy and continue a visible AB pattern from LS-G07.  
**Progression:** Moves beyond LS copying/continuing AB. LB-G03 later infers rules from examples and tests a new case.

### Child journey and loop
1. Retrieve an AB pattern in a new visual context.
2. Show a partly built AAB or ABB pattern and model the repeating unit.
3. Child completes two repetitions.
4. Present a small selection of elements and invite the child to build a new short pattern.
5. Ask “Which part repeats?”; pointing to the unit is accepted.
6. Finish by visually grouping the unit and showing the complete sequence.

### Screen and interaction details
- Begin with AB retrieval; introduce AAB or ABB only after the child has seen a clear model.
- Keep the entire short sequence visible on a phone.
- The pattern unit must repeat consistently; no trick or changing rules.
- Use tap-to-place with an optional drag shortcut.
- Allow undo and replay of the model.
- Avoid long sequences and abstract terminology.

### Content and asset inventory
- Pattern sets: leaf-leaf-flower; blue-blue-yellow with shape cues; circle-triangle-triangle.
- Each set must have a clear visual distinction beyond colour alone.
- Assets: meadow background, pattern rail, element tokens, empty slots, unit highlight/loop, selected/placed states.
- Do not use decorative elements that resemble pattern tokens.

### Audio/localization
- EN and MSA sequences must name items consistently and naturally.
- Arabic noun gender and repetition phrasing need review in the complete sentence.
- “Repeating unit” may be adult-facing terminology; child-facing language should be simple (“the part that repeats”).

### Edge cases
- If a token is tapped twice, do not duplicate it in the same slot.
- If the child changes an earlier token, recompute the displayed sequence.
- If the screen is narrow, reduce decoration before reducing token size.
- Never mark an alternative valid repeating pattern as wrong if it follows the presented unit.

### Acceptance tests
- **PM-01:** Continue an AB pattern after an LS-style retrieval example.
- **PM-02:** Complete AAB and ABB only after a clear demonstration.
- **PM-03:** Build a short pattern from a selected unit.
- **PM-04:** Pointing to the repeated part is accepted; speech is optional.
- **PM-05:** Pattern stays consistent and visible on a small phone.
- **PM-06:** LB-G03 changes the cognitive task to rule inference/testing.
- **Pass condition:** Child can construct at least one short repeating pattern with support, and the repeating unit is visually identifiable.

---

## CE-G03 — Measure With Footprints

**Age:** 4–5  
**Primary objective:** Measure a length by iterating equal informal units end-to-end without gaps or overlaps.  
**Secondary opportunity:** Compare two lengths measured with the same unit.  
**Prerequisites:** LS-G04 relative size comparison; demonstration of placing one equal unit repeatedly.  
**Progression:** Bridges relative comparison to measurement. This is a measurement concept, not the dedicated geometry progression.

### Child journey and loop
1. Show a short path and one equal-sized footprint unit.
2. Demonstrate placing footprints edge-to-edge from a clear start point.
3. **Round A:** the child measures a 3-unit path and then a 5-unit path using the same footprint unit.
4. Compare the aligned rows and identify which path used more footprints (5 rather than 3).
5. **Round B:** the child measures two distinct 4-unit paths using the same footprint unit.
6. Compare the aligned rows and notice that both paths use the same number of footprints.
7. Finish with a brief visual recap. The table/bridge transfer illustration is not part of the first prototype.

### Screen and interaction details
- Start and end points must be visually marked.
- The first-prototype sequence is 3 vs 5, followed by 4 vs 4, matching the bilingual master package.
- Unit size stays fixed across all four path instances and within each comparison.
- Provide tap-to-place sequentially: the child selects a footprint and taps the intended next position.
- A valid adjacent placement may align to the path edge. Never silently relocate a tile when the chosen position would create a gap, overlap or out-of-path placement; show the issue and allow another choice or undo.
- Use five identical reusable footprint tiles, enough for the longest first-prototype path. Return tiles to the tray before the next path while keeping completed reference rows visible where needed.
- Do not use pre-drawn empty slots, automatic stretching or mandatory dragging.
- Do not allow the child to compare counts made with different unit sizes.
- Do not introduce centimetres, rulers, decimals or formal units.
- A deliberately flawed repair round and table/bridge transfer are deferred from the first prototype; ordinary gap/overlap feedback remains part of placement.

### Content and asset inventory
- Wider content bank: paths measuring 3, 4, 5 and 6 equal footprint units.
- First-prototype comparison pairs: 3 versus 5; 4 versus 4 (two distinct 4-unit path instances).
- The 6-unit path remains in the wider content bank and is not substituted into the first-prototype sequence.
- Assets: four first-prototype path instances, footprint tiles, start/end markers, placement feedback, count reveal and comparison panels.
- Use neutral path illustrations; avoid suggesting a real child should measure a road or unsafe location.

### Audio/localization
- Use the specialist-reviewed EN/MSA wording for “measure”, “same unit”, “without gaps” and “more footprints”; final audio and phone QA confirm naturalness and pronunciation.
- Spoken counting is optional; visible footprints and count markers carry the information.
- Preserve the specialist-reviewed Arabic dual/plural forms and counting sequence; verify the full prompts and recorded pronunciation during phone QA.

### Edge cases
- If a footprint overlaps or is placed outside the path, do not silently snap it to another position. Show the specific gap/overlap/out-of-path relationship and let the child choose again or undo.
- If the path length changes on resize, preserve unit count and relative proportions.
- If a child places too many units, allow removal without a negative response.
- Do not present an inaccurate count due to rounding or visual scaling.

### Acceptance tests
- **MF-01:** Measure a path using equal units placed end-to-end.
- **MF-02:** Detect and gently correct a gap/overlap with a visual guide.
- **MF-03:** Compare two paths measured with the same unit.
- **MF-04:** Equal paths produce equal counts; longer path produces more units under the same setup.
- **MF-05:** Unit size cannot silently change between compared paths.
- **MF-06:** No ruler, centimetre or formal unit is introduced.
- **Pass condition:** Unit iteration is consistent and the displayed count exactly matches the placements.

---

## CE-G04 — Number Trail to Ten

**Age:** 4–5  
**Primary objective:** Count concrete collections from 1–10 and connect the counted quantity to its numeral representation.  
**Secondary opportunity:** Compare groups using more, fewer or the same.  
**Prerequisites:** LS-G03 one-to-one counting and cardinality from 1–5.  
**Progression:** Revisit 1–5 before extending to 6–10. LB-G02 then explores composing and decomposing quantities, not merely counting higher.

### Child journey and loop
1. Begin with a short LS retrieval set from 1–5.
2. Model counting each item exactly once in a new set.
3. Child counts a collection from 6–10.
4. Ask “How many altogether?” and show a small set of numeral choices.
5. Child matches the total to a numeral card.
6. Compare two groups using more/fewer/same, with objects visible.
7. Re-present one quantity in a different arrangement and finish with a recap.

### Screen and interaction details
- Items must be separated enough to tap individually.
- Counted state should be visible but subtle.
- Prevent repeated taps on one object from increasing the count.
- Numeral choices should be large and visually distinct.
- Do not rely on rote numeral order; the child must count the set.
- Keep the whole collection visible; avoid crowding 9–10 objects.

### Content and asset inventory
- Countable sets: 6 shells, 7 leaves, 8 stones, 9 flowers, 10 stars, plus retrieval quantities 1–5.
- Assets: number trail, separated counters, selected/counted state, numeral cards, compare panel and replay model.
- Check every content set against its configured quantity and numeral.

### Audio/localization
- EN count sequence and MSA count phrases must be reviewed in context.
- Arabic number agreement is complex; keep child-facing prompts natural and simple rather than adding grammatical explanations.
- Numeral glyph policy (Arabic-Indic or Western digits) must be a deliberate locale decision. Never mix styles accidentally within one task.
- Do not require spoken counting.

### Edge cases
- Repeated taps on a counted item do not increment the total.
- Taps between objects do not count an item.
- If the child removes or changes an item during a round, update the set and count coherently.
- On interruption, restore the current set or the last completed set without changing its total.

### Acceptance tests
- **NT-01:** Count 1–5 retrieval sets accurately.
- **NT-02:** Count each set from 6–10 with one-to-one correspondence.
- **NT-03:** Match a counted quantity to the correct numeral.
- **NT-04:** Re-present the same quantity in a different arrangement.
- **NT-05:** Compare groups as more/fewer/same without hiding the objects.
- **NT-06:** Arabic numeral style is consistent with the locale configuration.
- **Pass condition:** Count, total and numeral mapping agree for every content item; no speed or rote-only path is used.

---

## CE-G05 — Shadow Scientists

**Age:** 4–5  
**Primary objective:** Predict and observe a shadow-size change when one variable is deliberately moved in a fixed-light scene.  
**Secondary opportunity:** Describe what changed using size language.  
**Prerequisites:** LS-G15 matching an object to its shadow under fixed conditions.  
**Progression:** Advances from matching to controlled prediction/comparison. LB science games later extend evidence and fair-test reasoning.

### Child journey and loop
1. Recall the object-shadow match from LS-G15.
2. Show one object, a fixed light and a projection surface.
3. Demonstrate moving the object nearer/farther from the light while keeping the other setup fixed.
4. Ask the child to predict what may happen.
5. Run the controlled movement and compare the resulting shadow.
6. Invite the child to select/point to what changed.
7. Repeat with a second object only after the first setup is understood.

### Screen and interaction details
- Only one variable changes in a round: object distance from the light.
- Light position, surface position and object orientation remain fixed.
- The object stays between the light and projection surface.
- Present larger/smaller as the two scored prediction choices and a separate neutral “Not sure” control as baseline; do not score confidence.
- Reveal the result through a gradual, reduced-motion-compatible change.
- No formal measurement, multiple light sources or complex optics.

### Content and asset inventory
- First object: watering can; second: ball or another clearly modelled object.
- Fixed lantern/light source and projection surface.
- Physically coherent object and shadow assets, distance states, prediction cards and comparison overlay.
- The visual simulation must be checked against actual geometry, not improvised by animation.

### Audio/localization
- Use the specialist-reviewed EN/MSA wording for “closer to the light”, “larger shadow” and “what did you notice?”; final audio and phone QA confirm naturalness and pronunciation.
- Audio is optional; directional arrows and before/after comparison must communicate the change.
- Avoid alarming sound or dark-room imagery.

### Edge cases
- If shadow geometry fails to render, use a reviewed static comparison and mark the animation as unavailable; do not show a physically contradictory result.
- If reduced motion is enabled, use two static states and a clear comparison.
- If the child chooses “not sure”, proceed to observation without penalty.
- Never imply the child should experiment with hot lamps, electricity or unsafe light sources at home.

### Acceptance tests
- **SS-01:** Child recalls the LS object-shadow relation through a brief demonstration.
- **SS-02:** Move only object distance; light and surface stay fixed.
- **SS-03:** Predicted and observed states are physically coherent.
- **SS-04:** “Not sure” is an accepted response.
- **SS-05:** Reduced-motion mode shows a clear static before/after comparison.
- **SS-06:** No unsafe real-world experiment instruction appears.
- **Pass condition:** Scene geometry and cause/effect statements match the specialist-reviewed science content; final visual QA verifies physical coherence in all states.

---

## CE-G06 — Weather Watchers

**Age:** 4–5  
**Primary objective:** Use one or two visible weather clues to choose a context-appropriate preparation option.  
**Secondary opportunity:** Reconsider a choice when the weather condition changes.  
**Prerequisites:** Understand a simple illustrated everyday scene.  
**Progression:** Applies observation to practical-life decisions. It does not teach forecasting or replace adult safety judgement.

### Child journey and loop
1. Present a simple weather scene.
2. Invite the child to notice one clue (wet ground, bright sun, moving leaves).
3. Offer two reasonable preparation choices.
4. Child selects one; show how it relates to the clue.
5. Change one weather condition and ask what might need to change.
6. Finish with a reminder that a grown-up helps prepare and decide safely.

### Screen and interaction details
- The clue must be visible in the scene; do not ask for weather knowledge not shown.
- Avoid a universal single correct outfit. Climate, location, health and family practice vary.
- Use choices such as raincoat, shade/hat, water with adult, warm layer, or staying indoors during unsafe conditions.
- Do not encourage going outside to test dangerous weather.
- Where more than one choice is sensible, accept it or reframe the prompt.

### Content and asset inventory
- Scenarios: rain; strong sun; cold/windy conditions.
- Visual clues: wet ground, sun/shade, moving leaves, clouds.
- Assets: weather scene backgrounds, clothing/preparation cards, adult-support cue, condition-change transition.
- Localize clothing and weather examples for launch markets without stereotyping families.

### Audio/localization
- EN/MSA wording must preserve “could/might” rather than universal instructions.
- Use the specialist-reviewed Arabic weather vocabulary and clothing terms; verify full-prompt naturalness and recorded pronunciation during phone QA.
- Spoken prompt is optional; visible clues and picture choices carry the task.

### Edge cases
- If two choices are both reasonable for the depicted condition, accept both or rewrite the task.
- Do not imply umbrellas are safe in every wind/lightning situation.
- Do not suggest drinking water alone is sufficient protection in extreme heat.
- If local weather context is unfamiliar, use a neutral illustrated scenario.

### Acceptance tests
- **WW-01:** Identify a visible clue for rain, sun or cold/wind.
- **WW-02:** Choose a plausible preparation option based on the displayed clue.
- **WW-03:** Reconsider after one condition changes.
- **WW-04:** Multiple sensible choices are accepted where context supports them.
- **WW-05:** Adult responsibility and unsafe-weather boundaries are clear.
- **Pass condition:** All scenarios pass a child-safety and local-context review; no unsafe universal advice remains.

---

## CE-G07 — Story Clue Detectives

**Age:** 4–5  
**Primary objective:** Use two simple story clues to select a plausible explanation and distinguish an observation from a guess.  
**Secondary opportunity:** Explain a choice by pointing to one supporting clue.  
**Prerequisites:** Shared picture-scene observation and simple vocabulary.  
**Progression:** Builds clue-based inference from LS-G12's one-clue matching. LB-G06 later combines evidence in a broader nature inquiry.

### Child journey and loop
1. Present a short illustrated scene and one clear question.
2. Ask “What do we know?” and show two visible clues.
3. Child selects or inspects one clue.
4. Reveal the second clue.
5. Offer two plausible explanations, one better supported by the combined clues.
6. Explain which clue supports the chosen idea.
7. Invite another idea if it is also consistent with the evidence.

### Screen and interaction details
- Each mystery needs enough evidence to support the intended explanation.
- Distinguish observation cards (“the ground is wet”) from inference cards (“someone watered the plant”).
- Do not make a guess seem like a fact.
- Use two or three large choices at most.
- Accept multiple explanations where the clues genuinely allow them.
- Avoid trick riddles, obscure knowledge and culturally specific assumptions.

### Content and asset inventory
- Candidate mysteries: muddy pawprints + open garden gate; missing cup + wet table; scarf near a windy doorway + moving curtain.
- Each story requires a clue map documenting what is directly observable and what each inference supports.
- Assets: scene illustration, clue highlights, observation cards, explanation cards, reveal panel and replay control.
- All props must be visually legible at phone size.

### Audio/localization
- EN/MSA language must distinguish “we see/know” from “we think/might”.
- Do not translate “clue” mechanically if a natural child-friendly equivalent is clearer.
- Read-aloud is optional; the clue cards must be visually understandable.

### Edge cases
- If a clue is hidden behind another object or is visually ambiguous, block the scene.
- If a child selects a reasonable alternative, explain its supporting clue rather than marking it simply wrong.
- If the scene fails to load, return to a stable story card.
- Do not use a culturally unfamiliar object as the only evidence.

### Acceptance tests
- **SD-01:** Identify two observable clues in a scene.
- **SD-02:** Select an explanation supported by both clues.
- **SD-03:** Distinguish observation from inference in child-friendly feedback.
- **SD-04:** Accept alternative explanations when logically supported.
- **SD-05:** No solution depends on cultural trivia or reading fluency.
- **Pass condition:** Every mystery has a reviewed evidence map and no unsupported single-answer claim.

---

## CE-G09 — Rhyme, Syllable & Sound Detectives (approved staged scope)

**Age:** 4–5  
**Primary objective:** Notice rhyme in familiar spoken words as the initial core task. Syllable awareness is a separate supported stage; initial-sound noticing is only an optional language-specific extension.  
**Secondary opportunity:** Listening attention and word awareness.  
**Prerequisites:** Familiar spoken vocabulary and a clear demonstration; no reading prerequisite.  
**Progression:** Prepares for later language-specific literacy learning. It must not be presented as a universal phoneme-segmentation gate or as equivalent to LB-G01 grapheme mapping.

**Owner decision (2027-01-01): APPROVED.** The product owner approved the staged scope: rhyme as the initial core task, syllable awareness as a separate supported stage, and initial-sound noticing only as an optional language-specific extension. The owner also confirms that all subject areas in the content files, including Arabic language and science, have been reviewed by specialists. This closes the owner-scope decision; it does not by itself authorise implementation, audio recording or release.

### Child journey and loop
1. Hear two familiar spoken words and model whether their endings sound alike.
2. Show matching pictures so the child can connect spoken words with meaning.
3. Offer a small set of picture/word audio choices; child selects a rhyming pair.
4. Move to syllable awareness: model tapping or placing one token for each spoken word part.
5. Child taps/selects the number of word parts in familiar examples.
6. Only if language-specific reviewers support it, offer an optional initial-sound noticing activity.
7. End with a listening recap; no score or requirement to speak.

### Screen and interaction details
- Separate rhyme and syllable rounds; do not mix the task types in one instruction.
- Audio must be clear, natural and replayable.
- Use pictures as semantic support, not as a substitute for listening.
- No spelling-only rhyme task: the sound, not the letter pattern, is the target.
- Accept tapping, token selection or pointing; no forced verbal repetition.
- Keep initial-sound noticing outside the core path. It may appear only as an optional extension when the language-specific reviewed bank supports it and the child is ready; it is never required for completion.

### Content and asset inventory
- English: retain the reviewed rhyme pairs and syllable examples in the controlled content bank. Do not substitute new examples without review; confirm final recorded pronunciation and rhyme clarity for the selected English variety during audio/device testing.
- Arabic: use the independently authored MSA word bank reviewed by Arabic-language specialists. Do not translate English pairs. Preserve specialist corrections and reviewed diacritics; confirm final recorded pronunciation and RTL presentation during audio/device testing.
- Assets: picture cards, audio clips, rhyme-match panel, syllable tokens/beat markers, optional initial-sound cards, replay and mute controls.
- No final Arabic examples should be hard-coded from unreviewed candidate suggestions.

### Audio/localization
- This is an audio-sensitive game. Use native speakers with clear child-directed articulation; avoid exaggerated or inaccurate pronunciation.
- Provide a visual replay cue and muted alternative using pre-modelled sound pattern tokens, while recognising that the primary learning evidence remains listening.
- Separate EN-US/EN-GB and MSA scripts/audio where pronunciation or vocabulary differs.
- Specialist review of the language-specific sound units and word lists is owner-confirmed as completed. Preserve the reviewers' corrections/notes in the controlled content record; automated TTS remains prototype-only.

### Edge cases
- If an audio clip is unclear, unavailable or regionally unfamiliar, remove that item from the content rotation.
- If a word has more than one common syllabification in the target variety, do not use it as a scored/forced-choice item.
- If a child does not respond, replay or demonstrate; do not infer a difficulty or record a performance label.
- If muted, allow exploration of the modelled visual pattern without claiming it measures listening mastery.

### Acceptance tests
- **RS-01:** Rhyme and syllable tasks are separate and clearly modelled.
- **RS-02:** Every EN word pair comes from the controlled reviewed bank; final recorded pronunciation and rhyme clarity are checked for the selected English variety.
- **RS-03:** Every Arabic word pair comes from the independent specialist-reviewed MSA bank; final recorded pronunciation and diacritics are checked in audio/device testing.
- **RS-04:** No word is included if familiarity or syllabification is ambiguous.
- **RS-05:** Child can respond without speaking or reading.
- **RS-06:** Initial-sound extension remains optional and language-specific.
- **RS-07:** Audio can be replayed, muted and recovered after interruption.
- **Content review status:** Specialist review is owner-confirmed as completed, and the product owner approved the staged redesign scope on 2027-01-01. Any outstanding reviewer corrections must be reflected in the controlled language banks before content lock. Child/device testing, screen design review and engineering feasibility remain separate gates.

---

## CE-G11 — Feelings and Helpful Choices

**Age:** 4–5  
**Primary objective:** Consider another person's possible feeling or need and choose a respectful response that recognises boundaries.  
**Secondary opportunity:** Perspective taking and help-seeking.  
**Prerequisites:** Familiar simple peer situations; no personal disclosure.  
**Progression:** Extends LS-G09's possible-feeling recognition to respectful action and boundaries. LB-G11 later explores community choices and appropriate support.

### Child journey and loop
1. Introduce a simple peer situation.
2. Notice what the character says or does.
3. Ask what the character might need; offer two plausible choices.
4. Select one respectful response.
5. Show a consequence that models boundaries and consent.
6. Offer “ask first” or “get a trusted adult” when suitable.
7. Finish with the idea that more than one kind response may be possible.

### Screen and interaction details
- Respect explicit boundaries: if a character says “stop”, the next action must give space.
- Avoid simplistic “always share” or “always hug/help” rules.
- Do not make the child responsible for solving adult problems or another child's emotions.
- Accept more than one appropriate response when context allows.
- No forced disclosure such as “Has this happened to you?”

### Content and asset inventory
- Scenarios: friend wants a turn; friend feels left out; someone says “stop”; a toy is broken; child is unsure whether help is wanted.
- Assets: peer scene illustrations, possible-feeling cards, response cards, boundary cue, trusted-adult option and calm outcome states.
- Represent diverse children and caregivers without stereotyping gender, family structure or ability.

### Audio/localization
- Use tentative wording (“might”) in both languages.
- Arabic pronouns and gender forms must be consistent and natural.
- Keep “ask first”, “stop” and “give space” direct and unambiguous.
- Audio is optional; the character's words/actions are also shown visually.

### Edge cases
- If two responses are respectful, accept both or make the scenario more specific.
- Never reward ignoring a stated boundary.
- If an option could put a child at risk, remove it and direct the character to a trusted adult.
- Do not infer the user's own emotions or store choices.

### Acceptance tests
- **FH-01:** Recognise a possible need from the character's context.
- **FH-02:** Choose a response that respects the character's stated boundary.
- **FH-03:** “Ask first” and trusted-adult support appear in appropriate contexts.
- **FH-04:** Multiple valid responses are accepted.
- **FH-05:** No forced personal disclosure or emotion inference.
- **Pass condition:** SEL reviewer confirms that scenarios model consent, boundaries and age-appropriate help-seeking without moralising.

---

## CE-G13 — Mix, Observe, Describe

**Age:** 4–5  
**Primary objective:** Predict and observe a change when two identified pigment colours are combined in a clearly labelled simplified screen model.  
**Secondary opportunity:** Describe or select the observed result.  
**Prerequisites:** LS-G05 colour matching and ability to notice a visible change.  
**Progression:** Moves from matching colours to prediction and observation. It is not a full colour-science curriculum and does not model additive light mixing.

### Child journey and loop
1. Show two clearly labelled pigment pots.
2. Ask what might happen when they are mixed.
3. Child selects two colours.
4. Run a simple, gradual pigment-model animation.
5. Compare the result with the starting colours.
6. Invite the child to describe/select what changed.
7. State that real paints can look different.

### Screen and interaction details
- Explicitly label the activity as a simplified pigment model.
- Do not use RGB light mixing or imply that screen pixels behave like paint.
- Keep the two starting colours visible during the mix.
- Use a static before/after alternative in reduced-motion mode.
- The task is observation and description, not memorising a colour formula.
- Colour alone cannot carry all instructions; provide labels, patterns or symbols.

### Content and asset inventory
- Candidate combinations: blue + yellow → green; red + yellow → orange; blue + red → purple.
- Each result must be validated for the chosen pigment model and shown as an illustrative outcome, not a universal law.
- Assets: labelled pigment pots, mixing vessel, before/after swatches, model label, pattern/shape cues, replay and reduced-motion states.
- Avoid implying that children should mix household chemicals or unknown substances.

### Audio/localization
- EN/MSA copy must preserve “model” and “may differ” qualifications.
- Preserve the specialist-reviewed Arabic colour adjectives and demonstratives; verify their full-phrase use and recorded pronunciation during phone QA.
- Audio is optional; labels and before/after visual states must remain understandable.

### Edge cases
- If a colour cannot be distinguished on a device, pattern/label cues remain available.
- If the animation fails, show a reviewed static model result with an explanation.
- If the child chooses the same colour twice, either support it as an exploratory non-core case or disable it clearly; do not create an unexplained result.
- Never generalise the simulation to every real paint brand or pigment.

### Acceptance tests
- **MO-01:** Select two labelled pigment colours and observe a distinct model result.
- **MO-02:** Starting colours remain visible for comparison.
- **MO-03:** Result is scientifically/artistically reviewed for the stated model.
- **MO-04:** Copy explicitly distinguishes pigment model from light mixing.
- **MO-05:** Reduced-motion and muted modes retain the learning information.
- **MO-06:** Colour is supported by labels/patterns and is not the only cue.
- **Pass condition:** The model is accurate within its stated limits and the child is invited to observe rather than memorise a universal formula.

---

## 4. Cross-game progression and overlap controls

| Learning strand | LS foundation | Curious Explorer contribution | Later distinction |
|---|---|---|---|
| Classification/flexible thinking | Recognise familiar shapes, colours and sizes | CE-G01 sorts the same set under two explicit rules | LB-G03 infers and tests a rule from examples. |
| Pattern | LS-G07 copies/continues AB | CE-G02 constructs a short AB/AAB/ABB repeating unit | LB-G03 reasons about a rule; avoid repeating pattern construction as the only task. |
| Measurement | LS-G04 compares relative size | CE-G03 iterates equal informal units and compares counts | Later spatial/design games use constraints and layout, not merely more footprint counts. |
| Number | LS-G03 counts 1–5 | CE-G04 extends to 10 and connects quantity to numeral | LB-G02 composes/decomposes quantities; do not simply increase the maximum. |
| Light/shadow | LS-G15 matches object to shadow | CE-G05 predicts/observes one controlled shadow change | Later science tasks consider evidence and fair-test logic. |
| Weather/practical life | Everyday observation and caregiver-supported routines | CE-G06 uses visible weather clues for preparation choices | Adult safety responsibility remains explicit. |
| Inference | LS-G12 matches one animal/home clue | CE-G07 combines two story clues | LB-G06 combines evidence in nature contexts. |
| Phonological awareness | Listening and vocabulary foundations | CE-G09 plays with rhyme/syllable awareness in separate language banks | LB-G01 focuses on grapheme-sound relationships, not the same task. |
| SEL | LS-G09 notices possible feelings | CE-G11 chooses respectful responses and recognises boundaries | LB-G11 considers community needs and help-seeking. |
| Colour/science | LS-G05 matches familiar colours | CE-G13 observes a simplified pigment model | Do not claim complete colour theory or confuse pigment and light. |

### Important content boundaries
- CE-G03 is informal measurement, not a geometry game. The spatial/geometry bridge between LS and LB still needs a separate curriculum map; do not claim this game closes that gap.
- CE-G09's Arabic literacy/phonological route is independent from English. Do not translate English rhyme examples.
- CE-G13 is a simplified pigment model; it does not complete the colour learning progression by itself.
- Weather and SEL games must accept context-sensitive, reasonable alternatives.
- CE-G05 shadow movement must be physically plausible, not merely visually attractive.

---

## 5. Asset and content production checklist

Before artwork or audio is commissioned, each game needs:
- Stable asset IDs and a versioned asset manifest.
- Phone-first composition and minimum supported viewport confirmed by engineering.
- Normal, pressed, selected, disabled, hint, reveal and error states where relevant.
- EN and MSA text/audio script mapping with stable content IDs.
- Rights/source records for all audio and third-party material.
- Contrast, colour-redundancy and reduced-motion notes.
- RTL/LTR layout specification and text-expansion checks.
- Fallback artwork/audio for recoverable load failures.
- A subject-review record for shadows, weather, animal/nature facts and pigment behaviour.
- A content ambiguity review confirming whether more than one answer can be valid.

No final images or voice recordings are included in this handoff. Visual design and audio production should begin only after product-owner review and resolution of any game-specific decision gates.

---

## 6. Test strategy and evidence records

### Device and layout checks
- Small supported phone viewport, typical phone viewport and one larger display.
- LTR English and RTL Arabic.
- Arabic shaping, punctuation, diacritics and mixed numeral rendering.
- Low brightness, muted audio and reduced-motion mode.
- Interrupted app, incoming call/background, pause/resume, exit/re-entry.
- Slow asset loading and failed audio/image resource.
- Touch target, accidental double tap, undo and selection cancellation.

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
Desk tests do not replace testing with families. Any child observation must be consent-based, age-appropriate, non-coercive and reviewed under the project's privacy/safeguarding process. Do not collect voice, face or unnecessary personal data. Do not interpret one child's performance as a developmental diagnosis or mastery label.

---

## 7. Definition of ready for implementation review

The Curious Explorer handoff may be considered ready for a separate implementation decision only when:
1. Product owner approves this handoff.
2. An early-childhood educator reviews developmental fit, complexity and session duration.
3. Subject reviewers validate shadow geometry, weather safety/context, story inference evidence and pigment-model limits.
4. EN and MSA manuscript content has received specialist review per owner confirmation; final recordings and phone QA verify the spoken prompts and pronunciation.
5. CE-G09 staged scope is owner-approved (2027-01-01); specialist review of all subject areas, including language content, is owner-confirmed as completed.
6. Accessibility and RTL/LTR design checks are documented.
7. Screen-by-screen wireframes and asset manifests are prepared for each game.
8. Acceptance tests are agreed and can be run on target phones.
9. Engineering separately reviews technical feasibility, state restoration and data persistence.

Approval of this document does not itself authorise code changes, catalogue updates, artwork commissioning, audio recording or release. CE-G09's owner-scope decision is closed; it remains subject to screen design review, child/device testing and separate engineering approval.

---

**Document status:** E1 production-design handoff draft for product-owner review.  
**Next planned work:** Reconcile the remaining prototype index/blueprint references, then prepare screen-state and asset-list specifications for representative interaction families. Keep all work on this content branch; clickable prototypes and implementation require their own review and approval.
