# MontiSprout — Creative Direction and Visual Design System v1

**Status:** Design governance and review standard. This is not a final approved brand book, a completed accessibility audit, or evidence that all existing artwork has passed review.
**Applies to:** Games, stories, daily-life activities, illustration, iconography, colour, typography, motion, audio and parent-facing interfaces.

## 1. Design philosophy

MontiSprout should feel warm, imaginative, calm, trustworthy and intelligently playful. It must not look like a noisy arcade, a generic template, or a collection of unrelated mini-games.

Every creative decision must answer:
1. What does this help the child understand, notice, feel or do?
2. Is it appropriate for this exact age band?
3. Does it improve clarity, accessibility, emotional safety or engagement?
4. Does it fit the shared MontiSprout identity?
5. Does it remain understandable across supported languages and cultures?

Visual appeal is important, but visual stimulation is not the same as educational quality. Avoid adding decoration, animation, sound or colour solely to make a screen busier.

## 2. Brand personality and art direction

### Desired qualities
- **Curious:** invite discovery and exploration without demanding speed.
- **Kind:** reassuring characters, respectful feedback and no shame.
- **Thoughtful:** clear visual hierarchy and purposeful details.
- **Playful:** delightful shapes, expressive characters and gentle humour.
- **Trustworthy:** consistent controls, readable text and calm parent-facing screens.
- **Inclusive:** varied characters and family contexts without stereotypes or tokenism.

### Avoid
- Aggressive arcade styling, flashing rewards, visual clutter and excessive gradients.
- Babyish treatment of older children; the 5–6 band should feel more capable, not simply more colourful.
- Gender-coded colour conventions or stereotyped roles.
- Overly realistic depictions of danger, injury, illness or frightening creatures.
- Visual metaphors that conflict with the learning task or local culture.

## 3. Age-band visual differentiation

The visual identity remains coherent across all age bands, while complexity and agency increase.

| Dimension | Little Sprout (3–4) | Curious Explorer (4–5) | Little Builder (5–6) |
|---|---|---|---|
| Composition | One clear focal task, few competing elements | Small clusters and simple relationships | More structured scenes and multi-step information |
| Objects | Large, recognisable, uncluttered | More variety and contextual detail | More nuanced detail when relevant to the objective |
| Instructions | Short, concrete, supported by demonstration/audio | Short phrases with simple choice and prediction | Clear multi-step prompts and opportunities to explain |
| Interaction | Large targets, forgiving responses, one action at a time | Simple sequences, sorting and comparison | Planning, building, testing and revising |
| Feedback | Immediate, warm and specific | Explains a simple reason or pattern | Supports reflection, strategy and self-correction |
| Motion | Gentle, brief, predictable | Purposeful transitions | Functional motion that clarifies systems and consequences |

Age differentiation must be based on cognitive, language, motor and emotional demands—not simply smaller text or more objects. Validate with early-childhood specialists and caregiver/child formative sessions.

## 4. Colour system governance

### Rules
- Establish semantic tokens (background, surface, primary action, secondary action, success, caution, error, text, focus, disabled) before assigning decorative palettes.
- Use colour to organise meaning, not as the only carrier of meaning. Pair it with labels, shape, icon, pattern or audio.
- Maintain readable contrast for text, icons and interactive boundaries. Verify actual rendered combinations against applicable WCAG contrast criteria; do not assume bright colours are accessible.
- Test colour-dependent games with colour-vision differences and grayscale checks.
- Avoid large areas of high-saturation colour competing with the learning target.
- Keep parent-facing surfaces calmer and more restrained than child play surfaces.
- Do not use red/green alone to distinguish right/wrong or safe/unsafe.
- Keep semantic meaning consistent across the app and locales.

### Palette selection process
1. Define the emotional and instructional role of the screen.
2. Select a small palette from approved brand tokens.
3. Check text/background and control/background contrast.
4. Check colour-blind and grayscale interpretation.
5. Test on low-quality displays and outdoors/bright environments where plausible.
6. Review in light and dark system contexts if supported.
7. Record rationale and token usage.

No final hex palette is approved by this document. The existing stylesheet contains bright sky/meadow backgrounds, blue and purple controls, gold accents and translucent surfaces; these are current implementation choices, not automatically approved brand standards. Audit them systematically before changing or extending them.

## 5. Illustration and asset standards

Every illustration must:
- have a clear focal subject and communicate the intended concept at the size where it appears;
- use consistent line weight, shape language, perspective, lighting and level of detail within its asset family;
- be recognisable without relying on text where possible;
- avoid unnecessary background clutter and misleading visual cues;
- represent animals, plants, tools, food, nature and safety scenarios accurately enough for the learning objective;
- respect cultural differences in clothing, homes, meals, routines and environments;
- be original or properly licensed, with source, creator, licence and usage rights recorded;
- include appropriate alternative text or accessible labels when it conveys information.

### Character and story illustration
- Maintain character model sheets: proportions, palette, facial expressions, poses, clothing and turnarounds where needed.
- Keep character identity consistent across story pages, thumbnails, audio and promotional materials.
- Expressions should communicate emotion without caricaturing disability, difference or distress.
- Do not rely on facial expression alone to communicate an important instruction.
- Bedtime artwork should use calmer composition, softer contrast and reduced visual intensity, without making the story dull or unclear.

### Avoid emoji as final artwork by default
Emoji may be useful for rapid prototypes, but they vary by operating system, font, rendering and locale. They can look inconsistent, carry unintended meanings and be difficult to control at small sizes. Replace them with a coherent commissioned or original vector/illustration asset set when preparing production-quality content. If emoji remain temporarily, document them as prototype placeholders and test their rendering on supported devices.

## 6. Typography, language and layout

- Choose a small, documented type system with display, body, instruction, label and parent-dashboard roles.
- Prioritise legibility over decorative type.
- Use fonts with complete glyph coverage for supported scripts, including Arabic shaping and right-to-left layout.
- Do not assume one font or line-height works equally for Latin, Arabic, Slovak, Czech, German and Hungarian.
- Test long translated strings, diacritics, line wrapping, number formats and mixed-direction text.
- Avoid embedding essential words inside illustrations; use localisable text layers.
- Ensure text size and control size suit young users and the device distance.
- Use consistent spacing, alignment, corner radii and component states.
- Maintain clear focus, pressed, disabled, selected, success and error states.

## 7. Motion, sound and sensory load

- Motion must explain a transition, show cause and effect, or provide meaningful feedback.
- Keep animations brief, predictable and interruptible; avoid continuous decorative motion.
- No flashing, rapid strobing, surprise screen shake or excessive particle effects.
- Respect reduced-motion settings where supported.
- Audio must be optional, controllable by the caregiver, and never required to understand an essential instruction.
- Narration and sound effects should be clear, gentle and consistent in loudness.
- Avoid overlapping speech, music and sound effects.
- Bedtime mode should reduce intensity and avoid autoplay.
- Provide mute and volume controls; test with device accessibility settings.

## 8. Game visual design review

For each game screen, review:
- Is the learning target visually dominant?
- Can the child distinguish interactive from decorative elements?
- Are targets large enough and spaced to reduce accidental taps?
- Is the number of simultaneous choices age-appropriate?
- Does colour support rather than reveal or obscure the answer?
- Are distractors plausible and educationally meaningful?
- Does feedback explain the action or concept?
- Can a child recover from an error without shame or dead ends?
- Is the visual design consistent across rounds and locales?
- Does motion/audio support the task rather than distract from it?

Do not approve a game based only on its icon or hub tile. Review the complete interaction and all states.

## 9. Story visual design review

- Illustrations should advance the plot, reveal clues, show character emotion or establish setting.
- Each spread/page should have one visual focus.
- Maintain continuity of characters, objects, geography, time of day and action.
- Do not let text and illustration contradict each other.
- Bedtime mode should use intentional pacing and calmer visual rhythm.
- Avoid frightening imagery or unresolved visual tension in bedtime endings.
- Provide readable text, accessible narration controls and appropriate page navigation.
- Review story thumbnails and covers for age fit and honest representation of the story.

## 10. Daily-life activity visual design review

- Show realistic, safe and culturally adaptable actions.
- Make adult-supervised steps visually distinct from independent child actions.
- Depict safe hand placement, object scale, water/heat boundaries and adult-only tools accurately.
- Do not show children handling medicines, sharp tools, hot liquids, electrical appliances or other hazardous objects independently.
- Avoid portraying one family's routine as universal.
- Use visual checklists and sequences that can be transferred to real life without claiming that the child completed the real-world task.

## 11. Parent-facing design

Parent surfaces should prioritise:
- clarity, trust and predictable navigation;
- transparent subscription, renewal, cancellation and content availability information;
- understandable privacy, consent, data export/deletion and account controls;
- readable progress information that avoids overclaiming learning outcomes;
- clear distinction between observed app activity and demonstrated real-world ability;
- accessible forms, errors and support information.

Do not use child-facing visual persuasion techniques to push parents into purchases.

## 12. Asset production and governance pipeline

For each new asset or asset family:
1. Write a brief: learning objective, age band, screen/context, emotional tone and required states.
2. Create references and a style sheet before producing a large batch.
3. Review educational accuracy, cultural fit and safety.
4. Review consistency against character and visual model sheets.
5. Check ownership/licence, file formats, resolution, responsive scaling and performance.
6. Test on real supported devices and all required locales.
7. Check accessibility: contrast, labels, size, motion and non-colour cues.
8. Record final approval, version, source, licence and location in the asset inventory.

### Asset inventory fields
- Asset ID and file path
- Category (character, environment, object, icon, UI, story spread, audio)
- Related content ID and age band
- Locale or locale-neutral status
- Creator/source and licence/rights
- Design brief and intended use
- Accessibility notes/alt text
- Review status and reviewer
- Version and replacement history

## 13. Quality gates and evidence

An asset or screen is not production-ready until:
- design intent and learning purpose are documented;
- visual consistency and age fit are reviewed;
- contrast, text, interaction and accessibility checks are recorded;
- localization and cultural review are complete;
- safety and factual accuracy are checked where relevant;
- performance and device rendering are tested;
- rights and provenance are recorded.

Use precise statuses: concept, prototype, internally reviewed, educator-reviewed, native-language-reviewed, accessibility-reviewed, device-tested, approved for release. Do not label an asset “approved” without evidence.

## 14. Immediate repository audit priorities

Before implementing a sweeping visual redesign:
1. Inventory all existing CSS colour values, fonts, shadows, radii, spacing and interactive states.
2. Inventory all SVG, emoji, image and audio assets and identify prototype placeholders.
3. Map each game/story/activity screen to its age band and primary objective.
4. Check contrast and text rendering, especially Arabic RTL and long European-language strings.
5. Identify inconsistent component styles and duplicated visual patterns.
6. Produce a small representative design-system prototype and test it before migrating the whole application.
7. Keep redesign work on a feature branch with screenshots, tests and documented acceptance criteria.

**North-star standard:** Every visual, sound and interaction choice should make MontiSprout clearer, kinder, more accessible, more memorable or more educational. If it does none of these, it probably does not belong.
