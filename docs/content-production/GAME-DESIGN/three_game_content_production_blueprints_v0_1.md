# MontiSprout — Three-Game Content Production Blueprints (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Content-design blueprint; specialist review completed (owner-confirmed 2027-01-01). Not child-tested, not device-validated, and not an implementation or release approval.  
**Scope and traceability:** Gentle Shadow Garden (legacy draft label LS-C01) is mapped to launch game CE-G05 Shadow Scientists; The Measuring Garden (CE-C01) is mapped to launch game CE-G03 Measure With Footprints; Map Makers (LB-C01) is retained as a reserve/future concept outside the 30-game launch scope and is not authorised for prototype work.  
**Companion documents:** [Interaction specifications](three_game_interaction_specifications_v0_1.md) and [Bilingual language and voice direction](three_game_language_and_voice_direction_v0_1.md).

---

## 1. Purpose and production boundary

This blueprint converts the three interaction concepts into playable content structures: rounds, task variants, difficulty progression, expected child actions, feedback conditions, recovery routes and content acceptance checks.

It is deliberately more specific than a concept brief, but it does not authorize implementation. It does not define database schemas, catalogue entries, monetisation, analytics, account behaviour or production runtime changes.

### 1.1 Design rules applying to all three games

1. **Teach before testing.** A new interaction or rule is demonstrated before the child is expected to use it.
2. **Change one difficulty dimension at a time.** Do not simultaneously add more objects, more complex instructions and a new control.
3. **Use meaningful variation.** A new round should deepen the same learning action or introduce a justified next step, not merely change the background.
4. **No speed pressure.** No countdowns, timed scoring, streaks, leaderboards, lives or speed bonuses.
5. **No punitive failure.** An unsuccessful attempt is information about the task state, not a judgement of the child.
6. **Accept reasonable exploration.** Where more than one answer or route is valid, the content model must represent all valid responses.
7. **Provide a stopping point.** Each game has a short core path and optional extension. The child can finish after a meaningful unit.
8. **Do not infer mastery from one tap.** Mastery claims require repeated evidence across varied examples and educator review; these prototypes are not assessments.
9. **Keep the core task accessible.** Use large tap targets, optional narration, clear visuals and recoverable actions.
10. **Protect content distinctiveness.** These games must not simply repeat the central learning action of a story or daily-life activity.

### 1.2 Session shape

| Age band | Core experience target | Optional extension | Design note |
|---|---:|---:|---|
| Little Sprout (3–4) | About 4–6 minutes | One repeat or transfer round | Adult may support; avoid long instruction sequences |
| Curious Explorer (4–5) | About 5–8 minutes | One repair or comparison challenge | Let the child inspect and adjust |
| Little Builder (5–6) | About 7–10 minutes | One planning variation | Preserve time to plan before acting |

These are design targets, not enforced timers. A session may be shorter or longer depending on the child's pace. If a caregiver timer is later used, it must not interrupt an action mid-task.

### 1.3 Content item fields

Every authored round should eventually have:
- Stable round ID.
- Learning intention.
- Prerequisite/previously demonstrated skill.
- Scene and object list.
- Initial state and target state.
- Valid actions and accepted outcomes.
- Likely exploratory/error states.
- Feedback line IDs from the bilingual string register.
- Hint or demonstration behaviour.
- Completion condition.
- Optional extension flag.
- Accessibility notes.
- Content QA status and reviewer evidence.

---

# 2. Gentle Shadow Garden — CE-G05 Shadow Scientists (legacy draft label: LS-C01)

**Age band:** Curious Explorer (4–5); aligned to CE-G05 Shadow Scientists  
**Primary learning action:** Observe a projected shadow change as an object moves between a fixed light and a fixed screen.  
**Core concept:** With the light and screen fixed, moving the object closer to the light makes its projected shadow larger; moving it closer to the screen makes the shadow smaller.  
**Core content path:** One guided demonstration, one prediction, one second-object transfer.  
**Important boundary:** The game teaches noticing a visible relationship, not formal optics.

## 2.1 Fixed scene rules

- The lantern/light source remains fixed in every round.
- The projection surface remains fixed in every round.
- The object remains between the light source and the surface.
- The object moves along a clearly visible lane toward or away from the light.
- Shadow geometry must be physically coherent and visually legible.
- The shadow must remain attached/aligned to the projected object silhouette.
- No decorative animation may imply that the lantern or surface moved.
- The first release candidate uses one object at a time.

## 2.2 Round sequence

| Round ID | Role | Child action | Content setup | Completion condition |
|---|---|---|---|---|
| SH_R01 (legacy round key LS_SH_R01) | Guided noticing | Watch the watering can move closer to the light | Fixed lantern and screen; can moves from near-screen position toward light; shadow grows | Demonstration completes and child can continue |
| SH_R02 (legacy round key LS_SH_R02) | Supported prediction | Choose what may happen to the shadow | Reset to start; two large visual outcomes: bigger or smaller | Child selects either option; both lead to calm reveal |
| SH_R03 (legacy round key LS_SH_R03) | Compare and notice | Watch the same movement and compare with the prediction | Repeat the exact physical relationship; feedback names the observed change | Reveal completes |
| SH_R04 (legacy round key LS_SH_R04) | Transfer | Predict what happens to a ball's shadow | Swap can for ball; same light, surface and movement relationship | Child makes a choice and sees the result |
| SH_R05 (legacy round key LS_SH_R05) | Optional exploration | Repeat the can or ball example | Child chooses one familiar object; demonstration remains available | Child finishes or repeats |

**Core completion:** R01–R04.  
**Optional:** R05.  
**Do not add:** a third object, multiple light sources, free drawing, shape classification or shadow matching to the first prototype.

## 2.3 Content parameters

| Parameter | R01–R03 | R04 | R05 |
|---|---|---|---|
| Moving object | Watering can | Ball | Child chooses can or ball |
| Light sources | One fixed | One fixed | One fixed |
| Surface | One fixed | Same fixed surface | Same fixed surface |
| Object positions | Two stable positions | Same two positions | Same two positions |
| Outcome | Shadow grows as object approaches light | Same relationship | Same relationship |
| Input | Watch, then large tap choice | Large tap choice | Large tap selection |

Use two clearly separated object positions in the first version. Do not expose continuous free movement until observation shows that children understand the relationship and can use the control.

## 2.4 Difficulty progression

The difficulty progression is intentionally modest for this age band:

1. **Notice:** Watch a single visible change.
2. **Predict with support:** Choose between two concrete outcomes after seeing the demonstration.
3. **Compare:** See the result and connect it to the object's movement.
4. **Transfer:** Apply the same relationship to a different familiar object.
5. **Repeat by choice:** Revisit the example without penalty.

Do not increase difficulty by shrinking controls, hiding the demonstration, increasing speed or adding more answer options.

## 2.5 Feedback and recovery matrix

| Child action / state | System response | Next available action |
|---|---|---|
| Watches demonstration | Narration labels the visible movement and shadow change | Replay or continue |
| Selects “bigger” | Store the prediction for this round; reveal follows | Watch reveal |
| Selects “smaller” | Store the prediction; reveal follows without negative cue | Watch reveal |
| Requests replay | Replay the same demonstration from a stable start state | Continue when ready |
| Taps repeatedly during animation | Ignore extra input or queue only one safe action; do not corrupt the scene | Continue after animation |
| Leaves mid-round | Return to last safe boundary if session state is available | Resume or exit |
| Animation fails to load | Show a static illustrated explanation and a retry option | Retry or exit |

## 2.6 Content quality checks

- The shadow visibly changes size, not merely position or darkness.
- The object remains between light and surface throughout.
- The two answer illustrations are distinguishable without colour.
- The prompt does not reveal the answer before the prediction.
- The feedback does not imply that the child failed.
- The second-object transfer is structurally equivalent, not a trick question.
- The game does not claim the child understands light or optics based on one response.
- A child can complete the core path without reading or speaking.

## 2.7 Design details to confirm during screen-spec review
- Confirm the exact illustrated object name in English and Arabic.
- Confirm whether the shadow projection surface is a wall, screen or ground plane; art and narration must use one coherent depiction.
- Decide whether R05 belongs in the first clickable prototype or is deferred.
- The game is now assigned to CE age 4–5; screen-spec review should confirm that prediction choices and language are appropriate across this age band.

---

# 3. The Measuring Garden — CE-G03 Measure With Footprints (legacy draft label: CE-C01)

**Age hypothesis:** 4–5  
**Primary learning action:** Iterate equal informal units end-to-end to measure a path, then compare paths measured with the same unit.  
**Core concept:** A fair informal measurement uses repeated units with no gaps or overlaps; comparison requires the same unit size.  
**Core content path:** One guided measure, one independent measure, one comparison, one repair.  
**Important boundary:** The first version does not teach centimetres, rulers, fractions or mixed-unit conversion.

## 3.1 Measurement model and data rules

Use straight paths made from a whole number of identical tile lengths.

Initial blueprint data:
- Path A = 4 tile lengths.
- Path B = 6 tile lengths.
- Path C = 5 tile lengths.

The same tile dimension must be used for all paths in a comparison round. A path's rendered length must match its intended tile count exactly. Do not stretch tiles to fit the path.

**Important distinction:** The task must not be reduced to placing tiles into pre-drawn slots. The child should make and inspect an end-to-end row. Alignment assistance may help with motor control, but it must not hide the measurement idea.

## 3.2 Round sequence

| Round ID | Role | Child action | Content setup | Completion condition |
|---|---|---|---|---|
| CE_MG_R01 | Guided demonstration | Watch one tile placed at the start and the next tile placed beside it | Path A, 4 equal tile lengths; first placement demonstrated | Child continues after observing |
| CE_MG_R02 | Supported measurement | Place tiles along Path A | Same 4-unit path; tap-to-place with snap assistance | Row reaches endpoint with no gaps/overlaps |
| CE_MG_R03 | Independent measurement | Measure Path B | Path B = 6 units; same tile size | Correct row reaches endpoint |
| CE_MG_R04 | Compare | Choose which path used more tiles | Show both completed rows aligned at start | Child chooses A or B; reveal explains |
| CE_MG_R05 | Repair | Correct one deliberately imperfect row | Use either one gap or one overlap, never both at once | Row becomes end-to-end and aligned |
| CE_MG_R06 | Optional consistency challenge | Choose one tile size and use it for both short paths | Two unit sizes; same chosen unit must be used in both rows | Both paths measured with the same unit |
| CE_MG_R07 | Optional equal-length comparison | Compare two paths with equal unit count | Path A = 4; Path C = 4 for this optional variant | Child notices that both use the same number |

**Core completion:** R01–R05.  
**Optional:** R06 and R07; include only after educator review.  
**Data note:** The initial planning blueprint lists Path C as 5 units. R07 therefore uses a separate authored variant Path C-EQ = 4 units. Do not silently change the original Path C value.

## 3.3 Difficulty progression

1. **Understand the unit:** See that one tile is the repeated measuring unit.
2. **Repeat consistently:** Place identical tiles end-to-end.
3. **Complete a path:** Align the final tile with the endpoint.
4. **Compare fairly:** Compare rows measured with the same tile size.
5. **Notice a measurement flaw:** Identify and repair a gap or overlap.
6. **Optional consistency challenge:** Recognise why changing unit size makes direct comparison unfair.
7. **Optional equal result:** Recognise that different-looking paths can have the same measured unit count only when the authored lengths are actually equal.

Increase only one dimension at a time. For example, do not introduce a new unit size in the same round as a longer path and a new placement method.

## 3.4 Placement and validation rules

- Primary control: tap a tile, then tap the next valid placement region.
- The row begins exactly at the start marker.
- Each tile has identical width within the round.
- Each new tile must touch the previous tile edge-to-edge.
- A gap is a visible uncovered interval between adjacent tiles.
- An overlap is a visible region where two tiles cover the same interval.
- The last tile must end exactly at the finish marker.
- Undo removes the most recently placed or adjusted tile.
- No auto-correction may silently stretch, shrink or reposition the entire row.
- Snap assistance may guide a tile to an intended edge after the child chooses a placement; the visual result must preserve the child's causal action.

## 3.5 Feedback and recovery matrix

| Child action / state | System response | Next available action |
|---|---|---|
| Places tile at valid next position | Tile joins row | Place next tile |
| Leaves a gap | Show the uncovered space; prompt child to close it | Move next/last tile |
| Overlaps a tile | Show the covered edge; invite adjustment | Move one tile |
| Places tile outside path | Return tile to tray or show available placement region | Try again |
| Uses a different tile size in R06 | Pause comparison and show unit difference | Choose same unit for both |
| Completes row correctly | Show start-to-finish alignment | Continue |
| Chooses comparison outcome | Reveal aligned rows and explain more/fewer/same | Continue or finish |
| Repeated taps during placement | Accept one action at a time; ignore duplicates while placement resolves | Continue safely |

## 3.6 Authored data variants

| Variant ID | Path A | Path B | Intended comparison | Use |
|---|---:|---:|---|---|
| MG_DATA_01 | 4 units | 6 units | B uses more | Core comparison |
| MG_DATA_02 | 4 units | 5 units | B uses more | Optional practice |
| MG_DATA_03 | 4 units | 4 units | Same number | Optional extension |
| MG_DATA_04 | 3 units | 5 units | B uses more | Later variation only |

Do not randomise path lengths. Every generated layout must be validated against exact unit counts and endpoints. Avoid a comparison where the longer path is visually shorter because of orientation, scaling or layout error.

## 3.7 Content quality checks

- Tile width is identical across both paths in a comparison.
- Start and finish markers are visible.
- Gap and overlap examples are visually distinct.
- The child must place/inspect units, not only count printed numbers.
- Comparison feedback references the same unit.
- The same-length extension uses an actual equal-length dataset.
- No ruler, centimetre label or fraction appears in the first version.
- Tap interaction is sufficient; dragging is not mandatory.
- No speed, timer or score is present.

## 3.8 Open questions before prototype
- Select one consistent child-facing term: “measuring tiles” in English and a native-reviewed Arabic equivalent.
- Decide whether snap placement is gentle assistance or discrete placement cells; it must not turn the activity into slot matching.
- Confirm whether R05 should occur before or after comparison. Current recommendation: after comparison, so the child first understands the completed measurement.
- Keep R06 out of the first prototype unless educator review confirms unit-size consistency is developmentally suitable.

---

# 4. Map Makers — The Helpful Route (reserve/future; outside launch scope; legacy draft label: LB-C01)

**Age hypothesis:** 5–6  
**Primary learning action:** Read a small top-down fictional map, plan a connected route, follow it, then revise it around a blocked segment.  
**Core concept:** A route is made of connected path segments; a plan can be changed when a path becomes unavailable.  
**Core content path:** Identify landmarks, build a route, follow it, revise after a blockage.  
**Important boundary:** This is a fictional park-planning task, not instruction for real-world road navigation or independent travel.

## 4.1 Map topology and route data

Nodes:
- H — Home Base / functional label “Start”
- G — Garden Gate
- P — Pond Lookout
- L — Little Library
- M — Meadow
- D — Picnic Shelter / destination

Undirected edges:
- H–G
- G–P
- P–D
- G–L
- L–M
- M–D
- P–L

Valid initial routes:
- H → G → P → D
- H → G → L → M → D

Blocked-path condition:
- Block P–D.
- H → G → L → M → D remains valid.

**Topology warning:** Since P–L also exists, the map allows additional route sequences depending on the route rules. The first prototype should accept any simple connected path from H to D that avoids blocked edges, not only the two example sequences. If the team chooses to restrict route choices to the two authored examples, the visual graph must not expose extra traversable alternatives. Prefer accepting all valid simple paths.

**Loop rule for v0.1:** A route may not revisit a node. If the child selects a previously visited node, explain that the route already passed that place and offer undo. This is a route simplification, not a general rule about real maps.

## 4.2 Round sequence

| Round ID | Role | Child action | Content setup | Completion condition |
|---|---|---|---|---|
| LB_MM_R01 | Map orientation | Identify Start and Picnic Shelter | Full six-node map; no blockage | Child taps both landmarks or continues after guided identification |
| LB_MM_R02 | Supported route planning | Build a connected route from H to D | All edges open; connected nodes highlighted only after start selection | Valid simple path reaches D |
| LB_MM_R03 | Follow the plan | Tap “Let's go” and watch helper follow selected route | Animate exact selected path | Helper arrives at D |
| LB_MM_R04 | Revise a plan | Rebuild route with P–D blocked | Barrier visible; blocked edge disabled | Valid route reaches D without P–D |
| LB_MM_R05 | Reflect on change | Point/tap the blocked edge or the new route | Show previous and revised route in distinguishable styles | Child can participate by pointing/tapping; spoken explanation optional |
| LB_MM_R06 | Optional route variation | Find another valid route on a second map | Small changed topology with same core rule | Valid route reaches destination |

**Core completion:** R01–R05.  
**Optional:** R06 only after the first topology and route validation are stable.

## 4.3 Route acceptance logic

A valid route must:
1. Start at H.
2. Move only along an edge in the authored graph.
3. Never use a blocked edge.
4. Not revisit a node in v0.1.
5. End at D.
6. Contain no disconnected jumps.

Accept every route satisfying those rules. Do not score route length or prefer the shortest path.

For the supplied graph, route validation must be computed from the edge list, not from hard-coded expected strings. Before implementation, create a complete set of test routes from H to D and verify that each valid simple path is accepted and every disconnected/blocked path is rejected.

## 4.4 Difficulty progression

1. **Landmark recognition:** Identify the start and destination.
2. **Connection awareness:** Select only a path connected to the current location.
3. **Route planning:** Build a complete path before movement begins.
4. **Plan execution:** Watch the helper follow the exact chosen route.
5. **Constraint adaptation:** Re-plan when an edge is blocked.
6. **Optional variation:** Apply the same rule to a new small map.

Do not make the later round harder by adding tiny paths, confusing icons, hidden obstacles or a time limit. Increase challenge only through a modest topology change after the child understands the base map.

## 4.5 Feedback and recovery matrix

| Child action / state | System response | Next available action |
|---|---|---|
| Taps start node | Mark H as route origin | Choose connected next node |
| Taps connected unvisited node | Extend route by one edge | Continue planning |
| Taps disconnected node | Keep route unchanged; show connection break | Choose an adjacent node |
| Taps previously visited node | Explain loop restriction; preserve route | Undo or choose another branch |
| Taps blocked edge | No route extension; show barrier | Choose an open connected edge |
| Taps undo | Remove final node/edge only | Continue planning |
| Taps clear | Remove route but keep map state | Start again |
| Taps “Let's go” before reaching D | Button remains unavailable | Continue route planning |
| Helper reaches D | Confirm arrival | Continue or finish |
| Animation interruption | Return to planning or resume from safe node boundary | Retry or exit |

## 4.6 Content quality checks

- Start and destination are visually distinct and named consistently.
- Map is top-down, legible and not visually confused with a road network.
- Only connected segments can be selected.
- All valid simple paths are accepted.
- The blocked edge is visibly and functionally unavailable.
- The helper follows exactly the route the child planned.
- Route length is never scored.
- RTL layout does not alter graph connectivity or create accidental crossings.
- Child can participate without reading or speaking.
- No traffic, road-crossing, emergency or navigation-safety claims appear.

## 4.7 Open questions before prototype
- Finalise the landmark naming: “Home Base” versus the simpler “Start”; “Picnic Shelter” versus “Picnic Pavilion” and the corresponding Arabic term.
- Decide whether to retain P–L edge. It adds route alternatives but increases graph complexity. Recommendation: keep it only if all valid routes are accepted and the map remains visually clear; otherwise remove it before the first prototype.
- Confirm whether R05's reflection screen is useful or should be a short optional prompt rather than a required stage.
- Check map topology separately in LTR and RTL layouts.

---

# 5. Cross-game progression and stopping behaviour

## 5.1 No forced difficulty unlocks in the prototype

The first prototype should present the authored core sequence in order. It should not lock the next age band, claim mastery, or change a child's age placement. Any future progression system needs separate curriculum, caregiver-control and privacy decisions.

## 5.2 Session end behaviour

At the end of each core path:
- Show a short recap tied to the learning action.
- Offer “Finish for now” as a complete choice.
- Offer one optional replay/extension.
- Do not automatically start another round.
- Preserve only the minimum session state needed for a safe resume if this is later implemented and approved.

## 5.3 Repetition quality

Repetition is useful when the child is practising the same idea with a meaningful change. Repetition is not useful when only the colour, character or background changes. Each future content variant must state what learning action it practises and what changes from the previous variant.

---

# 6. Production and validation checklist

## 6.1 Desk validation before clickable prototype

- [ ] Every round has a stable ID and explicit completion condition.
- [ ] Each game has a clear core path and optional extension.
- [ ] All prompts map to existing bilingual string IDs or are added to the string register.
- [ ] Shadow geometry is verified against the fixed-light/fixed-surface model.
- [ ] Measuring datasets match exact rendered tile counts and endpoints.
- [ ] Map graph is enumerated and all valid paths are tested.
- [ ] All failure/recovery states are specified.
- [ ] Accessibility alternatives exist for every core action.
- [ ] Cross-format distinctiveness is checked against stories and daily-life activities.
- [ ] Educator review questions are resolved or explicitly accepted as prototype risks.

## 6.2 Prototype validation after approval

- Adult walkthrough for every round and edge case.
- Test on representative Android screen sizes and performance conditions.
- Check tap targets, RTL, audio-off mode, narration replay and interruption recovery.
- Conduct formative child observation only after safeguarding, consent, privacy and educator review.
- Record observations without child voice capture or unnecessary personal data.
- Distinguish technical defects from unclear learning instructions and age-fit concerns.

## 6.3 Evidence status

| Evidence | Status |
|---|---|
| Content round structures | E0 draft in this document |
| Learning objective/age fit | Proposed; educator review not completed |
| English strings | E0 draft; native review not completed |
| MSA Arabic strings | E0 draft; native review not completed |
| Shadow/measurement/map desk validation | Not completed as formal QA |
| Clickable prototypes | Not created |
| Runtime implementation | Not started |
| Device QA | Not performed |
| Child formative testing | Not performed |
| Production approval | Not granted |

**Final boundary:** This blueprint is a design and content-production document only. It does not change the live app, runtime, database, catalogue, subscriptions, analytics or production data.
