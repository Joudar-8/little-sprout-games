# MontiSprout Dual Purchase Model: Game Packs and Family Membership v1

**Date:** 2026-12-30  
**Branch:** `phase-freemium-catalog-strategy`  
**Status:** Product proposal for owner review. Not implemented, educator-approved, priced, or market-tested.

## 1. Executive decision proposed

MontiSprout should offer two complementary ways to pay:

1. **Permanent game purchases:** buy one game, a curated pack of three games, or a curated pack of five games. Purchased games remain available to the purchasing family account without a recurring subscription.
2. **Family membership:** monthly or annual access to the full approved game catalogue across all three age bands, plus the age-appropriate bedtime-story library and the weekly daily-life activity programme.

The free starter remains unchanged: five complete, permanent, ad-free games in each age band (15 total). Essential safety, privacy, parent controls, account deletion and basic progress visibility remain free.

This model replaces the assumption that the only non-subscription choice must be a one-time purchase of the entire catalogue. A full-library lifetime option can be reconsidered later, but should not be launched alongside individual game packs until its long-term content obligations are financially understood.

## 2. Offer architecture

| Offer | What the family receives | Access duration |
|---|---|---|
| Free Starter | Five complete games in each age band | Permanent |
| One Game | One selected premium game | Permanent |
| Three-Game Pack | Three selected games or a clearly described curated set | Permanent |
| Five-Game Pack | Five selected games or a clearly described curated set | Permanent |
| Monthly Family Membership | Full games + all age-band stories + weekly activity programme | While membership is active |
| Annual Family Membership | Same content as monthly, billed yearly | While membership is active |

### Important entitlement rules

- A permanent game purchase remains owned if the family later cancels a membership.
- Membership unlocks all three age bands for all child profiles under the same parent account; do not sell separate age-band subscriptions by default.
- A child changing age band does not require another membership.
- If membership expires, the family retains the free games and every individually purchased game. Membership-only stories and activity programme become unavailable, but completed history and parent-visible records should be retained in accordance with the privacy/retention policy.
- Never charge twice for the same access without clearly explaining the difference. If a family owns a game and then subscribes, membership grants the broader library; it does not erase the permanent purchase.
- Define store-compatible family-account and restore behaviour before implementation. Do not promise cross-platform or cross-account transfer until verified.

## 3. Membership content: bedtime stories

### Scope

Create **seven original stories per age band**, for 21 stories in the initial complete library:

| Age band | Story count | Design focus |
|---|---:|---|
| Little Sprout (3–4) | 7 | Familiar routines, simple feelings, security, sharing, sensory language and short cause/effect |
| Curious Explorer (4–5) | 7 | Empathy, cooperation, curiosity, patience, problem-solving and simple responsibility |
| Little Builder (5–6) | 7 | Perspective-taking, resilience, planning, fairness, self-regulation and transition to school routines |
| **Total** | **21** | Distinct age-appropriate narratives, not the same story with harder questions |

Each story must have:
- an original title, characters, setting and plot;
- one primary educational or developmental objective and no more than two secondary objectives;
- age-band-specific vocabulary, sentence length, narrative complexity and emotional intensity;
- a calm bedtime ending, with no frightening cliffhanger, overstimulation or pressure to continue;
- optional narration, readable text, pause/resume and parent-controlled audio settings;
- inclusive, culturally adaptable examples and careful Arabic RTL/localization;
- a short parent note explaining the intended objective and an optional gentle discussion prompt;
- a realistic estimated listening/reading duration, not artificially extended;
- content review for child safety, cultural sensitivity, language quality and age appropriateness.

### Proposed story themes (concepts, not final scripts)

**Little Sprout (3–4)**
1. The Little Bear Brushes His Teeth — gentle hygiene routine.
2. Mina Puts Her Toys to Sleep — tidying and responsibility.
3. The Moon Is Still There — reassurance around bedtime and separation.
4. Two Friends, One Red Ball — sharing with simple language.
5. The Cloud That Felt Sad — naming and accepting feelings.
6. The Seed Waits for Rain — patience and simple nature awareness.
7. The Quiet Little Breath — calming down with a caregiver.

**Curious Explorer (4–5)**
1. The Missing Mitten Mystery — observation and step-by-step problem solving.
2. A Place at the Table — inclusion and sharing.
3. The Garden Helpers — teamwork and responsibility.
4. The Day the Plan Changed — flexibility and emotional regulation.
5. Noura and the Noisy Dragon — listening and respectful communication.
6. The Three Ways to Help — empathy and choosing a useful action.
7. The Little Bridge Team — cooperation and persistence.

**Little Builder (5–6)**
1. The Map with Two Paths — planning and considering alternatives.
2. Sami Makes It Right — accountability and repair after a mistake.
3. The Fairness Festival — fairness versus treating everyone identically.
4. The Patient Inventor — testing, learning from failure and persistence.
5. The New Child in Class — empathy and welcoming others.
6. The Promise Garden — keeping realistic commitments.
7. The Night Before a New Adventure — managing anticipation and transitions.

These concepts require educator/editor review. They must not be presented as clinically validated interventions or guaranteed developmental outcomes.

## 4. Membership content: seven-day daily-life activity programme

The membership includes a **seven-day weekly plan**, with one optional practical-life activity suggested for each day. The activities should be selected from a reviewed library and adapted to the child's age band. The programme is a supportive routine, not a chore chart or a test of obedience.

### Example weekly themes

| Day | Little Sprout (3–4) | Curious Explorer (4–5) | Little Builder (5–6) |
|---|---|---|---|
| Monday | Put a few toys in the basket with an adult | Sort toys into their places | Tidy a play area using a simple plan |
| Tuesday | Choose clothes with an adult | Put selected clothes in the correct drawer | Fold simple clothing items with help |
| Wednesday | Practise brushing teeth with an adult | Follow a picture-based brushing routine with adult supervision | Follow the agreed brushing routine; adult checks completion |
| Thursday | Put dirty clothes in the laundry basket | Sort light/dark or named clothing groups with an adult | Help prepare a laundry load by sorting, without operating appliances |
| Friday | Put a book back on the shelf | Arrange books and return one borrowed item | Organise books/materials by a chosen category |
| Saturday | Help place safe items on the table with an adult | Help set napkins and safe table items | Follow a simple table-setting picture plan |
| Sunday | Put shoes in the usual place with help | Pair and place shoes | Organise shoes and prepare a small item for the next day |

Safety overrides completion. Tasks involving water, hygiene products, food, laundry equipment, sharp/hot objects, stairs, cleaning products or small choking hazards require explicit adult supervision or must be excluded. No child should be asked to use appliances, chemicals, knives, hot surfaces or unsafe equipment.

### Completion and stars

- A task is an invitation and practice opportunity, not a compulsory daily requirement.
- A parent/caregiver confirms completion. Do not use camera, microphone, location or other invasive evidence to prove chores.
- Award a small, predictable number of stars for participation/effort after parent confirmation; never subtract stars.
- No streak loss, public leaderboard, guilt message, countdown or punishment for missed days.
- Allow the parent to mark a task as skipped, not suitable, completed together, or completed independently where age-appropriate.
- Reward cooperation and trying, not speed, perfection or household productivity.
- Stars are symbolic in-app encouragement only. They must not be purchasable, tradeable for money, or used to pressure children into additional purchases.
- Parents can disable stars/rewards and use the programme as a simple routine guide.
- Offer alternative tasks for disability, sensory needs, household circumstances and cultural differences. Do not imply that one household routine is universal.

## 5. Parent and child experience

### Parent area
- Explain why the story or activity is suggested and what skill it practises.
- Show the weekly plan and let the parent change, skip or replace a task.
- Let the parent choose the appropriate age band and supervision level.
- Provide a simple weekly summary: stories explored, activities attempted and skills practised. Avoid developmental scores or unsupported comparisons with other children.
- Put membership and purchase decisions only in the parent area.

### Child area
- Present stories as a calm, optional bedtime experience.
- Present daily activities with clear visual steps and positive, non-judgmental language.
- Never show prices, subscription prompts, locked-content sales messages or prompts to ask a parent to buy.
- Do not interrupt a story or task with an advertisement or purchase prompt.

## 6. Quarterly membership content updates

**Product-owner direction:** active monthly and annual members should receive a planned content update approximately every three months. This is part of the membership value proposition, not merely an optional future idea.

Each quarterly release is intended to add all three content types:
1. **New games** — new learning experiences, not cosmetic reskins or duplicate mechanics.
2. **New bedtime stories** — original age-appropriate stories with clear educational or developmental objectives.
3. **New daily-life activities** — fresh practical-life tasks or meaningful alternatives, adapted to the three age bands.

The exact minimum number of games, stories and activities per quarterly release is **not yet approved**. Set those quantities only after estimating design, development, educator review, illustration, narration, localization, accessibility, QA and support capacity. Before launch, publish a specific minimum quarterly commitment in the membership terms; avoid vague promises such as “regular new content.”

### Release and membership rules

- Plan a release calendar with a target every three months (four planned content drops per year).
- Each release should include content for all three age bands, so families with siblings and children at different stages receive relevant additions.
- The release notes should tell parents what was added, the intended age band, learning objective and any supervision needs.
- New content is included in active monthly and annual membership without a separate per-item charge.
- Do not promise that members will receive every future feature or a fixed quantity until the minimum is approved and funded.
- If a planned quarterly release is delayed, communicate the delay honestly in the parent area and provide a revised date; do not silently reset the schedule.
- Do not remove a published story, game or activity merely to make room for a new release. If safety, legal, quality or technical reasons require removal, explain the reason and provide an appropriate replacement where possible.
- Permanent game purchases remain permanent. Quarterly membership updates do not silently convert individually purchased games into subscription-only access.
- Membership-only content remains available while membership is active. When membership expires, access to subscription-only content ends under the disclosed terms; retain appropriate completion history and parent-visible records subject to the privacy and data-retention policy.
- Maintain a content backlog and a release-readiness checklist. A release is not “delivered” until content is reviewed, localized, tested and actually available in the app.

### Operational planning

A sustainable content plan should define:
- the minimum launch library (21 stories and the initial seven-day activity plan for each age band);
- the minimum content quantities in every quarterly drop;
- a 12-month editorial and production calendar;
- educator/editor, game-design, engineering, illustration, narration, localization and QA capacity;
- accessibility and audio production costs;
- how corrected, retired or replaced content is handled;
- how release delivery is measured and communicated to members.

Do not advertise quarterly updates until the team has a realistic funded production plan and a release process capable of meeting the commitment.

### Quarterly commitment proposal

A separate capacity proposal defines a candidate minimum of three new games, three new stories and six new daily-life activities per quarterly release (one game and one story per age band, plus two activities per age band). This quantity is **not approved for marketing or contractual use** until the team validates production capacity with a pilot. See [`quarterly_content_commitment_capacity_proposal_v1.md`](quarterly_content_commitment_capacity_proposal_v1.md) for alternatives, acceptance criteria, release operations and approval gates.

## 7. Purchase discovery and ethical conversion

- Let families understand the free starter before presenting paid offers.
- Show a clear sample story and a sample weekly activity in the parent area, with the full membership library accurately described.
- Explain the difference between buying a game permanently and subscribing to the complete family experience.
- Let parents browse all game packs, story themes and routine examples before checkout.
- Present one-game, three-game and five-game options with transparent contents and total prices.
- Make the membership comparison clear: all games, 21 stories and the weekly age-adapted activity programme across all three levels.
- Do not place an offer after a child fails a game, refuses a chore, misses a day or expresses distress.
- No fake scarcity, countdown discounts, forced trials, repeated nagging or child-facing purchase cues.
- Provide clear renewal, cancellation, restore, refund and support information.

## 8. Pricing research required (no prices approved)

Do not set the price of game packs or membership from competitor prices alone. Model:
- perceived value and willingness to pay for 1/3/5 permanent games;
- monthly versus annual membership preference;
- story creation, illustration, voice, translation and review costs;
- activity content design and quarterly maintenance;
- platform fees, VAT, refunds, customer support and acquisition costs;
- whether a pack discount cannibalises membership;
- family use across multiple children and devices.

The three-game and five-game packs should offer a modest, transparent per-game saving over buying the same games individually, but remain clearly less comprehensive than membership. Test price points with parents before launch.

## 9. Product and technical requirements before implementation

- Define a stable product ID for each permanent game product and each subscription period.
- Define a server-authoritative entitlement model for individual game ownership and membership access.
- Ensure purchased games remain accessible after membership expiry.
- Ensure membership unlocks all age bands and child profiles under the family account.
- Specify restore, refunds, revocation, pending purchases, grace periods, offline access and account deletion interactions.
- Do not trust client-side flags as proof of purchase.
- Add content metadata for age band, objective, duration, language, narration, supervision level, safety notes and publication status.
- Store routine completion as parent-confirmed family activity; minimise child data and avoid collecting evidence media.
- Preserve parent control and child privacy; define data retention and deletion for story/activity history.
- Test Arabic RTL, narration, captions, accessibility, offline behaviour and low-end Android performance.
- Do not implement rewards until the parent-confirmation flow and non-punitive reward rules are tested.

## 10. Validation gates

- [ ] Parents understand the difference between permanent game packs and membership.
- [ ] Price research tests 1/3/5 game purchases against monthly/annual membership.
- [ ] Educator/editor approves all 21 story briefs and final scripts.
- [ ] Seven-day activity plan reviewed for all three age bands.
- [ ] Child-safety review approves every practical-life activity and supervision rule.
- [ ] Parent confirmation and optional stars tested for non-coercive use.
- [ ] Parent usability testing completed with single-child and sibling households.
- [ ] Arabic and other supported-language localization reviewed by fluent reviewers.
- [ ] Store billing, entitlements, restore, refunds and cancellation fully specified and tested.
- [ ] Privacy, consumer-law and app-store policy review completed.


## 7. Story quality and Dutch localization direction

Product-owner direction added on 2026-12-30:

- Stories must be enjoyable, engaging narratives suitable for bedtime or other reading/listening times. They need a memorable hook, appealing characters, a clear goal, curiosity or gentle suspense, meaningful plot progression, a satisfying resolution and an earned educational takeaway at the end. They must not read like lessons disguised as stories or end with unresolved fear/cliffhangers.
- The full editorial requirements, age-band differentiation, safety rules and acceptance rubric are defined in [Storytelling Editorial Standard v1](storytelling_editorial_standard_v1.md). Existing story titles remain concepts until revised and scripted against that standard.
- Add Dutch as a target application, learning-content and narration language. First target locale is Dutch (Netherlands), `nl-NL`; Dutch (Belgium/Flanders), `nl-BE`, may follow after separate native review.
- Dutch localization is not complete merely by adding a language selector. It must cover parent/child UI, game content, language-specific phonics, stories, practical-life activities, narration, privacy and purchase flows, with native-speaker and educator review. See [Dutch Localization and Netherlands Market Readiness v1](dutch_localization_and_netherlands_market_readiness_v1.md).
- Neither story scripts nor Dutch runtime support are implemented by these product decisions. Do not advertise them as available until the relevant acceptance criteria pass.


**Implementation status:** product proposal only. The storytelling and Dutch requirements are documented, but story scripts, Dutch runtime dictionaries, narration assets and production localization are not implemented by this document.