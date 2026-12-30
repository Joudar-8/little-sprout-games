# Game 30 — Sleepy Owl Bedtime: redesign specification v1

**Status:** Editorial design proposal; not approved for implementation or release.  
**Current engine:** `bedtime-owl` in `src/engines.js`.  
**Current catalogue title:** Sleepy Owl Bedtime.  
**Decision:** Rebuild from three disconnected picture associations into a gentle, flexible bedtime-preparation sequence that supports caregiver-led routines without prescribing one universal routine.

## 1. Evidence from the current implementation

The current engine cycles through three fixed prompts:
- a lamp/light prompt with moon as the expected answer;
- an owl prompt with bed as the expected answer;
- a sheep prompt with sleep as the expected answer.

The three rounds are picture associations, not a meaningful sequence. The first association is especially ambiguous: a lamp does not uniquely imply a moon, and bedtime routines do not necessarily begin when a child sees the moon. The final association (sheep → sleep) is a cultural cliché rather than a useful routine skill. The task also treats bedtime as a universal set of symbols rather than a family routine that varies.

## 2. Recommended learning outcome

The child practises recognising and ordering a few familiar, caregiver-approved steps that help them get ready for rest.

Observable outcomes:
1. Recognise familiar preparation actions (for example, putting toys away, using the bathroom, brushing teeth, changing into sleep clothes, choosing a story).
2. Put a small number of selected steps into a sensible order.
3. Understand that routines can differ between families and that the caregiver helps decide what applies.

This is a gentle routine and sequencing activity, not sleep training or medical advice.

## 3. Provisional age band

**Provisional target: 4–5 (Curious Explorer)** for a two- or three-step sequence. Educator review and child observation must confirm the fit.

- 3–4 adaptation: choose the next familiar step from two options, with caregiver narration.
- 4–5 core: arrange two or three familiar steps in an order that matches the family's routine.
- 5–6 extension: compare two plausible routines or identify a step that belongs before/after another, while accepting family variation.

Do not use the same fixed sequence for all ages.

## 4. Core interaction proposal

Use a caregiver-selected routine template:
1. Parent/caregiver chooses which steps are relevant and can reorder or hide steps before the child session.
2. The child sees a calm illustrated scene and chooses what comes next.
3. The activity gives a simple reason or transition (“After brushing teeth, we can choose a quiet story”).
4. The child completes a short two- or three-step sequence.
5. End with a calming choice such as selecting a story or saying goodnight to the character.

Possible steps are examples, not mandatory instructions: tidy a few toys, use the bathroom, brush teeth with age-appropriate caregiver supervision, put on sleep clothes, choose a story, cuddle a comfort item, or say goodnight. The family chooses which are appropriate.

## 5. Routine, health and family safeguards

- Do not claim that a particular routine guarantees sleep or prevents sleep problems.
- Do not prescribe bedtimes, sleep duration, feeding, medication, supplements or medical interventions.
- Do not shame a child for not being sleepy, being afraid, waking at night or having a different routine.
- Do not use “good children go to sleep” or reward/punishment framing.
- Do not imply that every child has a bedroom, bed, bath, toothbrush, stuffed toy or the same household schedule.
- Avoid culturally narrow symbols such as moon phases or counting sheep as required steps.
- Toothbrushing, bathroom and other hygiene actions must be represented safely and with caregiver support appropriate to age.
- Keep the caregiver in control of which steps are included; do not collect sensitive sleep or health data from the child.

## 6. Story and sensory direction

The owl character can provide continuity and warmth, but should not pressure the child to sleep or suggest that staying awake disappoints the character. Use soft but sufficiently contrasting colours, low visual clutter, slow optional transitions and quiet sound defaults. No sudden noises, flashing, countdowns or forced darkening of the screen.

## 7. Accessibility and inclusion

- Support narration, replay, clear labels and large touch targets.
- Do not communicate sequence through colour alone.
- Support reduced motion, screen readers and predictable focus order.
- Offer alternative actions for children who do not use spoken language or who follow a different family routine.
- Use diverse, non-stereotyped family and home illustrations.
- Avoid assuming a child sleeps alone or in a conventional bed.

## 8. Localization

Native reviewers must validate content for en-US, en-GB, fr-FR, sk-SK, cs-CZ, de-DE, hu-HU and Arabic. Review:
- local child-friendly terms for hygiene, sleep clothes, story time and rest;
- family and cultural variation in bedtime routines;
- Arabic RTL layouts and narration;
- whether an example is practical and safe in each locale.

Localization must adapt the examples, not merely translate the same fixed routine.

## 9. Acceptance gates before implementation

1. Early-years educator approves the objective and progression.
2. Caregiver review confirms routine customisation is understandable and useful.
3. Formative sessions verify children understand sequence rather than guessing picture pairs.
4. Every routine step has an age-appropriate safety review.
5. Accessibility and native-language reviews pass.
6. Tests cover reordered, omitted and duplicate steps, missing translations and multiple valid routine sequences.
7. No sleep/health data is collected beyond what is strictly necessary; privacy review approves any parent settings.

## 10. Product decision

**Replace the fixed three-association quiz.** Rebuild around a short, caregiver-configurable routine sequence and a calm ending. Accept multiple valid sequences and family differences. If caregiver customisation is not feasible, use a small set of explicitly optional sample routines rather than presenting one sequence as universal.

## 11. Explicit non-goals

This game is not sleep training, a sleep tracker, a behavioural compliance tool or a promise that following the activity will make a child fall asleep.
