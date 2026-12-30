# Game 28 — Recycling Heroes: redesign specification v1

**Status:** Editorial design proposal; not approved for implementation or release.  
**Current engine:** `recycle-sort` in `src/engines.js`.  
**Current catalogue title:** Recycling Heroes.  
**Decision:** Replace the fixed three-item colour-coded sorting quiz with a locally validated, context-aware waste decision activity. Do not teach universal bin colours or universal material rules.

## 1. Evidence from the current implementation

The current branch of the shared sorting engine defines three categories and three fixed items:
- paper category → sheet of paper;
- bottle category → bottle emoji;
- “core” category → apple core.

The round displays one object and asks the child to choose a category. The three category buttons are colour-coded, but their meaning is also labelled. The implementation uses the same deterministic three-item cycle every time.

This is not yet a reliable recycling lesson:
- “Bottle” is an object shape, not a material. Bottles can be made from different materials and may be treated differently by local collection systems.
- Paper acceptance can depend on contamination, coatings, composite packaging and local collection rules.
- An apple core is organic waste, but not every municipality offers household food-waste collection or composting.
- Bin colours and collection categories differ across countries and municipalities; a universal colour-to-waste rule would be misleading.
- The current three examples are too few to teach children a transferable sorting decision.
- The game does not teach the important safe behaviour of asking an adult when an item is unclear, dirty, broken or hazardous.

## 2. Recommended learning outcome

The child begins to understand that waste decisions depend on **what an item is made of and the local collection instructions**, and that it is okay to ask an adult when unsure.

Observable outcomes:
1. Notice a clearly identified material or item type (for example, clean paper).
2. Follow a simple, locally validated example of a collection instruction.
3. Recognise that not every item belongs in recycling and that some items need adult help.
4. Understand that reducing waste and reusing suitable items can be alternatives to disposal.

This is an introductory decision-making lesson, not a comprehensive recycling guide.

## 3. Provisional age band

**Provisional target: Little Builder (5–6)** for the core decision task. This is a proposal only; confirm with educators and formative child testing. Do not infer age fit from `minLevel`.

- 3–4 adaptation: sort two clearly safe, clean, locally accepted examples with an adult.
- 4–5 core: distinguish a small number of unambiguous materials and ask an adult when unsure.
- 5–6 extension: compare reuse, recycling and general waste for selected local examples, with adult guidance.

Avoid increasing complexity by introducing hazardous or ambiguous waste.

## 4. Core interaction proposal

Build a short “What should we do with this?” scenario based on a **named local collection scheme**.

1. Select the child's region/municipality through a parent-controlled setting or use a clearly labelled fictional learning environment until local rules are validated.
2. Present one clearly illustrated, clean, empty, non-hazardous item with its material visible or stated.
3. Ask the child to choose among locally accurate options such as “paper collection”, “container collection”, “reuse” or “ask a grown-up”. Use the actual local categories and terms.
4. Explain the decision using the relevant local instruction, not a universal bin-colour rule.
5. Include an “I'm not sure — ask a grown-up” response as a valid safe choice for ambiguous items.
6. Occasionally present a reusable object and discuss whether it can be used again before it becomes waste.

Do not infer local rules from the user's language or country alone. Rules may differ by municipality, service provider and date.

## 5. Content governance and local accuracy

- Maintain a versioned rule set per supported locality, with source, reviewer, effective date and review date.
- Do not display a municipality-specific rule unless it has been checked against an authoritative local authority or waste-service source.
- Where verified local rules are unavailable, label the activity as a fictional sorting exercise and avoid claims that it matches the child's real bins.
- Distinguish material from object shape: glass bottle, plastic bottle, metal can, coated carton and composite packaging are not interchangeable.
- Explain that food residue, lids, labels and packaging combinations may affect sorting only where the local authority confirms the rule.
- Avoid universal statements about bin colours, glass collection, food waste, cartons or deposit-return systems.
- Do not present recycling as always the best option; reuse and waste prevention may be more appropriate.
- Never ask children to touch broken glass, sharp metal, batteries, chemicals, medicines, electronics, unknown liquids, dirty waste or roadside litter.
- Any real-world sorting activity must be adult-supervised. Children should not open bags or containers or handle unsanitary waste.

## 6. Feedback, accessibility and pacing

- Feedback should explain the local reason: “This clean paper goes in the paper collection here.”
- If uncertain or incorrect, offer a gentle clue and allow “ask a grown-up”; never shame the child.
- No countdowns, speed scores, penalties, streaks or punitive sound effects.
- Use a small, varied set of examples with a clear stopping point and optional replay.
- Do not rely on bin colour alone. Use written/spoken labels, distinct shapes and symbols.
- Support narration, replay, reduced motion, screen readers, focus order and large touch targets.
- Use original/licensed illustrations; emoji and generic colour buckets are placeholders, not production art.

## 7. Localization and maintenance

Review every supported locale (en-US, en-GB, fr-FR, sk-SK, cs-CZ, de-DE, hu-HU and Arabic) for language, local terminology and municipal accuracy. Localization must include:
- local collection categories and accepted materials;
- deposit-return systems where relevant;
- food/organic waste arrangements;
- child-friendly terms for reuse, recycling, composting and general waste;
- Arabic RTL layout and narration.

A translated generic rule is not a localized rule. If reliable local data cannot be maintained, keep the activity explicitly conceptual rather than presenting it as actionable local guidance.

## 8. Acceptance gates before implementation

1. Educator approves the learning objective and age-band progression.
2. Local waste authority or qualified waste educator validates each locality-specific item/category mapping.
3. Every item has a material, condition and locality context; ambiguous items are excluded or route to adult help.
4. A documented source and review date exist for every local rule.
5. Child/caregiver formative sessions confirm children understand the decision and the “ask an adult” option.
6. Accessibility and native-language reviews pass.
7. Automated content tests detect missing locality data, expired rule versions, ambiguous material mappings, duplicate items and missing translations.
8. Safety review confirms no scenario encourages handling hazardous or unsanitary waste.

## 9. Product decision

**Do not simply add more items to the existing three-bucket quiz.** Rebuild the activity around clear material identification, reuse, local rules and safe uncertainty. If ongoing municipality-level accuracy cannot be maintained, narrow the learning claim and use a clearly fictional classroom exercise rather than pretending to teach real local recycling instructions.

## 10. Explicit non-goals

This game is not a municipal waste database, a guarantee that a particular item is recyclable everywhere, or permission for children to handle waste independently.
