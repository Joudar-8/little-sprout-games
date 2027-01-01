# CE-G03 Measure With Footprints — Content-to-Screen Reconciliation Note (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Purpose:** Resolve a source-of-truth discrepancy discovered while preparing CE-G03 for a future clickable prototype.  
**Status:** Internal reconciliation note; no learning content or game behaviour is changed by this note.  
**Owner decision already recorded:** PO-03 approved The Measuring Garden as the working prototype direction for CE-G03. That decision does not, by itself, establish approval of a revised measurement dataset.

## 1. Finding

The current screen-state specification and the approved bilingual master content package do not describe the same first measurement dataset.

| Source | Dataset / sequence |
|---|---|
| Bilingual master package v0.2 | Path lengths 3, 4, 5 and 6; comparison pairs 3 vs 5, then 4 vs 4 |
| Curious Explorer production handoff | Same content bank: 3, 4, 5 and 6; comparison pairs 3 vs 5 and 4 vs 4 |
| Current CE-G03 screen-state specification | Path A = 4 units; Path B = 6 units; Path C = 5 units, with C deferred |

The current screen-state specification therefore does not faithfully represent the comparison sequence in the master package and production handoff. This is a content-to-screen traceability issue, not a subject-review gap.

## 2. Why it matters

- The first prototype could test a different learning sequence from the one already documented in the bilingual content package.
- The current screen specification describes an unequal 4-versus-6 comparison, while the master package includes both a non-equal comparison (3 vs 5) and an equal comparison (4 vs 4).
- The “same” comparison response is not meaningful in a 4-versus-6-only round, but it is meaningful in the 4-versus-4 round.
- Changing path lengths affects path artwork, number of units, tile-tray capacity, responsive layout and acceptance tests.
- A prototype built from the wrong dataset could produce misleading evidence about the approved game.

## 3. Recommended reconciliation

**Recommended default: align the screen specification to the existing master content bank and handoff, rather than silently changing the content package.**

Proposed first-prototype sequence:

1. **Round A — 3 vs 5:** Child measures two paths using the same footprint unit, then identifies which path used more footprints.
2. **Round B — 4 vs 4:** Child measures two equal paths using the same footprint unit, then notices that both use the same number of footprints.
3. Keep the optional transfer to a table/bridge illustration out of the first prototype unless the prototype scope explicitly includes it.
4. Use the same unit dimensions for both paths within each comparison pair.
5. The tile tray should contain enough identical units for the longest path in the active round. The interface must not pre-fill fixed slots or silently auto-correct a child's placement.
6. Keep the comparison choices context-sensitive: “more” for the unequal pair; “same” for the equal pair. Do not present an impossible answer as a trick.

This preserves the existing learning content and makes the equality concept observable without adding a new game objective.

## 4. Alternative requiring explicit owner confirmation

The current 4-versus-6 dataset may be retained only if the product owner confirms that the master content package and production handoff are intentionally outdated and that the revised dataset has already been reviewed and accepted for CE-G03.

If that is the intended direction, update the bilingual master package, handoff and relevant acceptance tests together. Do not leave competing datasets in separate source documents.

## 5. Placement interaction recommendation

The current documents contain a second ambiguity: the handoff says to snap footprints to the next valid position, while the screen specification says the child chooses a placement region and snapping must not hide the child's decision.

Recommended tap-first behaviour:

- The child selects a footprint from the tray.
- The child taps the intended next position along the path.
- If the position is adjacent to the current row and within the path boundary, the footprint aligns to that edge.
- If the tap would create a gap, overlap or out-of-path placement, show the relevant visible relationship and return the footprint to the tray or allow one-step undo. Do not silently place it in a different position.
- During the deliberate repair round, the child may select an already placed footprint and tap a new position; preserve all other footprints.
- Do not use pre-drawn empty footprint slots.

This keeps the child's placement decision while allowing alignment assistance.

## 6. Repair round scope

The current screen specification includes MG-S06 in the first-prototype core but also says its inclusion depends on sequence testing. The interaction specification gives the repair round its own screen and purpose.

Recommended first-prototype scope: **defer the repair round from the first prototype**. First validate the core measurement loop and comparison using the approved 3-vs-5 and 4-vs-4 pairs. Add the repair round as a separate optional extension only if the core task is understood and the extra round does not make the session too long.

This does not remove gap/overlap feedback from ordinary placement. It only defers the deliberately pre-constructed flawed-row challenge.

## 7. Changes required after owner confirmation

If the recommended default is accepted, revise these controlled documents together:

- `CE-G03_MEASURE_WITH_FOOTPRINTS_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md`
- `MONTISPROUT_THREE_SCREEN_SPECIFICATIONS_DESIGN_REVIEW_v0_1.md`
- Any prototype test cases that use the current 4/6/5 dataset.

The bilingual master package and Curious Explorer handoff should remain unchanged.

## 8. Review boundary

This note does not alter the approved learning content, catalogue, age band, game ID, runtime, database or implementation. It records a traceability discrepancy and a recommended resolution for the product owner. No prototype is authorised by this note.
