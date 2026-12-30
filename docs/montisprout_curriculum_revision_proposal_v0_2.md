# MontiSprout — Curriculum Revision Proposal v0.2
## Consolidated review of v0.1 and proposed learning architecture

**Version:** 0.2 — owner discussion proposal  
**Status:** Proposed revision; not yet approved by the product owner, educator-reviewed, child-tested, or production-ready.  
**Baseline:** [Master Learning Curriculum v0.1](./montisprout_master_learning_curriculum_45_games_21_stories_21_activities_v0_1.md)  
**Branch:** `curriculum-master-plan-v0-2`  
**Scope:** Curriculum architecture, language strategy, pilot design, parent experience, assessment, and implementation principles.  
**Important boundary:** This document does not authorize runtime changes, deletion or migration of existing game IDs, implementation of new games, or release.

---

## 1. Executive decision

Two independent reviews broadly support the ethical and educational foundation of v0.1. They also identify that v0.1 is a strong long-range blueprint, not yet an implementation-ready curriculum or a realistic first-release scope.

This revision proposes five changes:

1. Move from three separate content lists to **integrated learning units** that connect a game, an original story, and an optional real-world activity around a shared learning intention.
2. Add explicit coverage for **early language foundations, fine- and gross-motor development, emotional regulation, relationships, and personal-safety boundaries**.
3. Establish **one shared developmental and learning framework with independent language-specific learning tracks**. No language is the master language and no phonics or early-literacy sequence is translated mechanically from another language.
4. Define a child-respectful **adaptation and evidence model**, alongside a modular technical architecture that reuses interaction code without flattening educational differences.
5. Replace the assumption of building a large catalogue first with a **small integrated pilot bundle**, followed by evidence-informed expansion.

The 45 games, 21 stories, and 21 activities remain long-term planning capacity targets only. They are not release quotas and must never justify weak, duplicated, or rushed content.

## 2. Decisions from the two reviews

| Review observation | Proposed decision | Reason / boundary |
|---|---|---|
| Strong ethical promise, age bands, Montessori-informed principles, evidence ladder and child-safe tone | Retain | These are foundational product principles, not optional features. |
| Missing explicit phonological-awareness progression | Add to the shared language-development map, implemented through locale-specific tracks | Rhymes, syllables, phonemes and sound-letter relationships differ by language and orthography. |
| Fine-motor and pre-writing preparation are underrepresented | Add fine-motor, visual-motor and mark-making opportunities | Do not equate readiness with formal handwriting or require precise tracing on a touchscreen. |
| Gross-motor learning is underrepresented | Add offline movement experiences and caregiver prompts | A screen cannot replace running, balancing, manipulating real objects or outdoor play. |
| Some proposed cognitive demands may be too high for the youngest band | Re-audit every item against the actual task, scaffold and observed comprehension | Age labels and C-levels are hypotheses, not proof of developmental fit. |
| Emotional learning needs regulation, frustration support, separation feelings and body boundaries | Expand the social-emotional and safety strand | Teach help-seeking, consent, trusted adults and simple body autonomy without frightening or burdening children. |
| Games, stories and activities are separate lists | Reorganize planning around integrated units | The child and parent should experience continuity rather than unrelated catalogue items. |
| Repetition across themes may be accidental | Add an overlap and progression map | Repetition is justified only when the learning demand changes meaningfully and the progression is documented. |
| No explicit adaptation rules | Define scaffold, simplify, repeat, vary and extend rules | Adaptation must support the child, not diagnose or rank them. |
| 87 experiences are too large for a first release | Use one pilot bundle before expanding | Validate the learning-unit model, content workflow and parent journey before scaling. |
| Reusable interaction mechanics can reduce engineering cost | Separate interaction engine, learning design and creative expression | Shared code must not make distinct games pedagogically interchangeable. |
| Parent needs a clear “what next?” path and short offline option | Add a calm parent-guided pathway and 5-minute activity variant | Suggestions remain optional; no streaks, guilt or pressure. |
| Daily screen controls are missing | Add parent-configurable screen-use controls to product requirements | Session length is not a daily family limit. Exact health guidance must be age-specific and checked against current authoritative guidance before product copy is published. |

## 3. Shared curriculum framework

The shared framework defines developmental intentions and observable learning opportunities across the 3–6 age range. It does **not** prescribe identical words, sounds, letters, examples or literacy sequences across locales.

### 3.1 Revised learning strands

The nine strands in v0.1 are retained and made more explicit:

1. **Oral language and communication:** listening, conversation, vocabulary, narrative, describing, asking and answering.
2. **Early literacy foundations:** sound awareness, rhyme, syllables, phonological and phonemic awareness where appropriate, print awareness, letter knowledge and emergent writing — always locale-specific.
3. **Early mathematics:** quantity, one-to-one correspondence, cardinality, comparison, shape, pattern, spatial reasoning and informal measurement.
4. **Science, nature and inquiry:** noticing, wondering, observing, comparing, predicting and describing evidence.
5. **Sensorial exploration:** discrimination of sound, shape, size, texture concepts, weight and other properties, with real-world sensory experiences encouraged.
6. **Logic and problem-solving:** classification, sequence, pattern, flexible thinking and simple planning.
7. **Fine-motor and visual-motor development:** grasp opportunities with real tools, bilateral coordination, hand strength, manipulation, construction, drawing and mark-making.
8. **Gross-motor and body awareness:** balance, movement, coordination, spatial awareness, rhythm and safe active play, primarily offline.
9. **Practical life, social-emotional development and safety:** independence, care, cooperation, emotion recognition and regulation with adult support, relationships, body boundaries, help-seeking and everyday safety.

Creativity, music, imagination and executive-function foundations remain cross-cutting design qualities. They should be visible in the unit map and not forced into a separate game quota.

### 3.2 Age bands remain flexible

- **Little Sprout (3–4):** concrete exploration, imitation, matching, short familiar routines, simple cause-and-effect and co-play. A task should become understandable after a brief demonstration.
- **Curious Explorer (4–5):** comparison, classification, early sound play, short narratives, simple predictions, increasingly controlled manipulation and supported explanations.
- **Little Builder (5–6):** planning, combining ideas, revising a strategy, explaining a simple relationship, emergent literacy and transferring learning to a new example.

Age bands are planning guides, not diagnostic categories or hard gates. Every specification must explain its entry point, scaffold, accessible response routes and simplification path.

### 3.3 Cognitive demand review

Keep C1–C5 from v0.1, but require reviewers to score the *actual interaction*, not the title or intended concept. The specification must state:

- What the child must notice or remember.
- How many decisions and steps are required.
- Whether the task depends on language comprehension, motor precision, memory or prior experience.
- What is demonstrated before the child is asked to act.
- What a child can do if they do not yet understand the main task.

Specific review flags:
- Three-event sequencing for ages 3–4 must begin with familiar, modelled events and must not assume independent narrative sequencing.
- Pattern work for ages 3–4 should start with copying or completing a clearly modelled AB pattern; independent creation is a later extension, not an entry requirement.
- “Fair test” and controlled-variable reasoning should not be a default independent expectation for ages 5–6. Use adult-led demonstration, noticing and comparing one changed feature instead.
- Fine-motor tasks must not turn touchscreen accuracy into a proxy for hand development or writing readiness.

## 4. Language strategy: one framework, independent language tracks

### 4.1 Product decision

The approved direction for this proposal is:

**A common curriculum framework developed in parallel with independent language-specific learning tracks.**

There is no single master editorial language. Arabic, English, Slovak and any future locale are peers. Each language track must be authored or adapted by qualified native-language early-literacy and editorial reviewers.

### 4.2 What is shared

The following can be shared across locales when developmentally and culturally appropriate:

- Broad learning intentions and age-band rationale.
- Cognitive-demand definitions and scaffolding principles.
- Interaction accessibility principles.
- Safety, privacy and parent-control requirements.
- Evidence levels and reporting limitations.
- Unit structure and specification template.
- Non-language-specific design and QA processes.

### 4.3 What must be independent

The following require locale-specific design and review:

- Phonological and phonemic awareness sequence.
- Rhyme, syllable, onset, phoneme and sound discrimination activities.
- Letter names, letter sounds, grapheme-phoneme relationships and orthographic conventions.
- Vocabulary selection, sentence length, grammar and read-aloud rhythm.
- Story dialogue, humour, idioms, names, family contexts and cultural references.
- Number words, counting language and relevant notation conventions where they affect the task.
- Narration, pronunciation, speech pace, captions and audio alternatives.
- Assessment prompts and acceptable responses in the language.

Translation may support interface strings, but it does not constitute a validated literacy activity.

### 4.4 Locale-specific review gates

Each language track must have:
1. A native-language early-literacy reviewer.
2. A native-language editor experienced with the intended age range.
3. Read-aloud review for naturalness, rhythm and comprehension.
4. Orthography and typography QA, including shaping and directionality where relevant.
5. A review of dialect/register choices and family-cultural assumptions.
6. Formative comprehension review with caregivers and children, with consent and privacy minimisation.

For Arabic, explicitly test RTL layout, Arabic shaping and joining, punctuation, diacritics where used, numerals, mixed-direction strings, and the distinction between letter names, letter sounds and short-vowel instruction. Do not treat Arabic phonics as a translated English phonics sequence.

For Slovak, English and other locales, document the relevant sound-letter, spelling and early-literacy progression independently rather than assuming equivalence.

## 5. Integrated learning units

The primary planning object should become a **Learning Unit**, not an isolated game/story/activity row.

Each unit contains:
- One primary learning intention.
- A defined age-band entry point and progression.
- One game or interactive experience.
- One original story or shared-reading experience.
- One optional real-world activity.
- A parent-facing explanation and optional conversation prompt.
- Locale-specific content requirements where language is involved.
- Evidence limits and acceptance criteria.

A unit does not have to force all three formats into every child session. The formats are linked for coherence but remain independently usable.

### 5.1 Illustrative unit: “Listen, Notice and Tell” (Curious Explorer, 4–5)

This is a **pilot candidate**, not an approved content specification.

| Component | Illustrative direction | Shared learning intention |
|---|---|---|
| Interactive experience | Listen to familiar environmental sounds, compare two sounds, and identify a match or describe a difference | Attend to and compare auditory information |
| Original story | A playful character follows a series of everyday sounds and discovers an unexpected source | Listening, vocabulary, narrative and curiosity |
| Offline activity | A short “sound walk” at home or outdoors with an adult; notice and talk about two or three safe sounds | Transfer listening and descriptive language to a real context |

The sound content, vocabulary, story text, prompts and any phonological-awareness extension must be authored separately for each language. A later locale-specific extension may explore rhyme, syllables or phonemes only where a native early-literacy reviewer confirms the sequence and suitability.

The unit is useful as a pilot because it can test the shared unit structure and language-track workflow. It does not by itself validate the full literacy curriculum.

### 5.2 Unit map and overlap control

Create a curriculum matrix with one row per unit and fields for:
- Unit ID and title.
- Age band and cognitive demand.
- Primary and secondary strands.
- Game, story and activity IDs.
- Prerequisites and next-step skills.
- Locale-specific components.
- Existing catalogue concepts that may map to the unit.
- Similar units and reason for any repetition.
- Review status and evidence.

A repeated theme (plant, bridge, cloud, map, table, etc.) is acceptable only if the child is practising a meaningfully different skill or applying a previous skill at a more demanding level. Theme changes alone do not count as progression.

## 6. Emotional development, relationships and personal safety

Expand the social-emotional strand to include:

- Naming a range of feelings without labelling feelings as bad.
- Noticing body clues and practising simple calming options with adult support.
- Handling frustration, waiting, mistakes and trying another approach.
- Separation feelings and transitions, without implying that a child must stop feeling upset.
- Empathy, listening, taking turns and repairing small social misunderstandings.
- Asking for help and identifying trusted adults.
- Body autonomy and simple, age-appropriate boundaries: the child can say no to unwanted touch, can move away when possible, and should tell a trusted adult if something feels wrong.
- Respecting other people's boundaries and asking before touching or taking.

Safety content must never place responsibility for preventing abuse or managing an unsafe adult on the child. Avoid frightening scenarios, graphic detail, secrecy games, or promises that every trusted adult will always respond perfectly. Caregiver guidance and specialist review are mandatory for body-safety content.

## 7. Fine-motor, emergent writing and gross-motor design

### 7.1 Fine-motor and emergent writing

The curriculum should offer varied, low-pressure preparation through:
- Pinching, placing, threading and manipulating large safe objects offline.
- Building, stacking, fitting and rotating objects.
- Drawing, scribbling, making marks and experimenting with lines and shapes.
- Using age-appropriate crayons, chunky pencils, chalk or other real materials with adult oversight.
- Coordinating eyes and hands during real-world tasks.

On-screen tracing may be an optional visual activity, but it must not be presented as proof of pencil grip, handwriting readiness or fine-motor mastery. Avoid forcing one grip style or requiring prolonged repetitive tracing.

### 7.2 Gross-motor and body awareness

Provide offline movement prompts such as balance, stepping, reaching, gentle rhythm, body-position awareness and safe obstacle play. Each activity must specify a safe space, adult supervision where needed, accessibility alternatives and a natural stopping point. Do not use the phone as a movement tracker or require filming the child.

## 8. Adaptive learning rules

Adaptation should be transparent, gentle and reversible. It is not a diagnosis and must not create a hidden child ranking.

### 8.1 Response model

For each task, record only the minimum information required to describe the interaction:
- Attempt outcome.
- Whether a hint, model or demonstration was used.
- Whether the response was independent in that session.
- Whether the child chose to replay or stop.
- Whether the task was simplified or extended.

Do not infer attention, intelligence, developmental delay, emotional state or mastery from taps, speed or session duration.

### 8.2 Adaptation policy

| Observed interaction | Recommended response |
|---|---|
| Child explores without attempting the target | Offer a brief model or invitation; do not mark as failure. |
| Child makes an incorrect attempt | Give a neutral, informative cue and allow another attempt. |
| Child remains unsure after a cue | Reduce the number of choices, make the contrast clearer or demonstrate one step. |
| Child succeeds with a model | Offer a similar practice item with the model still available or gradually reduced. |
| Child succeeds independently once | Offer another equivalent example, not an automatic jump to a much harder level. |
| Child succeeds across varied examples | Offer a modest extension or real-world transfer prompt. |
| Child disengages, becomes frustrated or stops | Offer a calm stopping point; never force continuation or imply failure. |

A small number of attempts in one session is not enough to conclude that a skill is mastered or not mastered. The product should avoid escalating difficulty based only on speed or one successful response.

## 9. Evidence model and parent summaries

Retain E0–E4, with a stricter distinction between interaction telemetry and learning evidence.

- E0: exploration or exposure.
- E1: supported attempt (prompt, model or demonstration used).
- E2: independent response within the current task/session.
- E3: application to a new example or context.
- E4: cautious evidence across multiple occasions and contexts, under a defined review process.

E4 must not be inferred automatically from repeated app sessions alone. A real-world transfer claim requires evidence that the transfer activity actually occurred; an optional parent prompt is not proof that it happened.

A future data model may add an optional, versioned support descriptor (for example, model shown, verbal hint, reduced choices, independent). This is a **future technical proposal only**. No Firestore schema, `submitLearningSession` implementation, historical record migration or analytics change is authorized by this curriculum document.

Parent summaries should state:
- What the child explored or practised.
- What support was available or used, when known.
- What the session observation does and does not establish.
- One optional, no-cost offline extension.

Do not describe a child as behind, advanced, gifted, delayed or mastered based on routine app telemetry.

## 10. Reusable interaction architecture

Separate three layers:

1. **Interaction mechanics:** reusable patterns such as matching, sorting, arranging, selecting, tracing/mark-making, listening, building, comparing or sequencing.
2. **Learning design:** objective, age fit, cognitive demand, prerequisites, scaffolding, feedback, transfer and evidence limits.
3. **Creative expression:** story world, characters, art direction, sound, language, objects and emotional tone.

A preliminary library of 6–8 reusable mechanics may be explored during technical design. This number is a hypothesis, not a requirement. The architecture must support genuinely different mechanics where a learning objective requires them.

Reuse code and accessibility components; do not reuse a learning task merely to fill the catalogue. A mechanic is not a curriculum item, and a new theme is not automatically a new game.

## 11. Parent experience and screen-use controls

The parent area should make the next step clear without creating pressure.

Proposed parent experience:
- A calm “suggested next” route based on age-band and unit availability.
- A short interactive experience with a natural end.
- An optional story for shared reading or bedtime.
- An optional real-world activity with a **5-minute busy-day variant** where feasible.
- A concise, non-diagnostic learning summary.
- Parent controls for daily screen-use limits, reminders if desired, and an easy exit.

The suggested route is not a daily obligation. Do not use streaks, guilt messages, child-facing timers, loss aversion or rewards for extending screen time.

Session-duration ranges in v0.1 remain design guidance, not recommended daily allowances. Before publishing daily screen-time guidance, verify the current age-specific recommendations from authoritative public-health sources and distinguish sedentary screen time from video calls or other categories where the source does so. Parent controls should be configurable rather than hard-coding one universal limit for all families.


### 11.1 Parent-configurable session timer and protected completion

The parent timer is an **optional, parent-controlled session limit**, configured before the child starts a game or story. It is not a child-facing countdown challenge and must never pressure the child to play faster.

**Configuration**
- Provide simple presets of **3, 5 and 10 minutes**.
- Also provide a custom duration chosen by the parent.
- The setting is optional; the parent may choose no session timer.
- Protect timer settings and changes behind the parent-gated area.
- The selected duration applies to the child's active session, including game play and story reading, rather than resetting every time the child opens a new screen within that session.

**Expiry behavior**
1. When the selected time expires, mark the session as “time reached / finish current activity”; do not abruptly close the game, stop narration mid-sentence, or eject the child from a story.
2. Allow the child to finish the **current bounded activity or story section**. Do not allow starting another game, another story, or a new activity after the expiry has been reached.
3. For an activity with no clear natural endpoint, provide a short, safe completion point (for example, finish the current small round or save at the next natural checkpoint). Do not require an open-ended task to continue indefinitely.
4. Then show a calm closing message and a gentle reminder to take a break.
5. Return to the app's home screen only after this graceful ending, not at the instant the timer expires.

The timer is a limit on starting/continuing new content, not a reason to interrupt a child mid-action. The completion grace is only for the current activity/section; it is not a fresh full session or an unlimited extension.

**Progress protection**
- Save progress continuously or at reliable checkpoints, not only when the child exits.
- Persist completed rounds, story position, and the last safe checkpoint so an unexpected app close, device interruption or navigation event does not erase earned progress.
- When the child returns later, offer a clear and age-appropriate “continue” option where resuming is meaningful; do not force replay of already completed content.
- Distinguish “activity completed” from “session ended by timer”. A session ending must not mark an unfinished activity as completed.
- The app must not claim that a child mastered a skill merely because a round or story was completed.

**Parent visibility**
- In the parent area, show the selected limit, actual session duration, content used (game/story/activity), and whether the session ended normally or because the limit was reached.
- The parent may review session history and change the limit. Any override or extension must be performed by the parent in the gated area, not by a child-facing button or persuasive prompt.
- Do not use alarm sounds, red failure states, shame language, streak loss or rewards for extending screen time.

**Implementation and validation boundary**
This is a product requirement for future design and implementation, not a claim that the current app already supports it. Before implementation, define the session lifecycle, background/foreground behavior, persistence and recovery semantics, accessibility, offline behavior, and tests for expiry during each supported game/story state. No runtime, database or progress-schema changes are authorized by this proposal alone.

## 12. Quality gates and acceptance criteria

Retain the v0.1 scorecard but make the gate explicit.

Proposed minimum review rule:
- Overall mean score of at least 3/4 across applicable quality dimensions.
- No applicable core dimension below 2/4.
- Safety, privacy, factual accuracy, age fit and language-literacy review are **non-compensable gates**. A high overall mean cannot offset a critical failure.
- Every score must have a short evidence-based rationale and named reviewer.
- Any unresolved critical issue blocks approval for implementation or release.

For each item, acceptance criteria must be observable and testable. Avoid vague criteria such as “fun,” “easy” or “educational.” Define what the child sees, hears, does, what happens after an error, how support works, how the task ends, and how accessibility alternatives are tested.

The numeric thresholds above are proposed for discussion and must be calibrated with reviewers; they are not validated measurement standards.

## 13. Pilot and staged delivery

### 13.1 Recommended pilot approach

Start with **one integrated unit**, not 15 games or an entire age-band catalogue.

Recommended pilot candidate:
- Age band: Curious Explorer (4–5).
- Theme: Listen, Notice and Tell.
- Components: one interactive listening/comparison experience, one original playful story, and one optional 5-minute sound-walk activity.
- Language work: create independent Arabic, English and Slovak versions of the relevant language content, each reviewed by the appropriate native-language specialists. If reviewer capacity is not yet available for all three, do not claim those tracks are validated; record the actual review status for each.
- Formative review: a small, supervised group (for example, 5–8 children with caregivers) may help reveal comprehension, usability and emotional-response issues. This is not a statistically representative sample and cannot establish learning efficacy.

Why this pilot: it tests whether one shared learning intention can be expressed coherently through an interactive experience, a story and an offline activity, while exposing the practical requirements of independent language tracks.

The pilot candidate is a recommendation, not an approved final selection. The product owner should approve the unit concept and language-review capacity before detailed specification.

### 13.2 Stages

1. Approve the revised curriculum architecture.
2. Create the integrated unit map and skill progression matrix.
3. Audit the existing 36-game catalogue against the new map; record retain, rebuild, merge, replace or retire recommendations without changing runtime.
4. Approve one pilot unit.
5. Complete its item-level specifications using the v0.1 Appendix B template, extended with unit and locale fields.
6. Obtain educator, subject, native-language literacy, accessibility and child-safety reviews.
7. Create low-fidelity prototypes and test adult/child comprehension.
8. Conduct supervised formative sessions with informed consent and privacy minimisation.
9. Revise and retest.
10. Only after explicit approval, implement the pilot and verify it on relevant CI and devices.
11. Expand only when the process, quality bar and parent experience are working.

## 14. Revised specification template additions

Keep all 21 fields in v0.1 Appendix B. Add:

22. Learning Unit ID and shared learning intention.
23. Skill strand, prerequisite skill and next-step skill.
24. Language-track ID and locale-specific author/reviewer.
25. Phonological/orthographic assumptions, where relevant.
26. Fine-/gross-motor demands and offline alternatives.
27. Emotional-safety and body-boundary review, where relevant.
28. Adaptation rules: model, hint, simplify, repeat, extend and stop.
29. Interaction mechanic ID, separated from learning objective.
30. Parent pathway and 5-minute offline variant.
31. Overlap analysis: related units and why the progression is distinct.
32. Evidence fields recorded and claims explicitly not supported.

## 15. Existing catalogue and technical freeze

The 36 existing games remain unchanged pending explicit owner decisions.

This proposal authorizes documentation and analysis only. It does not authorize:
- Deleting, renaming, replacing or disabling game IDs.
- Changing age assignments or catalogue ordering in runtime.
- Changing Firestore data structures, progress records, entitlements or subscriptions.
- Implementing new game mechanics or continuing a prototype toward production.
- Claiming educator approval, child testing, efficacy or release readiness.

Any later migration proposal must document ID stability, historical progress, analytics, entitlement and rollback implications before implementation approval.

## 16. Decisions requested from the product owner

Please review these decisions before the proposal is treated as the new master blueprint:

1. Approve the common curriculum framework with independent Arabic, English and Slovak learning tracks as the initial language architecture.
2. Approve the nine revised learning strands, including explicit early literacy, fine-motor and gross-motor coverage.
3. Approve integrated learning units as the primary planning structure.
4. Approve the expanded emotional-development and personal-safety scope, subject to specialist review.
5. Approve the proposed adaptation principles and evidence limits.
6. Approve exploration of a reusable interaction-mechanics layer, without a fixed quota of mechanics or games.
7. Approve the parent pathway and configurable daily screen-use controls as product requirements.
8. Approve “Listen, Notice and Tell” for Curious Explorer as the pilot candidate, or request a different unit.
9. Confirm the first-wave language-review capacity and reviewers; no language track is considered validated without its own review.
10. Confirm that the 45/21/21 targets remain long-term planning targets, not first-release requirements.
11. Confirm that the existing 36-game catalogue and runtime remain frozen until a separate audit and explicit approval.

---

## Appendix A — Proposed status additions

In addition to the v0.1 status vocabulary, use:
- **Unit-mapped:** connected to a shared learning intention and progression map.
- **Locale-authored:** content independently authored/adapted for a named language.
- **Native-literacy reviewed:** reviewed by a qualified native-language early-literacy specialist.
- **Adaptation-reviewed:** simplification, scaffolding and extension rules reviewed.
- **Pilot candidate:** selected for discussion, not yet approved.
- **Pilot approved:** product owner approved the unit and review capacity.
- **Formative findings recorded:** observations documented with consent and privacy safeguards.

## Appendix B — Reference boundary

This proposal consolidates the two reviews supplied by the product owner and the existing v0.1 blueprint. It is a design proposal, not an external validation report. Any public-health screen-time statement, detailed literacy progression, developmental expectation or safeguarding protocol must be checked against current authoritative sources and qualified specialists before being turned into product guidance.
