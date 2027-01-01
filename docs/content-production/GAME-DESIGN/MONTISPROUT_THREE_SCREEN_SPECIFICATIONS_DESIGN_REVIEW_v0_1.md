# MontiSprout — Three Screen Specifications: Design Review (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Review type:** Internal desk review of screen-state and asset-list specifications against their stated learning objectives, interaction rules, accessibility and implementation boundaries.  
**Reviewed:** CE-G05 Shadow Scientists; CE-G03 Measure With Footprints; LB-G04 Design a Playground.  
**Not reviewed:** Visual artwork, clickable prototypes, runtime behaviour, child usability or device performance.  
**Specialist review status:** The product owner confirms that all subject areas, including Arabic language, science and geometry/spatial topics, have already been reviewed by specialists. This review does not reopen those subject reviews; it checks whether the design specifications translate the approved content into sufficiently precise screen behaviour.

## 1. Executive conclusion

The three documents have a consistent overall structure and respect the 30-game launch scope. They also share important safeguards: tap-first interaction, non-punitive feedback, natural stopping points, small-screen design, RTL/LTR preservation, muted/reduced-motion access and interruption recovery.

The current versions of all three screen specifications now record the principal design clarifications identified during the earlier review. A cross-document desk check confirms that the learning interactions are expressed consistently with the relevant production handoffs and approved content direction. The remaining boundary is authorisation and validation, not an unresolved specialist-content question.

- **CE-G05:** the fixed-light/fixed-surface prediction model is defined, including a separate neutral “Not sure” control in both prediction rounds and explicit demonstration, prediction and reveal states.
- **CE-G03:** the first-prototype sequence is reconciled to 3 versus 5, followed by 4 versus 4; equal units, tile reuse and child-directed placement are specified.
- **LB-G04:** the first-prototype constraints are operationally represented through edge-connected paths and separate authored Quiet/Noisy Areas, without inventing a numeric distance threshold.

This remains a design-specification review. It does not imply child testing, device validation, prototype approval or implementation approval.

## 2. Cross-game findings

### Strengths to preserve

1. The three games exercise materially different child actions: controlled prediction, repeated-unit measurement, and constraint-based spatial design.
2. Tap-select/tap-place is prioritised over drag, which reduces fine-motor and device-specific barriers.
3. The specifications avoid timers, scores, punitive error treatment and forced verbal responses.
4. The design documents explicitly preserve LTR/RTL meaning rather than blindly mirroring physical or spatial logic.
5. Recovery, replay and natural stopping points are considered rather than treating the happy path as the whole design.

### Prototype validation checklist

These are validation checks for the prototype brief and subsequent device testing, not unresolved specialist-content or learning-design decisions:

- Verify every child action has one unambiguous state transition and that the next action is enabled only at the intended point.
- Verify child-facing prompts are distinct from system states; “continue when ready” must have a visible control and a defined enable condition.
- Test invalid taps, repeated selection, placement while another item is selected, undo and reset behaviour.
- Confirm every visual correctness cue has a non-colour equivalent and remains understandable in muted/reduced-motion modes.
- Set and record a minimum viewport/device reference before visual prototype review so layouts are assessed consistently.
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

**Recommendation:** Preserve equal units and actual end-to-end iteration. The reconciled CE-G03 specification has passed its desk consistency check against the bilingual master package and Curious Explorer handoff. Clickable prototype work still requires separate product-owner authorisation.

### C. LB-G04 — Design a Playground

**Assessment:** The first-prototype spatial rules are now operational without inventing a numeric distance threshold. The path uses shared-edge connectivity; the quiet bench must fit inside the authored Quiet Area, separate from the Noisy Play Area. The optional open-area constraint is deferred. Undo/reset scope and multi-layout validation are also defined.

| Priority | Finding | Why it matters | Required clarification |
|---|---|---|---|
| RESOLVED | “Away from the noisy play zone” had no operational rule. | Implementations could disagree about bench placement. | The board now has non-overlapping authored Quiet Area and Noisy Play Area regions; the bench must fit wholly inside Quiet Area. No numeric distance threshold is invented. |
| RESOLVED | Path connectivity did not define diagonal contact or turns. | The same layout could be accepted or rejected inconsistently. | Path pieces connect by shared cell edges only; diagonal-only contact is disconnected. Paths may turn and need not be shortest. |
| RESOLVED | The optional open-play-area constraint was not operationally defined. | It could expand scope and create ambiguous acceptance criteria. | Deferred from the first prototype; only two constraints are active. |
| RESOLVED | Acceptance of multiple valid layouts lacked an evaluation strategy. | A prototype could reject valid child-created plans. | Evaluate the authored board rules rather than matching a short list of finished layouts; test alternate valid and representative invalid arrangements. |
| RESOLVED | Undo and reset scope were undefined. | Children could lose work unexpectedly. | Undo reverses one action; reset requires confirmation and clears only the active round. |

**Recommendation:** Keep this as a spatial layout challenge, not a route-optimisation game. The deterministic first-prototype rules have passed a desk consistency check against the Little Builder handoff. This does not reopen specialist subject review or authorise a prototype by itself.

## 4. Prototype readiness decision

| Game | Design-specification status | Can proceed to clickable prototype now? |
|---|---|---|
| CE-G05 | P1 and prompt-traceability clarifications recorded | Prototype candidate; separate owner go-ahead still required |
| CE-G03 | Dataset and core interaction clarifications recorded; cross-document consistency check passed | Prototype candidate; separate owner go-ahead still required |
| LB-G04 | Core spatial rules and state safeguards recorded; cross-document consistency check passed | Prototype candidate; separate owner go-ahead still required |

No game should be treated as implementation-ready on the basis of this review.

## 5. Suggested sequence

1. CE-G05 prediction and transfer states have now been clarified. It is the first prototype candidate, but prototype work should begin only after the product owner explicitly authorises it.
2. CE-G03's dataset and main interaction details have been reconciled, and the cross-document consistency check has passed.
3. LB-G04's deterministic spatial rules are recorded using the already reviewed content, and the cross-document consistency check has passed.
4. Re-run the same review checklist on each revised specification before starting broader prototype coverage.

## 6. Scope and approval boundaries

- Preserve the 30 approved launch games and all current game IDs.
- Do not add a new game or change age bands.
- Do not reopen Arabic, science or geometry specialist review; the owner confirms it is complete.
- Do not invent educational or spatial thresholds where the approved content does not specify them.
- No production artwork, final audio recording, runtime code, database, Firebase, Play Store or release changes are authorised by this review.
- This review does not approve the remaining representative prototype set; that selection remains a separate product-owner decision.

## 7. Conclusion

The three screen specifications now define their core learning interactions sufficiently for the next planning gate. The earlier design-level findings are recorded as resolved in the current specifications, and the CE-G03 and LB-G04 cross-document consistency checks have passed. The next step is to confirm representative coverage across the 30-game catalogue, then obtain explicit owner authorisation before creating the first clickable prototype. CE-G05 remains the recommended first candidate. Child/caregiver formative review, accessibility/device validation and engineering readiness remain separate gates; none is claimed complete here.
