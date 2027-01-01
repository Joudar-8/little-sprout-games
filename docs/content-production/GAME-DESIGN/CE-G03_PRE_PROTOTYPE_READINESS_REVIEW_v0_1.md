# CE-G03 Measure With Footprints — Pre-Prototype Readiness Review (v0.1)

**Date:** 2027-01-01  
**Branch:** `content-production-ce-u01-v0-1`  
**Prototype sequence:** PT-02, after CE-G05 review  
**Review type:** Desk consistency and interaction-risk review; no clickable prototype created.

## Documents checked

- `CE-G03_MEASURE_WITH_FOOTPRINTS_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md`
- `three_game_interaction_specifications_v0_1.md`, section 3
- `CURIOUS_EXPLORER_10_GAME_PRODUCTION_HANDOFF_v0_1.md`
- `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md`
- Approved 15-slice prototype plan and 30-game coverage matrix

## 1. Consistency result

The reviewed sources agree on the first-prototype sequence and learning boundary:

- Round A: 3-unit path, then 5-unit path, then compare.
- Round B: two distinct 4-unit paths, then compare.
- The wider 6-unit path remains outside this first prototype.
- One equal informal unit is repeated end-to-end.
- Gaps and overlaps are part of normal placement feedback; the separate deliberately flawed repair round remains deferred.
- Five identical reusable tiles are sufficient; no fixed empty slots, automatic stretching, mandatory dragging, ruler or centimetres.
- Comparison rows use the same unit size and align at their start markers.
- The child is not required to read numerals, count aloud or explain verbally.

**Result:** No catalogue, learning-objective or dataset mismatch was found across the reviewed sources.

## 2. Prototype interaction decisions to preserve

### A. Child-controlled placement

The prototype must make the child's tap determine the intended placement position. It must not quietly relocate a tile into the next predetermined slot.

- Select one tile from the tray.
- Tap the intended position on the active path.
- Accept a placement only when it is adjacent to the existing row and remains within the path.
- A gap, overlap or out-of-path placement must be shown at the attempted position and explained visually.
- The child can choose again or undo the most recent valid placement.
- Do not display ghost slots, slot outlines or a row of empty tile placeholders.

The exact touch tolerance can be calibrated during interaction testing, but it must not turn continuous placement into hidden slot matching.

### B. Unit integrity

- All five tray tiles are identical.
- A tile never changes width or height to fit a path.
- All four paths use the same tile scale.
- Path length is authored as exact whole-number multiples of the tile unit.
- The completed reference row remains at the same scale during the next measurement and comparison.
- Tiles return to the tray between paths; a completed reference row is a visual record, not a second set of draggable tiles.

### C. Comparison interaction

- For 3 vs 5, keep both completed rows visible, aligned at the start; let the child identify the row with more footprints. Do not make the child compare numerals alone.
- For 4 vs 4, keep both rows visible at the same scale and support the observation that both use the same number. Do not introduce a false difference through perspective, decoration or path shape.
- The reveal points to the visible units and endpoints; it does not rely on a celebratory animation or a number-only explanation.

### D. Small-screen layout

The active path, tray and undo control must remain usable together on a small phone. During comparison, both rows must remain visible at the same scale. Reduce decorative content before shrinking or independently scaling either measurement row.

## 3. Risk register

| Risk | Why it matters | Prototype treatment |
|---|---|---|
| Tap placement becomes hidden slot matching | Undermines informal measurement and child agency | Use continuous child-selected positions; no visible or invisible pre-authored slots |
| Auto-snap hides gaps or overlaps | Teaches incorrect placement as acceptable | Accept only adjacent placements; show the attempted defect and allow retry/undo |
| Path art distorts unit scale | Makes comparison visually misleading | Data-control path lengths; preserve identical tile dimensions and scale |
| Reference row is too small on phone | Child cannot compare measured units | Use a compact but legible reference; simplify decoration, not measurement scale |
| 4/4 pair looks different because of art | Can imply a false measurement difference | Distinct scenery may vary, but path length and tile geometry remain exact |
| Four paths create excessive repetition | Could fatigue the 4–5 age group | Keep each placement simple, prompts short and stopping points safe; assess actual duration in device/formative review, not by adding timers |

## 4. Prototype acceptance checks

- [ ] Child-selected placement is not constrained to visible fixed slots.
- [ ] Invalid placements remain at the attempted location for clear gap/overlap/out-of-path feedback; no silent relocation.
- [ ] Undo reverses only the last valid placement on the active path.
- [ ] Five identical tiles complete the 5-unit path without resizing.
- [ ] Path A/B/C/D lengths are exactly 3/5/4/4 units.
- [ ] Completed reference rows remain aligned and at the same tile scale.
- [ ] The 3/5 comparison identifies the row with more units through visible evidence.
- [ ] The 4/4 comparison supports “same number” through visible evidence.
- [ ] No numeral-reading, spoken-counting or verbal-explanation prerequisite is introduced.
- [ ] RTL preserves start-to-finish measurement meaning.
- [ ] Small-phone layout keeps the active path and controls usable.
- [ ] No timer, score, speed pressure or punitive feedback is introduced.

## 5. Gate

CE-G03 is internally consistent and suitable for the next low-fidelity prototype slice, subject to the approved sequence. **Do not begin PT-02 until the product owner has reviewed the CE-G05 slice and its corrections.** This note is desk-review evidence only; it is not a clickable prototype, child-testing result, production design approval or runtime implementation authorisation.
