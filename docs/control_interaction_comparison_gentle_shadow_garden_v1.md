# Gentle Shadow Garden — Control Interaction Comparison v1

**Status:** design experiment only; not approved for implementation or production.  
**Related prototype:** `gentle-shadow-garden-ar-rtl-v1.html`  
**Target cohort:** Little Sprout, ages 3–4.

## Decision to investigate

Do not assume a fine-grained range slider is the best primary control for this age group. Compare two interaction models against the same learning objective and visual scene:

- **A — Continuous slider:** child moves the object along a track. The existing prototype also provides directional nudge buttons.
- **B — Three large tap targets:** “قرب المصباح” (near the lamp), “في المنتصف” (in the middle), and “قرب الشاشة” (near the screen). Selecting a target moves the object to one of three stable positions. The scene itself remains left-to-right because the physical relationship must not reverse in RTL.

A third option, **C — large drag handle with snap points**, may be considered later if A and B reveal different strengths. Do not combine all three in one first test; that would add complexity and confound the comparison.

## What must remain identical

- Fixed lamp and fixed screen.
- Same object, shadow silhouette, scale mapping, prompts, demonstration sequence, and feedback.
- Same number of decisions and same learning objective.
- No timer, score pressure, penalty, or reward for speed.
- Same viewport sizes and device input conditions when comparing variants.

Only the primary movement control changes. In variant B, the three targets should have generous touch areas (at least 48 CSS px, preferably larger for this cohort), visible selected state, and accessible names. Avoid relying on colour alone.

## Questions the comparison must answer

1. Can a child understand how to move the object without adult instruction?
2. Can the child make the intended movement with a manageable number of attempts?
3. Does the control distract from noticing the shadow-size relationship?
4. Can the child repeat a movement and reverse it intentionally?
5. Does the child transfer the observation to the watering-can prediction?
6. Can a caregiver understand the interaction without explaining the answer?

Do not equate a correct final choice with learning. Observe whether the child attends to the relationship and can apply it to the second object.

## Proposed observation protocol

Use short, supervised sessions with informed caregiver consent and no collection of identifying child data. Counterbalance which control is tried first where practical. Record only anonymous observation notes:

- independent start / needed prompt;
- successful movement / repeated attempts;
- accidental activation or motor difficulty;
- whether the child watches the shadow while moving;
- whether the child can explain or demonstrate the relationship in their own way;
- transfer to the second object.

A small formative sample can reveal usability problems but cannot establish educational efficacy. Do not publish a numerical winner from an informal sample.

## Code-review findings from the current Arabic prototype

These are static source inspections, not browser, screen-reader, or child tests:

- The range input has a live `aria-valuetext` update in Arabic and an `aria-describedby` hint.
- Directional buttons are present alongside the range input, which gives a non-slider alternative but is not yet a clean A/B comparison.
- Stage rendering replaces the contents of `#screen` with `innerHTML`. After a stage transition, keyboard focus is not explicitly moved to the new heading or first meaningful control. This should be fixed and tested before any accessibility claim.
- The demo buttons update the range input and dispatch an input event; verify this interaction in real browsers and assistive technology.
- The scene is deliberately LTR inside the RTL page. Keep that physical coordinate system stable.
- The progress indicator's accessible label is static; consider exposing the current stage and total stages if it is useful and understandable, without creating noisy announcements.

## Acceptance criteria before choosing a control

- Both variants complete the same learning sequence without broken state or misleading feedback.
- Keyboard operation and visible focus are verified.
- Screen-reader labels and live announcements are manually checked with at least one supported screen reader; code inspection alone is insufficient.
- Touch targets and layout are checked at 320 px and 360 px viewport widths in a real browser.
- No critical interaction relies only on colour, hover, fine motor precision, or time pressure.
- A child-development/early-years reviewer and a native Arabic language reviewer inspect the Arabic prompts and interaction.
- Any child-facing formative observation is supervised, consented, privacy-minimising, and documented separately.

## Current decision

Keep the existing slider-plus-nudge prototype as **Variant A draft**. Design **Variant B** as a separate prototype before deciding. Do not replace the slider based on age assumptions alone, and do not integrate either variant into the Android runtime yet.
