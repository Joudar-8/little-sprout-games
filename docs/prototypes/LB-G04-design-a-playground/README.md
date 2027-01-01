# LB-G04 — Design a Playground (PT-03)

**Level:** Little Builder, ages 5–6  
**Prototype slot:** PT-03 / interaction family F18  
**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Low-fidelity clickable prototype for product-owner review. Not a production implementation or release candidate.

## Learning fit

The primary objective is to plan a simple playground layout under two meaningful constraints and revise the plan when a requirement is not met. The secondary opportunity is spatial language and iterative design. The task asks the child to coordinate a route and a placement rule, inspect evidence, and revise one object. Complexity comes from reasoning and planning, not speed, reading load or fine motor precision.

The age target remains 5–6. This is a design guide, not a mastery gate or developmental assessment. The prototype preserves the reviewed learning objective and does not request another specialist review.

## Included interaction

1. Welcome and orientation to the top-down plan.
2. Exactly two constraints:
   - A continuous path connects the entrance to an edge of the Noisy Play Area.
   - The complete two-cell bench footprint is inside the Quiet Area and does not overlap the Noisy Play Area.
3. A short demonstration distinguishes shared-edge connection from diagonal-only contact.
4. Tap-select then tap-place is the required interaction. Dragging is not required.
5. Eight reusable identical path pieces and one bench can be placed.
6. The child can select and move placed objects, undo the latest action, and reset the active plan after confirmation.
7. Each constraint is checked independently. The plan remains visible during review.
8. Finish is available even when a requirement is not met; the child is not trapped in a forced retry.

## Board and evaluator model

- Seven columns by five rows; logical cell membership is separate from the illustration.
- Entrance connector: cell (0,2).
- Quiet Area: columns 0–3, rows 3–4.
- Noisy Play Area: columns 5–6, rows 1–3.
- Path pieces connect by orthogonal shared edges only. Diagonal corner contact is disconnected.
- A connected route must start from the entrance connector and reach a path cell sharing an edge with the Noisy Play Area.
- The bench occupies two adjacent horizontal cells. Its full footprint must be inside Quiet Area and must not overlap Noisy Play Area.
- Multiple bent routes are accepted by rule evaluation; the prototype does not match against one expected picture.
- No shortest-route scoring, aesthetic score, timer, safety rating or accessibility certification.

## Language and accessibility

- English and Modern Standard Arabic interface copy are included.
- Arabic interface direction is RTL; the top-down board coordinates and spatial relationships are not mirrored.
- The board uses patterns/outlines as well as region colours.
- Tap placement is primary; no microphone, child data, network, external asset or persistent storage is used.
- Reduced-motion preference is respected.

## Review boundaries

This prototype does not establish:
- Browser visual verification or physical-phone layout/rendering.
- Arabic font shaping, full device punctuation/line-wrap or recorded pronunciation quality.
- Child/caregiver formative usability or learning effectiveness.
- Final artwork, audio, production runtime, persistence, release readiness or merge approval.

Review the interaction on the intended phone viewport before authorising PT-04. Any visual or interaction issue should be corrected on this content branch first.
