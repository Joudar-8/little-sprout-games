# MontiSprout — Screen-State and Asset Manifest Register (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E1 design-specification register. No clickable prototype, artwork, audio production, runtime change or release approval is implied.  
**Launch scope:** 30 games; 10 per age level.  
**Owner decisions PO-01 to PO-05:** Approved 2027-01-01.  
**Specialist review status:** The product owner confirms that all subject areas in the content files, including Arabic language, science and geometry/spatial topics, have been reviewed by specialists.

## 1. First representative screen specifications

| Launch game | Interaction family represented | Screen-state and asset specification | Current status |
|---|---|---|---|
| CE-G05 Shadow Scientists | Controlled observation, prediction and cause/effect reveal | [CE-G05 screen-state and asset manifest](CE-G05_SHADOW_SCIENTISTS_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md) | P1 screen-state clarifications recorded; first prototype candidate |
| CE-G03 Measure With Footprints | Informal-unit iteration, tap placement and measurement comparison | [CE-G03 screen-state and asset manifest](CE-G03_MEASURE_WITH_FOOTPRINTS_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md) | Dataset and interaction reconciled; cross-document check passed |
| LB-G04 Design a Playground | Constraint-based spatial layout, placement, evaluation and revision | [LB-G04 screen-state and asset manifest](LB-G04_DESIGN_A_PLAYGROUND_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md) | Deterministic spatial rules recorded; cross-document check passed |

These three are the first screen-specification candidates covering three distinct reasoning/interaction patterns. They do **not** represent every interaction family in the 30-game catalogue. The full 30-game inventory now identifies 22 families; the proposed 15-slice portfolio and 30-game coverage matrix define which mechanics receive focused prototypes and which receive mandatory game-specific acceptance checks. Owner review is required before clickable work.

## 2. Full-catalogue interaction inventory

[Open the 30-game interaction-family inventory](MONTISPROUT_30_GAME_INTERACTION_FAMILY_INVENTORY_v0_1.md). It classifies all 30 launch games into 22 interaction families. The [proposed 15-representative coverage plan](MONTISPROUT_15_REPRESENTATIVE_PROTOTYPE_COVERAGE_PLAN_v0_1.md) separates representative slices from full-game builds, while the [30-game prototype and acceptance matrix](MONTISPROUT_30_GAME_PROTOTYPE_AND_ACCEPTANCE_COVERAGE_MATRIX_v0_1.md) maps every launch game to a proposed validation path. These remain subject to product-owner review and are not prototype validation or child-testing evidence.

## 2.1 Design review of the first three specifications

[Open the three-specification design review](MONTISPROUT_THREE_SCREEN_SPECIFICATIONS_DESIGN_REVIEW_v0_1.md). CE-G05's P1 clarifications are recorded; CE-G03's content sequence and main interaction details are reconciled; LB-G04's deterministic spatial rules are recorded. This is a desk review, not prototype or child-testing evidence.

## 2.2 CE-G03 content-to-screen reconciliation

[Open the CE-G03 reconciliation note](CE-G03_CONTENT_TO_SCREEN_RECONCILIATION_NOTE_v0_1.md). The original 4/6/5 screen dataset has been replaced with the source-aligned first-prototype sequence: 3 vs 5, then 4 vs 4. The 6-unit path remains in the wider content bank.

## 2. Scope controls

- Gentle Shadow Garden is mapped to CE-G05, not LS-G15. Historical LS-C01 / LS_SH_* labels are retained only for traceability.
- The Measuring Garden is a working prototype direction for CE-G03, not an additional game.
- Map Makers — The Helpful Route remains outside the 30-game launch catalogue as a reserve/future concept. It is not a current prototype candidate.
- Shadow Safari's old silhouette-matching mechanic must not be reused unchanged.
- No launch game ID, age band, catalogue entry or database record is changed by these design documents.
- No implementation, Firebase, artwork commissioning, final audio recording or release activity is authorised by this register.

## 3. Design-review checklist

For each specification, review:
1. One clear primary learning objective and correct age band.
2. Alignment with the approved game handoff and specialist-reviewed content.
3. Screen-state completeness, including loading, interruption, recovery and natural stopping point.
4. Asset completeness and consistency with the learning model.
5. Small-screen Android usability.
6. EN LTR / MSA RTL layout and child-directed wording.
7. Accessibility: large targets, non-colour cues, muted mode and reduced motion where applicable.
8. No punitive feedback, speed pressure, unnecessary data collection or manipulative reward mechanics.
9. Acceptance criteria that can later be observed and tested.

## 4. Next sequence

1. Cross-document consistency checks for CE-G03 and LB-G04 have passed; CE-G05's main screen clarifications are recorded.
2. Review the proposed 15-slice coverage plan and the 30-game prototype/acceptance matrix; confirm or amend the mapping and sequence.
3. Obtain separate, explicit product-owner authorisation before preparing any low-fidelity clickable prototype; CE-G05 remains the recommended first candidate.
4. Prototype one representative interaction at a time and review the evidence before moving to the next.
5. Test prototypes with appropriate adult/educator review before considering child formative testing under consent and privacy safeguards.
6. Make a separate engineering decision before any runtime implementation.

**Current gate:** Screen specifications and coverage documents are prepared. Clickable prototyping has not started and is not authorised by this register; it requires product-owner review of representative coverage and a separate explicit go-ahead.
