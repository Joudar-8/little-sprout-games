# LS-G01 — Sound Garden (PT-04)

**Level:** Little Sprout, ages 3–4  
**Interaction family:** F01 Audio-first matching  
**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Low-fidelity bilingual clickable prototype for product-owner review. Not a production implementation.

## Learning action

The child listens to one familiar sound, may replay it, then chooses the matching picture from exactly two large choices. The demonstration models the action before the first child turn. The game does not require reading, letter knowledge, rhythm imitation, sound localisation, speech or speed.

## Included sequence

1. Welcome and caregiver-supported visual-mode choice.
2. Guided bell demonstration: listen/replay, then the guide models the matching picture.
3. R01 — bell target, water distractor.
4. R02 — bird target, footsteps distractor.
5. R03 — water target, bell distractor; the target/distractor roles are reversed from R01 and the correct choice position changes.
6. R04 — footsteps target, bird distractor; optional after R03 and role-reversed from R02.
7. Calm finish/re-explore.

The child can finish after R03. R04 is not required.

## Temporary audio implementation

The prototype uses local Web Audio synthesis/noise sketches to exercise the listen/replay controls and interaction flow. They are **not actual recordings** of a bell, pouring water, bird or footsteps. They are not approved audio assets and cannot establish recognisability, cultural familiarity, acoustic comfort, loudness consistency, peak levels or phone-speaker quality.

No external audio file, network request, storage, analytics or child data is used. Final audio requires separate original/licensed recordings, documented rights, editing and ordinary-device listening review.

## Visual/caregiver-supported mode

When selected before starting, audio controls are disabled and a short caregiver clue is shown for each round. This is a different picture-matching support route, not a test of auditory recognition. It exists so the interaction can be explored without sound and must not be reported as evidence of listening skill.

## Feedback and interaction

- Replay is available without penalty.
- Exactly two picture choices per round.
- Correct choice gives calm acknowledgement and names the source.
- Incorrect choice gives a neutral retry cue; both choices remain available.
- No timer, score, streak, ranking, penalty or forced retry.
- Large tap controls; no dragging.
- English and MSA Arabic UI; RTL does not change answer mapping.

## Review boundaries

Not performed:
- Testing with actual final recordings or sound rights verification.
- Browser visual inspection, physical-phone/tablet test or ordinary-speaker acoustic test.
- Native language/pronunciation review of this prototype build.
- Child/caregiver formative study or evidence of learning effectiveness.
- Screen-reader/accessibility audit.
- Production runtime, catalogue, persistence, release or master-branch work.

Please review the interaction flow, the child-facing clarity for ages 3–4, and whether the caregiver-supported mode is clearly distinguished from audio listening. PT-05 remains gated on product-owner review.
