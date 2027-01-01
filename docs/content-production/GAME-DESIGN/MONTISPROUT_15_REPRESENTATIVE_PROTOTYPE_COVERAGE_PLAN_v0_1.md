# MontiSprout — 15 Representative Prototype Coverage Plan (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Product-owner approved prototype coverage plan (2027-01-01). Approval covers the 15 representative slices and their proposed sequence, and authorises one low-fidelity clickable prototype at a time. It does not authorise runtime implementation, production assets, child testing, catalogue/database changes or release.  
**Launch boundary:** Exactly 30 launch games remain in scope, 10 per age level. The 15 reserve games remain outside launch.  
**Basis:** The 30-game interaction-family inventory, the [30-game prototype and acceptance coverage matrix](MONTISPROUT_30_GAME_PROTOTYPE_AND_ACCEPTANCE_COVERAGE_MATRIX_v0_1.md), the bilingual master content package, the three prepared screen-state specifications and the cross-level progression review.

## 1. Purpose

The aim is to validate the materially different child interactions in the launch catalogue before committing to broad implementation. The programme should not build 30 complete prototypes simply to discover whether the interaction patterns work. It should also not assume that three prototypes validate all 30 games.

The proposed portfolio contains **15 representative game slices**:
- 3 already documented screen-specification candidates: CE-G05, CE-G03 and LB-G04.
- 12 additional representatives selected to cover input diversity, cross-level progression, language-sensitive interactions, and distinct science/mathematics reasoning actions.

These 15 slices cover 14 of the 22 interaction families because the pattern progression deliberately has two representatives (LS-G07 and CE-G02). The remaining eight families receive mandatory game-specific acceptance checks listed in Section 4; they are not assumed to be validated by adjacent prototypes. A representative slice may be a focused, low-fidelity interaction rather than a complete game. The count refers to represented game interactions, not 15 full production builds.

## 2. Proposed 15-game coverage set

| # | Game | Interaction family | What the slice must validate | Why it is distinct |
|---:|---|---|---|---|
| 1 | CE-G05 — Shadow Scientists | F11 Controlled prediction / observation | Fixed light and surface; predict, observe and compare one controlled change; neutral “Not sure” path | Cause-and-effect prediction with one controlled variable |
| 2 | CE-G03 — Measure With Footprints | F10 Repeated-unit measurement | Identical units placed end-to-end without gaps/overlaps; compare 3 vs 5, then 4 vs 4 | Measurement by iteration, not slot filling or numeral guessing |
| 3 | LB-G04 — Design a Playground | F18 Constraint-based spatial design | Build more than one valid layout; edge-connected path; quiet bench wholly in Quiet Area | Multi-constraint planning and revision |
| 4 | LS-G01 — Sound Garden | F01 Audio-first matching | Listen, replay, choose; mute/visual equivalent and ordinary-speaker clarity | Audio-first interaction and accessible replay |
| 5 | LS-G11 — Where Does It Fit? | F07 Spatial fit/orientation | Rotate/orient or place an item to fit; clear fit feedback and tap alternatives | Spatial fit is not the same as shape naming |
| 6 | LS-G07 — Pattern Train | F05 Pattern copying/continuation | Copy and continue a visible AB pattern with position changes | Early pattern recognition and continuation |
| 7 | CE-G02 — Pattern Makers' Meadow | F05 Pattern construction | Retrieve AB, then construct a repeating unit such as AAB/ABB when supported | Tests the progression beyond LS-G07; LS-G07 alone cannot validate construction |
| 8 | CE-G09 — Rhyme, Syllable & Sound Detectives | F13 Phonological listening | Rhyme as initial core task; syllables as a separate supported stage; initial-sound extension only if language-specific and enabled | Language-specific sound awareness; not rhythm imitation or a universal phoneme gate |
| 9 | CE-G13 — Mix, Observe, Describe | F14 Parameterised visual simulation | Select inputs, observe deterministic combination/change, describe using accessible choices | User-controlled combination, distinct from observing a single physical change |
| 10 | LB-G01 — Letter–Sound Workshop | F15 Grapheme–sound association | Locale-specific grapheme and sound correspondence with reviewed language banks | Recognition of taught sound-symbol relationships |
| 11 | LB-G09 — Word Builders' Workshop | F22 Sequential word construction | Select and order already taught units into meaningful words | Constructing a word is distinct from identifying one grapheme–sound link |
| 12 | LB-G02 — Number Garden: Parts and Wholes | F16 Part–whole composition | Compose/decompose quantities with visible parts and whole | Part–whole reasoning, not just counting |
| 13 | LB-G05 — Equal Parts Pizza Studio | F19 Equal partitioning | Create and compare equal parts; accept more than one valid arrangement where content permits | Fair sharing/equal partitioning is not length measurement |
| 14 | LB-G06 — Nature Evidence Quest | F20 Evidence synthesis | Combine multiple clues and distinguish observation from inference | Multi-evidence reasoning |
| 15 | LB-G08 — The Fair Test Lab | F21 Controlled-variable investigation | Change one factor while keeping comparison conditions controlled | Fair-test reasoning is distinct from open-ended evidence gathering |

**Count check:** 3 prepared specifications + 12 additional representatives = 15 representative game slices.

## 3. Recommended sequence

### Stage A — Existing screen specifications

1. **CE-G05** is the approved first clickable prototype because its screen states and physical model are already specified.
2. **CE-G03** follows to validate repeated-unit placement and comparison on a small phone.
3. **LB-G04** follows to validate board manipulation, constraint feedback and acceptance of multiple valid layouts.

The three candidates have passed the current desk consistency checks. The product owner approved the 15-slice portfolio and sequence on 2027-01-01. Prototype work proceeds one slice at a time, beginning with CE-G05.

### Stage B — Input diversity and progression

4. LS-G01 — audio-first matching and replay.
5. LS-G11 — spatial fit and orientation.
6. LS-G07 — AB copying/continuation.
7. CE-G02 — the next-level construction bridge after AB retrieval.

Do not merge LS-G07 and CE-G02 into one test: the progression from continuing a model to constructing a repeating unit is itself what must be checked.

### Stage C — Language-sensitive interactions

8. CE-G09 — rhyme first, syllable awareness separately.
9. LB-G01 — locale-specific grapheme–sound association.
10. LB-G09 — meaningful word construction from already taught units.

English and Arabic require independently appropriate examples and audio paths. Do not translate English phonics examples literally into Arabic. A visual UI prototype alone cannot validate pronunciation or phonological correctness.

### Stage D — Science and mathematical reasoning

11. CE-G13 — parameterised visual simulation.
12. LB-G02 — part–whole composition.
13. LB-G05 — equal partitioning.
14. LB-G06 — evidence synthesis.
15. LB-G08 — controlled-variable investigation.

The order within this stage may be adjusted after the earlier prototypes expose shared interaction components, but the distinct learning actions must remain separately testable.

## 4. Focused acceptance coverage for the other eight families

The 15-slice prototype portfolio is not a claim that all 22 families have been prototyped. The following eight families do not receive a dedicated clickable prototype in the proposed set, but each must have a documented game-specific acceptance test before implementation:

| Family | Games requiring focused checks | Required evidence |
|---|---|---|
| F02 Visual recognition and matching | LS-G02, LS-G05, LS-G15 | Shape, colour and silhouette matching are checked separately; no colour-only cue and no ambiguous silhouette. |
| F03 Concrete quantity and counting | LS-G03, CE-G04 | One-to-one correspondence, cardinality and the progression from 1–5 to 1–10 are checked. |
| F04 Comparative judgement | LS-G04 | Child compares same-category objects by relative size; prompts and visual differences are unambiguous. |
| F06 Social-emotional interpretation | LS-G09, CE-G11 | Feeling interpretation is distinct from action choice; boundaries, consent and multiple reasonable responses are respected. |
| F08 Clue-based matching/inference | LS-G12, CE-G07 | One-clue matching and two-clue story inference are checked as separate evidence loads. |
| F09 Explicit-rule sorting/reclassification | CE-G01, LB-G12 | A stated rule can be applied, then changed; sorting feedback does not imply a hidden rule. |
| F12 Contextual decision from evidence | CE-G06, LB-G11 | Weather preparation and community-helper decisions are tested in their own contexts; accept reasonable alternatives. |
| F17 Rule inference and testing | LB-G03 | Child infers a rule from examples, applies it to a new case and revises when the rule changes. This is not covered by CE-G02 pattern construction. |

These checks may use a paper walkthrough, static screen-state review or a small interaction test. If any reveals substantial input/state complexity or child-comprehension risk, promote it to a dedicated clickable slice before implementation. The eight families are not waived and are not declared validated by this plan.

## 5. What this portfolio does not mean

- It does not mean every representative needs a complete game build.
- It does not mean the other 15 launch games can skip game-specific acceptance tests.
- It does not mean 15 prototypes prove learning effectiveness or age suitability.
- It does not replace specialist review, which the product owner confirms has already taken place across subject areas.
- It does not claim that child/caregiver formative testing, device validation, accessibility validation or engineering readiness is complete.
- It does not authorise artwork commissioning, final audio recording, runtime code, catalogue/database changes, Firebase changes, Play Store work or a merge to `master`.

Every one of the 30 launch games still requires its own content, language, asset, accessibility and technical acceptance checks. Representative slices reduce uncertainty about shared interaction mechanics; they do not waive per-game quality control.

## 6. Prototype exit criteria

A representative slice should not be considered successful merely because it can be clicked through. Before it informs implementation, record:

1. The intended child action and one primary learning objective.
2. Whether the child can understand the task after the demonstration without independent reading.
3. Whether tap-first input works on the agreed small-phone viewport; drag must not be required where the specification says it is optional.
4. How invalid actions, undo, replay, pause, interruption and resume behave.
5. Whether feedback is calm, informative and non-punitive.
6. Whether audio has a visual equivalent and whether meaning survives mute/reduced-motion modes.
7. Whether RTL/LTR layouts preserve meaning, especially for Arabic.
8. Whether the slice preserves the learning progression and does not accidentally teach a later concept too early.
9. What remains unvalidated and what must be tested with children/caregivers or on physical devices.

A clickable prototype is a design/interaction instrument, not evidence that children have learned the target concept.

## 7. Approval and next gate

**Product-owner decision (2027-01-01): APPROVED.** The owner approved all 15 representative slices in the listed order and authorised low-fidelity clickable prototyping, one interaction slice at a time, beginning with CE-G05.

The 30-game launch catalogue remains unchanged. This approval does not authorise production artwork, final audio, runtime implementation, catalogue/database changes, Firebase changes, child testing, release work or a merge to `master`.

After each prototype, review the interaction evidence and outstanding risks before moving to the next slice.
