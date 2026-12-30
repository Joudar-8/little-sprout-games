# MontiSprout — New-First Game Design Foundation v1

**Status:** Proposed design foundation for review and prototyping; not a final approved brand book or production specification.  
**Applies to:** New games across Little Sprout (3–4), Curious Explorer (4–5) and Little Builder (5–6).  
**Working rule:** Design the learning experience first. Reuse existing code only when it supports the approved experience without carrying forward weak assumptions.

## 1. Product design principle

MontiSprout games should feel like a coherent family of thoughtful play experiences, not a shelf of unrelated mini-games. Each game must combine:

1. a specific, observable learning objective;
2. a meaningful child decision or action;
3. a carefully paced progression;
4. feedback that helps the child notice or understand;
5. a distinct visual world that still belongs to MontiSprout;
6. an accessible and culturally adaptable interaction;
7. a credible stopping point and optional replay.

A beautiful screen cannot compensate for a weak learning objective. A sound learning objective cannot excuse confusing or inaccessible interaction.

## 2. New-first workflow

Every new game follows this order. A later stage cannot silently decide an earlier one.

| Gate | Deliverable | Required decision |
|---|---|---|
| 0. Curriculum gap | Short gap statement against the catalogue and activities | Why does this game need to exist? |
| 1. Learning brief | One primary observable objective, prerequisites and age rationale | What should the child do or understand? |
| 2. Play concept | Core loop, child choices, progression and feedback | Is it genuinely playful and meaningful? |
| 3. Visual concept | Moodboard, palette roles, character/object studies, screen composition | Does the visual system clarify the task? |
| 4. Interaction prototype | Clickable or playable low-fidelity model | Can a child understand what to do? |
| 5. Review | Educator, accessibility, safety, cultural and language review | What must change before implementation? |
| 6. Production build | Reusable components plus game-specific logic/assets | Does implementation match the approved design? |
| 7. Verification | Automated tests, supported-device tests and formative observations | What evidence supports acceptance? |

**Stop rule:** If the learning brief or play concept fails review, return to that gate. Do not spend time polishing art or production code for a weak concept.

## 3. Proposed visual direction

### Personality

Warm, curious, calm, imaginative, capable and kind. The product should feel premium through consistency, clarity, illustration quality and thoughtful interaction—not through visual noise, excessive gradients or arcade reward effects.

### Illustration language

- Original, coherent illustrated assets with a stable shape vocabulary and controlled line weight.
- Rounded but not babyish forms; characters have recognisable silhouettes and expressive but restrained faces.
- Textures and small details are used only when they help setting, story or task comprehension.
- Lighting and perspective remain consistent within an asset family.
- Learning-critical objects must be recognisable at actual mobile display size.
- Avoid emoji as final artwork; they are temporary placeholders only.
- Maintain model sheets for recurring characters and record asset source, creator, licence, version and intended use.
- Do not use generated art as final factual reference for animals, plants, tools, safety actions or scientific processes without subject review.

### Composition

- One dominant learning focus per screen.
- Keep decorative scenery behind the task and reduce it further when the child is making a choice.
- Use whitespace to separate choices; never make a child search through decorative clutter.
- Prefer large, stable tap targets and generous spacing.
- Keep navigation controls in consistent locations.
- Use motion to reveal cause and effect, not as constant decoration.

## 4. Proposed colour architecture

The following is a **candidate palette for prototype exploration**, not a final approved palette. Contrast, colour-vision, dark/light context and device rendering must be tested before implementation.

| Role | Candidate token | Candidate value | Intended use |
|---|---|---|---|
| Ink | `--ms-ink` | `#263746` | Main text and high-contrast outlines |
| Paper | `--ms-paper` | `#F7F6F0` | Calm global background |
| White surface | `--ms-surface` | `#FFFFFF` | Cards and task surfaces |
| Meadow | `--ms-meadow` | `#2F7667` | Primary actions and selected state with non-colour cue |
| Leaf | `--ms-leaf` | `#A8C98A` | Secondary environmental accent |
| Sky | `--ms-sky` | `#8BB9D8` | Informational/environment accent |
| Sun | `--ms-sun` | `#F2C66D` | Warm highlight, never small white-text button |
| Clay | `--ms-clay` | `#D97862` | Warm accent and illustration detail |
| Lavender | `--ms-lavender` | `#A99BCB` | Secondary accent |
| Caution | `--ms-caution` | `#8A5A18` | Caution text/icon with explicit label |
| Error | `--ms-error` | `#A33E43` | Error text/icon with explicit label |

Rules:
- Use Ink on light surfaces; do not put small white text on Sun, Leaf, Sky, Clay or Lavender without a measured contrast result.
- Use white text on Meadow only after verifying the rendered contrast and font weight at actual sizes.
- Never communicate correctness, danger, category or instruction through colour alone. Pair colour with shape, icon, text, pattern, position or audio.
- Do not encode gender or age bands with stereotyped colour schemes.
- Each game may have a small scene accent, but shared controls and semantic states remain consistent.
- Avoid making every game a rainbow. Two or three purposeful accents are usually enough.

## 5. Age-band experience principles

| Dimension | Little Sprout (3–4) | Curious Explorer (4–5) | Little Builder (5–6) |
|---|---|---|---|
| Task focus | One clear goal at a time | Simple relationships and choices | Planning, testing or explaining |
| Prompt | Short, concrete, narrated optionally | Short prompt with a simple reason | Clear challenge with room to plan |
| Choice load | Small, large targets | Moderate choices with clear spacing | More complex only when objective requires it |
| Scaffolding | Demonstration and gentle hint | Graduated hint after an attempt | Strategy cue, replay and self-correction |
| Feedback | Specific and reassuring | Explain a simple relationship | Help compare strategy and outcome |
| Session | Usually 4–6 minutes | Usually 5–8 minutes | Usually 7–10 minutes |
| Ending | Clear finish; optional replay | Clear finish; optional challenge | Reflection and optional extension |

These are design ranges, not hard limits. Do not stretch a game to fill its time target. No speed timers, forced long sessions, pressure streaks or punitive lives.

## 6. Typography, scripts and sound

- Select fonts only after checking licence, legibility, diacritics and full glyph coverage for every supported script.
- Audit the currently declared Nunito usage: repository inspection found no bundled WOFF/TTF/OTF font, so the actual rendered face may fall back to a platform font. Do not assume Nunito is reliably loaded.
- Arabic requires shaping, right-to-left layout and correct punctuation/number handling; test mixed Arabic/Latin strings.
- Slovak, Czech, German, Hungarian and French require full diacritic and line-wrap checks.
- Essential instructions must remain understandable without sound; narration is optional and caregiver-controllable.
- Use original, consistent audio cues at controlled loudness. Avoid overlapping speech, music and effects.
- Respect reduced-motion settings and provide predictable, interruptible animation.

## 7. Standard game specification template

Every game brief must include:

1. Working title and unique catalogue role.
2. Age-band hypothesis and developmental rationale.
3. Curriculum gap and nearby games/activities it must not duplicate.
4. One observable primary learning objective.
5. Prerequisite skills and exclusions (what the game does not claim to teach).
6. Core loop in child-action language.
7. Screen-by-screen flow and interaction states.
8. Progression: what changes and why it becomes harder.
9. Content bank, accepted answers, distractor rationale and variation strategy.
10. Feedback and recovery after errors.
11. Visual brief: setting, characters, object model sheets, palette roles and composition.
12. Audio, text and narration requirements.
13. Accessibility and sensory-load requirements.
14. Safety, emotional and cultural boundaries.
15. Locale-specific adaptations and native review requirements.
16. Session target and natural stopping point.
17. Formative questions for educator/caregiver review.
18. Acceptance criteria and required test evidence.
19. Asset list with rights/licence and version tracking.
20. Explicit approval status for concept, visuals, implementation and release.

## 8. Review scorecard

Score each dimension from 1 to 5. A low score cannot be averaged away by attractive art.

| Dimension | Review question | Minimum for prototype approval |
|---|---|---:|
| Learning clarity | Is the objective observable and singular? | 4 |
| Distinct value | Does it add something not already covered? | 4 |
| Child agency | Does the child make meaningful choices? | 4 |
| Age fit | Are language, motor and reasoning demands suitable? | 4 |
| Feedback | Does feedback help understanding and recovery? | 4 |
| Visual clarity | Does art direct attention to the task? | 4 |
| Accessibility | Are alternatives and non-colour cues present? | 4 |
| Safety and emotional care | Are risks and pressure removed? | 5 |
| Replay quality | Does variation preserve the objective? | 3 |
| Locale readiness | Can content be reviewed and adapted correctly? | 4 |

Any unresolved safety issue blocks progression regardless of total score. Educator review and child/caregiver formative sessions remain required before production acceptance.

## 9. Reuse policy for existing code

Existing code is a technical resource, not a product requirement.

Reuse a component only when:
- its interaction semantics match the approved concept;
- accessibility and responsive behaviour are sound;
- it does not force fixed answers or progression that contradict the learning design;
- tests can cover its important states;
- it is cheaper and safer to adapt than replace.

Rebuild when the old engine constrains meaningful choice, progression, accessibility, localization or content accuracy. Do not port old emoji, fixed rounds, scoring assumptions or weak distractors simply to save time.

## 10. First prototype set

The first three candidates are specified separately in `docs/first_three_new_game_concepts_v1.md`. They are deliberately provisional: their purpose is to test the design process and range of interaction, not to reserve catalogue slots or claim educator approval.

## 11. Approval and change control

This foundation is proposed for product-owner review. It does not authorise:
- deleting or disabling existing catalogue entries;
- changing production colour tokens or app-wide UI;
- generating a large final asset batch;
- assigning final age bands without educator review;
- adding catalogue entries or promising subscription quantities;
- merging to `master`, production deployment or Play Store publication.

**Next gate:** review the three prototype concepts, select one to take into a visual interaction prototype, then conduct a structured design critique before production implementation.
