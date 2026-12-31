# CE-G13 — Prototype Storyboard and Interaction Blueprint

**Version:** 0.1  
**Companion to:** `CE-G13_rhyme_syllable_first_sound_detectives_v0_1.md`  
**Age:** Curious Explorer (4–5)  
**Status:** Production blueprint draft; not approved for implementation or child testing.

## 1. Prototype decision

Build a calm, picture-led listening experience with one interaction per screen. Spike, a friendly hedgehog detective, is a guide, not a scorekeeper. The prototype should demonstrate the English path first while keeping the content model language-neutral. The MSA path is a separate content sequence, not a translated copy.

**Core loop:** listen → notice → choose or tap → receive a model → decide whether to try another clue or finish.

The prototype must not imply that a child has a hearing, speech or learning problem. Do not collect voice, microphone input, camera data or identifying analytics.

## 2. Screen sequence

| Screen | Purpose | Child sees | Child can do | Exit / saved state |
|---|---|---|---|---|
| 0. Arrival | Establish safety and agency | Spike beside a quiet garden listening post; one large Start card | Start, hear instructions, leave | No progress required |
| 1. How to listen | Model the action | Spike listens to a short word; one large picture appears, then Spike demonstrates a match | Replay model; continue | Tutorial viewed |
| 2. Clue card | Signal the round type without text dependence | A simple ear / rhythm / matching visual symbol; spoken invitation | Continue or finish | Round not yet started |
| 3. Listen | Present target word or spoken example | One focal picture; subtle audio-play indicator | Replay; pause; continue when ready | Target prompt ID and replay count |
| 4. Choose | Make the response accessible | Two large picture cards with generous spacing | Tap either picture; optional adult-supported pointing alternative | Selected choice; no time limit |
| 5. Feedback | Explain and model | Spike reacts warmly; selected and model picture remain visible | Listen again, try once more, or continue | Prompt outcome and whether model was shown |
| 6. Round pause | Offer control | Two clear choices: another clue / finish for now | Continue or finish | Completed round checkpoint |
| 7. Gentle close | Reflect without scoring | Spike places one listening clue in a small notebook | Finish; optionally replay a favourite example | Session end reason and completed prompts |

**Do not place a persistent score, timer, streak, progress percentage or locked-content teaser on child screens.** A small sequence of clue pictures may show what has been explored, but it must not imply ranking or failure.

## 3. English pilot storyboard

### Welcome and model
- Spike: “Hello, listening detective. We can listen, look and notice. You can tap a picture. You do not need to say anything.”
- Show one demonstration with no response demanded.
- Model a target such as “cat” and pair it with “hat”; visibly emphasise the shared ending through a gentle sound-wave animation, not written letters.
- Keep the model under 40 seconds and allow skip after the first demonstration.

### Rhyme clue A
- Audio: “Cat.”
- Choices: illustrated hat / sun.
- Prompt: “Which word sounds like cat at the end?”
- Expected choice: hat.
- Feedback: “Cat, hat. They sound alike at the end.”
- If sun is selected: “Let's listen. Cat… hat. Cat and hat sound alike at the end.” Then allow one optional retry. Never loop indefinitely.

### Rhyme clue B
- Candidate audio pair: “bee” and choices “tree” / “cup”.
- **Reviewer gate:** approve familiarity, accent and image clarity before recording. If not approved, replace the pair rather than forcing it.

### Syllable clue A
- Play the whole word “apple” naturally first. Then show a separate visual beat model: two gentle stepping-stone pulses light in sequence, and Spike makes a small bounce with each pulse. Do not synthesize or play written fragments such as “ap” and “ple” as a substitute for reviewed syllable audio.
- The child watches, claps along or simply listens; no timing accuracy is measured.
- Keep the initial heading to a listening cue, not the counting question. Only after the spoken model finishes, enable the continue button, reveal the question and offer one-, two- and three-dot choices; no written numerals are needed.
- Keep “listen and watch again” available beside the choices.
- Feedback describes the word's beats, not correctness of speech.

### Syllable clue B
- Play “banana” naturally first, then show three separate visual beat pulses with Spike making one small bounce per pulse. Do not synthesize written fragments such as “ba”, “na” and “na” as a substitute for reviewed syllable audio.
- Only after the spoken model finishes, offer one-, two- and three-dot choices.
- Do not artificially stretch or distort pronunciation. If the word's natural pronunciation varies by accent, use a reviewer-approved alternative.

### Optional first-sound extension
- Audio: “moon.”
- Choices: mouse / sun.
- Prompt: “Which one starts with the same first sound as moon?”
- This extension is only included after reviewer approval and only if the child has completed the model and earlier clues comfortably. It is not required for completion.

### Close
- Spike: “You noticed some sounds today. Would you like to finish, or listen to one clue again?”
- No star rating, reward chest, celebratory explosion or comparison with other children.

## 4. MSA Arabic content path — separate storyboard

The first Arabic prototype should use initial-sound noticing only unless a native early-literacy reviewer approves an additional task family. Do not mechanically mirror the English sequence.

**Candidate prompt:** audio for «باب»; picture choices «بَطَّة» and «شمس». The child notices the initial /b/ sound. A second candidate may use «بَيْت» only after review confirms age familiarity and image recognisability.

- Spoken instruction in simple MSA: «استمع إلى الكلمة. أيُّ صورة تبدأ بالصوت نفسه؟»
- Feedback model: «باب، بَطَّة. نسمع صوت /ب/ في البداية.»
- Avoid showing the Arabic letter as a clue or requiring letter naming.
- Native reviewer must decide whether phonetic notation is suitable for caregiver-facing material; it should not appear as child-facing text.
- Record a natural, child-directed voice; do not over-enunciate into unnatural syllables.
- Dialect exposure at home is not an error and must not be framed as one.

## 5. Interaction and state rules

- Only one primary action is visually dominant at a time.
- Tap targets should be comfortably large (design target: at least 64 dp, subject to platform accessibility review) and spaced to reduce accidental activation.
- No drag-only, swipe-only, shake or precision-timing interaction.
- Audio starts only after a clear user action or the child enters a prompt; provide replay and mute.
- Do not autoplay the next prompt immediately after feedback.
- Pause and exit remain available. Exiting saves the last safe checkpoint.
- A child may change a selection before confirming; no penalty.
- If the child is inactive, do not interpret this as failure. Offer a gentle replay/finish choice without a countdown.
- Timer expiry must follow the app-level safe completion policy: do not cut a spoken word; do not start a new prompt after expiry; save the checkpoint and return through the parent-controlled flow.
- Store only the minimum session state needed for resumption: content version, language track, prompt ID, completed prompt IDs, current checkpoint and end reason. No raw audio or child response recording.

## 6. Visual direction and asset list

**Art direction:** tactile paper-cut / soft painted garden world; warm natural materials; rounded silhouettes; expressive but restrained faces. Use a small palette with strong luminance contrast. Avoid neon saturation, busy textures, excessive motion and visual clutter. This is a direction for an illustrator to explore, not a locked brand palette.

**Required assets**
1. Spike character: neutral, listening, curious, encouraging poses.
2. Garden listening-post background with quiet negative space.
3. Picture cards for every approved word, each isolated on a calm background.
4. Clue symbols: rhyme / rhythm / first-sound; distinguish by shape and icon, not colour alone.
5. Two-step and three-step visual beat markers.
6. Replay, pause, finish and continue controls.
7. Small notebook close illustration.
8. Audio: spoken instructions, target words, model pairs and restrained optional interaction cues.

**Motion:** subtle ear tilt, one soft pulse per spoken beat, small card highlight on selection. Respect reduced-motion settings. Never animate during the target word in a way that competes with listening.

## 7. Audio and accessibility specification

- Record each word separately at a consistent, comfortable loudness with clean silence around it.
- No background music during target-word playback.
- All instructions have concise captions or visual equivalents.
- Do not use colour as the only signal; maintain contrast and clear shape boundaries.
- Mute mode retains visual models and beat pulses, while clearly acknowledging that the listening objective cannot be fully experienced without audio.
- Support adult co-play and non-verbal responses.
- Avoid flashing, sudden loud effects, narrow timing windows and forced headphones.
- Test with screen readers, large text/system scaling, reduced motion and common Android accessibility settings.

## 8. Content authoring schema (conceptual, not a database change)

Each prompt should be authored with:
- stable prompt ID and content version;
- language/locale and reviewer status;
- learning feature (rhyme, syllable, initial sound);
- target audio asset and transcript for caregiver/reviewer use;
- choice image IDs and intended response;
- accepted alternate responses, if any;
- model feedback audio/text;
- scaffold and optional retry policy;
- pronunciation notes and source/reviewer attribution.

This is a content-authoring checklist only. It does not authorise a database, API, analytics or runtime schema change.

## 9. Prototype acceptance checklist

- [ ] A child can understand the interaction from demonstration without reading.
- [ ] No response requires speech, handwriting, microphone or precise timing.
- [ ] The child can replay, pause, skip and finish.
- [ ] Two choices are used before any three-choice prompt.
- [ ] Feedback models the sound feature without shaming.
- [ ] English and MSA use independently reviewed prompt sequences.
- [ ] Every image is unambiguous and culturally appropriate for its language track.
- [ ] Audio is intelligible without background music.
- [ ] No score, streak, countdown, leaderboard or commercial prompt appears.
- [ ] Interruption and timer expiry preserve a safe checkpoint.
- [ ] Accessibility review is complete before implementation sign-off.

## 10. Review gates

English early-literacy reviewer: pending.  
MSA children's language reviewer: pending.  
Early-childhood educator (4–5): pending.  
Illustration and audio review: pending.  
Accessibility review: pending.  
Product-owner approval for prototype implementation: pending.

**Evidence level:** E0 design hypothesis. No child testing or effectiveness claim.
