# LS-G01 Sound Garden — Pre-Prototype Readiness Review (v0.1)

**Prototype slot:** PT-04 / F01 Audio-first matching  
**Level:** Little Sprout, ages 3–4  
**Source documents:** `LS-G01_sound_garden_production_spec_v0_1.md`; `LS-G01_sound_garden_content_manifest_and_asset_register_v0_1.md`; `MONTISPROUT_15_REPRESENTATIVE_PROTOTYPE_COVERAGE_PLAN_v0_1.md`  
**Status:** Desk review complete. Ready for a bounded low-fidelity clickable prototype under the constraints below. This does not approve final audio, artwork, runtime integration or release.

## 1. Age and learning-action fit

The primary action is listening to one familiar sound, replaying it if needed, and choosing the matching picture from exactly two large alternatives. The child does not need to read, name letters, follow a rhythm, locate a sound in space or respond quickly. This is a plausible low-language-load activity for ages 3–4 when the sound and images are familiar, the demonstration is explicit, and the task is not made dependent on hearing alone.

The interaction should remain one-step at a time: listen → look → choose. Avoid presenting a grid of many sounds, a multi-step instruction or a requirement to explain the answer verbally. The optional fourth task should not be required to reach a calm stopping point.

## 2. Source-of-truth reconciliation

The production specification describes a guided demonstration followed by contrasting sound pairs, a changed-position transfer round and an optional familiar-sound round. The content manifest defines four concrete task rounds:

- SG-R01: bell target; water distractor.
- SG-R02: bird target; footsteps distractor.
- SG-R03: water target; bell distractor (reverses the R01 target/distractor roles and requires position variation).
- SG-R04: footsteps target; bird distractor (reverses the R02 roles).

For PT-04, implement:
1. A guided demonstration with the bell source visible, one gentle bell cue, and a modelled picture selection.
2. R01 bell versus water.
3. R02 bird versus footsteps.
4. R03 water versus bell, with the correct picture position changed from R01.
5. R04 footsteps versus bird as an optional final round, with position changed from R02.

The child may finish after R03 or continue to R04. Do not force the optional round. This preserves the manifest's four round records while retaining the production spec's optional final demand.

## 3. Audio boundary

No final audio files, rights records or approved sound recordings are present in the asset register. Therefore, the prototype may use clearly labelled temporary synthetic/placeholder cues only to exercise the audio control and flow. These cues must not be presented as representative final bell, water, bird or footsteps recordings and cannot validate sound recognisability, loudness, peak comfort, cultural familiarity or device-speaker performance.

Provide:
- A visible replay control.
- A mute/visual-equivalent mode that presents a simple source-motion/waveform cue and lets the caregiver support the match.
- No autoplay overlap and no startling sound.
- A stable per-round target and two picture choices.
- Audio enabled by an explicit child/caregiver action, at a conservative level.

Final audio must be separately recorded/licensed, rights-documented and checked on ordinary phone speakers before implementation consideration.

## 4. Interaction and state requirements

- Welcome → guided demonstration → child matching rounds → calm finish.
- Demonstration models the exact listen-and-find action before the first child turn.
- Each task has one target and exactly two large choices.
- Replay remains available without penalty.
- Choice is untimed; no score, streak, ranking, penalty or speed feedback.
- Correct choice receives calm acknowledgement and a source name.
- Incorrect choice receives a neutral invitation to listen again; keep both choices visible.
- Repeated uncertainty may replay the demonstration; no forced retry loop.
- Picture positions are explicitly authored per round and must not reveal a fixed left/right answer pattern.
- Finish after R03 is allowed; R04 is optional.
- No child-level persistence, analytics, network, external assets or production runtime changes.

## 5. Accessibility and language

- English and MSA Arabic child-facing strings.
- RTL applies to surrounding interface and choice layout, but must not change the semantic target/answer mapping.
- Audio is not the only participation path. Visual-equivalent support and caregiver-read prompts are available.
- Choice cards use distinct illustrations/silhouettes and labels where appropriate; colour is never the sole cue.
- Controls must be large and comfortably spaced for ages 3–4.
- The prototype must not imply hearing ability, attention, language proficiency or developmental status from a child's choice.

## 6. Risks and guardrails

| Risk | Required mitigation |
|---|---|
| Placeholder tones could be mistaken for real target recordings | Explicitly label the prototype cues as temporary and do not claim acoustic validity |
| Child guesses by fixed picture position | Author and verify varied correct-choice positions |
| Too many rounds for the youngest children | Allow finish after R03; R04 optional |
| Audio-only participation excludes some users | Visible replay and visual-equivalent/caregiver-supported route |
| Sound can be startling or too loud | Conservative, user-initiated cues only; no abrupt peaks |
| Language prompt gives away the answer | Keep target source name hidden until feedback; prompt asks which picture matches |
| MSA text direction changes choice semantics | RTL layout without changing round answer mapping |

## 7. Desk acceptance cases for PT-04

1. Demonstration plays/replays and models the correct action.
2. Every task has one target and exactly two choices.
3. R01 and R03 use the same pair with reversed target and varied answer position.
4. R02 and R04 use the same pair with reversed target and varied answer position.
5. Replay does not advance the round or alter the answer.
6. Correct choice advances with calm positive feedback and names the source.
7. Incorrect choice leaves the round active and offers replay without punishment.
8. Mute/visual-equivalent mode remains operable.
9. R04 can be skipped via the finish option after R03.
10. English and MSA Arabic strings are present; RTL preserves target mapping.
11. No timer, score, streak, tracking, storage, network or external media dependency.

## 8. Readiness decision

**Ready for PT-04 low-fidelity clickable prototyping**, limited to the interaction flow and placeholder audio-control behaviour described above. The prototype is not a test of final sound quality and must not be used to approve final recordings.

The product owner has approved the 15-slice sequence and has now approved proceeding after PT-03. PT-04 may be built on `content-production-ce-u01-v0-1` only. PT-05 remains gated on product-owner review of PT-04.
