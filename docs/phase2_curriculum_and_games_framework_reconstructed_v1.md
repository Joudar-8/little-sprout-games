# MontiSprout — Curriculum & Learning Framework (Reconstructed Draft v1)

> **Document status: PROPOSED RECONSTRUCTION — NOT THE RECOVERED ORIGINAL AND NOT YET APPROVED.**
>
> The original Phase 2 artifact was not found in the repository, local workspace, Git history, or Google Drive according to the independent recovery report dated 2026-12-30. This draft is reconstructed from the current product brief, source catalog, `src/montessori.js`, `src/gameCatalogMeta.js`, and the existing 36-game inventory. It must not be represented as the previously approved Phase 2 document.

## 1. Product and learning philosophy

MontiSprout is an early-learning companion for children approximately 3–6 years old. It is Montessori-inspired, but it is not Montessori-accredited and must not imply that digital play replaces physical materials, adult interaction, outdoor play, or classroom instruction.

Design principles:

1. **Concrete before abstract:** show objects, quantities, sounds, actions, and visual relationships before relying on symbols alone.
2. **One primary learning goal per activity:** avoid mixing unrelated skills in one round.
3. **Self-paced exploration:** no countdown pressure, punitive failure, public scores, or competitive ranking.
4. **Meaningful repetition:** vary examples while preserving the underlying skill.
5. **Gentle feedback:** explain or model the next step rather than marking the child as wrong.
6. **Short, completable sessions:** activities should be interruptible and resume safely.
7. **Adult-supported learning:** provide optional real-world extensions and parent guidance.
8. **Inclusive interaction:** support touch, large targets, audio prompts, reduced motion, and non-color-only cues.

## 1A. Pedagogical models and design authority

Montessori is one useful influence, not an exclusive constraint and not a marketing certification. Choose the educational approach that best serves the specific learning objective and developmental stage. A game may combine compatible approaches, but it must state its primary learning mechanism and avoid superficial method labels.

Approved design toolkit for consideration:

- **Montessori-inspired practice:** purposeful choice, repetition, self-correction, concrete-to-abstract progression, practical-life activities, orderly presentation and independence.
- **Play-based and guided play:** child agency, meaningful pretend scenarios, exploration, curiosity and adult-supported discovery without turning every activity into a quiz.
- **Scaffolding and gradual release:** demonstrate first, practise with support, then reduce prompts as the child becomes ready; never assume age alone proves mastery.
- **Developmentally appropriate practice:** short instructions, realistic motor demands, familiar contexts, flexible pacing and respect for individual differences.
- **Language-rich interaction:** naming, describing, listening, vocabulary, phonological awareness, storytelling and conversation prompts.
- **Early mathematics and inquiry:** manipulatives/visual quantities, one-to-one correspondence, classification, prediction, experimentation and explaining simple observations.
- **Social-emotional learning:** emotion vocabulary, perspective-taking, co-regulation, help-seeking and respectful everyday problem solving.
- **Executive-function support:** working memory, attention shifting, inhibition and sequencing through playful tasks, without diagnostic claims or performance labels.
- **Universal Design for Learning (UDL):** multiple ways to perceive instructions, interact and demonstrate understanding; captions/visual alternatives, audio controls, adjustable complexity and accessible input.

### Mandatory design questions for every game

1. What specific, observable child learning outcome does this activity practise?
2. Why is a digital game a suitable way to practise it, and what should remain an offline/real-world experience?
3. What is the child doing mentally and physically—not merely tapping?
4. What prior skill is assumed, and how is the task scaffolded if that skill is not yet secure?
5. How does the activity progress across 3–4, 4–5 and 5–6 without relying only on adding more choices?
6. What feedback helps the child notice, reason, retry or self-correct?
7. How will we know the mechanic teaches the intended skill rather than a shortcut such as guessing, memorising positions or following colour alone?
8. What accessibility, language, cultural and safeguarding risks need to be handled?

### Product authority over the game catalogue

The educational purpose takes priority over preserving the current game list. Existing games are candidates, not untouchable requirements. The team is explicitly authorised to:
- redesign a weak or misleading game mechanic;
- rename or replace a game when its theme obscures the learning objective;
- combine redundant games where that improves coherence;
- retire games that cannot meet quality, safety or developmental requirements;
- add new games when they fill a meaningful learning gap.

Preserve existing IDs, progress history, entitlements and analytics mappings where practical. If a game is replaced, keep a compatibility mapping or migration plan; never silently reassign an existing ID to a different learning activity where that could corrupt a child's history or purchased access. New games require new stable IDs and an explicit catalog/entitlement decision.

## 2. Audience and progression bands

Age is a starting point for content defaults, not a diagnosis or a strict ability measure. Parents should be able to choose a level and change it without penalty. Children may need different levels in different domains.

| Product level | Typical age | Instructional emphasis | Interaction complexity |
|---|---|---|---|
| Little Sprout | 3–4 | exploration, naming, matching, simple sorting, counting small sets | one clear action at a time; usually 2–3 choices; optional spoken prompt |
| Curious Explorer | 4–5 | classification, patterns, comparison, letter/sound awareness, counting and sequencing | 2–4 choices; short sequences; two-step tasks introduced gradually |
| Little Builder | 5–6 | transfer, more complex patterns, sequencing, early symbolic reasoning, explaining choices | multi-step tasks; larger ranges only when mastery is demonstrated |

Do not infer a child's age from analytics. Parent-selected age band is a content default; progression should be based on demonstrated engagement and parent choice, not a hidden high-stakes score.

## 3. Learning domains

Use the repository's existing taxonomy as the source of truth for category identifiers:

| Domain key | Learning scope | Representative skills |
|---|---|---|
| language | oral language, phonological awareness, letters and sounds | listening, naming, letter recognition, sound association, alphabet order |
| sensorial | visual and auditory discrimination, shape, color, size, spatial relations | matching, comparison, shape recognition, color discrimination, symmetry |
| practical | everyday classification, routines, independence, care and safety | sorting, dressing, sequencing routines, recycling, safety awareness |
| math | number sense, counting, quantity, order and early patterns | one-to-one correspondence, numeral recognition, counting, sequencing |
| science/culture | nature, living things, weather, habitats and observation | noticing, classifying, cause/effect, natural-world vocabulary |
| logic | reasoning, memory, patterns, spatial problem solving | odd-one-out, sequence completion, visual memory, path planning |
| sel | social-emotional vocabulary and self-awareness | naming feelings, perspective-taking, calm-down choices |

The code currently uses categories such as `science`, `logic`, and `sel` in metadata while `src/montessori.js` exposes a narrower set of Montessori areas. Preserve the existing category keys and map them to broad learning areas in reporting; do not silently rename stored category identifiers.

## 4. Learning outcomes by band

These are proposed observable outcomes. They should be treated as design targets, not claims that every child will achieve them at a particular age.

### Little Sprout (3–4)

- Match familiar objects by one visible feature.
- Identify a small set of familiar colors and basic shapes when presented clearly.
- Sort a small number of objects into one category at a time.
- Count small collections with one-to-one pointing or placement, typically within 1–3 and extending toward 5 when ready.
- Attend to a short spoken prompt and choose from a small set of responses.
- Explore letter shapes and familiar initial sounds without requiring formal reading.
- Recognize simple daily-routine steps using pictures.

### Curious Explorer (4–5)

- Sort by a stated attribute and begin comparing two attributes with support.
- Recognize and extend simple repeating patterns (e.g. AB, then AAB when ready).
- Match quantities to numerals in a familiar small range, building toward 1–5 and beyond when ready.
- Identify selected letters and associate them with familiar sounds in the chosen content language.
- Sequence familiar events and routine steps.
- Compare size, shape, position, and simple spatial relationships.
- Name common feelings and select a helpful response from a small set.

### Little Builder (5–6)

- Extend and explain simple patterns.
- Count and match quantities to numerals with increasing range and reduced scaffolding.
- Sequence familiar events and symbolic representations.
- Recognize a broader set of letters and sounds appropriate to the selected language.
- Solve multi-step classification and spatial tasks.
- Compare, predict, and test simple natural-world relationships.
- Identify feelings and consider more than one appropriate regulation or help-seeking strategy.

## 5. Difficulty progression

Each game should define at least three content configurations that map to the product bands, but must not merely change the number of items.

Difficulty can be adjusted along these dimensions:

- **Choice set:** number of distractors and similarity of alternatives.
- **Stimulus complexity:** familiar concrete images before abstract symbols.
- **Prompt support:** demonstration and spoken instruction before concise instruction.
- **Sequence length:** one action before short and then longer sequences.
- **Independence:** guided practice before unprompted practice.
- **Transfer:** familiar examples before novel examples.

Recommended adaptation:
- Start with a successful demonstration or a very easy practice item.
- Increase one difficulty dimension at a time.
- After repeated difficulty, reduce complexity and offer a model.
- Never punish mistakes, remove earned progress, or label a child as failing.
- Do not use a fixed mastery threshold to lock content; allow parent override.

## 6. Feedback, progress and assessment

Record learning evidence in a privacy-conscious, low-stakes manner:

- activity started/completed;
- skill or objective identifier;
- number of attempts or hints, only where useful;
- content level/difficulty variant;
- session duration in coarse form if needed for parent reporting;
- optional parent observation.

Do not infer intelligence, developmental delay, disability, diagnosis, or school readiness. Do not rank children. Do not present an accuracy percentage as a clinical or educational assessment.

Progress should describe practice, e.g. “Practised matching quantities to numbers,” rather than “Mastered maths.” Use mastery language only if a validated, transparent rubric is approved and parents understand its limitations.

## 7. Content, language and audio

- `en-US` is the canonical source language for new authored text.
- Preserve the existing language targets: `en-US`, `en-GB`, Arabic MSA, German, French, Slovak, Czech and Hungarian.
- Interface language, game-content language and audio language are separate child-level preferences.
- Arabic must use correct RTL layout and culturally/linguistically appropriate examples. Do not reverse numbers, math operations, or mixed-direction text mechanically.
- Letter and phonics activities must use language-specific phoneme and orthography rules. Do not reuse English letter-sound mappings for Arabic, Slovak, Czech, German, French or Hungarian.
- Audio must be optional where a visual equivalent is possible, replayable, and never autoplay loudly. Provide captions or visual instructions for important audio-only cues.
- Missing translations fall back to the canonical source language without breaking layout.

## 8. Accessibility and child-safe interaction

- Large touch targets, generous spacing, clear focus/pressed states.
- Do not rely on color alone; pair colors with shape, pattern, icon or spoken labels.
- Respect system reduced-motion settings and offer reduced animation.
- No flashing effects, rapid motion, forced time limits, deceptive prompts, or manipulative reward loops.
- Avoid advertising, external links and purchases in the child play flow.
- Parent gates must not depend solely on a trivial arithmetic question.
- Make pause, exit and resume behavior predictable and parent-controlled.

## 9. Proposed 36-game learning map

This map uses the source catalog and existing aims. It is a planning taxonomy, not a replacement for the existing IDs, titles, translations, or entitlement flags.

| ID | Existing game | Primary objective | Domain |
|---:|---|---|---|
| 1 | Bubble Letter Pop | phonemic awareness and letter–sound association | language |
| 2 | Rainbow Jellyfish | visual discrimination of colors | sensorial |
| 3 | Magic Laundry Sort | classification, order and clothing care | practical |
| 4 | Shape Rocket | geometric shape recognition and spatial perception | sensorial |
| 5 | Soup Pot Counting | one-to-one quantity–numeral correspondence, initially 1–5 | math |
| 6 | Dino Fossil Dig | visual memory, concentration and natural-history curiosity | science/culture |
| 7 | Space Cat Logic | categorization and identifying an item that does not belong | logic |
| 8 | Jungle Patterns | repeating sequences and early algebraic thinking | logic/math |
| 9 | Submarine Size Sort | visual size comparison and gradation | sensorial |
| 10 | Cupcake Match | visual matching and working memory | logic |
| 11 | Opposites Hourglass | vocabulary and recognition of opposites | language |
| 12 | Puppy Paw Path | ordered number sequence, currently metadata suggests 1–5 | math |
| 13 | Ice Cream Stack | color sequence and ordered stacking | sensorial |
| 14 | Hatching Dino Egg | counting and quantity recognition | math |
| 15 | Bunny Vet Clinic | care routines and empathy | practical/SEL |
| 16 | Meadow Xylophone | listening, sound discrimination and musical exploration | sensorial |
| 17 | Weather Dress-Up | weather recognition and context-appropriate clothing | science/practical |
| 18 | Shadow Safari | visual matching of objects and shadows | logic/sensorial |
| 19 | Farm Harvest Basket | classification of foods and harvest items | practical/science |
| 20 | Firefly Night Jar | counting and quantity comparison | math |
| 21 | Traffic Light Bus | basic road-safety concepts and signal sequencing | practical |
| 22 | Emotion Monsters | naming and recognizing feelings | SEL |
| 23 | Number Bubbles | numeral recognition and number range practice | math |
| 24 | Garden Bug Homes | living things and habitat matching | science |
| 25 | Color Mixing Lab | observation of color mixing and simple cause/effect | sensorial/science |
| 26 | Star Constellations | connecting points and simple spatial sequencing | logic |
| 27 | Alphabet Train | alphabet sequence and letter recognition | language |
| 28 | Recycling Heroes | sorting materials and environmental care | practical/science |
| 29 | Mirror Butterfly | visual symmetry and spatial reasoning | logic/sensorial |
| 30 | Sleepy Owl Bedtime | familiar bedtime sequence and self-care | practical |
| 31 | Color & Shape Detective | combined color and shape discrimination | sensorial |
| 32 | Little Number Garden | counting and early mathematical reasoning | math |
| 33 | Sound Detective | listening and phonological discrimination | language |
| 34 | My Daily Routine | sequencing and independence | practical |
| 35 | Feelings Garden | emotion vocabulary and self-awareness | SEL |
| 36 | Nature Explorer | observation and classification of nature | science |

## 10. Product catalog invariants

- Treat IDs 1–30 and signature IDs 31–36 as the current inventory, not a promise that every entry must survive.
- Preserve an existing ID only while its core learning objective remains substantially the same and its historical meaning stays valid.
- Retire, split, merge or replace entries when the educational review requires it; never silently reuse an old ID for a different learning objective.
- Before any catalogue or entitlement change, document the effect on progress history, parent reports, offline outbox events, guest migration, purchases and bundles.
- Preserve historical completion and entitlement records as archived history when a game is retired. Any split or replacement needs an explicit compatibility and migration decision.
- Existing `free`, `signature`, bonus and category flags are commercial/product data; do not change them casually or infer that a curriculum decision automatically changes entitlement.

## 11. Approval and validation checklist

Before this document is treated as approved:
- [ ] Product owner approves age bands and domain taxonomy.
- [ ] Educational reviewer checks developmental appropriateness and wording.
- [ ] Language reviewers validate phonics/number examples for each supported language.
- [ ] Accessibility review checks color, audio, motion and touch requirements.
- [ ] Parent-report language is reviewed for overclaiming.
- [ ] Each game's detailed interaction spec maps to these objectives.
- [ ] Automated tests verify objective/level configuration and content fallback.

**Current decision:** This is a reconstructed working draft. No approval is implied by its creation or by passing technical CI.


## Session duration, pacing, and stopping policy

Game duration is a product and pedagogical requirement, not a cosmetic timer. The goal is enough time for a child to understand the task, make meaningful attempts, receive feedback, and consolidate one small learning objective—without requiring prolonged continuous screen attention.

### Initial design targets (to validate through child usability testing)

| Age band | Typical single-game session target | Suggested structure |
|---|---:|---|
| Little Sprout (3–4) | 4–6 minutes | 3–5 short rounds, simple instructions, frequent concrete feedback |
| Curious Explorer (4–5) | 5–8 minutes | 4–6 rounds, modest variation, opportunities to explain or predict |
| Little Builder (5–6) | 7–10 minutes | 5–7 rounds or a short multi-step challenge, increasing reasoning depth |

These are starting design ranges, not developmental limits or a requirement that every child play for the full duration. Task complexity and the child's engagement matter more than filling a time quota.

### Required interaction principles
- The opening instruction and demonstration should be concise; a child should be able to start without a long tutorial.
- A round should be short enough to preserve momentum but substantial enough to require a real observation, choice, action, or reasoning step.
- Use varied pacing: alternate active interaction with brief moments to notice, listen, predict, or reflect. Do not make every round a rapid-tap task.
- Provide a natural completion point and a calm ending. Never force the child to continue to reach a time target.
- Offer an optional extension or replay after completion; do not autoplay another game or use pressure, streaks, countdowns, or manipulative reward loops to prolong play.
- If the activity is likely to exceed its age-band target, divide it into independently completable chapters or sessions and save progress safely.
- Include pause/exit controls, and make exit safe at any point. Do not punish stopping early.
- Do not use a countdown timer by default. Timed play is appropriate only when timing itself is an explicit, age-appropriate learning objective and never as a pressure mechanic.
- Provide an offline, real-world follow-up activity where it adds educational value; this is optional and should not extend required screen time.

### Measurement and acceptance
Record coarse session duration for parent reporting only where consent and privacy design permit. Evaluate completion, repeated attempts, abandonment points, instruction comprehension, and observed frustration—not duration alone. A longer session is not automatically a better learning outcome. Validate targets with representative children and caregivers before treating them as final.

## Mandatory age-band differentiation policy


## Mandatory age-band differentiation policy

**The same game must not simply be repeated across all three age levels with only more answer choices or faster/harder settings.** Each age band must receive a meaningfully distinct game experience, selected for that developmental stage. This is a product-owner requirement.

- **Little Sprout (3–4):** concrete, familiar, single-step play; large targets; simple cause-and-effect; matching, sorting and naming with demonstration and generous repetition.
- **Curious Explorer (4–5):** richer classification and comparison; two-step sequences; simple prediction and explanation; broader stimulus variety and less direct prompting.
- **Little Builder (5–6):** multi-step planning; rule discovery; early phonological and mathematical reasoning; sequencing, debugging, flexible problem-solving and transfer to new examples.

A shared code engine or visual component may be reused internally, but the child-facing activity must differ meaningfully in its learning objective, scenario, rules, interaction pattern, and/or reasoning demand—not merely its number of options. If the same core skill is intentionally revisited, it must be a clearly documented developmental progression with distinct age-appropriate activities, not a reskinned duplicate.

Every game catalogue entry must state its intended age band(s). If an activity is suitable for only one band, do not force it into the other bands. Build distinct age-specific catalogues and learning paths; a child should not be shown an inappropriate game merely because it exists in the global catalogue. Difficulty is calibrated within an age-appropriate activity, but difficulty scaling alone does not satisfy age-band differentiation.

Acceptance evidence must include a side-by-side comparison of the three age experiences, the developmental rationale for each, and a check that each activity is neither trivial nor frustrating for its intended age. Validate with educators/parents and age-appropriate user testing; do not claim validated learning outcomes from code tests alone.
