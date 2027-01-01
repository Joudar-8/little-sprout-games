# CE-G05 Shadow Scientists — Clickable Prototype 0.1

**Prototype type:** Low-fidelity, standalone HTML interaction prototype  
**Status:** First clickable slice prepared; static interaction audit completed, owner/device review outstanding  
**Game:** CE-G05 Shadow Scientists (Curious Explorer, ages 4–5)  
**Specification:** `docs/content-production/GAME-DESIGN/CE-G05_SHADOW_SCIENTISTS_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md`

## Open the prototype

Open `index.html` in a modern desktop or mobile browser. It has no build step, external library, network request, account, analytics or persistent storage.

## Included in this slice

- Core English and MSA prompt/observation strings follow the reviewed CE-G05 entries in `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md`; supplementary interface labels remain prototype copy for later phone-language review.

- Eight-state flow: welcome, watering-can demonstration, prediction, reveal, ball transfer demonstration, transfer prediction, transfer reveal and finish.
- Three response paths for each prediction: larger, smaller and a separate neutral **Not sure** control.
- The prediction is temporary and is not scored; both predictions continue to the observation.
- English and Modern Standard Arabic interface copy with an in-prototype language switch.
- Reduced-motion alternative using a static before/after comparison.
- Large tap controls and responsive phone-first layout.
- Replay controls on demonstration, prediction and reveal stages.
- No timer, score, streak, reward, punitive feedback, analytics or persistent child data.

## Important boundaries

This is a low-fidelity interaction test, not final visual design or production code. Scene objects are simple vector placeholders, not approved artwork. Audio is not included; prompts remain visible. It does not include parent-gate integration, account/profile state, production persistence, app lifecycle recovery, or device-specific accessibility certification.

The shadow scene is an intentionally simplified diagram: the light and projection surface remain fixed, the object moves between them, and a matching silhouette is projected onto the screen. The projected shadow becomes larger as the object moves closer to the light. Final physical geometry and all visual assets still require design/technical review.

A static interaction audit identified and corrected three issues: the shadow's projection plane, prediction replay returning to the initial position, and the missing finish recap. See [INTERACTION_AUDIT_v0_1.md](INTERACTION_AUDIT_v0_1.md).

## Review checklist

- [ ] The child understands the demonstration before being asked to predict.
- [ ] The two visual answer cards are equally prominent and distinguishable without colour.
- [ ] **Not sure** is visibly separate and does not behave like a scored third answer.
- [ ] Both answer choices lead to the same neutral observation.
- [ ] The transfer example with the ball is clearly a new example, not a test or mastery gate.
- [ ] Arabic text, direction, shaping and wording are reviewed on a physical phone.
- [ ] Small-phone touch targets, text fit and reduced-motion behaviour are checked.
- [ ] The simplified shadow geometry is reviewed before visual production.

## Approval boundary

Product-owner approval on 2027-01-01 authorised the 15-slice prototype programme and the first low-fidelity CE-G05 prototype. It did not authorise production artwork, final audio, runtime implementation, catalogue/database or Firebase changes, child testing, release work or a merge to `master`.

**Next step:** Review this slice against the screen-state specification. Record changes before beginning PT-02 (CE-G03).
