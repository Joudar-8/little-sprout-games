# MontiSprout — 30-Game Prototype and Acceptance Coverage Matrix (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Product-owner approved validation map (2027-01-01). The 15 representative slices and their sequence are approved; low-fidelity clickable prototyping is authorised one slice at a time. This does not authorise runtime implementation or production release.  
**Launch scope:** 30 games, 10 per level. No game IDs, titles, age bands or launch slots are changed.  
**Related documents:** 30-game interaction-family inventory; proposed 15-representative prototype coverage plan; cross-level handoff review.

## 1. Coverage model

The 30 launch games are divided into two validation modes:

- **15 representative prototype slices:** focused low-fidelity interaction slices to validate the higher-risk or materially distinct mechanics. These are not 15 complete game builds.
- **15 focused game-specific acceptance checks:** targeted paper, desk or single-screen checks for the remaining games. These checks are mandatory; they are not waived because another game has a similar visual interface.

Together, the two modes assign a validation path to **all 30 launch games**. The 15 prototype slices cover 14 of the 22 interaction families because F05 deliberately has two progression representatives (LS-G07 and CE-G02). The other eight families are covered by explicit focused acceptance cases.

This is a proposed test plan, not evidence that any prototype, child test, device test or acceptance test has already passed.

## 2. Little Sprout — ages 3–4

| Game | Coverage mode | Coverage reference | Required focus |
|---|---|---|---|
| LS-G01 — Sound Garden | Representative prototype slice | PT-04 / F01 | Audio-first matching, replay, mute and visual alternative |
| LS-G02 — Shape Basket | Focused acceptance | AC-F02-A | Shape identity across size/colour changes; visual match must not rely on colour |
| LS-G03 — Little Counting Picnic | Focused acceptance | AC-F03-A | One-to-one correspondence, count 1–5 and cardinality |
| LS-G04 — Big and Small Friends | Focused acceptance | AC-F04-A | Compare same-category objects by relative size; clear larger/smaller distinction |
| LS-G05 — Colour Around Us | Focused acceptance | AC-F02-B | Colour remains the learning target; prompts/navigation must not rely on colour alone, and secondary cues must not reveal the answer. |
| LS-G07 — Pattern Train | Representative prototype slice | PT-06 / F05 | Copy and continue AB; test retrieval with changed item positions |
| LS-G09 — Feelings Faces and Bodies | Focused acceptance | AC-F06-A | Interpret a possible feeling from contextual face/body clues without diagnosing or moralising |
| LS-G11 — Where Does It Fit? | Representative prototype slice | PT-05 / F07 | Orient and place a familiar shape; fit feedback; tap alternative to drag |
| LS-G12 — Animal Homes — First Clues | Focused acceptance | AC-F08-A | Match a plausible animal home using one clear clue; avoid species-trivia dependence |
| LS-G15 — Shadow Peekaboo | Focused acceptance | AC-F02-C | Match object to shadow under fixed conditions; distinguish from CE-G05 prediction |

## 3. Curious Explorer — ages 4–5

| Game | Coverage mode | Coverage reference | Required focus |
|---|---|---|---|
| CE-G01 — The Sorting Studio | Focused acceptance | AC-F09-A | Sort by one explicit property, then reorganise under a changed stated rule |
| CE-G02 — Pattern Makers' Meadow | Representative prototype slice | PT-07 / F05 | Move from AB retrieval to constructing AAB/ABB with modelling; distinct from LS continuation |
| CE-G03 — Measure With Footprints | Representative prototype slice | PT-02 / F10 | Iterate equal units end-to-end; 3 vs 5 then 4 vs 4; no gaps/overlaps or fixed slots |
| CE-G04 — Number Trail to Ten | Focused acceptance | AC-F03-B | Extend counting from LS-G03's 1–5 to 10 and connect quantity with numeral |
| CE-G05 — Shadow Scientists | Representative prototype slice | PT-01 / F11 | Predict and observe one controlled shadow change; neutral “Not sure” path |
| CE-G06 — Weather Watchers | Focused acceptance | AC-F12-A | Choose context-appropriate preparation from weather clues; accept reasonable alternatives |
| CE-G07 — Story Clue Detectives | Focused acceptance | AC-F08-B | Combine two story clues; distinguish this evidence load from LS-G12's one-clue match |
| CE-G09 — Rhyme, Syllable & Sound Detectives | Representative prototype slice | PT-08 / F13 | Rhyme core first; separate supported syllable stage; optional language-specific initial-sound extension |
| CE-G11 — Feelings and Helpful Choices | Focused acceptance | AC-F06-B | Choose a respectful action after interpreting a possible need; preserve boundaries and consent |
| CE-G13 — Mix, Observe, Describe | Representative prototype slice | PT-09 / F14 | Select two inputs, observe the simplified pigment model and describe the result; distinguish from CE-G05 |

## 4. Little Builder — ages 5–6

| Game | Coverage mode | Coverage reference | Required focus |
|---|---|---|---|
| LB-G01 — Letter–Sound Workshop | Representative prototype slice | PT-10 / F15 | Locale-specific grapheme–sound association using reviewed English and MSA banks |
| LB-G02 — Number Garden: Parts and Wholes | Representative prototype slice | PT-12 / F16 | Compose/decompose quantities to 10 and show more than one way to make a total |
| LB-G03 — The Logic Rule Machine | Focused acceptance | AC-F17-A | Infer a rule, apply it to a new case and revise when the rule changes; not covered by CE-G02 |
| LB-G04 — Design a Playground | Representative prototype slice | PT-03 / F18 | Plan under constraints; edge-connected path; bench wholly in Quiet Area; accept multiple valid layouts |
| LB-G05 — Equal Parts Pizza Studio | Representative prototype slice | PT-13 / F19 | Create/recognise equal partitions; do not confuse equal area with equal path length |
| LB-G06 — Nature Evidence Quest | Representative prototype slice | PT-14 / F20 | Combine multiple observable clues and distinguish observation from inference |
| LB-G08 — The Fair Test Lab | Representative prototype slice | PT-15 / F21 | Compare trials by changing one factor while keeping relevant conditions constant |
| LB-G09 — Word Builders' Workshop | Representative prototype slice | PT-11 / F22 | Build meaningful words from already taught language-specific units; distinct from isolated grapheme matching |
| LB-G11 — Community Choices | Focused acceptance | AC-F12-B | Match a community need with an appropriate helper/trusted adult; accept contextually valid alternatives |
| LB-G12 — Materials and Recycling Detective | Focused acceptance | AC-F09-B | Apply a stated local material/reuse classification rule; keep local rules explicit and configurable |

## 5. Count and coverage verification

| Coverage group | Games | Count |
|---|---|---:|
| Representative prototype slices | PT-01 to PT-15 | 15 |
| Focused acceptance checks | 15 listed game-specific checks | 15 |
| **Total launch games mapped** | All current LS, CE and LB launch IDs | **30** |

The 15 representative slices cover 14 interaction families:
F01, F05, F07, F10, F11, F13, F14, F15, F16, F18, F19, F20, F21 and F22.

The eight remaining families have mandatory focused checks:
- F02 — visual recognition and matching;
- F03 — concrete quantity and counting;
- F04 — comparative judgement;
- F06 — social-emotional interpretation;
- F08 — clue-based matching/inference;
- F09 — explicit-rule sorting/reclassification;
- F12 — contextual decision from evidence;
- F17 — rule inference and testing.

## 6. Quality and escalation rules

1. A prototype slice tests an interaction pattern; it does not prove learning effectiveness.
2. A focused acceptance check is mandatory for every non-representative game listed above.
3. Each of the 30 games still needs its own content, language, asset, accessibility and technical acceptance criteria.
4. The prototype for CE-G02 must not be used as evidence that LB-G03 rule inference is validated.
5. The prototype for CE-G03 must not be used as evidence that LB-G05 equal partitioning is validated.
6. The prototype for CE-G05 must not be used as evidence that CE-G13 parameterised pigment simulation is validated.
7. The CE-G09 English and MSA content paths remain independently authored; final audio and phone pronunciation checks are separate.
8. If any focused acceptance check reveals substantial state/input complexity or child-comprehension risk, promote that game to a dedicated interaction slice before implementation.
9. Do not use prototype convenience to simplify or remove a learning objective, progression bridge, accessibility alternative or approved content constraint.

## 7. Approval boundary and next step

**Product-owner decision (2027-01-01): APPROVED.** The owner approved the 15-slice mapping and sequence and authorised low-fidelity clickable prototyping, one representative interaction at a time, beginning with CE-G05.

This approval does not authorise production artwork, final audio recordings, runtime changes, catalogue/database updates, Firebase changes, production data changes, child testing, release work or a merge to `master`. Record evidence and review open risks after each slice before proceeding.
