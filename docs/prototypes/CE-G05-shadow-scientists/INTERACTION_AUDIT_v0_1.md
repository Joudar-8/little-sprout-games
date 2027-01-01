# CE-G05 Shadow Scientists — Prototype Interaction Audit (v0.1)

**Date:** 2027-01-01  
**Branch:** `content-production-ce-u01-v0-1`  
**Scope:** Static code and specification consistency review of the low-fidelity HTML prototype.  
**Not performed:** Browser rendering, physical-device testing, child/caregiver observation, audio testing or production engineering validation.

## Reference documents checked

- `docs/content-production/GAME-DESIGN/CE-G05_SHADOW_SCIENTISTS_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md`
- `docs/content-production/GAME-DESIGN/three_game_interaction_specifications_v0_1.md`
- `docs/content-production/GAME-DESIGN/MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md`

## Findings and corrections

### A-01 — Shadow was drawn as a ground-plane ellipse

**Finding:** The first prototype revision showed an ellipse beneath the vertical projection surface. This did not faithfully represent the specified projected shadow on the fixed surface and did not preserve the object silhouette.

**Correction:** Replaced the ellipse with a simplified watering-can silhouette projected onto a wider fixed screen plane. The transfer round swaps this for a circular ball silhouette. The shadow scales up as the object moves closer to the fixed light.

**Status:** Corrected in the prototype. Final geometry and artwork still require visual/design review.

### A-02 — Prediction replay did not restore the prediction's initial geometry

**Finding:** Replaying the demonstration from a prediction state ended with the object still in its near-light position. That could reveal the outcome before the child makes a prediction and contradicted the specified initial-state reset.

**Correction:** Replay from either prediction state now shows the demonstration and then returns the object and shadow to the authored starting position. In reduced-motion mode, the before/after comparison is shown while the main scene remains at the starting position.

**Status:** Corrected in the prototype.

### A-03 — Finish state did not provide the required short recap

**Finding:** The finish state asked “What did you notice?” but did not itself recap the observed relationship.

**Correction:** The finish prompt now uses the reviewed observation string “The shadow became larger.” / «أصبح الظلّ أكبر.»

**Status:** Corrected in the prototype.

## Static verification

The current HTML was fetched again from the working branch and its embedded JavaScript was parsed with the JavaScript function constructor. Static checks confirmed:

- Eight authored child-facing stages and matching progress indicators.
- Two separate prediction rounds, each with larger, smaller and neutral Not sure paths.
- The prediction replay reset is separate from reveal replay.
- The reduced-motion before/after comparison remains available.
- Reviewed core EN/MSA prompt and observation strings are present.
- No external assets, network calls, browser storage or analytics code are referenced.

These checks do **not** prove that the UI renders correctly or that touch interactions work on real devices.

## Remaining review items

1. Open the prototype in a current desktop browser and check all eight states.
2. Repeat on a small Android phone in English and Arabic, including RTL layout and text shaping.
3. Confirm the larger/smaller visual choices are equally prominent and understandable without colour.
4. Confirm the projected silhouettes remain inside the screen and are physically coherent in every state.
5. Check reduced-motion mode, replay timing, repeated taps and the final stopping point.
6. Obtain owner review before treating this slice as accepted or starting PT-02.

## Boundary

No production artwork, audio, runtime code, app catalogue, database, Firebase, child analytics, release or `master` changes are included. The 15-slice programme remains sequential: CE-G05 is the first review item; CE-G03 is next only after the CE-G05 slice has been reviewed and accepted.
