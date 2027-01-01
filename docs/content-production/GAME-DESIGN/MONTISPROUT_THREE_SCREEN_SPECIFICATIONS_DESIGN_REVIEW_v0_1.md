# MontiSprout — Three Screen Specifications: Design Review (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Review type:** Internal desk review of screen-state and asset-list specifications against their stated learning objectives, interaction rules, accessibility and implementation boundaries.  
**Reviewed:** CE-G05 Shadow Scientists; CE-G03 Measure With Footprints; LB-G04 Design a Playground.  
**Not reviewed:** Visual artwork, clickable prototypes, runtime behaviour, child usability or device performance.  
**Specialist review status:** The product owner confirms that all subject areas, including Arabic language, science and geometry/spatial topics, have already been reviewed by specialists. This review does not reopen those subject reviews; it checks whether the design specifications translate the approved content into sufficiently precise screen behaviour.

## 1. Executive conclusion

The three documents have a consistent overall structure and respect the 30-game launch scope. They also share important safeguards: tap-first interaction, non-punitive feedback, natural stopping points, small-screen design, RTL/LTR preservation, muted/reduced-motion access and interruption recovery.

They are **not yet equally ready for clickable prototyping**. The principal issue is not missing educational subject review; it is unresolved interaction detail that would force a prototype designer or developer to invent rules.

- **CE-G05:** closest to prototype-ready, with a small number of interaction and state clarifications.
- **CE-G03:** the measurement model is clear, but the placement mechanics and repair-round sequence need more deterministic definition.
- **LB-G04:** the concept is clear, but at least one core spatial constraint lacks an operational rule. It should not be prototyped until the approved spatial rule is expressed in a testable way.

This is a design-specification review only. It does not imply implementation approval.

## 2. Cross-game findings

### Strengths to preserve

1. The three games exercise materially different child actions: controlled prediction, repeated-unit measurement, and constraint-based spatial design.
2. Tap-select/tap-place is prioritised over drag, which reduces fine-motor and device-specific barriers.
3. The specifications avoid timers, scores, punitive error treatment and forced verbal responses.
4. The design documents explicitly preserve LTR/RTL meaning rather than blindly mirroring physical or spatial logic.
5. Recovery, replay and natural stopping points are considered rather than treating the happy path as the whole design.

### Common improvements required before prototypes

- Give every child action one unambiguous state transition and define when the next action becomes available.
- Distinguish a child-facing prompt from a system state; “continue when ready” needs a visible control and a defined enable condition.
- Define what happens when the child taps an invalid area, selects the same item twice, or attempts to place an item while another is selected.
- Ensure every visual correctness cue has an equivalent non-colour cue and a meaningful muted-mode equivalent.
- Define one minimum viewport/device reference for the first prototype so layouts can be assessed consistently.
- Keep caregiver exit and child interaction controls separate, with a clear parent-gate handoff boundary.

## 3. Game-specific review

### A. CE-G05 — Shadow Scientists

**Assessment:** The required P1 interaction clarifications have now been recorded in the CE-G05 screen-state specification. The first prototype interaction is defined as large fixed tap choices (larger / smaller, plus a separate neutral “Not sure” control); the transfer round now has explicit demonstration, prediction and reveal phases. CE-G05 is the first prototype candidate, subject to a separate owner go-ahead to begin prototype work.

| Priority | Finding | Why it matters | Required clarification |
|---|---|---|---|
| RESOLVED | “Not sure” baseline was ambiguous. | Prototype scope could vary. | The screen specification now includes a separate neutral “Not sure” control in both prediction rounds; it is not scored. |
| RESOLVED | Transfer flow was grouped into one state. | Demonstration, prediction and reveal could be implemented inconsistently. | The screen specification now defines SH-S05A demonstration, SH-S05B prediction and SH-S05C reveal. |
| RESOLVED | Interruption handling did not define a prediction-to-reveal boundary. | A child could be asked twice or see a stale state. | Temporary response and safe-boundary resume behaviour are now specified; no child-level response persistence is authorised. |
| RESOLVED | The prediction prompt was not repeated in the screen-state specification. | Designers could paraphrase the reviewed prompt. | The exact reviewed prompt is now included in SH-S03. |

**Recommendation:** Retain the fixed light, fixed surface and one-variable-at-a-time physical model. Do not add a slider, multiple lights or free movement to make the prototype appear more interactive.

### B. CE-G03 — Measure With Footprints

**Assessment:** The dataset mismatch and the main interaction ambiguities have been corrected in the screen-state specification and Curious Explorer handoff. The first-prototype sequence now matches the bilingual master package: 3 vs 5, followed by 4 vs 4. Placement preserves the child's choice, the tile tray is defined, and the deliberately flawed repair round and transfer illustration are deferred. The remaining work is a final consistency check, not a content-owner decision.

| Priority | Finding | Why it matters | Required clarification |
|---|---|---|---|
| RESOLVED | The screen dataset used 4/6/5 while the master package and handoff specified 3 vs 5 followed by 4 vs 4. | The prototype could test a different sequence. | Screen-state specification and handoff now use the approved 3/5 and 4/4 pairs; the 6-unit path remains in the wider bank. |
| RESOLVED | Tile-tray supply and reuse were undefined. | The child could run out of units or the interface could imply fixed-slot counting. | Five identical reusable tiles are defined; they return to the tray between path instances. |
| RESOLVED | Placement and snapping behaviour were underspecified. | Silent correction could remove the child's measurement decision. | Child selects and taps the intended position; only valid adjacent placements align. Invalid placement is not silently relocated. |
| RESOLVED | Repair-round inclusion was contradictory. | Prototype scope could vary. | The deliberate repair round is deferred; ordinary gap/overlap feedback remains in normal placement. |
| RESOLVED | Responsive comparison layout was undefined. | Phone layouts could distort the measured units. | Active path remains visible; compact reference rows retain the same tile scale and aligned start points. |
| RESOLVED | Comparison choices did not match the first dataset. | “Same” could be offered in an unequal-only round. | The 3/5 round asks which used more; the 4/4 round supports “same”. |

**Recommendation:** Preserve equal units and actual end-to-end iteration. The reconciled CE-G03 specification is ready for a final desk consistency pass; clickable prototype work still requires the separate product-owner authorisation.

### C. LB-G04 — Design a Playground

**Assessment:** The distinction from map reading is clear and valuable. However, the current spatial constraints are not all sufficiently operational for deterministic feedback.

| Priority | Finding | Why it matters | Required clarification |
|---|---|---|---|
| P0 | “Away from the noisy play zone” has no explicit distance, adjacency or zone rule. | The game cannot reliably decide whether a bench placement satisfies the constraint; different implementations may disagree. | Translate the already specialist-reviewed spatial requirement into one deterministic board rule and show how the child can see it. Do not invent a threshold. |
| P1 | “Connected path” does not define whether diagonal contact counts, whether paths may turn, or what constitutes a connected entrance/play-area boundary. | The same layout could be accepted by one implementation and rejected by another. | Define connectivity using the board's underlying cells/edges and provide at least one accepted and one rejected example. |
| P1 | The optional “open play area” is not operationally defined. | It could mean an empty cell, a contiguous region, a minimum area or simply unused space. | Either remove it from the first prototype or define its observable board rule. |
| P1 | “All authored valid arrangements” is a broad requirement without a finite validation strategy. | A prototype may only accept a few hand-authored layouts and incorrectly reject valid child-created plans. | Define the allowed board geometry and constraint evaluator; test representative valid and invalid arrangements, including alternate valid layouts. |
| P2 | “Reset current layout” and “undo” coexist without defining their scope. | Children may accidentally lose work. | Define undo as one action reversal and reset as a separately confirmed reset of the current round only. |

**Recommendation:** Keep this as a spatial layout challenge, not a route-optimisation game. The missing deterministic spatial rules are a prototype gate, not a reason to reopen specialist subject review.

## 4. Prototype readiness decision

| Game | Design-specification status | Can proceed to clickable prototype now? |
|---|---|---|
| CE-G05 | P1 and prompt-traceability clarifications recorded | Prototype candidate; separate owner go-ahead still required |
| CE-G03 | Dataset and core interaction clarifications recorded; final desk consistency check remains | Prototype candidate after final consistency check and separate owner go-ahead |
| LB-G04 | Core spatial constraint rules not fully operational | No; resolve P0/P1 rule definitions first |

No game should be treated as implementation-ready on the basis of this review.

## 5. Suggested sequence

1. CE-G05 prediction and transfer states have now been clarified. It is the first prototype candidate, but prototype work should begin only after the product owner explicitly authorises it.
2. CE-G03's dataset and main interaction details have been reconciled. Run a final cross-document consistency check before considering prototype authorisation.
3. Resolve LB-G04's deterministic spatial rules using the already reviewed content; then prepare its prototype.
4. Re-run the same review checklist on each revised specification before starting broader prototype coverage.

## 6. Scope and approval boundaries

- Preserve the 30 approved launch games and all current game IDs.
- Do not add a new game or change age bands.
- Do not reopen Arabic, science or geometry specialist review; the owner confirms it is complete.
- Do not invent educational or spatial thresholds where the approved content does not specify them.
- No production artwork, final audio recording, runtime code, database, Firebase, Play Store or release changes are authorised by this review.
- This review does not approve the remaining representative prototype set; that selection remains a separate product-owner decision.

## 7. Conclusion

The three screen specifications are a good foundation, but a professional prototype should test a defined learning interaction, not expose gaps that the prototype designer has to fill by guesswork. Resolve the specific points above first. CE-G05's P1 screen-state clarifications are now recorded, making it the natural first prototype candidate. CE-G03's principal screen-specification issues have been resolved; LB-G04 still needs deterministic spatial rules before its prototype can produce reliable evidence. Prototype creation remains a separate owner-authorisation step.
