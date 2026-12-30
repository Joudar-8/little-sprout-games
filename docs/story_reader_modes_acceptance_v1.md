# Story Reader Modes — Product and Engineering Acceptance Specification v1

**Status:** implementation specification; not yet implemented or educator-approved.  
**Target branch:** `phase-story-reader-modes`  
**Scope:** story reading experience only. This document does not approve new story scripts, narration assets, illustrations, subscriptions, or production release.

## Product intent

Every story should work in two contexts:
- **Anytime reading:** curious, lively presentation suitable for daytime or ordinary shared reading.
- **Bedtime reading:** calmer presentation and pacing that supports winding down without making the story dull or removing its narrative payoff.

The story itself remains the same canonical narrative in both modes. Do not create a shorter, less complete bedtime story by silently dropping plot events or the learning outcome.

## Required reader behavior

1. Show an explicit, localized mode selector: Anytime and Bedtime.
2. Default to Anytime for a newly opened story; do not silently infer bedtime from device time or location.
3. Changing mode must preserve the current story and page.
4. Bedtime mode must never start narration automatically. It should stop any narration already in progress when selected.
5. Anytime mode must also avoid surprise autoplay on initial open. Narration starts only after a clear user action. Page navigation must not unexpectedly restart speech.
6. Keep a visible, accessible listen control when audio text exists in the selected audio language. Hide it when the audio text is unavailable; never substitute another language silently.
7. Respect reduced-motion preferences. Bedtime mode must not add flashing, countdowns, urgency, or high-energy animation.
8. Keep navigation predictable, keyboard accessible, and usable with touch targets.
9. On the final page, show the story's learning takeaway, naturally connected to what the characters did. Do not present it as a quiz or moral lecture.
10. Offer one optional caregiver conversation question on the final page. It must not block story completion or be read aloud automatically.
11. If metadata is missing in the selected learning locale, the story must be unavailable in that locale rather than showing English metadata under a translated story.
12. The reader must remain understandable without narration.

## Content model

Each story must supply localized metadata for every locale in which the story is available:
- `learningObjective`: internal editorial objective; parent-facing, concise.
- `takeaway`: one child-friendly sentence shown at the end of the story.
- `caregiverQuestion`: one optional open-ended question for shared conversation.

The existing story availability guard must validate the title, every page, and all required end-of-story metadata. Do not weaken the no-fallback locale guard.

## Editorial requirements

- The learning takeaway must be earned by the plot, not appended as an unrelated slogan.
- The caregiver question should invite the child to describe, imagine, or reflect; avoid testing or correcting the child.
- Bedtime presentation changes atmosphere and interaction pacing, not the truth, safety, or resolution of the story.
- Suspense remains gentle curiosity. Do not introduce frightening uncertainty or unresolved danger in bedtime mode.
- For ages 3–4, use concrete language and one clear emotional/learning idea.
- For ages 4–5, support observation and simple reasoning.
- For ages 5–6, allow more than one plausible idea and reflect on planning or perspective-taking.
- Do not assume that a single script is age-appropriate for all three age bands.

## Localization and accessibility

- All visible mode labels, takeaway text, caregiver questions, accessible names, and reader instructions must be translated and reviewed by a native speaker for every supported locale.
- Locale completeness tests must cover all story metadata as well as titles and pages.
- Preserve right-to-left layout for Arabic and correct text direction in mixed-language controls.
- Avoid relying on color or emoji alone to communicate selected mode.
- Narration language follows the child's explicit audio-language setting, with the existing learning-language fallback only where audio-language is unset. It must never fall back to the interface language merely because the user interface is Arabic or another locale.

## Automated acceptance tests

- Every listed story has complete title, pages, learning objective, takeaway, and caregiver question in each supported locale.
- Unknown/unregistered locales never fall back to English.
- Missing end metadata makes the story unavailable in that locale.
- Switching modes preserves story ID and page index.
- Selecting Bedtime stops speech and does not trigger a new speech request.
- Opening a story and navigating pages does not trigger autoplay in either mode.
- Listen control is absent when the selected audio locale has no text.
- Selecting a different audio locale reads only the corresponding localized page text.
- Final-page metadata is shown once and is not shown on earlier pages.
- Reduced-motion preference remains respected in both modes.

## Manual validation before release

- Test on narrow Android screens, tablet layout, keyboard navigation, screen reader labels, Arabic RTL, and reduced-motion settings.
- Conduct read-aloud sessions with caregivers and children in each target age band.
- Have an early-childhood educator review the story objective, takeaway, and caregiver question.
- Have native-language reviewers read every script aloud; machine translation alone is not acceptance.
- Verify that bedtime mode is genuinely calmer without becoming boring, overly slow, or artificially truncated.

## Out of scope

- Adding Dutch to the language registry.
- Publishing new stories or story audio.
- Promising a quarterly content quantity.
- Subscription entitlements or payment integration.
- Production Firebase configuration or deployment.
