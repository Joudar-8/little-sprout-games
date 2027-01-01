# LS-G07 — Pattern Garden (PT-06 revision 0.2)

**Age:** Little Sprout, 3–4  
**Learning strand:** Early patterning / visible AB repetition  
**Status:** Revised low-fidelity owner-review prototype, incorporating the product owner's feedback.

## What changed after review
- Removed the train/carriage metaphor and renamed the game **Pattern Garden / حديقة الأنماط**. The pictures are not carriages, so the old metaphor was misleading.
- Removed duplicate/secondary title treatment; the game has one clear main title.
- Added spoken instructions and spoken positive/incorrect feedback using the browser's built-in speech synthesis when available.
- Added a short applause sound after a correct answer.
- Correct answers advance automatically after the spoken praise; there is no “next pattern” button.
- Kept the child-facing feedback visual-light so success does not depend on reading.
- Added a **Change pictures** control. It changes the A/B picture pair while preserving the AB learning objective.
- The three core rounds still practise AB, but use distinct picture families. The change control offers alternatives within each round.

## Learning objective
Copy and continue a visible AB repeating pattern. The child sees A-B-A-B and chooses the next item from two picture options. The child is not asked to infer a hidden rule or build AAB/ABB; those belong to later levels.

## Interaction
- Tap one of two large picture choices.
- Incorrect choice: calm spoken prompt to look/listen again; the child stays in the same round.
- Correct choice: spoken praise plus brief applause, then automatic transition to the next round.
- Change pictures: cycles through alternative pairs without changing the AB rule.
- No drag, timer, score, streak, ranking or penalty.

## Audio and compatibility
Speech uses the browser's built-in SpeechSynthesis API and requests en-US or ar-SA. Actual voice availability and pronunciation depend on the browser/device and installed voices; this prototype does not contain approved studio recordings. If speech synthesis is unavailable, the task remains visually usable and the transition uses a short fallback delay. The applause is generated locally by Web Audio and does not download audio.

## Run
Open `index.html` in a modern browser. For best voice support, test in Chrome with device volume on. The browser may require the first tap (“Let's play”) before it permits speech.

## Evidence boundary
This is a low-fidelity prototype. No browser/device visual QA, real-device Arabic voice quality check, child/caregiver study or educator observation is claimed. Emoji remain temporary placeholders, not approved final illustrations. No production/runtime files were changed.
