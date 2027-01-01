# MontiSprout — Pre-Prototype Owner Decision Brief (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E1 — decision brief prepared for product-owner review.  
**Purpose:** Identify the small set of decisions that must be resolved before screen design, clickable prototypes or implementation.  
**Scope lock:** The launch remains 30 games (10 per age level). This brief does not add or replace games.

---

## 1. Decisions requiring product-owner confirmation

### PO-01 — CE-G09 redesign scope

**Current game:** CE-G09 Rhyme, Syllable & Sound Detectives.

**Recommended direction:** Keep one primary learning goal: playful awareness of spoken-word sound patterns, with rhyme as the initial core task. Introduce syllable awareness as a separate supported stage. Keep initial-sound noticing optional and language-specific, only if specialist review confirms suitability.

**Why:** The existing title combines several phonological skills. Without a staged sequence, the game risks measuring multiple different skills at once. The existing handoff already keeps implementation blocked pending owner approval.

**Owner decision required:** Approve this staged scope, request a different single primary objective, or defer the game from implementation until revised.

### PO-02 — Gentle Shadow Garden mapping

**Recommended direction:** Treat Gentle Shadow Garden as the detailed prototype/design direction for CE-G05 Shadow Scientists, not LS-G15 Shadow Peekaboo.

**Why:** Its fixed light, fixed surface, object movement and shadow-size prediction are more demanding than LS-G15's simple shadow observation/matching. The later shadow audit supports CE-G05, while an older cross-level register contains a conflicting LS-G15 mapping.

**Owner decision required:** Confirm the recommended CE-G05 mapping or retain the earlier LS-G15 hypothesis. No document mapping or prototype ID should be changed until confirmed.

### PO-03 — The Measuring Garden mapping

**Recommended direction:** Treat The Measuring Garden as a working prototype name for existing CE-G03 Measure With Footprints.

**Why:** Both focus on measuring length by iterating equal informal units. The concept does not create another game and does not fill the geometry bridge gap.

**Owner decision required:** Confirm this working-name relationship. CE-G03 remains classified as measurement.

### PO-04 — Map Makers reserve status

**Recommended direction:** Keep Map Makers — The Helpful Route outside the 30-game launch catalogue as a reserve/future candidate.

**Why:** It teaches map representation and route planning, while LB-G04 Design a Playground teaches layout under constraints. Combining them would change LB-G04's primary objective and acceptance tests.

**Owner decision required:** Confirm it remains outside launch scope. No prototype or implementation is planned unless separately approved.

### PO-05 — Legacy Shadow Safari

**Recommended direction:** Do not carry forward the old silhouette-matching interaction unchanged. Treat legacy assets/mechanics only as possible source material for a reviewed rebuild of an existing shadow game.

**Why:** A static silhouette match does not, by itself, teach the changing relationship between an object, light and shadow.

**Owner decision required:** Confirm that the old interaction is not reused unchanged. Any asset reuse still needs content, rights and technical review.

---

## 2. Specialist-review status and separate validation (not owner approval alone)

| ID | Topic | What is needed | Current state |
|---|---|---|---|
| SP-01 | Arabic early literacy | Arabic early-literacy/phonology specialist review of sequence, word banks, letter forms, diacritics and sound scripts | **Specialist review completed — owner-confirmed 2027-01-01.** Preserve any specific reviewer corrections in the relevant content files. |
| SP-02 | Geometry/spatial bridge | Specialist review of CE spatial-language progression and LB-G04 prerequisites | **Specialist review completed — owner-confirmed 2027-01-01.** Curriculum bridge observations remain documented; do not treat them as an unreviewed subject. |
| SP-03 | Colour coverage | Specialist review of LS-G05 and CE-G13 learning claims/model limits | **Specialist review completed — owner-confirmed 2027-01-01.** Coverage limits remain; do not imply the launch set teaches complete colour theory. |
| SP-04 | Science simulations | Specialist review of CE-G05 shadow model, CE-G13 pigment model and LB-G08 fair-test variables | **Specialist review completed — owner-confirmed 2027-01-01.** Device/child validation and any specific corrections remain separate. |
| SP-05 | Language/audio validation | Native-language review of child-facing copy and pronunciation; final recording and playback checks | **Language-content review completed — owner-confirmed.** Final audio recording, pronunciation playback and device checks are separate and not claimed complete. |
| SP-06 | Accessibility/device | Accessibility review and actual Android tests for RTL/LTR, colour alternatives, reduced motion, audio and interruptions | **Open** — validation on actual screens/devices remains necessary. |

Owner approval is not being used as a substitute: the owner confirms the subject-area specialist reviews above have taken place. The remaining items are evidence capture and separate validation activities, not a claim that those subject areas were never reviewed.

---

## 3. What is ready to proceed after the owner decisions

PO-01 to PO-05 are recorded as approved. The next planning sequence is:
1. Keep the 30-game launch scope and existing specialist-reviewed content intact.
2. Cross-document consistency checks on the reconciled CE-G03 and LB-G04 specifications have passed.
3. Confirm representative prototype coverage using the 30-game interaction-family inventory; do not assume three prototypes cover every mechanic.
4. Obtain separate product-owner authorisation before clickable prototyping.
5. Prototype and test one representative interaction at a time; do not build all 30 in parallel.

The reusable test execution record is available at:
`GAME_ACCEPTANCE_TEST_EXECUTION_RECORD_TEMPLATE_v0_1.md`.

## 4. Work that remains prohibited until the appropriate approval

- No changes to the runtime catalogue, game IDs, age assignments or database.
- No implementation or integration of any prototype.
- No artwork, final audio production or asset commissioning.
- No Firebase, account, subscription or Play Store changes.
- No merge to `master`.
- No addition of a 31st launch game.

## 5. Owner response record

Record each decision with:
- decision ID;
- approved option or requested alternative;
- date;
- any conditions;
- documents updated afterward.

## 6. Product-owner decision record

**Decision date:** 2027-01-01  
**Owner response:** The product owner approved the five recommended directions in this brief.

| ID | Recorded decision | Conditions / boundaries |
|---|---|---|
| PO-01 | Approved — CE-G09 uses a staged scope: rhyme as the initial core task; syllable awareness as a separate supported stage; initial-sound noticing remains optional and language-specific. | Specialist review remains part of the content governance record; this decision does not itself authorise implementation. |
| PO-02 | Approved — Gentle Shadow Garden maps to CE-G05 Shadow Scientists. | Reconcile conflicting planning references; do not alter game IDs or runtime catalogue. |
| PO-03 | Approved — The Measuring Garden is a working prototype name/direction for CE-G03 Measure With Footprints. | It is not an additional game and remains a measurement activity. |
| PO-04 | Approved — Map Makers — The Helpful Route stays outside the 30-game launch catalogue as a reserve/future candidate. | No launch slot or implementation is authorised. |
| PO-05 | Approved — the legacy Shadow Safari silhouette-matching interaction must not be reused unchanged. | Any reuse of assets requires separate content, rights and technical review. |

**Approval boundary:** This records product-owner planning decisions only. It does not constitute child testing, accessibility/device validation, prototype approval, implementation approval or release approval.

## 7. Specialist review status — owner clarification

**Owner-confirmed status (2027-01-01):** The product owner confirms that all subject areas in the content files have been reviewed by specialists, including Arabic language, science and geometry/spatial topics.

This records the owner's confirmation that specialist reviews took place. It does not invent reviewer identities, dates, written sign-off evidence, or claim that every possible observation was closed. Any outstanding corrections, reviewer notes or evidence should be tracked against the relevant content files rather than treating these subject areas as not yet reviewed.

## 8. Next authorised planning step

The first screen-state and asset-list specifications are prepared for CE-G05, CE-G03 and LB-G04. CE-G05's main screen clarifications are recorded; CE-G03's dataset and interaction details have been reconciled to the approved 3-vs-5 then 4-vs-4 sequence; LB-G04's deterministic spatial rules are recorded, including edge-connected paths and the separate Quiet/Noisy Play Areas. The 30-game interaction-family inventory identifies 22 families and recommends 15 representative game slices (12 additional representatives plus the three prepared screen specifications), with focused acceptance checks for the remaining eight families; this is not a 15-complete-game build commitment. The remaining desk checks are complete. Review the [proposed 15-representative prototype coverage plan](MONTISPROUT_15_REPRESENTATIVE_PROTOTYPE_COVERAGE_PLAN_v0_1.md) and the [30-game prototype/acceptance coverage matrix](MONTISPROUT_30_GAME_PROTOTYPE_AND_ACCEPTANCE_COVERAGE_MATRIX_v0_1.md); confirm or amend the scope and order, and obtain separate authorisation before clickable prototyping. Prototype one representative interaction at a time; do not build all 30 in parallel.

Clickable prototypes, artwork/audio production, runtime changes and implementation remain gated by the relevant subsequent reviews and approvals.
