# MontiSprout — Prototype Validation and Observation Pack (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E0 test protocol draft. This is a proposed validation method, not evidence that any prototype has been built or tested.  
**Applies to:** Gentle Shadow Garden mapped to CE-G05 (legacy draft label LS-C01); The Measuring Garden mapped to CE-G03 (legacy draft label CE-C01). Map Makers (LB-C01) is retained as a reserve/future concept only and is excluded from current prototype validation until separately approved.  
**Purpose:** Give the design team, educator reviewer and caregiver a consistent way to inspect whether each prototype tests its intended learning action without confusing interface difficulty with learning.

---

## 1. How to use this pack

Use this pack in three separate stages. Do not jump directly to child sessions.

1. **Desk verification:** The designer checks the rules, answer states, visual consistency and all scripted paths.
2. **Adult walkthrough:** An early-childhood educator and accessibility reviewer inspect the paper/clickable prototype and identify confusing language, unsafe assumptions or motor/sensory barriers.
3. **Formative child observation:** Only after the first two stages pass, conduct a small, appropriately consented, safeguarded observation. The purpose is to improve the design, not to diagnose, rank or assess a child.

A pass at one stage does not imply a pass at the next. Do not describe a prototype as child-tested unless a child session actually occurred and its method and limitations are recorded.

### Evidence labels

| Label | Meaning |
|---|---|
| E0 | Concept, storyboard, paper plan or proposed test protocol only |
| E1 | Internal desk verification completed and recorded |
| E2 | Adult expert/accessibility/language walkthrough completed and recorded |
| E3 | Formative caregiver/child observation completed under an approved protocol |
| E4 | Repeated validation across relevant devices, language versions and participant contexts |

These labels describe evidence maturity, not a quality score or a guarantee of learning effectiveness. A higher label does not erase limitations or replace ongoing review.

---

## 2. Shared observation rules

### Observer behaviour

- Let the child explore before offering help; do not turn the session into a lesson or quiz.
- Read the prompt exactly as written once. If the child does not understand, use only the pre-approved neutral prompt.
- Do not point at the correct answer, move the child's hand or praise correctness in a way that reveals the expected choice.
- Record what happened, not an interpretation of the child's ability.
- Distinguish an interface problem (for example, a button was hard to tap) from a concept problem (for example, the child did not understand the relationship).
- Allow pauses, replay, stopping and caregiver support. A child may decline or stop without explanation.
- Never compare children or use observations for diagnosis, placement, grading or marketing claims.

### Minimal observation record

Record only what is needed to improve the prototype:

- Prototype ID and version.
- Language version and device/input mode.
- Observer role; do not record the child's full name.
- Broad age band only when necessary for the approved study.
- Task attempted and whether it was completed independently, after a neutral prompt, after a demonstration, or not completed.
- Observable interaction notes and any accessibility barrier.
- Whether the child chose to stop, and at what natural stopping point.
- Design issue, proposed change and retest requirement.

Do not collect voice recordings, photographs, video, precise location, contact details, school name or other identifying information by default. If any additional data is genuinely necessary, it requires a separate documented justification, informed caregiver permission, appropriate child assent, secure handling and a defined deletion schedule. Do not place identifiable child data in GitHub issues, commits or content documents.

### Child wellbeing and safeguarding

- Obtain informed caregiver permission before any child observation; explain the activity, what is recorded, who can see it and how to withdraw.
- Seek the child's willing participation in an age-appropriate way. Stop immediately if the child shows distress, fatigue, discomfort or disinterest.
- A caregiver or approved responsible adult remains present according to the study protocol.
- Do not use rewards, competition, pressure, countdowns or repeated prompts to obtain a response.
- Do not ask a child to disclose personal or family information.
- Do not test with children until the responsible organization has approved the safeguarding, privacy and consent process applicable to the location and participants.

---

## 3. Shared pass, revise and stop rules

### Pass to the next review stage only when

- The intended learning action can be described in one sentence and is visible in the interaction.
- All scripted correct, incorrect, incomplete, replay, undo and stop states behave consistently.
- The prototype does not rely on reading, colour alone, precise dragging or fast responses unless that skill is explicitly justified and reviewed.
- A child can recover from an error without shame, punishment or loss of earned progress.
- The interface does not silently correct a child's plan or present a misleading explanation.
- The educator and language reviewers have no unresolved critical concern.

### Revise before proceeding when

- Several observers interpret the same prompt or visual in different ways.
- Children appear to succeed by guessing, copying a pattern or tapping randomly rather than using the target concept.
- A task is completed only after repeated adult explanation.
- The interface action is harder than the learning objective.
- The task is too easy to reveal the intended learning, or too difficult to allow meaningful exploration.
- A valid strategy is rejected, or an invalid strategy is accepted.

### Stop the session or prototype immediately when

- A child is distressed, asks to stop or disengages repeatedly.
- A safety, privacy or safeguarding concern appears.
- The content gives a materially incorrect explanation.
- A bug causes unexpected movement, inaccessible controls, data exposure or an unrecoverable state.
- The observer cannot distinguish the child's action from adult assistance.

A stopped session is not a failed child attempt. Record the design or safeguarding reason without blaming the child.

---

# 4. Gentle Shadow Garden — CE-G05 Shadow Scientists (legacy draft label: LS-C01)

## Intended learning action

After observing a demonstration, the child notices and predicts how the size of a projected shadow changes when one object moves between a fixed light source and a fixed surface.

**Scientific accuracy gate:** In the proposed simplified setup, the lantern/light source and screen remain fixed, while the object stays between them. Moving the object closer to the light source makes its projected shadow larger; moving it closer to the screen makes the shadow smaller. This relationship must be verified in the actual visual geometry before any child-facing explanation is approved. Do not use a vague animation that contradicts the geometry.

## Desk-verification test cases

| Test ID | Setup/action | Expected result | Severity if failed |
|---|---|---|---|
| SH-01 | Keep light and screen fixed; move the object closer to the light | Shadow becomes larger in the chosen model | Critical |
| SH-02 | Move the object toward the screen | Shadow becomes smaller in the chosen model | Critical |
| SH-03 | Replay the demonstration | Same positions produce the same result | High |
| SH-04 | Select either prediction, then reveal | Both choices receive calm, informative feedback; no punitive sound or score loss | High |
| SH-05 | Use the second familiar object | Same relationship remains understandable and geometrically consistent | High |
| SH-06 | Use tap-position controls instead of dragging | Child can complete the movement without precision dragging | High |
| SH-07 | Resize to the smallest supported screen | Object, shadow and light remain visually connected and understandable | High |
| SH-08 | Use grayscale or colour-vision simulation | Shadow and object remain distinguishable through shape/contrast, not colour alone | Medium |
| SH-09 | Stop after the demonstration or prediction | Session can end without losing progress or forcing another round | Medium |

## Adult walkthrough script

1. Ask the reviewer to describe what is fixed and what moves.
2. Show the demonstration without reading the explanatory text.
3. Ask the reviewer what physical relationship the animation communicates.
4. Ask the reviewer to predict the result before the reveal.
5. Repeat with the second object.
6. Ask whether the interface measures shadow understanding or merely choice-button comprehension.

**Neutral child-facing prompt:** “Look at the shadow. What do you think might happen when the object moves closer to the light?”

**Avoid:** “Remember, closer means bigger,” before the child has made a prediction. That gives away the target relationship.

## Child-observation questions

Record observable evidence for:

- Does the child look at the shadow during the demonstration?
- Does the child notice that the shadow changes while the light and surface stay fixed?
- Does the child make a prediction before the reveal?
- After the reveal, does the child attend to the difference between the two outcomes?
- Can the child show a similar prediction with the second object?
- Does the child need help operating the control, and if so, is that help motor/interface-related or concept-related?

Do not treat one correct tap as proof of understanding. Look for attention to the demonstration and a consistent response across the transfer example.

## Decision criteria

**Promising evidence:** The child attends to the demonstrated change, makes a prediction, and shows a consistent response with the second object without the adult naming the answer.

**Revise:** The child watches the object but not the shadow; the shadow is too faint; the animation is too fast; the control dominates attention; or the second object changes the geometry in a confusing way.

**Stop and correct:** The visual contradicts the stated light/object/surface relationship, the shadow detaches from the object, or the screen/light moves unintentionally.

## Accessibility alternatives

- Offer three large fixed tap positions instead of a slider or drag.
- Support replay without penalty.
- Use high-contrast outlines and a clear ground/screen boundary.
- Keep the object and shadow large enough to distinguish.
- Do not require speech; pointing or tapping is sufficient.
- Avoid flashing, sudden darkening or startling sound effects.

---

# 5. The Measuring Garden — CE-G03 Measure With Footprints (legacy draft label: CE-C01)

## Intended learning action

The child iterates identical informal units from a clear start to a clear finish, places them end to end without gaps or overlaps, and uses the same unit to compare two paths.

## Desk-verification test cases

| Test ID | Setup/action | Expected result | Severity if failed |
|---|---|---|---|
| MG-01 | Measure Path A with four identical tiles | Four tiles cover the path exactly | Critical |
| MG-02 | Measure Path B with six identical tiles | Six tiles cover the path exactly; visual length matches the unit count | Critical |
| MG-03 | Insert a gap between tiles | Gap is visible and can be corrected | High |
| MG-04 | Overlap two tiles | Overlap is visible and can be corrected | High |
| MG-05 | Compare both paths using the same tile | Comparison reflects the actual tile counts | Critical |
| MG-06 | Attempt to change tile size between paths | Game explains why the same unit is needed; it does not present the comparison as fair | Critical |
| MG-07 | Use tap-to-place and tap-to-remove | Task remains completable without precise dragging | High |
| MG-08 | Rotate or resize the device | Tile dimensions and path lengths remain consistent | High |
| MG-09 | Replay a completed measurement | Same result and layout logic are preserved | Medium |
| MG-10 | Stop after one comparison | A natural stopping point is available | Medium |

## Geometry and numeracy integrity checks

- The path's internal length must equal an exact whole number of the displayed tile lengths in the first prototype.
- The start point of the first tile and end point of the final tile must align with the path endpoints.
- Do not hide fractional leftovers or silently stretch tiles to fit.
- Tile size must remain identical within a measurement round.
- Path A and Path B must use the same tile size for a fair comparison.
- A tile may not change width when dragged, scaled or placed.
- If the design uses visible placement slots, verify the task still requires the child to reason about end-to-end measurement rather than merely fill a row of matching holes.

## Adult walkthrough script

1. Ask the reviewer to explain what the child is measuring.
2. Ask the reviewer to complete one path without reading additional hints.
3. Introduce a gap and then an overlap.
4. Ask whether the visual feedback explains why the measurement is inaccurate.
5. Measure both paths with the same unit.
6. Deliberately change the unit for the second path and inspect the explanation.
7. Compare tap-to-place with drag interaction.

**Neutral child-facing prompt:** “Let's use these same stepping tiles to see how long the path is.”

**Avoid:** “Count the tiles and choose the bigger number,” as the only instruction. That risks reducing the intended measurement concept to a counting task.

## Child-observation questions

- Does the child identify the start and finish?
- Does the child place the next tile adjacent to the previous tile?
- Does the child notice a gap or overlap without the adult pointing directly to it?
- Does the child use the same tile size on both paths?
- Does the child compare the completed rows, rather than guess from the path's appearance?
- Does the child understand that changing the unit changes the number of units needed?
- Can the child operate the task through taps?

## Decision criteria

**Promising evidence:** The child places equal units end to end, notices or corrects a gap/overlap, and compares paths measured with the same unit.

**Revise:** The child only fills visible slots; the slots give away every answer; the child counts unrelated decorations; or the path length is visually obvious without using the units.

**Stop and correct:** Tile dimensions vary, the path length and tile count disagree, the game accepts an unfair comparison, or a gap/overlap is visually hidden.

## Accessibility alternatives

- Tap a tile, then tap a large placement area; avoid precision drag as the only method.
- Provide undo and remove-last-tile controls.
- Use shape and spacing to distinguish start, end and tile boundaries.
- Keep the path straight and high contrast.
- Allow a demonstration and replay.
- Do not require numeral recognition or spoken explanation.

---

# 6. Map Makers — The Helpful Route (reserve/future; validation deferred pending separate scope approval)

## Intended learning action

The child interprets a small top-down fictional map, creates a connected route from a specified start to a destination, and revises the route when a visible path is blocked.

## Desk-verification test cases

| Test ID | Setup/action | Expected result | Severity if failed |
|---|---|---|---|
| MM-01 | Build H → G → P → D | Route is accepted and helper follows exactly those edges | Critical |
| MM-02 | Build H → G → L → M → D | Second valid route is also accepted | Critical |
| MM-03 | Block P–D and build route via L/M | Route remains valid | Critical |
| MM-04 | Attempt to select a non-adjacent node | Game does not silently connect it; break is explained visually | High |
| MM-05 | End at a node other than D | Route is not marked complete | High |
| MM-06 | Attempt to select blocked P–D | Blocked edge is visibly unavailable before selection | High |
| MM-07 | Undo one segment | Only the final segment is removed | High |
| MM-08 | Clear route | Entire planned route is cleared without changing the map | Medium |
| MM-09 | Run a valid route | Helper follows each selected edge in order without teleporting | Critical |
| MM-10 | Resize or mirror the interface for RTL | Spatial relationships and route connectivity remain correct | Critical |
| MM-11 | Stop during planning | The child can leave without forced completion or loss of unrelated progress | Medium |

## Graph integrity checks

Use the documented graph:

- Nodes: H (Home Base), G (Garden Gate), P (Pond Lookout), L (Little Library), M (Meadow), D (Picnic Shelter).
- Edges: H–G, G–P, P–D, G–L, L–M, M–D, P–L.
- Valid routes before blockage: H–G–P–D and H–G–L–M–D.
- After blocking P–D, H–G–L–M–D remains valid.

Additional checks:

- The graph must be undirected only if the visual design and rules intend movement in both directions. Otherwise, explicitly define direction for every edge.
- The helper's start and destination must match the instruction.
- A route is valid only when each consecutive node is connected by an available edge.
- The blocked edge must not remain selectable through an alternate hit area.
- The helper must follow the exact chosen route, including any valid longer route.
- RTL layout must not accidentally reverse the meaning of landmarks, connections or movement. Do not mirror the graph mechanically without retesting all routes.

## Adult walkthrough script

1. Ask the reviewer to identify the start, destination and landmarks without reading labels aloud.
2. Build each of the two valid routes.
3. Block P–D and verify the alternative route.
4. Try a disconnected route and a route ending early.
5. Use undo and clear.
6. Run the helper and compare its movement to the selected route.
7. Repeat in RTL layout and check every edge.

**Neutral child-facing prompt:** “Can you help the helper find a path to the picnic shelter?”

**Avoid:** “Go right, then down, then left,” unless direction-following is the explicit learning objective. That would give the route rather than test map interpretation.

## Child-observation questions

- Does the child identify the helper's starting place?
- Does the child identify the requested destination?
- Does the child choose connected path segments?
- Does the child notice when a route is blocked?
- Can the child revise the route without being shown the solution?
- Does the child expect the helper to follow the route that was planned?
- Does the child recognise that more than one route can work?
- Does the map feel visually manageable, or does the number of landmarks overwhelm the child?

## Decision criteria

**Promising evidence:** The child can create a connected route, recognises the blocked segment and revises the plan, while the system accepts both documented valid routes.

**Revise:** The child taps landmarks without understanding path connections; the helper's movement is hard to relate to the map; or the graph presents too many choices at once.

**Stop and correct:** A valid route is rejected, an invalid route is accepted, the helper moves along an unselected edge, the blocked edge remains usable, or RTL layout changes the graph's topology.

## Accessibility alternatives

- Use large connected path segments as tap targets rather than freehand drawing.
- Provide undo and clear controls.
- Pair landmark icons with simple spoken labels; do not rely on text alone.
- Use a distinct barrier shape plus pattern/outline, not colour alone.
- Keep the map small and uncluttered.
- Permit pointing or tapping instead of spoken explanations.
- Do not use a timer or reward speed.

---

## 7. Language, culture and localization review

For each English and MSA version, reviewers should check:

- Is the instruction natural for a child in the target age range?
- Does the wording describe the actual interaction, not a different action?
- Are key terms consistent within the activity without forcing literal translation?
- Are prompts short enough to understand when heard once?
- Does the Arabic phrasing remain natural in MSA and avoid awkward calques?
- Does the RTL layout preserve spatial relationships and not mirror map meaning incorrectly?
- Are names, character roles, objects and settings culturally understandable without relying on stereotypes?
- Can the child complete the activity without reading?

Do not treat machine translation or a bilingual adult's informal impression as native children's-language approval. Record reviewer role, language expertise, version and unresolved issues.

---

## 8. Accessibility review checklist

- [ ] Core task can be completed without precise dragging.
- [ ] Tap targets are large and separated enough to reduce accidental selection.
- [ ] Meaning is not conveyed by colour alone.
- [ ] Text has readable size and adequate contrast.
- [ ] Spoken instructions have a visual equivalent.
- [ ] Audio is optional and replayable.
- [ ] No flashing, startling sounds or unnecessary motion.
- [ ] Motion can be understood at a calm pace.
- [ ] Undo, replay and a natural stopping point are available.
- [ ] No countdown, streak, ranking or punitive failure feedback.
- [ ] The interface remains understandable on supported screen sizes.
- [ ] RTL and LTR layouts are each checked with the actual interaction, not only screenshot review.

---

## 9. Prototype issue log template

Use one entry per issue. Keep child observations anonymous.

| Field | Entry |
|---|---|
| Issue ID | |
| Prototype and version | |
| Test stage (desk/adult/child) | |
| Test case ID | |
| Language and input mode | |
| Observable behaviour | |
| Expected behaviour | |
| Severity (critical/high/medium/low) | |
| Likely source (learning design/interface/language/accessibility/technical) | |
| Proposed change | |
| Retest required | |
| Resolution evidence | |

Do not put a child's name, image, voice, school, contact information or other identifying details in this log.

---

## 10. Release gates for these concepts

No concept should move from prototype to production specification until:

1. All critical desk-verification cases pass.
2. The scientific, mathematical or graph logic is independently checked.
3. An early-childhood educator reviews the learning objective and age-band hypothesis.
4. Native English and MSA reviewers approve child-facing language for the tested versions.
5. Accessibility and safeguarding issues are resolved or explicitly documented with an acceptable mitigation.
6. Adult walkthroughs show that the task is understandable without coaching that gives away the answer.
7. Any child observation is conducted only under an approved consent, assent, privacy and safeguarding process.
8. The owner reviews the prototype evidence and explicitly approves the next stage.

Passing these gates does not establish that the game improves learning outcomes. That would require a separately designed evaluation with appropriate expertise and evidence.

## 11. Current evidence status

**E0 — Protocol draft only.**

At the time this file is created:
- No clickable prototype is established by this document.
- No desk-verification results are recorded.
- No educator or accessibility sign-off is claimed.
- No native English or MSA approval is claimed.
- No caregiver or child testing is claimed.
- No runtime, database, catalogue, subscription or production-data changes are made by this protocol.
