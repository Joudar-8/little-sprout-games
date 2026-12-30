# Gentle Shadow Garden — manual prototype QA plan v1

**Status:** planned checks, not executed. This file is a test protocol; checked boxes must be completed by a reviewer with recorded evidence.

## Test targets

- Arabic RTL slider: `docs/prototypes/gentle-shadow-garden-ar-rtl-v1.html`
- Arabic RTL tap controls: `docs/prototypes/gentle-shadow-garden-ar-tap-controls-v1.html`
- English prototype: `docs/prototypes/gentle-shadow-garden-clickable-v1.html`

## Environment record

Before testing, record browser and version, operating system, device or emulator, viewport dimensions, zoom/text scaling, input method, screen reader (if used), date, tester, and commit SHA. Do not record child names or identifying information.

## Layout and visual checks

| Check | 320 px | 360 px | 412 px | Evidence / notes |
|---|---|---|---|---|
| No horizontal page overflow | [ ] | [ ] | [ ] |
| Main actions remain visible and reachable | [ ] | [ ] | [ ] |
| Choice cards do not become too narrow | [ ] | [ ] | [ ] |
| Arabic labels are not clipped or overlapping | [ ] | [ ] | [ ] |
| Scene remains understandable without zoom | [ ] | [ ] | [ ] |
| Shadow stays within the screen illustration | [ ] | [ ] | [ ] |
| Watering-can object and shadow remain recognisable | [ ] | [ ] | [ ] |

## Interaction and state checks

- [ ] Complete all six stages using touch only.
- [ ] Complete all six stages using keyboard only (Tab, Shift+Tab, Enter, Space, arrow keys where appropriate).
- [ ] In slider version, verify min 10, max 90, step 5 and that nudge buttons respect both endpoints.
- [ ] In tap version, verify exactly one position is marked `aria-pressed=true` after initial render, each move, and replay.
- [ ] Verify replay restores both the visual position and the associated hint/selected state.
- [ ] Verify a prediction cannot be submitted before one answer is selected.
- [ ] Verify the answer can be changed before reveal.
- [ ] Verify the result screen compares the same object in both positions and states the relationship consistently.
- [ ] Verify restart resets stage, selected answer, object type, and control state.
- [ ] Verify focus moves to the new stage heading after each transition and to the completion heading on exit.

## Accessibility checks

- [ ] Visible keyboard focus is never obscured.
- [ ] Screen reader announces stage heading, progress, controls, selected state, and feedback in a sensible order.
- [ ] Slider value text communicates near-lantern / middle / near-screen meaning, not only a number.
- [ ] Tap controls expose their pressed state and meaningful Arabic names.
- [ ] Live feedback is announced once and does not become excessively chatty while adjusting controls.
- [ ] Reduced-motion preference does not remove essential state changes or visual information.
- [ ] Text remains usable at 200% zoom / enlarged system text.
- [ ] Contrast and selected-state cues do not rely on colour alone.

## Learning and science checks

- [ ] In every demonstration state, lantern and screen remain fixed; only the object moves.
- [ ] Near-lantern state is visibly larger than near-screen state.
- [ ] The same object's silhouette remains recognisable in both positions.
- [ ] The visual model does not imply precise physical measurement; consult the geometry/science review note.
- [ ] Prediction choices are visually balanced and do not reveal the answer through size, position, colour, or emphasis.
- [ ] The transfer question uses a recognisable watering-can silhouette and tests the same relationship rather than introducing a new rule.
- [ ] Feedback is calm and explanatory; no timer, score pressure, streak, or punitive sound.
- [ ] Educator/science reviewer approves the simplified explanation before any child research.

## Child research safeguards (future study only)

- [ ] Obtain parent/guardian consent and follow applicable ethics and safeguarding requirements.
- [ ] Use supervised, age-appropriate sessions with an educator/research lead.
- [ ] Explain to the child that they may stop at any time; do not pressure them to finish.
- [ ] Collect only minimal, non-identifying observations needed to answer the research question.
- [ ] Do not add analytics, advertising identifiers, voice recordings, photos, or personal data to the app for this test.
- [ ] Record whether the child noticed what stayed fixed, what moved, and whether they transferred the idea; do not treat one correct tap as proof of learning.

## Exit criteria

Do not promote the prototype to Android implementation until critical layout, interaction, accessibility, and science checks have evidence; the selected interaction has a documented rationale; and the product owner explicitly approves the next scope. Child research and educator review remain separate gates.

**Current status:** all checks above are unexecuted unless a dated test record is added. Source inspection and repository CI are not substitutes for these checks.
## 7. Additional checks — Arabic three-state qualitative prototype

Target: `docs/prototypes/gentle-shadow-garden-ar-three-state-v1.html`.

- [ ] Verify the five-stage flow: introduction, three-position exploration, watering-can prediction, comparison, finish/restart.
- [ ] Confirm the three position buttons show exactly one selected state after each tap.
- [ ] Confirm the scene keeps the lantern and screen fixed while the pot changes between near-lantern, middle and near-screen positions.
- [ ] Confirm the shadow is largest near the lantern, intermediate in the middle, and smallest near the screen; do not assess or describe the authored sizes as physically measured values.
- [ ] Confirm the watering-can transfer question requires a selected answer before continuing and permits changing the answer before reveal.
- [ ] Confirm the comparison replay action updates the live comparison text without changing the stage or moving focus unexpectedly.
- [ ] Verify the progressbar updates through all five stages and stage-heading focus moves after each render.
- [ ] Test Arabic RTL at 320px, 360px and 412px, including button wrapping, no horizontal overflow and readable SVG labels.
- [ ] Test keyboard-only operation and at least one supported screen reader/browser combination.
- [ ] Confirm reduced-motion preference does not remove any information or control feedback.

**Evidence status:** these checks are unexecuted until a tester records device/browser/viewport, date, tester role, and observed result. Passing repository CI or JavaScript syntax parsing does not mark any of these manual checks complete.


### Follow-up checks for the screen clipping and guided comparison iteration

- [ ] Verify the shadow is clipped to the inner screen area at all three object positions, including the watering-can silhouette and its handle/spout.
- [ ] Activate “شاهد المقارنة” three times: first the near-lantern card is highlighted, then the near-screen card, then both highlights clear and the side-by-side comparison remains visible.
- [ ] Confirm the live Arabic prompt matches the highlighted comparison card at each step.
- [ ] Confirm the comparison button retains keyboard focus throughout the three-step cycle and does not change the activity stage.

These are planned checks only; no browser or assistive-technology execution is claimed.


### Learning-evidence review (planned; not yet executed)

Use `docs/gentle_shadow_garden_learning_evidence_protocol_v1.md` alongside the interaction checklist. Do not treat a correct tap or completed round as proof of understanding.

- [ ] Observe whether the child attends to the object's movement while the lantern and screen remain fixed.
- [ ] Record any observable indication that the shadow changes; do not require a spoken explanation.
- [ ] Check that the first prediction is made before any answer-revealing highlight, animation or adult cue.
- [ ] Check transfer to the watering can before revealing the answer; distinguish independent prediction from a choice made after replay or prompting.
- [ ] Record whether the child uses replay comfortably and can change an answer without pressure.
- [ ] In supervised formative sessions, record demonstration order and vary it across sessions where feasible to identify sequence effects.
- [ ] Record prototype version, device/viewport, reviewer role, interaction variant and non-identifying observations only.

**Interpretation guardrail:** choice accuracy, completion and one-session transfer are descriptive signals, not validated measures or evidence of durable learning. These checks remain unexecuted until a reviewer records dated observations. Do not collect child names, faces, voice or persistent child-level performance profiles.


### Transfer-prediction answer-leakage guardrail

- [ ] On the watering-can prediction stage, confirm the watering can is shown near the lantern but **no cast shadow is visible on the screen before the child selects an answer**.
- [ ] Confirm both answer options remain available and neither is preselected or visually emphasised.
- [ ] Confirm the “show me” action remains unavailable until one answer is selected.
- [ ] After selection and reveal, confirm the comparison shows the same watering-can silhouette near the lantern (larger shadow) and near the screen (smaller shadow).
- [ ] Restart and repeat the check to ensure the prediction screen does not retain a previous reveal state.

This is a critical validity check: showing the expected shadow before the prediction would disclose the answer and invalidate the transfer observation.


- [ ] On the prediction stage, verify the scene's accessible description says the screen is blank before prediction; after reveal, verify it describes the visible shadow. Ensure the wording does not announce the correct answer.


### Additional checks — two-scene comparison diagram candidate

Target: `docs/prototypes/gentle-shadow-garden-comparison-diagrams-v1.html`.

- [ ] At 320px, 360px, and 412px, confirm the two diagrams stack cleanly with no horizontal overflow or clipped labels.
- [ ] Confirm the lantern and screen remain in the same positions in both diagrams.
- [ ] Confirm the same watering-can silhouette is used in both diagrams and remains recognisable at phone size.
- [ ] Confirm the watering can is visibly nearer the lantern in the first diagram and nearer the screen in the second.
- [ ] Confirm the same horizontal track is visible in both diagrams and that the watering can occupies two clearly different positions on it; do not add a beam/cone graphic to explain the movement.
- [ ] Confirm the larger and smaller shadows are both fully contained within the screen illustration and are clearly distinguishable without relying on colour.
- [ ] Ask an early-years educator whether the diagrams make the causal relationship easier to understand than the existing shadow-only comparison cards.
- [ ] Ask a science reviewer to check the visual metaphor and explanatory language; the light-cone wedge is intentionally absent because this schematic does not calculate or depict a precise ray path.
- [ ] Verify Arabic labels, reading order, and visual direction in a real browser at phone size.

**Evidence status:** source-level structure checks only; all browser, device, educator, science, and child usability checks remain unexecuted. This artifact is a comparison candidate, not an approved replacement.


### Follow-up checks — screen containment and visual simplification

- [ ] Verify both comparison shadows are clipped to the inner screen area and remain fully legible at the intended scale.
- [ ] Confirm the near-lantern shadow is clearly larger than the near-screen shadow without spilling outside the screen.
- [ ] Confirm the light-cone wedge is absent; the diagram must not imply a precise ray path that the schematic model does not calculate.
- [ ] Recheck that the fixed lamp, moving watering can, fixed screen and cast shadow are visually distinguishable without the cone graphic.

These are planned checks only. Source inspection is not browser or educator/science validation.
