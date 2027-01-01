# CE-G03 Measure With Footprints — Content-to-Screen Reconciliation Note (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Purpose:** Resolve a source-of-truth discrepancy discovered while preparing CE-G03 for a future clickable prototype.  
**Status:** RESOLVED — the CE-G03 screen-state specification has been updated to match the bilingual master package and Curious Explorer handoff. This note remains as the traceability record.  
**Owner decision already recorded:** PO-03 approved The Measuring Garden as the working prototype direction for CE-G03. That decision does not, by itself, establish approval of a revised measurement dataset.

## 1. Finding

The original v0.1 screen-state specification used Path A = 4 units, Path B = 6 units and a deferred Path C = 5 units. That conflicted with the controlled content sources:

| Source | Dataset / sequence |
|---|---|
| Bilingual master package v0.2 | Path lengths 3, 4, 5 and 6; comparison pairs 3 vs 5, then 4 vs 4 |
| Curious Explorer production handoff | Same content bank: 3, 4, 5 and 6; comparison pairs 3 vs 5 and 4 vs 4 |
| Original CE-G03 screen-state specification v0.1 | Path A = 4 units; Path B = 6 units; Path C = 5 units, with C deferred |

The discrepancy was in the screen specification, not in the master content package or production handoff. It was corrected in screen-state specification v0.2.

## 2. Why it matters

- The first prototype could test a different learning sequence from the one already documented in the bilingual content package.
- The current screen specification describes an unequal 4-versus-6 comparison, while the master package includes both a non-equal comparison (3 vs 5) and an equal comparison (4 vs 4).
- The “same” comparison response is not meaningful in a 4-versus-6-only round, but it is meaningful in the 4-versus-4 round.
- Changing path lengths affects path artwork, number of units, tile-tray capacity, responsive layout and acceptance tests.
- A prototype built from the wrong dataset could produce misleading evidence about the approved game.

## 3. Reconciliation applied

**Applied decision: align the screen specification to the existing master content bank and handoff. The bilingual master package and Curious Explorer handoff remain unchanged.**

First-prototype sequence now recorded in the screen-state specification:

1. **Round A — 3 vs 5:** Child measures two paths using the same footprint unit, then identifies which path used more footprints.
2. **Round B — 4 vs 4:** Child measures two equal paths using the same footprint unit, then notices that both use the same number of footprints.
3. Keep the optional transfer to a table/bridge illustration out of the first prototype unless the prototype scope explicitly includes it.
4. Use the same unit dimensions for both paths within each comparison pair.
5. The tile tray should contain enough identical units for the longest path in the active round. The interface must not pre-fill fixed slots or silently auto-correct a child's placement.
6. Keep the comparison choices context-sensitive: “more” for the unequal pair; “same” for the equal pair. Do not present an impossible answer as a trick.

This preserves the existing learning content and makes the equality concept observable without adding a new game objective.

## 4. Alternative not selected

The 4-versus-6-only screen dataset was not retained. The 6-unit path remains in the wider content bank but is outside the first-prototype sequence. No owner override is required because the screen specification has been aligned to the already documented content sequence.

## 5. Placement interaction recommendation

The original documents contained a second ambiguity: the handoff said to snap footprints to the next valid position, while the screen specification did not fully define how the child's placement choice would be preserved. The updated handoff and screen specification now use the same tap-first rule.

Tap-first behaviour now specified in both the handoff and screen-state document:

- The child selects a footprint from the tray.
- The child taps the intended next position along the path.
- If the position is adjacent to the current row and within the path boundary, the footprint aligns to that edge.
- If the tap would create a gap, overlap or out-of-path placement, show the relevant visible relationship and return the footprint to the tray or allow one-step undo. Do not silently place it in a different position.
- During the deliberate repair round, the child may select an already placed footprint and tap a new position; preserve all other footprints.
- Do not use pre-drawn empty footprint slots.

This keeps the child's placement decision while allowing alignment assistance.

## 6. Repair round scope

The current screen specification includes MG-S06 in the first-prototype core but also says its inclusion depends on sequence testing. The interaction specification gives the repair round its own screen and purpose.

Applied first-prototype scope: **defer the deliberate repair round from the first prototype**. First validate the core measurement loop and comparison using the approved 3-vs-5 and 4-vs-4 pairs. Add the repair round as a separate optional extension only if the core task is understood and the extra round does not make the session too long.

This does not remove gap/overlap feedback from ordinary placement. It only defers the deliberately pre-constructed flawed-row challenge.

## 7. Controlled documents updated

The following controlled screen/review documents have been updated to record the applied reconciliation:

- `CE-G03_MEASURE_WITH_FOOTPRINTS_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md`
- `MONTISPROUT_THREE_SCREEN_SPECIFICATIONS_DESIGN_REVIEW_v0_1.md`

The bilingual master package and Curious Explorer handoff remain unchanged. The screen specification now uses 3, 5, 4 and 4 units in the first-prototype sequence; the 6-unit path remains reserved in the wider content bank.

## 8. Review boundary

This note does not alter the approved learning content, catalogue, age band, game ID, runtime, database or implementation. It records the original traceability discrepancy and its resolution. No prototype is authorised by this note.
