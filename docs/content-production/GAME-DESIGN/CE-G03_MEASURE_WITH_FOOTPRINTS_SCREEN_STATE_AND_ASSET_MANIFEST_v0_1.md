# CE-G03 Measure With Footprints — Screen-State and Asset Manifest (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E1 screen-design specification for review; not a clickable prototype, artwork approval, implementation ticket or release asset package.  
**Launch identity:** CE-G03 Measure With Footprints (Curious Explorer, ages 4–5).  
**Working design name:** The Measuring Garden.  
**Traceability:** Earlier prototype notes used CE-C01; this is a historical prototype label, not a launch game ID.  
**Owner decision:** PO-03 approved The Measuring Garden as a working prototype direction for CE-G03 on 2027-01-01. Specialist review of all subject areas is owner-confirmed as completed.

## 1. Purpose and learning boundary

**Primary learning objective:** Measure a straight path by iterating identical informal units from start to finish, without gaps or overlaps, then compare two paths measured with the same unit.

**Core model:**
- Each tile is one equal informal unit.
- Tiles are placed end-to-end from the start marker to the finish marker.
- The row must contain no gaps and no overlaps.
- The same tile size must be used for both paths in a fair comparison.
- Path length must match the authored whole-number unit count exactly.

**Initial authored data:**
- Path A: 4 tile lengths.
- Path B: 6 tile lengths.
- Path C: 5 tile lengths (not used in the first prototype).
- Any equal-length comparison must use a separately authored equal dataset; never silently change Path C.

**Out of scope for the first prototype:** Centimetres, rulers, fractions, mixed-unit conversion, curved paths, timed tasks, speed scoring, automatic stretching, fixed empty slots and mandatory dragging.

## 2. Screen-state inventory

| State | Purpose | Required visible content | Child action | Exit condition |
|---|---|---|---|---|
| MG-S01 — Meet the path | Establish path, start, finish and measuring unit | One straight path, start/finish markers, one tile outside the path | Select tile, place first unit, or replay prompt | First demonstration is understood |
| MG-S02 — Continue the row | Practise repeating the same unit | Same path, tile tray, visible growing row | Tap tile, then tap next valid placement region | Row reaches endpoint |
| MG-S03 — Path measured | Make measurement visible | Completed row from start to finish; markers remain visible | Inspect, replay or continue | Child continues when ready |
| MG-S04 — Measure the second path | Prepare a fair comparison | Path A reference row and Path B; same tile size | Measure Path B using the same unit | Both rows are complete |
| MG-S05 — Compare paths | Compare counts using equal units | Both rows aligned at their start markers | Choose A or B as using more/fewer/same tiles | Choice receives explanatory reveal |
| MG-S06 — Repair the row | Notice a measurement flaw | One row with exactly one visible gap or one overlap | Select and reposition the affected tile; undo available | Row becomes end-to-end |
| MG-S07 — Finish | Provide a natural stopping point | Two measured paths and a short recap | Finish for now or try another path | Exit safely or restart |

**First-prototype core:** MG-S01 to MG-S06, with the repair round after the first comparison if sequence testing supports it. MG-S07 is the natural stopping screen. The optional unit-size consistency challenge is deferred.

## 3. Interaction and state rules

### MG-S01 — Meet the path
- Show one straight path with clear semantic start and finish markers.
- Demonstrate one tile placed exactly at the start.
- Do not show the total number of tiles or a numeral label before the child has measured.
- Use the child-facing term selected by the reviewed EN/MSA content; do not introduce multiple competing terms.

### MG-S02 — Continue the row
- Preferred input: tap a tile, then tap the next valid placement region.
- Drag-and-snap may be explored later, but is not mandatory.
- Tiles are identical in size within a round.
- Do not render fixed empty slots that turn measurement into slot matching.
- Snap assistance may guide the chosen tile to an edge, but must not hide the child's placement decision.
- Provide undo-last-tile.

### MG-S03 — Path measured
- Show the complete row from start to finish.
- Do not require reading a numeral or speaking a count.
- Keep the whole row visible for inspection.

### MG-S04 — Measure the second path
- Keep Path A visible as a compact reference.
- Use exactly the same tile size for Path B.
- Path B is authored as 6 units; do not stretch tiles to fit.
- Both rows must align at their start markers before comparison.

### MG-S05 — Compare paths
- Ask which path used more, fewer or the same number of the same tiles.
- Accept only answers supported by the actual measured unit counts.
- Explain the comparison by pointing to the rows, not by relying on numerals alone.
- No speed, score or punitive feedback.

### MG-S06 — Repair the row
- Present one defect at a time: either one gap or one overlap.
- Do not combine a gap and overlap in the same initial repair task.
- Make the uncovered or overlapped region visible without a harsh error cue.
- Let the child reposition the affected tile and undo if needed.

### MG-S07 — Finish
- Recap: the same tiles were used to measure and compare the paths.
- Offer “Finish for now” and “Try another path”.
- No badges, coins, streaks or pressure to continue.

## 4. Asset manifest

| Asset ID | Asset | Required variants/states | Production requirements |
|---|---|---|---|
| CE03-ENV-01 | Garden/path environment | Meet path, second path, comparison, finish | Quiet background; path is the visual focus |
| CE03-PTH-01 | Path A | 4-unit length | Exact length; visible start and finish |
| CE03-PTH-02 | Path B | 6-unit length | Exact length; same unit scale as Path A |
| CE03-PTH-03 | Path C | 5-unit length; deferred | Preserve authored data; do not use for equal-length comparison |
| CE03-MRK-01 | Start and finish markers | Start/end states | Distinct without relying on colour alone |
| CE03-TIL-01 | Measuring tile | Tray, selected, placed, selected-for-move states | One consistent unit size within each round; no stretching |
| CE03-ROW-01 | Measurement row | Empty, partial, complete, gap, overlap | Show adjacency and defects clearly |
| CE03-FDB-01 | Placement feedback cues | Valid placement, gap, overlap, undo | Calm, non-punitive and visually specific |
| CE03-CMP-01 | Comparison panel | More, fewer, same | Show both rows aligned at start markers |
| CE03-UI-01 | Controls | Select, place, undo, replay, continue, finish | Large touch targets and stable placement |
| CE03-UI-02 | Caregiver exit control | Persistent protected placement | Separate from child response area |
| CE03-AUD-01 | Narration and prompts | EN-US, EN-GB and MSA as applicable | Native-speaker recording after script lock; replayable |
| CE03-ACC-01 | Non-colour cues | Markers, outlines, row boundaries | Preserve comprehension in grayscale and for colour-vision differences |

**Asset rule:** Tile dimensions and path lengths are data-controlled. Do not use image scaling or decorative perspective to make a wrong count appear correct.

## 5. Accessibility and localization

- Design for small Android phone widths first; keep the complete active path visible.
- Tap-based selection and placement must work without dragging.
- Large touch targets, generous spacing and visible selected states are required.
- Do not distinguish start, finish, correct placement or defects by colour alone.
- EN-US, EN-GB and MSA wording must use consistent, child-friendly measurement terms.
- Arabic layout must be RTL while preserving the semantic start-to-finish sequence; do not reverse the measurement logic just to mirror the art.
- Do not require reading numerals, spoken counting or a verbal explanation.
- Audio is replayable and optional; the visual task remains understandable when muted.
- Interruptions must restore the last safe completed placement or screen boundary without changing the authored unit count.

## 6. State transitions and recovery

| Event | From | To | Required safeguard |
|---|---|---|---|
| Tile selected | MG-S02 | Tile selected | Show selection clearly; prevent duplicate selection |
| Valid placement | Tile selected | MG-S02 | Place exactly one equal unit at the chosen valid edge |
| Gap/overlap detected | MG-S02 | Placement feedback | Show the specific defect and allow repair |
| Undo | In-progress row | Previous valid row | Remove or restore only the last affected tile |
| Path completed | MG-S02 | MG-S03 | Verify exact endpoint alignment and unit count |
| Second path completed | MG-S04 | MG-S05 | Verify same unit size in both rows |
| Comparison selected | MG-S05 | Comparison reveal | Evaluate from authored unit counts, not visual approximation |
| Repair completed | MG-S06 | MG-S07 | Verify no gap/overlap and preserve the child's action |
| App interrupted | Any active state | Paused | Resume at last safe boundary; no hidden row mutation |
| Asset/layout failure | Active state | Recoverable fallback | Do not show a false measurement or comparison |

## 7. Design-review acceptance checklist

- [ ] Path A and Path B match their exact authored unit counts.
- [ ] Every tile has identical dimensions within a round.
- [ ] The child creates an end-to-end row rather than filling fixed slots.
- [ ] Gaps and overlaps are visible, distinct and repairable.
- [ ] Both paths use the same tile size in the comparison.
- [ ] No auto-stretching, hidden correction or misleading perspective is used.
- [ ] Tap-based placement works on small screens.
- [ ] RTL/LTR preserves start/end meaning and measurement logic.
- [ ] Audio-muted and reduced-motion use do not block the task.
- [ ] No timer, speed score, forced speech or reading requirement exists.
- [ ] The optional unit-size consistency challenge remains out of the first prototype.

## 8. Review boundary and next step

This is a screen-state and asset-list specification, not a visual design, clickable prototype or implementation. Review it against the CE-G03 handoff, the specialist-reviewed content and the CE-G05 screen specification for consistency of quality and accessibility standards. Only after design review should a separate low-fidelity clickable prototype be prepared. No runtime catalogue, game ID, database, Firebase, artwork, recording or release changes are authorised here.
