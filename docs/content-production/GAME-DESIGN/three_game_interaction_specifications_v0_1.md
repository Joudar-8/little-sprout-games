# MontiSprout — Three Game Interaction Specifications (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E0 interaction specification draft for owner review. Not approved production tickets and not runtime implementation.  
**Scope and traceability:** Gentle Shadow Garden (legacy draft label LS-C01) maps to launch game CE-G05 Shadow Scientists; The Measuring Garden (CE-C01) maps to launch game CE-G03 Measure With Footprints; Map Makers (LB-C01) is a reserve/future concept outside the 30-game launch scope and is not authorised for prototype work.  
**Purpose:** Define the child-facing flow, screen states, controls, feedback, progression and edge cases before any implementation work is authorized.

---

## 1. Product-wide interaction principles

### 1.1 Child experience

- One clear task per screen. Do not combine a new concept, a new control and a long instruction in the same moment.
- Demonstrate unfamiliar interactions before expecting the child to use them.
- Use short spoken prompts supported by visual cues. Reading is never a prerequisite for the core task.
- Let the child replay a demonstration and recover from an error.
- Feedback describes what happened and what can be tried next. It does not label the child as right/wrong, clever/slow or good/bad.
- Do not use countdowns, streaks, leaderboards, lives, loss aversion, random rewards or speed bonuses.
- Provide a natural stopping point after a meaningful unit of play. Never interrupt a child mid-action merely because a suggested session duration has elapsed.
- A correct tap is not, by itself, evidence of learning. Transfer and observation are separate validation questions.

### 1.2 Common screen structure

Where appropriate, each game screen contains:

1. **Scene/task area:** the largest region; only objects needed for the current task.
2. **Prompt area:** one short sentence, optionally spoken; replay control available.
3. **Action area:** large, separated controls.
4. **Support controls:** replay, undo/back or caregiver exit, shown consistently.
5. **Progress cue:** a small non-competitive indication of the current stage (for example, “Explore” or a simple sequence marker), not a score or streak.

Do not crowd the screen with a permanent row of small icons. Keep caregiver exit separate from the child's main task controls and protect it with the app's parent gate where appropriate.

### 1.3 Shared interaction states

| State | Meaning | Required behaviour |
|---|---|---|
| Intro | Child meets the scene and task | No hidden test; no answer choices before context |
| Demonstration | Game shows the action | Replayable; same input always yields same demonstration |
| Ready | Child may act | Prompt and available controls are clear |
| In progress | Child is interacting | Preserve the current valid state; avoid accidental reset |
| Feedback | Game responds to an action | Calm, specific and recoverable |
| Complete | A meaningful task unit is finished | Offer a natural stop or optional continuation |
| Paused/exited | Child or caregiver leaves | Save only necessary progress; resume safely |
| Error/recovery | An unexpected or invalid state occurs | No blame; explain what can be done; allow retry or exit |

### 1.4 Accessibility baseline

- Large touch targets with adequate spacing.
- No colour-only meaning; pair colour with shape, outline, pattern or position.
- Core tasks must have a tap-based alternative to precise dragging.
- Optional audio with replay; visual prompts remain available.
- No flashing, startling audio or unnecessary motion.
- Use readable typography and sufficient contrast.
- Check LTR and RTL layouts independently. Do not mechanically mirror diagrams whose spatial logic must remain stable.
- Test on the smallest supported screen and on representative Android devices before any child session.

### 1.5 Progress and persistence boundary

This document describes intended in-session behaviour only. It does not authorize database, analytics, account, catalogue or subscription changes.

For a prototype, progress may be held locally in temporary session state. If the child exits, the prototype may offer “Continue” from the last completed task unit. Do not store identifiable child observations or voice recordings. Any persistent progress model requires a separate technical/privacy review and owner approval.

---

# 2. Gentle Shadow Garden — CE-G05 Shadow Scientists (legacy draft label: LS-C01; age 4–5)

## 2.1 Learning intent and limits

**Primary action:** Observe a demonstration and predict how a projected shadow changes when one object moves between a fixed light source and a fixed screen.

**Scene physics:** The light source and screen stay fixed. The object stays between them. Moving the object closer to the light makes the projected shadow larger; moving it toward the screen makes the shadow smaller. The actual illustration and animation geometry must be checked against this rule.

**Not included:** light direction, multiple light sources, complex shadow shapes, transparent objects, free 2D movement or a formal physics explanation.

## 2.2 Screen-by-screen specification

### SH-S01 — Welcome to the garden

**Purpose:** Establish the three relevant elements: lantern, object and surface.

**Layout:**
- Fixed lantern at one side of the scene.
- One watering can in a clearly marked movement lane between lantern and screen.
- A visible shadow on the screen/ground plane.
- One short prompt: “Look at the shadow.”

**Controls:**
- Primary: “Let's look” / equivalent localized start control.
- Secondary: prompt replay.
- Caregiver exit: separate protected control.

**Behaviour:**
- No prediction choices yet.
- The lantern and screen do not move.
- The watering can is stationary.
- A subtle visual cue may draw attention to the shadow once, without flashing.

**Completion:** Child starts the demonstration or exits. Do not require a response.

### SH-S02 — Watch what happens

**Purpose:** Teach the interaction and reveal the relationship before asking for a prediction.

**Layout:**
- Same scene and positions as SH-S01.
- A simple movement path with two stable object positions.
- No other moving decorative elements.

**Sequence:**
1. The watering can moves one step closer to the lantern.
2. Its projected shadow becomes visibly larger.
3. Motion pauses so the child can inspect the result.
4. Narration describes only the observed change, in child-friendly language.
5. Replay remains available.

**Controls:**
- Replay demonstration.
- Continue.

**Rules:**
- Animation duration is calm and consistent.
- Replay produces the same result.
- The object and shadow remain visually linked.
- Do not allow free movement in this teaching screen.

**Completion:** Child continues when ready; no forced timer.

### SH-S03 — What do you think?

**Purpose:** Invite a prediction after the demonstration.

**Layout:**
- Scene returns to its starting position.
- Two large visual answer cards:
  - shadow becomes larger;
  - shadow becomes smaller.
- A neutral “Not sure” text control is part of the baseline interaction. It appears separately from the two scored visual choices; it is not a third scored answer and proceeds to the observation.
- Both choices use clear silhouette examples, not colour alone.

**Prompt:** “What might happen to the shadow when the can moves closer to the light?”

**Controls:**
- Tap either visual choice.
- Replay demonstration.
- Prompt replay.

**Behaviour:**
- A tap on either visual answer records a temporary prediction and moves to reveal. “Not sure” proceeds to reveal without recording a scored prediction; it is always available in the baseline interaction.
- No penalty for either choice.
- Do not display a red cross, sad face or negative sound.
- Do not disable replay after a choice.

### SH-S04 — Watch and compare

**Purpose:** Let the child compare prediction with the observed result.

**Layout:**
- Return to the fixed scene.
- Show the can moving closer to the lantern.
- Show the shadow becoming larger.

**Feedback:**
- If the selected prediction matches: “You noticed the shadow grow.”
- If it differs: “Let's look again. The shadow grew as the can moved closer.”
- Use equivalent natural translations; do not make the mismatch sound like failure.

**Controls:**
- Replay.
- Continue.

**Rules:**
- Explain the observed event, not the child's ability.
- Keep the same geometry as SH-S02.
- The child may continue without repeating the prediction.

### SH-S05 — Try with the ball

**Purpose:** Probe whether the child can apply the relationship to a second object.

**Layout:**
- Replace watering can with a simple ball silhouette.
- Keep light and screen fixed.
- Use the same two object positions and shadow-size relationship.

**Sequence:**
1. Briefly demonstrate the ball moving closer to the light.
2. Pause.
3. Ask the child to choose the likely shadow outcome.
4. Reveal the result.

**Interpretation boundary:** This is a transfer probe, not a scored assessment. A single answer must not unlock/lock content or label mastery.

### SH-S06 — Garden complete

**Purpose:** Provide a satisfying stopping point.

**Content:**
- Calm completion illustration.
- One sentence recalling the observation: “We watched the shadow change.”
- Two choices: “Finish for now” and “Explore again”.

**Rules:**
- Do not use stars, coins, streaks or reward chests.
- “Explore again” repeats the experience without penalty.
- Save only the completed task unit if persistence is implemented later under separate approval.

## 2.3 Control variant decision

Prototype two alternatives separately:

- **Variant A:** Three large fixed tap positions (recommended first test for this age band).
- **Variant B:** Slider with large nudge controls.

Do not include both variants in one child session. Compare task comprehension, accidental input and adult assistance. The slider should not be selected merely because it looks more sophisticated.

## 2.4 State and event logic

| Event | State transition | Required result |
|---|---|---|
| Start tapped | Intro → Demonstration | Play fixed demonstration |
| Replay tapped | Any teaching state → same state | Replay identical sequence |
| Prediction tapped | Ready → Feedback/reveal | Record one prediction; no score |
| Continue tapped | Feedback → Transfer | Load second object |
| Finish tapped | Complete → Exit/parent area | Leave safely |
| App interrupted | Current state → Paused | Resume at last safe task boundary |

Do not log child-level behavioural analytics in this prototype. If aggregate usability metrics are later proposed, they need a separate data-minimisation and consent review.

## 2.5 Acceptance criteria

- The lantern and screen never move during the demonstration.
- The object remains between light and screen.
- Shadow size changes in the scientifically intended direction.
- The child can replay without state corruption.
- Both prediction choices receive calm feedback.
- The second-object task uses the same relationship.
- All core interactions work by large taps.
- A natural stopping point exists after the transfer task.
- No score, countdown, streak or punitive feedback exists.

---

# 3. The Measuring Garden — CE-G03 Measure With Footprints (legacy draft label: CE-C01; age 4–5)

## 3.1 Learning intent and limits

**Primary action:** Measure a path by iterating identical informal units from start to finish, without gaps or overlaps, then compare two paths using the same unit.

**Not included:** centimetres, rulers, fractions, mixed units, curved paths, speed tasks or number-reading requirements.

## 3.2 Screen-by-screen specification

**First-prototype dataset — aligned to the CE-G03 screen-state and asset manifest:**

| Round | Path | Authored length | Purpose |
|---|---|---:|---|
| A | Garden path A | 3 equal units | First measured path |
| A | Garden path B | 5 equal units | Compare unequal measured lengths |
| B | Garden path C | 4 equal units | First path in equal comparison |
| B | Garden path D | 4 equal units | Compare equal measured lengths |

The 6-unit path remains in the wider content bank and is not part of the first prototype. Paths C and D are two distinct path instances with the same authored length.

### MG-S01 — Meet the unit

**Purpose:** Establish the path, start, finish and measuring unit.

**Layout:** One straight path, clear start/finish markers and one footprint tile.

**Prompt:** “Let's measure this path with footprints.”

**Behaviour:**
- Demonstrate one tile placed exactly at the start marker.
- Explain that the same tile is repeated along the path.
- Do not reveal the total tile count before the child measures.

### MG-S02 — Measure path A (3 units)

**Purpose:** Practise iterating one identical informal unit.

**Interaction:**
- Provide five identical reusable footprint tiles in the tray.
- The child selects a tile, then taps the intended next position along the path.
- Valid adjacent placements align edge-to-edge.
- Do not show fixed empty slots or automatically place tiles.
- Do not silently relocate an invalid tap. Show the gap/overlap/out-of-path relationship and let the child choose again or undo.
- Provide undo-last-placement for the active path only.

**Completion:** Exactly three units reach the finish marker with no gaps or overlaps.

### MG-S03 — See path A

**Purpose:** Make the first measurement visible.

- Keep the completed three-unit row aligned to its start marker.
- Reveal the count only after the row is complete.
- Keep the row available as a compact reference during the next path.
- Counting is supporting evidence; reading a numeral is not required.

### MG-S04 — Measure path B (5 units)

**Purpose:** Measure a longer path with the same unit.

- Use the same tile dimensions and five-tile tray.
- Keep path A visible as a compact reference at the same tile scale.
- Return the used tiles to the tray before the next path; retain the completed reference row.
- Completion requires exactly five units, edge-to-edge, from start to finish.

### MG-S05 — Compare 3 and 5

**Purpose:** Compare unequal lengths measured with the same unit.

- Display both rows with aligned start markers and identical tile scale.
- Ask which path used more footprints.
- Do not offer “same” as a valid result in this unequal pair.
- Explain the comparison by pointing to the measured rows, not numerals alone.

### MG-S06 — Measure path C (4 units)

**Purpose:** Begin the equal-length comparison.

- Reset the active placement row and return tiles to the tray.
- Use the same tile dimensions.
- Completion requires exactly four units from start to finish, without gaps or overlaps.

### MG-S07 — Measure path D (4 units)

**Purpose:** Complete the equal-length pair.

- Use a distinct path instance with the same four-unit authored length.
- Keep path C available as a compact reference at the same scale.
- Return tiles to the tray before measuring; do not infer path D's count from path C.

### MG-S08 — Compare 4 and 4

**Purpose:** Notice that equal paths measured with the same unit use the same number of units.

- Display both completed rows with aligned start markers and identical tile scale.
- Invite the child to identify whether one path used more or both used the same number.
- Reveal that both rows use four equal footprints.

### MG-S09 — Finish

Offer a calm recap and “Finish for now”. Do not require another round or a spoken explanation.

### Placement and recovery rules

- Tiles are identical in size and shape across all four path instances.
- A path is complete only when the row reaches the finish marker with the exact authored unit count and no gaps or overlaps.
- Gap/overlap feedback is part of normal placement. It does not require a separate deliberately flawed repair round.
- The deliberately flawed repair round and the table/bridge transfer illustration are deferred from the first prototype.
- The optional challenge that changes tile size is also outside the first-prototype scope; all first-prototype comparisons use the same unit.

## 3.3 State and event logic

| Event | State transition | Required result |
|---|---|---|
| Tile selected | Measure state → tile selected | Show selected state; do not duplicate the selection |
| Valid adjacent placement | Tile selected → active measure state | Place one identical unit at the intended next position |
| Gap/overlap/out-of-path tap | Active measure state → explanatory feedback | Show the specific relationship; do not silently relocate the tile |
| Undo tapped | Active measure state → previous valid state | Reverse only the last placement |
| Exact path completed | Measure state → corresponding “See path” state | Verify authored count and exact endpoint alignment |
| Continue from path A | MG-S03 → MG-S04 | Keep A as a compact reference; return tiles to tray |
| First comparison completed | MG-S05 → MG-S06 | Begin the separate equal-length pair |
| Continue from path C | MG-S06 → MG-S07 | Keep C as a compact reference; return tiles to tray |
| Equal comparison completed | MG-S08 → MG-S09 | Offer a natural stopping point |
| App interrupted | Any active state → Paused | Restore last safe state and exact tile positions; do not auto-complete a path |

## 3.4 Acceptance criteria

- The first-prototype sequence is exactly 3 vs 5, followed by 4 vs 4.
- The 6-unit path remains in the wider content bank and is not substituted into the first-prototype sequence.
- Five identical reusable tiles are sufficient; they return to the tray between path instances.
- The child chooses the placement position; invalid placements are not silently moved to another position.
- Tiles meet edge-to-edge; gaps and overlaps are visible and recoverable.
- No fixed empty slots, automatic stretching, mandatory dragging, ruler, centimetres, fractions, timer or speed score.
- The 3/5 comparison asks which path used more; the 4/4 comparison supports the “same number” conclusion.
- The deliberately flawed repair round, changing-unit challenge and transfer illustration remain outside the first prototype.
- Interruption recovery preserves the last safe state and does not count unplaced tiles.
- The task ends naturally without requiring speech or independent reading.

# 4. Map Makers — The Helpful Route (reserve/future concept; outside launch scope; legacy draft label: LB-C01)

## 4.1 Learning intent and limits

**Primary action:** Interpret a small top-down fictional map, plan a connected route from a specified start to a destination, then revise the route around a visible blocked segment.

**Not included:** real road navigation, traffic safety, independent outdoor navigation, shortest-path scoring, racing or freehand drawing.

## 4.2 Map topology

Nodes:
- H — Home Base (start)
- G — Garden Gate
- P — Pond Lookout
- L — Little Library
- M — Meadow
- D — Picnic Shelter (destination)

Edges:
- H–G
- G–P
- P–D
- G–L
- L–M
- M–D
- P–L

Valid routes before blockage:
- H → G → P → D
- H → G → L → M → D

Blocked-path round:
- Block P–D.
- H → G → L → M → D remains valid.

For v0.1, the graph is treated as bidirectional only if the visual path and instructions clearly show that both directions are available. If not, directed edges must be specified before implementation.

## 4.3 Screen-by-screen specification

### MM-S01 — Meet the map

**Purpose:** Establish the map as a top-down representation and identify start and destination.

**Layout:**
- Small fictional park map.
- Home Base and Picnic Shelter have distinct, recognisable landmark illustrations.
- All path connections are visible.
- No obstacle yet.

**Prompt:** “Here is the park map. The helper is at Home Base. Can you find the picnic shelter?”

**Controls:**
- Tap Home Base.
- Tap Picnic Shelter.
- Replay prompt.

**Behaviour:**
- Tapping either landmark gives a gentle identification cue.
- Do not start route construction until start and destination are clear.
- No tiny text labels required; icon plus optional spoken label.

### MM-S02 — Plan a path

**Purpose:** Build a connected route.

**Layout:**
- Same map.
- Start node visibly active.
- Connected next segments have generous tap targets.
- Route trace appears as the child selects segments.

**Interaction:**
- Tap an adjacent connected segment/node to extend route.
- Undo removes the last segment.
- Clear removes the whole route.
- “Let's go” appears only when a route has been built.

**Feedback:**
- Adjacent segment: add it to route.
- Non-adjacent selection: do not connect it; show the break and invite a connected next step.
- Return to a previously visited node: allow only if the route logic explicitly permits it; otherwise explain that the child can undo to change direction. Avoid accidental loops in v0.1.

**Rules:**
- The route starts at H.
- Only connected edges can be added.
- Do not animate the helper during planning.
- Do not reveal the intended route with pulsing hints.

### MM-S03 — Follow the plan

**Purpose:** Show that the helper follows the child's selected route.

**Sequence:**
1. Child taps “Let's go”.
2. Helper moves along the selected nodes in order.
3. At each junction, movement follows only the selected edge.
4. At D, show calm completion.

**Failure handling:**
- If route ends before D, do not animate it as successful.
- Return to planning with the unfinished endpoint visible.
- If a technical issue occurs, preserve the route and offer retry.

**Rules:**
- No teleporting.
- No hidden route correction.
- Fixed, calm animation pace.

### MM-S04 — A path is blocked

**Purpose:** Introduce a visible constraint.

**Layout:**
- Same map.
- Barrier visibly blocks edge P–D.
- Barrier uses shape and pattern as well as colour.
- The blocked edge is unavailable before the child interacts.

**Prompt:** “This path is closed. Can you find another way to the picnic shelter?”

**Controls:**
- Build route as before.
- Undo and clear remain available.
- “Let's go” only when a valid route reaches D without using P–D.

**Rules:**
- Accept H–G–L–M–D.
- Do not reject valid alternatives if later map versions add more than one.
- Do not let the child select the blocked edge through a hidden hit area.

### MM-S05 — Compare the plans

**Purpose:** Help the child notice that the route changed because of the obstacle.

**Layout:**
- First route shown as a faint reference.
- Revised route shown clearly.
- Blocked segment remains visible.

**Prompt:** “What changed in our plan?”

**Response options:**
- Child points/taps the blocked path.
- Child points/taps the new route.
- Spoken response is optional.

**Behaviour:**
- Do not require verbal explanation.
- Accept either relevant pointing response as participation; this is not a scored language task.

### MM-S06 — Route planner complete

**Purpose:** Natural stopping point.

**Content:**
- Helper arrives at the picnic shelter.
- Short recap: “We planned a path and changed it when one path was blocked.”
- Choices: Finish for now / Try another map.

**No:** shortest-path score, star rating, countdown, competition or speed reward.

## 4.4 State and event logic

| Event | State transition | Required result |
|---|---|---|
| Start/destination tapped | Intro → Ready | Confirm landmark identity |
| Adjacent edge tapped | Ready/In progress → In progress | Extend route by one valid edge |
| Non-adjacent edge tapped | In progress → Feedback | Explain connection break; route unchanged |
| Undo tapped | In progress → Previous route | Remove only final edge |
| Clear tapped | In progress → Empty route | Clear planned path only |
| Let's go tapped | Valid route → Follow route | Animate exact selected route |
| Blocked edge activated | Any planning state → Feedback | Edge remains unavailable |
| Destination reached | Following → Complete | Show completion |
| Exit tapped | Any safe state → Exit/parent area | Leave without forced finish |

## 4.5 Acceptance criteria

- Both documented routes are accepted before blockage.
- After P–D is blocked, the alternative route remains valid.
- No disconnected route is accepted.
- The helper follows the exact selected route.
- A blocked edge is visibly and functionally unavailable.
- Undo removes only the final segment; clear removes the whole route.
- The map is understandable without reading.
- RTL layout preserves graph topology and intended spatial relationships.
- The task is not mistaken for real-world road navigation.
- No shortest-path scoring, timer or speed reward exists.

---

# 5. Cross-game content and language requirements

For every child-facing string, maintain:
- Stable string ID.
- English source wording.
- MSA Arabic adaptation.
- Context/screen.
- Spoken vs on-screen use.
- Reviewer status.
- Notes about pronunciation, ambiguity or locale-specific alternatives.

English and Arabic are parallel authored versions, not an assumption that one must be a literal translation of the other. Arabic MSA needs natural child-directed phrasing, and the map's spatial meaning must not be mechanically mirrored.

No final voice recording or TTS selection is authorized by this specification.

---

# 6. Open design decisions before clickable prototyping

| Decision | Current recommendation | Why it remains open |
|---|---|---|
| Shadow control | Start with three large tap positions | Compare with slider only after basic task is understood |
| Shadow terminology | Use “shadow gets bigger/smaller” in child prompt | Native editors should judge whether “longer/shorter” is clearer for the chosen projection |
| Measuring placement | Tap-to-place as baseline | Drag can be compared later for engagement and motor accessibility |
| Measuring optional unit choice | Keep optional, not part of first core flow | Educator review may find unit switching too abstract for some children |
| Map route construction | Tap connected segments | Less motor demand than drawing; graph must remain visually clear |
| Map loops/backtracking | Disallow accidental loops in first prototype; use undo | Confirm with educator whether planned revisiting is useful or confusing |
| Persistence | Prototype-local task state only | Real persistence requires separate technical and privacy approval |
| Audio | Optional recorded narration after language review | No synthetic voice is considered final or approved |

---

# 7. Definition of ready for a clickable prototype

A concept is ready for a clickable prototype only when:

1. Owner has reviewed and approved the learning action and age-band hypothesis.
2. Educator review has checked objective, prerequisite skills and cognitive load.
3. Native English and MSA reviewers have reviewed all prompts and feedback strings.
4. The geometry, measurement data or route graph has passed desk verification.
5. Accessibility alternatives are represented in the interaction design.
6. All screen states and recovery paths are specified.
7. A privacy-minimising observation plan is approved before any child session.
8. The prototype can be built without changing the production catalogue, database, subscriptions or runtime.

**Current status:** E0 draft. This file does not establish a clickable prototype, code implementation, educator approval, language approval, device testing, child testing or production readiness.
