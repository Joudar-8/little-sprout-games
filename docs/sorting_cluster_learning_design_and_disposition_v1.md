# MontiSprout — Sorting Cluster Learning Design and Disposition v1

**Branch:** `phase-content-roadmap-and-game-audit`  
**Status:** Design proposal based on source inspection. Not an educator approval, age-band assignment, child-test result, or implementation sign-off.  
**Games in scope:** #3 Magic Laundry Sort, #19 Farm Harvest Basket, #28 Recycling Heroes.

## 1. Why the current cluster does not yet earn three catalogue places

The three entries currently route through one conditional block in `src/engines.js`. Each game defines three category choices and exactly three item/category pairs. The controller runs three rounds, selecting one pair per round in the same fixed order. The player sees one object and chooses one category; the interaction is recognition/matching, not sorting a set.

Specific weaknesses:

- The child is not asked to infer or apply a stated sorting rule across varied examples.
- There is no within-game progression, transfer item, or check that the child can apply the rule to a new example.
- The current laundry items each have a different colour and garment type, so the intended rule is ambiguous: colour, garment, or memorised pair.
- The harvest game pairs one named food with its own basket. It does not teach a meaningful food classification.
- The recycling game treats a bottle as a category without identifying its material. A bottle may be glass, plastic, or metal; waste rules vary by locality.
- The three themes currently create more catalogue separation than learning separation.

**Decision:** Do not preserve three games merely by adding more random items to the existing one-choice mechanic. First give each game a distinct primary learning objective and a meaningful child action.

## 2. Proposed distinct learning objectives

### #3 Magic Laundry Sort — classify by one visible property, then transfer the rule

**Primary objective:** Given a clearly stated criterion, group familiar clothing items that share that property, then apply the same criterion to a new item.

**Candidate progression (provisional):**
1. Start with two visibly distinct groups and a spoken + visual rule, e.g. “Put the striped clothes together.” Do not use colour as the only cue.
2. Expand to a varied set of familiar garments with the same rule; include more than one example per group.
3. Offer a new garment not previously sorted and invite the child to decide where it belongs.
4. Only after success, switch to a different explicit criterion (e.g. socks together / shirts together). Never silently switch the rule mid-round.

**Interaction:** Prefer placing or tapping several items into two or three large, clearly labelled laundry areas. A single item-choice question may be used for a short introduction, but should not be the whole game. Provide an accessible tap-to-place alternative if drag-and-drop is used.

**Design safeguards:**
- The active rule must be stated and represented visually; do not make children guess a hidden criterion.
- Avoid relying on colour alone. Use pattern, garment type, shape, and optional text/audio cues.
- Include ambiguous items only when the rule resolves them unambiguously.
- Do not teach children to handle detergents, washing machines, irons, or hot laundry equipment.
- The game is about classification, not household responsibility or gendered roles.

**Keep #3 distinct if:** the child genuinely practises applying a named attribute/property to a varied set and transfers it to a new example.

### #19 Farm Harvest Basket — classify familiar foods into fruit and vegetables

**Primary objective:** Sort a carefully selected set of familiar foods into the everyday food groups “fruit” and “vegetables,” with the grouping convention explicitly defined for young learners.

**Candidate progression (provisional):**
1. Begin with a small, unambiguous set of familiar examples, using clear pictures and spoken labels.
2. Mix examples in a varied basket; the child sorts multiple items rather than matching each item to its own named basket.
3. Add a new example and ask the child to apply the same group labels.
4. Invite a brief “tell me what you noticed” or caregiver conversation; do not require a verbal answer to complete the game.

**Important classification note:** Everyday culinary groupings and botanical classifications are not identical. For this age range, use a transparent, familiar food-learning convention (e.g. how foods are commonly grouped in meals), not a claim that the game teaches botanical taxonomy. Exclude borderline examples unless the wording and local curriculum convention have been reviewed.

**Design safeguards:**
- Do not imply that every plant food belongs to only one universal category in all educational contexts.
- Do not moralise foods as “good” or “bad,” or label a child’s food preferences.
- Do not teach allergy, nutrition, or dietary advice. Food safety and allergy decisions remain with caregivers.
- Illustrations must depict the intended food clearly; avoid ambiguous emoji as production assets.

**Keep #19 distinct if:** it teaches a food-category concept with a clear, reviewed convention, varied examples, and transfer—not one-to-one item naming.

### #28 Recycling Heroes — identify material, then understand that disposal rules are local

**Primary objective:** Notice and classify the material an everyday object is made from (e.g. paper/cardboard, glass, metal, or plastic) without claiming that material recognition alone determines the correct local bin.

**Candidate progression (provisional):**
1. Identify the material from a clear close-up or object illustration; use objects with an unmistakable material.
2. Sort several objects by material, including more than one object in a material group.
3. Introduce a “not sure” choice for objects whose material cannot reliably be identified from the picture.
4. In a separate caregiver-led extension, compare the material with the locally verified collection guidance for the family’s municipality.

**Design safeguards:**
- Never use bin colour as a universal rule.
- Never assume “bottle” means glass or plastic. Show the material clearly and label it.
- Do not imply that all items made from a material are accepted in every local recycling stream.
- Local disposal guidance must have a named authoritative municipal/provider source, locality, source URL, review date, and content version. If that evidence is unavailable, the child-facing game must remain a material-identification activity and must not tell the child which household bin to use.
- Hazardous, sharp, broken, dirty, chemical, battery, electronic, medical, and otherwise unsafe waste must never be presented as something a child should handle. “Ask a grown-up” is the correct safe response for uncertain or unsafe items.
- Avoid depicting children handling real waste. Use clean, fictional learning cards.

**Keep #28 distinct if:** it focuses on material properties and uncertainty, while any local disposal extension is adult-verified and clearly separated from the general material concept.

## 3. Shared engine recommendation

A shared technical engine can serve all three games, but content and learning behaviour must be configured by a versioned game specification rather than inferred from the theme.

The engine should support:

- A declared criterion/instruction visible and spoken before sorting begins.
- Multiple items per category, with a content bank large enough to avoid the same three examples and order every session.
- A deterministic seeded session option for reproducible automated tests.
- A varied, reviewed item set with explicit category IDs and item-to-category mapping.
- A meaningful multi-item sort interaction, plus accessible tap-to-place.
- Immediate, explanatory, non-shaming feedback. When incorrect, restate the criterion or offer a cue rather than simply marking the choice wrong.
- A limited number of items per session and natural stopping points; no speed scoring, countdown, streak pressure, or punitive reset.
- A transfer check using an unseen but valid item.
- Content metadata for locale, source/illustration provenance, age-review status, ambiguity notes, and revision.
- A “not sure / ask an adult” pathway where the concept genuinely includes uncertainty (#28).

Do not implement all three as a single generic “three baskets” activity and then count them as separate games. Shared code is acceptable; shared learning outcome and identical interaction are not.

## 4. Catalogue disposition proposal

| Game | Proposed direction | Catalogue condition |
|---|---|---|
| #3 Magic Laundry Sort | Rebuild as attribute-based classification with varied clothing items | Retain only if the child applies an explicit property and transfers it to a new item |
| #19 Farm Harvest Basket | Rebuild as familiar food-group classification | Retain only after the grouping convention and examples are reviewed; otherwise replace |
| #28 Recycling Heroes | Rebuild as material identification with a locally governed adult extension | Retain only if it never teaches universal bin rules and includes uncertainty/safety pathways |

If one of these distinctions cannot be demonstrated in a child-facing prototype, merge the overlapping entry or replace it with a genuinely different objective. Catalogue counts are not a reason to keep duplicates.

## 5. Evidence and release gates

Before implementation:
- Approve the primary objective and target age band with an early-years educator/curriculum reviewer.
- Review each item bank for ambiguity, cultural familiarity, and visual clarity.
- Review every locale’s spoken instruction, category labels, and reading burden. Translation alone is insufficient.
- For #28, verify local waste information separately for each supported municipality before enabling disposal guidance.

Before release:
- Conduct caregiver-led formative sessions with children in the intended age band, with consent and privacy safeguards.
- Observe whether children understand the rule, can sort more than one example, and transfer it to a new example without adult coaching that gives away the answer.
- Check whether feedback supports recovery from errors without shame or frustration.
- Test touch targets, tap alternative, screen-reader labels where supported, reduced motion, audio controls, and right-to-left layout.
- Confirm that no child is prompted to use appliances, chemicals, or handle household waste.

A successful build or automated test cannot substitute for educator review or child/caregiver validation.

## 6. Current implementation boundary

No runtime code, game metadata, locale content, catalogue entry, or visual asset is changed by this document. The existing games remain in the repository pending an explicit implementation plan and review. This proposal does not assign age bands; the current `minLevel` field is an unlock threshold, not proof of developmental suitability.
