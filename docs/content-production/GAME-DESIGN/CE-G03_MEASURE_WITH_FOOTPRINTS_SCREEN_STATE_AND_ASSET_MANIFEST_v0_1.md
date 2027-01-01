# CE-G03 Measure With Footprints — Screen-State and Asset Manifest (v0.2)

**Branch:** `content-production-ce-u01-v0_1`  
**Status:** E1 screen-design specification, reconciled to the bilingual master content package and Curious Explorer handoff. Not a clickable prototype, artwork approval, implementation ticket or release asset package.  
**Launch identity:** CE-G03 Measure With Footprints (Curious Explorer, ages 4–5).  
**Working design name:** The Measuring Garden.  
**Traceability:** Earlier prototype notes used CE-C01; this is a historical prototype label, not a launch game ID.  
**Owner decision:** PO-03 approved The Measuring Garden as a working prototype direction for CE-G03 on 2027-01-01. Specialist review of all subject areas is owner-confirmed as completed.

## 1. Purpose and learning boundary

**Primary learning objective:** Measure a straight path by iterating identical informal units from start to finish, without gaps or overlaps, then compare paths measured with the same unit.

**Secondary opportunity:** Notice that a longer path needs more equal units and equal paths need the same number of equal units.

**Age and pedagogy:** The child learns through a short demonstration, hands-on placement, observation and comparison. The interface must not turn measurement into filling pre-drawn slots, guessing a numeral or completing a speed task. Spoken counting and independent reading are not prerequisites.

**Core model:**
- Each footprint tile represents one equal informal unit.
- Tiles are placed end-to-end from the start marker to the finish marker.
- The row must contain no gaps and no overlaps.
- The same tile dimensions are used for every path in both comparison rounds.
- Path length must match the authored whole-number unit count exactly.

**Reconciled first-prototype dataset:**

| Round | Path | Length | Learning purpose |
|---|---|---:|---|
| A | Garden path A | 3 units | First measured path |
| A | Garden path B | 5 units | Compare unequal lengths; identify the path using more footprints |
| B | Garden path C | 4 units | First measured path in equal comparison |
| B | Garden path D | 4 units | Compare equal lengths; notice equal counts |

The master content package and Curious Explorer handoff list a wider path bank of 3, 4, 5 and 6 units, with comparison pairs 3 versus 5 and 4 versus 4. The first prototype uses the four path instances in the table above. The 6-unit path remains in the wider content bank and is not required in the first prototype. The second 4-unit path is a distinct path instance with the same measured length, not a duplicate screen or an inferred result.

**Out of scope for the first prototype:** Centimetres, rulers, fractions, mixed-unit conversion, curved paths, timed tasks, speed scoring, automatic stretching, fixed empty slots, mandatory dragging, a deliberately flawed repair round and the table/bridge transfer illustration.

## 2. Screen-state inventory

| State | Purpose | Required visible content | Child action | Exit condition |
|---|---|---|---|---|
| MG-S01 — Meet the unit | Establish the path, start/end and measuring unit | One short path, clear start/finish markers, one footprint tile | Watch the model; select and place a tile | Child can begin the first path |
| MG-S02 — Measure path A | Build a 3-unit row | Path A, tile tray, visible growing row | Select a tile, then tap the intended next position | Three units reach the endpoint |
| MG-S03 — See path A | Make the first measurement visible | Completed 3-unit row and count revealed after placement | Inspect, replay or continue | Continue when ready |
| MG-S04 — Measure path B | Build a 5-unit row with the same unit | Path B and compact Path A reference; identical tile scale | Measure Path B | Five units reach the endpoint |
| MG-S05 — Compare 3 and 5 | Compare unequal measured lengths | Both rows aligned at their start markers | Identify which path used more footprints | Explanation reveal completes |
| MG-S06 — Measure path C | Start the equal-length comparison | Path C, same tile tray and unit size | Measure four units | Four units reach the endpoint |
| MG-S07 — Measure path D | Complete the equal-length pair | Path D and compact Path C reference | Measure four units | Four units reach the endpoint |
| MG-S08 — Compare 4 and 4 | Notice equal measurement | Both 4-unit rows aligned at their start markers | Identify whether one path used more or both used the same number | Explanation reveal completes |
| MG-S09 — Finish | Provide a natural stopping point | Two comparison summaries with footprint rows | Finish for now | Exit safely |

**First-prototype core:** MG-S01 to MG-S09 in the sequence above. The deliberately flawed repair round and transfer illustration are deferred. Gap/overlap feedback remains part of normal placement and is not deferred.

## 3. Interaction and state rules

### MG-S01 — Meet the unit
- Show one straight path with clear semantic start and finish markers.
- Demonstrate one tile placed exactly at the start.
- Explain through the reviewed prompt that the same footprint is repeated along the path.
- Do not show the total number of tiles before the child has measured.
- Use the child-facing terms selected by the reviewed EN/MSA content; do not introduce competing terms.

### MG-S02, MG-S04, MG-S06 and MG-S07 — Measure each path
- Preferred input: tap a tile in the tray, then tap the intended next position along the path.
- The child chooses the placement position. If the chosen position is valid and adjacent to the current row, the tile aligns to that edge.
- Do not silently move a tile to a different position when the child's tap would create a gap, overlap or out-of-path placement. Show the specific relationship and allow the child to choose again or undo.
- Tiles are identical in size and shape across all four paths.
- Do not render fixed empty slots that turn measurement into slot matching.
- The tray contains five identical reusable tiles, sufficient for the longest first-prototype path. Tiles used on a completed path are returned to the tray before the next path begins; the completed row remains visible as a reference where specified.
- Do not automatically place tiles or count an unplaced tile.
- Provide undo-last-placement. Undo affects only the most recent placement in the active path.
- A path is complete only when the row reaches the finish marker with the exact authored number of units and no gaps or overlaps.

### MG-S03 — See path A
- Reveal the count only after the child has completed the 3-unit row.
- Show the three equal units clearly; the numeral supports the visual evidence but does not replace it.
- Keep the completed row available as a compact reference during the next path.

### MG-S05 — Compare 3 and 5
- Use the reviewed comparison prompt for which path used more footprints.
- The supported answer is Path B (5 units). Explain by aligning the rows at the same start point and making the additional two units visible.
- Do not offer “same” as a plausible response in this unequal comparison. If a neutral “not sure” response exists in the reviewed content, it proceeds to the explanation without penalty.
- Do not make the child compare numerals alone; both rows remain visible.

### MG-S08 — Compare 4 and 4
- Ask whether one path used more footprints or whether both used the same number.
- The supported observation is that both paths use four equal units.
- Align both rows at the same start point and show the equal endpoints.
- Explain that equal counts arise because the paths are the same measured length using the same unit; do not imply that different unit sizes would be comparable.

### MG-S09 — Finish
- Recap that the same footprint unit was repeated to measure each path.
- Reinforce both observations: the 5-unit path used more footprints than the 3-unit path; the two 4-unit paths used the same number.
- Offer “Finish for now”. Do not pressure the child to replay or continue.

## 4. Asset manifest

| Asset ID | Asset | Required variants/states | Production requirements |
|---|---|---|---|
| CE03-ENV-01 | Garden/path environment | Intro, four path instances, comparisons, finish | Quiet background; path is the visual focus |
| CE03-PTH-01 | Path A | 3-unit length | Exact length; visible start and finish |
| CE03-PTH-02 | Path B | 5-unit length | Exact length; same unit scale as Path A |
| CE03-PTH-03 | Path C | 4-unit length | Exact length; same unit scale as all other paths |
| CE03-PTH-04 | Path D | 4-unit length | Distinct path appearance; same measured length and unit scale as Path C |
| CE03-PTH-05 | 6-unit path | Wider content bank; not in first prototype | Preserve source data; do not substitute for the 4-unit equal pair |
| CE03-MRK-01 | Start and finish markers | Start/end states | Distinct without relying on colour alone |
| CE03-TIL-01 | Measuring tile | Tray, selected, placed, selected-for-undo states | Five identical reusable tiles; no stretching |
| CE03-ROW-01 | Measurement row | Empty, partial, complete, gap, overlap | Show adjacency and defects clearly |
| CE03-FDB-01 | Placement feedback cues | Valid placement, gap, overlap, undo | Calm, non-punitive and visually specific |
| CE03-CMP-01 | Comparison panel | Unequal 3/5 and equal 4/4 | Show both rows aligned at start markers |
| CE03-UI-01 | Controls | Select, place, undo, replay, continue, finish | Large touch targets and stable placement |
| CE03-UI-02 | Caregiver exit control | Persistent protected placement | Separate from child response area |
| CE03-AUD-01 | Narration and prompts | EN-US, EN-GB and MSA as applicable | Native-speaker recording after script lock; replayable |
| CE03-ACC-01 | Non-colour cues | Markers, outlines, row boundaries | Preserve comprehension in grayscale and for colour-vision differences |

**Asset rule:** Tile dimensions and path lengths are data-controlled. Do not use image scaling or decorative perspective to make a wrong count appear correct.

## 5. Responsive layout, accessibility and localization

- Design for small Android phone widths first. The active path must remain fully visible while the child places units.
- During comparison, both rows must remain visible at the same scale. If necessary, reduce decoration and use a compact reference layout; never shrink one row independently or distort unit dimensions.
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
| Tile selected | Active measure state | Tile selected | Show selection clearly; prevent duplicate selection |
| Valid placement | Tile selected | Active measure state | Place exactly one equal unit at the child-selected valid edge |
| Gap/overlap/out-of-path tap | Tile selected | Placement feedback | Explain the visible relationship; do not silently relocate the tile |
| Undo | In-progress row | Previous valid row | Reverse only the last placement |
| Path completed | Active measure state | Corresponding see/next-path state | Verify exact endpoint alignment and authored unit count |
| Unequal comparison selected | MG-S05 | Explanation reveal | Explain 3 versus 5 from aligned rows |
| Equal comparison selected | MG-S08 | Explanation reveal | Explain 4 versus 4 from aligned rows |
| App interrupted | Any active state | Paused | Resume at last safe boundary; no hidden row mutation |
| Asset/layout failure | Active state | Recoverable fallback | Do not show a false measurement or comparison |

## 7. Design-review acceptance checklist

- [ ] First-prototype sequence is 3 vs 5, then 4 vs 4, matching the bilingual master package and Curious Explorer handoff.
- [ ] The 6-unit path remains in the wider content bank and is not substituted into the first-prototype sequence.
- [ ] Every tile has identical dimensions across all four first-prototype paths.
- [ ] The child creates end-to-end rows rather than filling fixed slots.
- [ ] Gaps, overlaps and out-of-path placements are visible and recoverable without silent correction.
- [ ] Five reusable tiles are sufficient for the 5-unit path and are returned between paths.
- [ ] The 3/5 comparison offers the meaningful unequal-length judgement; the 4/4 comparison supports “same”.
- [ ] Both paths in each comparison use the same tile size and align at their start markers.
- [ ] No auto-stretching, hidden correction or misleading perspective is used.
- [ ] Tap-based placement works on small screens.
- [ ] RTL/LTR preserves start/end meaning and measurement logic.
- [ ] Audio-muted and reduced-motion use do not block the task.
- [ ] No timer, speed score, forced speech or reading requirement exists.
- [ ] The deliberately flawed repair round and transfer illustration remain outside the first prototype.

## 8. Review boundary and next step

This is a screen-state and asset-list specification, reconciled to the existing bilingual master package and Curious Explorer handoff. It is not a visual design, clickable prototype or implementation. The next design step is to review this reconciled version for internal consistency and then, subject to separate product-owner authorisation, prepare a low-fidelity clickable prototype. No runtime catalogue, game ID, database, Firebase, artwork, recording or release changes are authorised here.
