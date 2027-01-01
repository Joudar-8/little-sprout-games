# CE-G03 Measure With Footprints — Clickable Prototype 0.1

**Prototype:** PT-02  
**Game:** CE-G03 Measure With Footprints (Curious Explorer, ages 4–5)  
**Direction:** The Measuring Garden  
**Status:** First low-fidelity clickable slice prepared; source-level checks completed. Visual, device and child/caregiver review remain outstanding.

## Open the prototype

Open [index.html](index.html) in a modern desktop or mobile browser. It is a standalone HTML file with no build step, external library, network request, account, analytics or persistent storage.

## What this slice covers

- A short demonstration of repeating one equal footprint unit.
- Four measured paths in the approved order: 3 units, 5 units, 4 units and 4 units.
- Five identical reusable footprint tiles; no resizing or automatic stretching.
- Tap a tray tile, then tap the intended starting edge on the path.
- Continuous path tap positions rather than visible empty slots.
- Gap, overlap, out-of-path and incorrect-start feedback at the attempted position.
- Undo of the last valid placement on the active path.
- Completed reference rows for the 3/5 and 4/4 comparisons, kept at the same scale.
- English and Modern Standard Arabic interface copy; the Arabic interface is RTL while the start-to-finish measurement direction remains explicit.
- No timer, score, speed pressure, forced speech, reading prerequisite or punitive feedback.
- Static presentation with no required animation; the operating system's reduced-motion preference is respected by the CSS.

## Interaction notes

The child chooses a tile and taps the intended position for its leading edge. A valid placement is accepted only when it is adjacent to the existing row and within the authored path. The prototype does not display or use a row of fixed empty slots. An invalid tap leaves a temporary footprint marker at the attempted position so the gap, overlap or boundary issue can be noticed; the child can clear the marker and try again. Invalid placements do not consume a tile.

Five reusable tiles are sufficient for the longest first-prototype path. Tiles are returned to the tray when the next path begins; completed reference rows remain visible where required.

## Boundaries

This is a low-fidelity interaction prototype, not final visual design, approved artwork, final audio or production code. It does not include caregiver-gate integration, app lifecycle recovery, profile state, data persistence, analytics or device-specific accessibility certification.

The path geometry is deliberately simplified and must receive visual review before production art. The tap tolerance is a prototype parameter and should be calibrated during physical-device interaction review without turning placement into hidden slot matching.

## Review checklist

- [ ] The child understands the demonstration before measuring.
- [ ] Tile selection and path placement are clear without spoken or written instructions.
- [ ] The child-selected tap position remains meaningful; no hidden slot matching or silent relocation occurs.
- [ ] Gaps, overlaps and out-of-path attempts are visible and recoverable.
- [ ] Undo reverses only the last valid placement.
- [ ] Five identical tiles complete the 5-unit path without resizing.
- [ ] Reference rows and comparison rows use identical tile scale and aligned start points.
- [ ] The 3/5 comparison supports “Path B used more”; the 4/4 comparison supports “same number”.
- [ ] Small-phone layout keeps the active path, tray and undo usable.
- [ ] Arabic wording, shaping, RTL layout and start/end meaning are checked on a physical phone.
- [ ] Caregiver/child formative review is conducted separately.

## Approval boundary

The product owner reviewed CE-G05 and authorised progression to PT-02 on 2027-01-01. This authorises preparation and review of this low-fidelity CE-G03 prototype only. It does not authorise production artwork, final audio, runtime implementation, catalogue/database or Firebase changes, child testing, release work or a merge to `master`.

See [INTERACTION_AUDIT_v0_1.md](INTERACTION_AUDIT_v0_1.md) for source-level checks and known limitations.
