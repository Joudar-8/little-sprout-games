# CE-G02 — PT-07 Interaction Audit (v0.1)

**Scope:** Source-level audit of the low-fidelity clickable prototype.  
**Status:** Static source review; not a browser/device/child validation report.

## Intended states
- Welcome.
- AB retrieval.
- Guided AAB construction.
- Unit choice (AAB or ABB).
- Transfer construction.
- Repeating-unit identification/finish.

## Interaction checks
| Check | Expected |
|---|---|
| AB retrieval | Leaf–flower–leaf requires flower; choice position does not encode the answer. |
| Guided AAB | Model leaf–leaf–flower; child places six tokens in two repetitions. |
| Transfer unit choice | AAB and ABB both have explicit visual models before selection. |
| Tap-first placement | Token selection then position selection; no drag dependency. |
| Replace | Selecting a token and tapping an occupied position replaces it. |
| Undo | Restores the exact prior six-slot array for the most recent valid placement. |
| Repeated taps | A slot stores one token; taps do not create duplicates. |
| Model replay | Re-renders the model/current task without advancing the stage. |
| Validation | Six slots must match the selected three-item unit repeated twice. |
| Unit identification | Either three-item group can be selected as the repeating unit; speech is optional. |
| Language | EN and MSA Arabic UI labels; surrounding Arabic copy RTL. |
| Pattern direction | Rail remains LTR in both languages to preserve sequence semantics. |
| Progression | No hidden-rule inference, ABC or long pattern. |

## Static verification record
- JavaScript syntax: checked with Node's parser after file creation.
- Required stage labels, AB retrieval and AAB/ABB model data: source inspection.
- No external script/style/image/audio references.
- No fetch, XMLHttpRequest, localStorage, sessionStorage, IndexedDB, analytics or timer APIs.
- No score, countdown, streak, ranking, lives or punitive sound.
- No runtime, Firebase, database, catalogue or production files changed.

## Known limitations
- No browser rendering or responsive visual inspection was performed.
- No physical phone touch-target, orientation, Arabic shaping or screen-reader test was performed.
- No child/caregiver observation was performed.
- Emoji/pictogram tokens are placeholders, not approved art.
- Prototype copy and browser font rendering do not establish final Arabic pronunciation or linguistic QA.

## Audit decision
The source-level interaction model is consistent with the approved CE-G02 design intent for a desk prototype. Product-owner review is required before PT-08. Any issue found during review should be corrected in this isolated prototype slice before proceeding.
