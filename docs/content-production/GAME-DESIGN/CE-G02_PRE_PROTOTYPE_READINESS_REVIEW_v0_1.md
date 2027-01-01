# CE-G02 — Pattern Makers' Meadow
## Pre-prototype readiness review (v0.1)

**Prototype slice:** PT-07 / F05  
**Age band:** Curious Explorer, 4–5 years  
**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Desk review complete; ready for low-fidelity clickable prototype. This is not child-tested, device-validated or implementation-approved.

## 1. Source alignment

Reviewed against:
- `CURIOUS_EXPLORER_10_GAME_PRODUCTION_HANDOFF_v0_1.md`, CE-G02 section.
- `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md`, CE-G02 bilingual concept and cross-game progression.
- `MONTISPROUT_30_GAME_PROTOTYPE_AND_ACCEPTANCE_COVERAGE_MATRIX_v0_1.md`, PT-07 / F05.
- `MONTISPROUT_15_REPRESENTATIVE_PROTOTYPE_COVERAGE_PLAN_v0_1.md`, Stage B progression requirement.
- `30_game_launch_selection_and_cross_level_progression_v0_1.md`, pattern progression.

The game content and subject matter have been specialist-reviewed according to the product owner's confirmation. This readiness review does not reopen that review. It checks interaction translation and progression.

## 2. Learning objective and progression boundary

**Primary objective:** Construct a short repeating pattern using a unit such as AB, AAB or ABB, with modelling and support.

**Observable evidence:** The child constructs at least one short repeating sequence and identifies the repeating part by pointing or explaining. Speech and independent reading are not required.

**Prerequisite:** Copying and continuing a visible AB pattern in LS-G07.

**Progression:**
1. Retrieve familiar AB continuation in a new visual context.
2. Observe an explicit model of an AAB unit.
3. Build two repetitions of the modelled unit.
4. Choose a new unit (AAB or ABB) from clearly modelled choices and build two repetitions.
5. Identify the repeated unit by selecting its first occurrence; the interface then groups both repetitions visually.

**Later distinction:** LB-G03 asks the child to infer a rule from examples, apply it to a new case and revise when the rule changes. CE-G02 states and models the unit; it does not test hidden-rule inference.

The prototype must not become merely a longer AB sequence, a memory test, or a colour-only matching exercise.

## 3. Content and pattern rules

Initial content:
- Retrieval: leaf / flower (AB).
- Guided construction: leaf / leaf / flower (AAB).
- Independent transfer choices:
  - leaf / leaf / flower (AAB) in a changed presentation, or
  - circle / triangle / triangle (ABB).

Each A/B element must be visually distinguishable by shape or illustration, not colour alone. The same chosen unit repeats unchanged. All six positions remain visible on a phone. No decorative meadow objects may resemble active pattern tokens.

For this low-fidelity prototype, simple emoji/pictogram tokens are placeholders only; they are not approved production artwork.

## 4. Interaction decisions

- Tap a token in the tray, then tap an empty sequence position.
- No drag, swipe, fine motor placement or multi-touch is required.
- The active selection is visibly indicated.
- A placed token can be replaced; Undo removes only the most recent placement.
- A token cannot be duplicated by repeated taps into one occupied slot.
- Replay/model controls do not advance the task.
- The child can inspect the complete unit model before acting.
- The prototype accepts the explicitly modelled repeating unit. It must not silently move a token or silently fill a slot.
- When all six positions are filled, the app checks whether the selected unit repeats consistently. If not, it identifies the sequence for another look without punitive language and allows editing.
- The child may identify either three-position group as the repeating unit by tapping it; no spoken explanation is required.

## 5. Bilingual and directionality decisions

- English and MSA Arabic UI are both included.
- The pattern rail remains left-to-right in both locales because its direction is part of the mathematical sequence. Do not mirror the sequence for RTL.
- Surrounding Arabic interface text is RTL/right-aligned.
- Arabic item names and repetition phrasing are authored naturally, not mechanically translated. The specialist-reviewed wording remains authoritative; final audio and phone pronunciation checks remain later QA.
- The child-facing phrase should be “the part that repeats” / «الجزء الذي يتكرّر», not an abstract terminology lesson.
- No child reading or speech prerequisite.

## 6. Acceptance cases for PT-07

| ID | Check | Expected behaviour |
|---|---|---|
| PM-01 | AB retrieval after LS-G07 | The child selects the missing B element from two choices. |
| PM-02 | Guided AAB construction | The child builds two repetitions of leaf-leaf-flower after a visible model. |
| PM-03 | ABB construction | The child can select the modelled circle-triangle-triangle unit and build two repetitions. |
| PM-04 | AAB construction | The child can select the modelled AAB alternative and build two repetitions. |
| PM-05 | Unit identification | Selecting either three-element group identifies the repeating unit; speech is optional. |
| PM-06 | Editing and undo | A placed item can be replaced; Undo removes only the last placement. |
| PM-07 | Duplicate taps | Repeated taps do not duplicate tokens or submit multiple placements. |
| PM-08 | Position/colour cue | The sequence is not solvable by a fixed left/right answer or colour alone. |
| PM-09 | Small viewport | All six positions and the model remain visible; decoration is reduced before token size. |
| PM-10 | Arabic RTL | Surrounding text is RTL while pattern order remains LTR and unchanged. |
| PM-11 | Progression boundary | No hidden rule, AAB/ABB before modelling, speed pressure or LB-G03 inference task. |

## 7. Risks and non-goals

- A correct six-item sequence alone does not prove that the child understands the repeating unit; the pointing/identification step provides a separate observable action.
- Do not require the child to say “AAB”, “ABB”, “unit” or any letter label.
- Do not introduce ABC, longer cycles, changing rules, abstract notation or speed.
- Do not use colour as the sole distinction.
- Do not use a fixed correct answer position in the AB retrieval.
- Do not add a score, timer, streak, ranking, lives or punitive error state.
- Do not claim that a clickable prototype demonstrates learning effectiveness.

## 8. Evidence boundary

This review and the prototype are desk-level interaction artefacts. Not performed: browser visual QA, physical-phone layout/touch testing, Arabic shaping/pronunciation validation on device, screen-reader audit, child/caregiver formative study or production asset review.

**Readiness decision:** Internally consistent with the approved CE-G02 objective, age band and LS→CE→LB progression. Proceed with PT-07 low-fidelity prototype only. No runtime, catalogue, database, Firebase, artwork/audio commissioning, release or master-branch changes are authorised.
