# MontiSprout — Prototype-to-Launch Catalogue Reconciliation (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Scope:** Reconcile the three earlier low-fidelity prototype candidates against the current 30-game launch catalogue and resolve contradictory legacy mapping notes.  
**Status:** E1 — internal reconciliation for product-owner review.  
**Launch control:** The launch catalogue remains 30 games (10 per level). Prototype labels are not game IDs and do not create extra launch games.  
**Evidence boundary:** This is a documentary reconciliation, not owner approval of any age-band reassignment, educator sign-off, child-tested evidence, implementation authorisation or release approval.

---

## 1. Why this reconciliation is necessary

Earlier design documents use prototype identifiers (LS-C01, CE-C01, LB-C01) and working titles. Later catalogue and shadow-audit documents clarify that some prototype concepts are detailed design directions for existing launch games, while another is a reserve/future concept.

There is one material conflict:
- The cross-level review's DR-05 suggests **Gentle Shadow Garden → LS-G15**.
- The later shadow content audit explains that the Gentle Shadow Garden mechanic is substantially more demanding and aligns with **CE-G05 Shadow Scientists**, while **LS-G15 Shadow Peekaboo** must remain a simpler recognition/observation experience.

The reconciliation below records the best-supported mapping and keeps the owner decision open where required. It does not silently rewrite the approved launch catalogue.

## 2. Reconciliation table

| Prototype / working title | Earlier prototype ID | Best-supported relationship to current catalogue | Launch status | Required control |
|---|---|---|---|---|
| The Gentle Shadow Garden | LS-C01 in early prototype documents | Detailed design direction / working prototype name for **CE-G05 Shadow Scientists**, based on the later shadow audit's comparison of task demand and mechanics | Not a separate game; do not count as LS-G15 or a 31st game | Product-owner confirmation required because early documents placed it in LS 3–4 |
| The Measuring Garden | CE-C01 | Prototype name for the informal measurement concept represented by **CE-G03 Measure With Footprints** | CE-G03 remains the launch game; “The Measuring Garden” is not a second title/game in the catalogue | Preserve the distinction: measurement, not geometry |
| Map Makers — The Helpful Route | LB-C01 | Separate spatial map/route-planning concept; not the same primary task as **LB-G04 Design a Playground** | Not in the 30-game launch catalogue; reserve/future candidate only | Do not merge into LB-G04 or implement without a separate scope decision |
| Shadow Safari (legacy game #18) | Legacy catalogue item, not one of the three prototype IDs | Possible source material for a rebuild of one approved shadow game after age-specific redesign; not a separate learning slot | Not counted as an additional launch game | Do not carry forward the old silhouette-match mechanic unchanged; no catalogue/runtime change is authorised |

## 3. Evidence and reasoning

### 3.1 Gentle Shadow Garden: CE-G05 is the stronger fit, not LS-G15

The earlier low-fidelity prototype blueprint listed Gentle Shadow Garden as an LS 3–4 candidate. The later shadow audit compares the two current shadow games and describes:
- LS-G15 Shadow Peekaboo as simple recognition/matching after a demonstration;
- CE-G05 Shadow Scientists as prediction and comparison using a fixed light source, fixed projection surface and object-position change;
- Gentle Shadow Garden as moving an object between a fixed light and projection surface, predicting shadow-size change, then transferring to another object.

That central prediction mechanic aligns more closely with CE-G05. The later shadow audit explicitly recommends treating Gentle Shadow Garden as CE-G05's detailed design direction, not a separate LS-C01 catalogue game.

**Owner decision (2027-01-01): APPROVED.** Use Gentle Shadow Garden as a working prototype/design name for CE-G05, while keeping LS-G15 simpler and distinct. Reconcile planning references accordingly. This approval settles the catalogue mapping; screen design, clickable prototyping, asset production and implementation remain separate gated steps.

### 3.2 The Measuring Garden: CE-G03 measurement, not a new game

The prototype uses repeated equal informal units placed end-to-end to measure path lengths. That is consistent with CE-G03's primary objective: measure a length by iterating equal informal units without gaps or overlaps.

**Owner decision (2027-01-01): APPROVED.** Treat “The Measuring Garden” as an earlier working name/prototype for CE-G03. Keep the approved launch title and ID CE-G03. Do not count it as an additional game, and do not use it to claim that Curious Explorer has completed its geometry/spatial progression.

### 3.3 Map Makers: reserve/future scope, distinct from LB-G04

Map Makers — The Helpful Route asks a child to interpret a simple map and plan a route around blocked edges or obstacles, accepting multiple valid paths. LB-G04 Design a Playground asks a child to arrange elements under layout constraints.

They are related spatial domains but have different primary actions:
- Map Makers: map representation and route planning.
- LB-G04: layout design under constraints.

**Owner decision (2027-01-01): APPROVED.** Keep Map Makers outside the 30-game launch catalogue and reserve it as a possible future candidate. Do not fold it into LB-G04; doing so would change LB-G04's primary objective and acceptance tests.

## 4. Corrected planning register

| Item | Working classification | Owner decision |
|---|---|---|
| LS-G15 Shadow Peekaboo | Existing launch game; simple observation/recognition | Preserve as written; specialist subject review is owner-confirmed as completed |
| CE-G05 Shadow Scientists | Existing launch game; prediction/comparison | Owner-approved detailed design direction: Gentle Shadow Garden |
| CE-G03 Measure With Footprints | Existing launch game; informal measurement | Owner-approved working prototype direction: The Measuring Garden |
| LB-G04 Design a Playground | Existing launch game; layout under constraints | Keep separate from map/route planning |
| Map Makers — The Helpful Route | Reserve/future concept, not launch | No prototype or implementation until separately approved |
| Shadow Safari #18 | Legacy source candidate for rebuild only | No unchanged carry-over and no extra game count |

## 5. Required document correction after owner confirmation

Following the product owner's approval (2027-01-01):
1. Update DR-05 in the cross-level review so it no longer states Gentle Shadow Garden → LS-G15.
2. Update the early prototype index/blueprint label from LS-C01 to a CE-G05-linked prototype identifier, retaining traceability to the original draft.
3. Keep CE-C01 as a CE-G03-linked prototype label and LB-C01 as a reserve/future candidate, not a launch-game ID.
4. Ensure the CE-G05 handoff and any future prototype brief agree on one primary learning action and age-appropriate acceptance criteria.
5. Record any approved change in the owner decision register; do not modify runtime IDs, age assignments, catalogue data or release configuration as part of this documentary step.

The five owner decisions are recorded as approved. This document corrects planning references only; it does not authorise runtime catalogue changes, code implementation or release.

## 6. Open decisions and gates

| ID | Decision / gate | Status |
|---|---|---|
| PRO-01 | Product owner confirms Gentle Shadow Garden as the detailed prototype direction for CE-G05, not LS-G15 | **Closed — owner approved 2027-01-01** |
| PRO-02 | Product owner confirms The Measuring Garden is a working prototype name for CE-G03 | **Closed — owner approved 2027-01-01** |
| PRO-03 | Confirm Map Makers remains outside the 30-game launch catalogue | **Closed — owner approved 2027-01-01; future work requires separate scope approval** |
| PRO-04 | Decide whether and how legacy Shadow Safari assets/mechanics may be reused | **Partially resolved — owner approved no unchanged mechanic carry-over; asset reuse still requires content, rights and technical review** |
| PRO-05 | Reconcile the cross-level DR-05 wording after owner decisions | **Closed — owner mappings are reflected in the cross-level register, blueprints, interaction specifications, validation pack, asset/scene specification, language/voice direction, wireframes and visual briefs; legacy IDs retained only for traceability** |

## 7. Non-authorisation

This document does not approve any new game, game replacement, age-band change, prototype build, artwork, audio recording, code change, catalogue/database update, Firebase change or release. The 30-game launch scope remains unchanged.
