# LS-G11 — Pre-prototype readiness review (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Game:** LS-G11 — Where Does It Fit?  
**Age:** Little Sprout, 3–4 years  
**Prototype slice:** PT-05 / F07 — spatial fit and orientation  
**Evidence status:** E1 desk review. This document defines a low-fidelity interaction test; it is not child-testing, device-validation or release evidence.

## 1. Approved learning objectives

### Primary objective
The child orients and places a familiar 2D shape into its matching opening, using direct alignment first and a simple discrete orientation change when needed.

### Observable success
The child:
1. visually compares a piece with its opening;
2. chooses or taps a placement position;
3. when the piece and opening are differently oriented, uses a simple turn action or a demonstrated hint;
4. recognises the fit when the outer edges align.

Success is the spatial action, not naming the shape or reading a prompt.

### Secondary opportunities
- Understand action words in context: “turn”, “fit”, “edges”.
- Notice that an object's identity remains the same when its orientation changes.
- Practise visual comparison and hand-eye coordination through forgiving touch actions.

Secondary vocabulary is not assessed or scored.

## 2. Age and developmental boundaries

Designed for ages 3–4:
- one shape and one opening at a time;
- large, uncluttered piece and target;
- one-step demonstration before independent play;
- direct fit before any orientation challenge;
- discrete, forgiving turns only; no continuous angle control;
- no reading, speech, fine dragging, speed or multi-step planning prerequisite;
- a short sequence with a natural stop after three rounds and an optional fourth.

Do not infer mastery from completion of this prototype. Age suitability remains a design hypothesis until caregiver/educator and child formative review.

## 3. Interaction decisions for PT-05

- Primary response: tap the piece/placement area to place.
- Alternative: tap a large “Turn” control to rotate one discrete step, then tap “Place”.
- Dragging is deliberately omitted from the low-fidelity slice; it must not be required.
- The prototype uses four familiar shape families: circle, square, triangle and rectangle.
- Round 1: direct circle fit, no rotation.
- Round 2: direct square fit, no rotation. This checks direct alignment without introducing an unnecessary transformation.
- Round 3: triangle orientation change, with one discrete turn and a visual edge-alignment cue.
- Round 4 (optional after round 3): rectangle orientation change, with one discrete turn.
- The child may finish after round 3 or continue to round 4.
- The rotation hint indicates the next useful action but does not automatically solve the task.
- Feedback is descriptive and calm. An unsuccessful placement does not consume the piece or trigger punitive feedback.
- The opening and piece remain visible together; shape identity and edges are not conveyed by colour alone.

## 4. Learning distinction from LS-G02

- LS-G02 Shape Basket: recognise and match shape identity.
- LS-G11 Where Does It Fit?: align, orient and place a known shape into an opening.

PT-05 must not become another two-choice shape naming quiz. The child must perform a spatial fit action.

## 5. Acceptance checks

| ID | Check | Expected evidence |
|---|---|---|
| WF-01 | Direct circle, square and other simple matches | Correctly aligned pieces can be placed without a turn |
| WF-02 | Tap-only path | Complete the task using turn/place controls; no drag required |
| WF-03 | Orientation change | Triangle and rectangle can be turned in discrete steps and fitted |
| WF-04 | Forgiving interaction | No fine-motor precision or speed required; invalid action is recoverable |
| WF-05 | Distinct learning action | Screen asks for fit/orientation, not shape naming/classification |
| WF-06 | Transfer | Shape remains recognisable when orientation changes |
| WF-07 | Feedback | Hint supports the next action without revealing/auto-completing the answer |
| WF-08 | Language and direction | EN/LTR and MSA/RTL preserve task meaning; the spatial board is not mirrored automatically |
| WF-09 | Responsive layout | Piece, opening and controls remain visible and tappable on a narrow phone viewport |
| WF-10 | Interruption/recovery | No active placement is silently lost or completed by an interruption (runtime verification remains future work) |

## 6. Risks and controls

- **Rotation ambiguity:** avoid a rotation round for a shape whose symmetry makes the change visually meaningless. The circle is direct-fit only; square remains direct-fit in this slice.
- **False success:** only accept the correct shape in the correct orientation. Do not accept by colour or by proximity alone.
- **Overhelping:** hint shows an outline/turn cue, not the complete answer.
- **Motor demand:** large controls, tap-to-turn and tap-to-place; no drag-only path.
- **Language dependency:** child can understand through demonstration and visuals even without reading or speech.
- **Screen resizing:** maintain shape proportions and piece/opening relationship; do not distort geometry.
- **Accessibility:** redundant outline/edge cues, muted mode not applicable to core task, reduced-motion preference respected.

## 7. Explicit exclusions

No score, timer, streak, ranking, lives, punitive sound, forced retry, analytics, child voice capture, persistent child data, network calls, final artwork, final audio, runtime/Firebase changes, catalogue changes or production release work. No geometry curriculum claims beyond simple fit and orientation.

## 8. Readiness decision

**Desk decision: READY for PT-05 low-fidelity clickable prototype.**

The objectives and mechanics are sufficiently bounded for a small interaction slice. The prototype is a design instrument only. Source-level checks can establish deterministic interaction behaviour, but visual rendering, Arabic shaping on physical devices, child comprehension and caregiver usability remain unverified and must not be claimed as passed.
