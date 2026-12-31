# MontiSprout — LS-G01 Sound Garden: Production Specification (v0.1)

**Level:** Little Sprout (3–4 years)  
**Launch sequence:** 1 of 10 in the proposed Little Sprout launch set  
**Status:** E0 production draft for owner review. Not native-reviewed, educator-approved, prototype-tested, child-tested or implementation-approved.  
**Languages in this draft:** English and Modern Standard Arabic (MSA).  
**Branch:** `content-production-ce-u01-v0-1`

## 1. Learning purpose

**Primary objective:** The child listens to a familiar everyday sound and identifies the matching sound from a small set of clear alternatives.

**Observable evidence:** After a short demonstration, the child can select the sound source or replay the sound and match it to the same sound in a new arrangement.

**Secondary opportunity:** Build receptive vocabulary by hearing and optionally naming familiar sound sources.

**Not an objective:** Formal phonics, letter-sound correspondence, musical rhythm, sound localisation, auditory diagnosis, speed, or memorising a large sound library.

## 2. Why this is first

Sound Garden opens the launch sequence with a low-language-load activity that can be demonstrated without reading. It introduces the child to listening, replaying, choosing and receiving calm feedback. These interaction conventions can support later activities, but the game must not become a generic template reused unchanged across the catalogue.

## 3. Age and accessibility assumptions

- Start with two clearly different, familiar sounds and two large visual choices.
- Demonstrate the task before asking the child to respond.
- Use audio plus a visible replay control; never make hearing the only way to participate.
- Provide a visual-equivalent mode using simple waveform/motion cues and caregiver-supported matching where audio is unavailable or unsuitable.
- Do not use colour as the only distinguishing cue.
- Avoid loud, sudden, startling, frightening or highly compressed sounds.
- Offer replay without penalty and do not score response speed.
- If the child does not respond, repeat the instruction once, demonstrate again, and offer a calm exit or another attempt.

## 4. Core play loop

1. **Meet the sound:** A friendly guide introduces one sound with its source visible.
2. **Listen together:** Play a short, clean recording at a comfortable, consistent level.
3. **Demonstrate:** The guide plays the sound again and taps the matching picture.
4. **Child's turn:** Play one target sound; show two large picture choices.
5. **Choose:** Child taps a picture. The choice is never time-limited.
6. **Feedback:** If matched, play a gentle confirmation and name the source. If not matched, acknowledge the attempt, replay the target and invite another look; do not use a buzzer or red failure screen.
7. **Transfer:** In a later round, keep the same sound but change the position of the pictures, so success cannot depend on memorising screen location.
8. **Stop naturally:** End after a short set of successful or attempted rounds and offer a clear finish. Do not force continuation.

## 5. Round plan

| Round | Sound set | Choices | Learning demand | Support |
|---|---|---:|---|---|
| 0 — Guided demo | One target sound with its source picture | 1 demonstrated match | Understand what “listen and find” means | Full model; repeat allowed |
| 1 | Clearly contrasting pair, e.g. gentle bell / flowing water | 2 | Match a familiar sound | Target replay and spoken label |
| 2 | Second contrasting pair, e.g. bird call / soft footsteps | 2 | Apply the same rule to a new pair | One replay; stable picture clarity |
| 3 | Previously heard sound with picture positions changed | 2 | Transfer beyond screen position | Replay remains available |
| 4 — Optional | One familiar sound from either earlier pair | 2 | Recall with support | Optional, not required for completion |

The content team must verify that the chosen recordings are recognisable across speakers/devices and do not depend on culturally narrow assumptions. Avoid sounds that may be unfamiliar in some homes or environments unless the illustration/context makes the source clear.

## 6. Initial content bank

Use licensed or original recordings with documented source and usage rights. The following are candidates, not approved final audio assets.

| Sound ID | Candidate source | Audio direction | Visual direction | Risk / review |
|---|---|---|---|---|
| SG-SND-01 | Small hand bell | One gentle, short ring; no sharp high peak | Simple hand bell, clear silhouette | Check volume and frequency comfort |
| SG-SND-02 | Water pouring into a bowl | Short, soft pour | Jug pouring into a bowl | Avoid confusing it with rain |
| SG-SND-03 | Bird chirp | Brief, natural, non-startling call | Familiar small bird | Avoid species claims unless verified |
| SG-SND-04 | Slow footsteps | Two soft steps on a clear surface | Shoes/feet taking two steps | Keep pace slow and consistent |
| SG-SND-05 | Paper rustle | Gentle single rustle | Sheet of paper moving | Check it is distinct from leaves |
| SG-SND-06 | Cat purr | Soft, clean purr | Calm cat resting | Avoid assuming every child knows cats |

Do not put all six sounds into the first session. The initial prototype should use only four well-separated recordings. Expand only after clarity and age-fit review.

## 7. Child-facing language — draft strings

| String ID | English | MSA Arabic |
|---|---|---|
| LS01.INTRO | Let's listen together. | هيا نستمع معًا. |
| LS01.DEMO | Listen to this sound. | استمع إلى هذا الصوت. |
| LS01.PROMPT | Which picture matches the sound? | أيُّ صورةٍ تطابق الصوت؟ |
| LS01.REPLAY | Listen again. | استمع مرة أخرى. |
| LS01.CORRECT | You found it! | لقد وجدتها! |
| LS01.TRY_AGAIN | Let's listen once more. | هيا نستمع مرة أخرى. |
| LS01.NAME_BELL | A bell rings. | يرنُّ الجرس. |
| LS01.NAME_WATER | Water is pouring. | ينسكب الماء. |
| LS01.NAME_BIRD | A bird is chirping. | يغرّد طائر. |
| LS01.NAME_STEPS | Footsteps. Someone is walking. | هذه خطواتُ شخصٍ يمشي. |
| LS01.FINISH | We listened carefully. All done for now. | لقد استمعنا بانتباه. انتهينا الآن. |

**Language review flags:**
- Native English children's editor to check naturalness, rhythm and age fit.
- Native MSA children's editor to check natural phrasing, vowelisation policy, punctuation, and spoken read-aloud clarity.
- Confirm whether direct child address should be gender-neutral in Arabic UI; avoid gender assumptions where possible.
- Do not translate English sentence structure mechanically.

## 8. Feedback and recovery rules

- Correct match: calm positive acknowledgement, source name, and optional replay.
- Incorrect match: neutral response, replay the target, keep both choices visible, and allow another attempt.
- Repeated uncertainty: demonstrate once more; reduce to a single obvious contrast if needed.
- No response: no countdown; provide a gentle prompt and allow caregiver support.
- Audio unavailable: show an accessible visual alternative and caregiver-read instruction.
- Child exits: save only the minimum session progress permitted by the app's approved privacy design; this document does not authorise changes to persistence or analytics.

Never infer hearing ability, attention, language proficiency or developmental status from performance.

## 9. Screen inventory

| Screen ID | Screen | Required elements | Acceptance check |
|---|---|---|---|
| LS01-S01 | Welcome | Game title, guide, one clear start action | Child can identify where to begin without reading |
| LS01-S02 | Demonstration | Sound source, replay, modelled match | Demonstration shows exactly what the child will do |
| LS01-S03 | Listening prompt | Target audio, replay control, two large choices | Sound can be replayed; choices are not time-limited |
| LS01-S04 | Feedback | Gentle acknowledgement or retry cue | No punitive colour, sound or wording |
| LS01-S05 | Finish | Calm completion, optional repeat/exit | Natural stopping point; no pressure to continue |

## 10. Visual and audio direction

- Calm, warm garden setting with one focal sound source at a time.
- Large, recognisable illustrations with uncluttered backgrounds.
- Do not animate unrelated objects while the target sound plays.
- Keep audio loudness consistent across the set; no sudden peaks.
- Do not autoplay multiple overlapping sounds.
- Use captions or source labels where appropriate for accessibility, but avoid revealing the answer before the child has a chance to listen.
- All controls need large tap targets and clear focus/pressed states.
- RTL layout must preserve the logical relationship between the audio prompt and choices; do not mirror sound-source meaning.

## 11. Validation checklist

### Desk checks
- Every sound file has a source/rights record and stable ID.
- Target recordings are clearly distinguishable at ordinary phone-speaker volume.
- Each picture accurately represents the sound source.
- Picture positions change in the transfer round.
- Correct and retry states work for every content item.
- No instruction depends on reading.
- English and MSA strings map to the same intended action.

### Adult walkthrough
- A caregiver can understand the task from the demonstration alone.
- The activity can be completed without headphones.
- The child is not required to use precise dragging or repeated rapid taps.
- Audio replay, visual alternative and exit are available.

### Formative child review — proposed, not completed
Observe whether children:
- Attend to the target sound without being startled.
- Understand the demonstration.
- Match the sound rather than tap a preferred picture/location.
- Use replay when helpful.
- Remain comfortable with the feedback and stopping point.

Record confusion in the interaction, not a judgement about the child. Obtain appropriate caregiver consent and follow safeguarding/privacy procedures. Do not collect voice recordings or identifiable child data for this review.

## 12. Acceptance criteria before implementation consideration

1. One primary learning objective is maintained throughout.
2. The demonstration is sufficient to explain the task without reading.
3. Every round has exactly one target sound and two clear choices.
4. Audio replay is always available.
5. No timed response, streak, ranking, penalty or forced retry exists.
6. The transfer round changes picture position.
7. An accessible non-audio support route is defined.
8. All audio rights and language reviews are recorded.
9. Educator, accessibility and safety reviews are complete.
10. Prototype findings are recorded before any runtime implementation request.

## 13. Evidence and next step

**Current evidence:** E0 — authored design specification only. No audio assets have been selected or licensed, no Figma artwork has been created or approved, no prototype has been built, and no caregiver/child testing or native-language review has occurred.

**Next production item:** LS-G01 content manifest and asset register, followed by its screen wireframe and prototype test cases. Do not begin LS-G02 until LS-G01's specification has been reviewed and the sequence decision is recorded.
