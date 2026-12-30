# Game 24 — Garden Bug Homes: redesign specification v1

**Status:** Editorial design proposal; not approved for implementation or release.  
**Current engine:** `bug-habitat` in `src/engines.js`.  
**Current catalogue title:** Garden Bug Homes.  
**Decision:** Rebuild the learning model. Retain the garden-insect theme only if the redesigned activity can teach a precise, observable relationship rather than a one-animal/one-home lookup.

## 1. Evidence from the current implementation

The catalogue assigns game #24 to the `bug-habitat` engine. It sits in the shared prompt-and-match family with games #11, #15, #17, #18 and #22. The current learning-audit notes identify a very small set of fixed emoji associations (including bee/flower, frog/lily pad and butterfly/leaf). Those associations are too simplistic to support a claim that children understand insect homes or habitats:

- A flower can be a food source for an adult pollinator; it is not automatically the animal's home.
- A bee may visit flowers to collect nectar and pollen, while the nest/colony location is a separate concept and varies by bee species.
- Butterflies have different needs across life stages: caterpillars use suitable host plants; many adult butterflies feed on nectar. A leaf icon alone cannot explain this.
- A frog is not an insect. Mixing frogs into a game called *Garden Bug Homes* blurs the category and weakens the objective.
- A single emoji cannot reliably represent species, life stage, shelter, food and habitat at once.

## 2. Recommended learning outcome

The child begins to distinguish **food**, **shelter/nesting place**, and **plant relationship** for a small number of clearly depicted garden invertebrates. The child should not be expected to memorise universal species rules.

Observable outcomes:
1. Given a clearly illustrated adult bee visiting a flower, the child can identify the flower as a place to find food (nectar/pollen), not label it as the bee's home.
2. Given a butterfly life-cycle scene, the child can notice that caterpillars and adult butterflies may use plants in different ways.
3. Given a simple garden scene, the child can identify that insects need suitable food and shelter, and that different species need different things.

The activity teaches noticing and relationship language, not taxonomic classification or ecological expertise.

## 3. Age-band proposal

**Provisional target: Curious Explorer (4–5).** Do not infer this from `minLevel`; it requires educator review and observation with children.

- 3–4 adaptation: one relationship at a time, large uncluttered images, concrete spoken labels such as “food” and “place to hide”.
- 4–5 core: distinguish food from shelter using two or three well-supported examples.
- 5–6 extension: compare two life stages or two species and explain that their needs differ.

Do not ship all age bands as identical difficulty with different numbers of rounds.

## 4. Core interaction

Replace the generic “Where does this bug live?” question with a small, contextual observation scene.

Suggested round pattern:
1. Show one accurately illustrated animal and a scene that provides context (for example, an adult bee visiting a flower).
2. Ask one specific question: “What is the bee finding here?” or “Where might this insect shelter?”
3. Offer two or three clearly distinct, accessible options with both visual and spoken labels.
4. Accept only answers supported by the scene and prompt; provide explanatory feedback, not merely a success sound.
5. Occasionally invite the child to compare a second scene, so success does not depend on memorising one fixed emoji pair.

The same illustration must not be used interchangeably to mean food, home and habitat. Avoid random combinations that create biologically ambiguous prompts.

## 5. Content and science rules

- Select a small, named set of locally familiar invertebrates only after a naturalist/educator review.
- Use species-appropriate wording. If the species is not known, use a broad but defensible statement (“many butterflies visit flowers for nectar”), not a universal rule.
- Keep adult and larval life stages visually distinct where relevant.
- Do not depict every bee as living in a hive; many bee species are solitary.
- Do not imply that a flower is a nest or permanent home.
- Do not classify frogs as bugs/insects.
- Avoid claims that every insect is beneficial, harmful, or safe to touch.
- Never instruct children to pick up, feed, disturb, capture or approach insects, nests or unknown plants.
- Include a calm “look with your eyes; ask an adult” safety cue where real-world transfer is suggested.

## 6. Feedback and accessibility

- Feedback should name the relationship: “The bee is visiting the flower to find food.”
- A wrong choice should offer a neutral clue and another chance; no shame, buzzer, score penalty or speed pressure.
- Never rely on colour alone. Use shape, labels, narration and clear scene context.
- Support replay of spoken prompts and independent audio-language selection.
- Check screen-reader semantics, focus order, touch target size, reduced motion and sensory load.
- Illustrations must be original or properly licensed, consistent in scale and scientifically reviewed; emoji are not production assets.

## 7. Localization

All prompts, labels, audio and examples require native review in en-US, en-GB, fr-FR, sk-SK, cs-CZ, de-DE, hu-HU and Arabic. Review:
- child-friendly terms for nectar, pollen, caterpillar, shelter and nest;
- species familiarity and local garden ecology;
- right-to-left layout and mixed-script labels in Arabic;
- whether an example remains accurate and culturally familiar in each locale.

Do not translate a species name mechanically where the local common name is ambiguous.

## 8. Acceptance gates before implementation

1. Educator confirms one primary learning objective and age band.
2. Naturalist/biology reviewer validates every animal, life stage, food and shelter relationship.
3. Each round has one unambiguous answer supported by its scene.
4. Child/caregiver formative sessions show that children understand the question rather than guessing by icon familiarity.
5. Accessibility and native-language reviews are complete.
6. Asset provenance and usage rights are recorded.
7. Unit tests cover every content item, prompt-answer mapping, missing localization and invalid/ambiguous relationship.

## 9. Product decision

**Do not merely add more animal-to-icon pairs to the existing engine.** That would scale the same conceptual flaw. Rebuild around food-versus-shelter and life-stage relationships. If the team cannot produce enough accurate, locally reviewable examples to sustain a distinct learning outcome, merge the strongest material into #36 and retire #24 rather than maintain two overlapping “animal home” quizzes.

## 10. Explicit non-goals

This game does not teach children to handle wildlife, identify dangerous species, collect insects, build nests, or make claims about biodiversity conservation from a short matching task.
