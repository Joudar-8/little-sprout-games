# CE-G13 — Manual Prototype Test Matrix

**Version:** 0.1  
**Scope:** Isolated browser prototype only.  
**Status:** Test plan; execution evidence must be recorded separately.  
**Not covered:** Android integration, child testing, curriculum effectiveness, production audio approval.

## Test setup

Record browser and version, operating system, device class, selected language, selected speech voice, and whether reduced motion is enabled. Test on a desktop browser and at least one real Android phone before considering the interaction review complete.

## Functional checks

| ID | Area | Steps | Expected result |
|---|---|---|---|
| F01 | Welcome | Open prototype | Welcome screen, Spike, language switch and audio availability note appear. |
| F02 | Language | Switch English → Arabic → English | Text, direction and spoken language selection update; no stale screen content. |
| F03 | Start | Start with speech synthesis available | First prompt appears and target audio is spoken. |
| F04 | Audio unavailable | Use a browser context without speech synthesis | Start is disabled and the limitation is explained; no silent listening task is presented as complete. |
| F05 | Replay | Replay a rhyme or first-sound prompt | Target word and options are spoken again without overlapping a previous queue. |
| F06 | Correct answer | Select the intended picture | Supportive feedback appears and next action becomes available. |
| F07 | First non-matching choice | Select the other picture once | Calm support appears; no buzzer, penalty or score loss. |
| F08 | Repeated non-matching choice | Select the other picture again | The model is shown and the child can continue; no endless retry loop. |
| F09 | Syllable model | Start apple / banana prompt | A separate practice word (“rabbit”) is demonstrated with two visual hops; the target word is then spoken without displaying its answer count; no synthetic fragments such as “ap” / “ple” or “ba” / “na” are spoken. |
| F10 | Beat replay | Use “Listen and watch again” | The practice-word demonstration repeats, then the whole target word is replayed without revealing its beat count; the answer question is not shown before the audio/model sequence completes. |
| F11 | Beat choice | Select one, two or three dots | Correct choice gives supportive feedback; an alternate choice is handled without punitive language. |
| F12 | Finish | Complete the final prompt | Calm closing screen appears; replay and home actions work. |
| F13 | Exit | End a prompt, then restart | Speech queue is cancelled and a new session starts cleanly. |
| F14 | Beat-choice replay | Reach the one/two/three-dot question, then use the top replay button | The screen returns to the listening model, repeats the separate practice demonstration, replays the target word without revealing its answer count, and only then presents the question again. |
| F15 | Stale beat animation | Replay or leave while visual beat markers are appearing | Old marker callbacks do not continue changing a later screen; the new round remains responsive. |
| F16 | First incorrect picture | Choose the non-matching picture once | Supportive feedback is spoken to completion before the target/prompt/options are replayed; feedback is not cut off by the replay. |
| F17 | Second incorrect picture | Choose the non-matching picture twice | The correct picture is gently identified, the relationship is spoken as a model, and the child can continue without penalty language. |
| F18 | First incorrect beat count | Choose a non-matching beat count once | Supportive feedback completes, then the target word is replayed; the question remains available. |
| F19 | Second incorrect beat count | Choose a non-matching beat count twice | The correct beat choice is visually identified and the model is spoken without a buzzer, score loss or punitive wording. |
| F20 | Arabic practice model | Switch to Arabic and run the syllable practice model when available in the test build | The practice word and explanatory sentence are spoken in Arabic, not English with an Arabic voice; native review confirms the word segmentation and phrasing. |
| F21 | Cancelled speech callback | Exit or switch language while a queued utterance is speaking | No cancelled utterance callback starts another sentence or animation after the screen changes. |

## Accessibility and device checks

| ID | Area | Expected result |
|---|---|---|
| A01 | Reduced motion | Spike bounce and pulse animation are suppressed when the operating system requests reduced motion. |
| A02 | Keyboard | Focus is visible; primary actions can be reached and activated without a pointer. |
| A03 | Screen reader | Buttons have understandable accessible names; decorative art is not announced redundantly; the beat-marker group is announced as one labelled visual pattern. |
| A04 | Zoom / text scaling | Controls remain visible and do not overlap at enlarged browser text settings. |
| A05 | Small screen | Two choices remain readable and comfortably tappable in portrait orientation. |
| A06 | Arabic RTL | Text and controls follow RTL direction without clipped punctuation or reversed word order. |
| A07 | Speech voices | Verify that selected English and Arabic voices are intelligible and age-appropriate; do not assume every device has a suitable voice. |
| A08 | Speech interruption | Replay, exit and language switching do not leave old speech playing into a new screen. |

## Content review gates (not replaceable by software tests)

- English early-literacy reviewer approves rhyme pairs, word familiarity, accent assumptions and syllable analysis.
- MSA children's language reviewer approves the spoken vocabulary, initial-sound contrasts and natural pronunciation.
- Early-childhood educator confirms age fit, prompt count, pacing and response expectations for ages 4–5.
- Accessibility reviewer checks the full interaction with assistive technology.
- Illustrator/audio reviewer approves the final visual assets and human-recorded audio.

## Result recording

For each test, record **Pass / Fail / Blocked / Not run**, environment, date, tester, observed result and a linked issue for failures. Do not mark a test as passed merely because the source code contains the intended behavior.

**Evidence status:** This document defines a test plan only. No manual device test, child test, expert review or production approval is claimed by its creation.
