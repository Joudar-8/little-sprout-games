# Game 36 — Nature Explorer: redesign specification v1

**Status:** Editorial design proposal; not approved for implementation or release.  
**Current engine:** `nature-explorer` in `src/signatureEngines.js`.  
**Current catalogue title:** Nature Explorer.  
**Decision:** Rebuild from a fixed animal-to-place quiz into guided observation of habitat needs and seasonal change. Keep it distinct from #24 Garden Bug Homes.

## 1. Evidence from the current implementation

The current `nature-explorer` engine constructs four fixed pairs:
- frog → pond;
- bee → “flower & hive”;
- fish → ocean;
- owl → forest.

It randomly chooses one animal, asks “Where does [animal] live?”, and presents all four habitat-like options. There are three rounds and no contextual scene, explanation, life-stage distinction or habitat variation.

This creates avoidable inaccuracies:
- “Where does it live?” suggests one exclusive location, although animals may use several habitats or move between them.
- “Flower & hive” combines a food source and a nest/colony structure as if they were one habitat.
- “Ocean” is too broad to describe the many different aquatic environments fish occupy.
- A frog may use water and land at different life stages and for different needs.
- “Forest” does not describe the specific resources or shelter an owl uses.
- The task rewards memorising the developer's fixed pair, not observing what makes a place suitable for living things.

## 2. Recommended learning outcome

The child begins to understand that a **habitat is a place that provides living things with what they need**, such as food, water, shelter and suitable conditions. Children observe clues and compare habitats; they do not memorise a single permanent address for each animal.

Observable outcomes:
1. Identify one or more visible habitat features that can meet an animal's needs.
2. Understand that different animals need different combinations of resources.
3. Notice that some living things use more than one part of an environment or change their needs across life stages/seasons.

## 3. Age-band proposal

**Provisional target: Little Builder (5–6)** because the intended task involves comparing several habitat clues. This is a proposal only; confirm with an early-years educator and child testing. Do not infer age suitability from `minLevel`.

- 3–4 adaptation: choose between two strongly contrasting scenes and name one visible need (“water”, “shelter”).
- 4–5 core: match a living thing to a scene using two visible clues.
- 5–6 extension: compare two scenes, identify which provides the needed combination, and notice that more than one habitat may be suitable.

## 4. Core interaction

Use short illustrated observation challenges, not a generic “Where does it live?” lookup.

Suggested round:
1. Present a specific animal or plant in a clear scene and a simple need (for example, “This animal needs a place to hide and find food”).
2. Show two or three habitat scenes with visible clues, not merely habitat labels.
3. Ask the child to choose a scene that could meet the stated need.
4. Explain the clue in concrete language (“There are plants to hide among and insects to eat”).
5. In selected rounds, show that more than one environment can provide a need, or that an animal uses different places for different activities.

Avoid false “one right home” logic. Where multiple answers are biologically reasonable, accept them or change the prompt so it asks about one specific visible need.

## 5. Distinction from #24 Garden Bug Homes

These games must not become two versions of the same habitat matching quiz.

- **#24** focuses narrowly on garden invertebrates and the difference between food, shelter/nesting place and life-stage relationships.
- **#36** focuses more broadly on habitat features and the needs of selected living things across environments and, if suitable, seasonal change.

#36 should not repeat bee/flower/hive examples as its central content. It may include a non-insect example only where the scene and learning objective make the distinction clear. If the two games cannot maintain distinct objectives after educator review, merge the content and retire one game.

## 6. Scientific and safety rules

- Use precise, age-appropriate examples reviewed by a qualified educator/naturalist.
- Distinguish habitat, shelter, food source, breeding site and temporary resting place; do not treat them as synonyms.
- Avoid universal claims such as “all frogs live in ponds” or “all fish live in the ocean”.
- Specify the species or ecological context when a broad animal label would make the answer ambiguous.
- Do not teach that a single animal has only one habitat.
- If seasons are included, use examples that are accurate for the species and region; avoid implying that all animals migrate, hibernate or change appearance.
- Do not invite children to touch wildlife, taste plants, enter water, approach nests, disturb habitats or handle unknown organisms.
- Real-world observation should be caregiver-supported and limited to looking from a safe distance.

## 7. Feedback, pacing and inclusion

- Explanatory feedback should point to the visible clue, not just say “correct”.
- A wrong answer receives a gentle hint and another opportunity.
- No countdowns, speed scoring, lives, punitive sounds, forced resets or performance comparison.
- Use a small number of rounds with meaningful stopping points and optional replay.
- Provide narration, replay, clear labels and non-colour cues.
- Support reduced motion, large touch targets, screen readers and predictable focus order.
- Use original/licensed illustrations with consistent scale and accessible contrast. Emoji are placeholders only.

## 8. Localization and regional ecology

Review every example for en-US, en-GB, fr-FR, sk-SK, cs-CZ, de-DE, hu-HU and Arabic. Regional reviewers should check:
- species presence and familiar habitats;
- common names and child-friendly vocabulary;
- seasonal claims and local climate assumptions;
- translation of habitat versus shelter and food source;
- Arabic RTL composition and narration.

Do not imply that every child has access to a garden, forest, pond or coast. Scenes should represent varied environments and avoid treating one region's nature as universal.

## 9. Acceptance gates before implementation

1. Educator approves the learning objective and proposed age band.
2. Naturalist/biology reviewer validates every species, habitat clue and seasonal statement.
3. Every prompt has one defensible answer, or explicitly accepts multiple suitable answers.
4. Formative child/caregiver sessions verify children are reasoning from the visible clues rather than memorising pairings.
5. Native-language, accessibility and cultural reviews pass.
6. Content data is validated by tests for ambiguous prompts, duplicate distractors, missing labels and incorrect answer keys.
7. Asset sources and licences are recorded.

## 10. Product decision

**Replace the current fixed four-pair quiz.** Do not attempt to improve it by simply adding more animal/biome labels. Rebuild around habitat features and living needs, with contextual evidence. Keep #36 distinct from #24. If that distinction proves too thin during curriculum review, consolidate into one stronger ecology game rather than ship redundant content.

## 11. Explicit non-goals

This game is not a wildlife identification guide, survival-skills lesson, conservation certification or invitation to explore natural environments without an adult.
