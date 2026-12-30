# MontiSprout 45-Game Free and Premium Allocation v1

**Date:** 2026-12-30  
**Branch:** `phase-freemium-catalog-strategy`  
**Status:** Proposed catalogue and commercial allocation; not implemented, educator-approved, or market-tested.

## 1. Fixed commercial allocation

The product-owner decision is five permanently free games and ten premium games in each age band. The 45-game catalogue below is a working allocation using the 36 existing game IDs as candidates plus nine new concept slots.

| Age band | Free | Premium | Total |
|---|---:|---:|---:|
| Little Sprout (3–4) | 5 | 10 | 15 |
| Curious Explorer (4–5) | 5 | 10 | 15 |
| Little Builder (5–6) | 5 | 10 | 15 |
| **Total** | **15** | **30** | **45** |

**Important:** this is a proposed allocation, not a declaration that all current games are ready. Existing titles marked free in source code may become premium, be redesigned, or be retired. The catalogue must not be changed in code until learning objectives, IDs, historical progress migration and entitlement rules are approved.

## 2. Little Sprout — ages 3–4

| ID / concept | Game | Access | Primary reason |
|---|---|---|---|
| 16 | Meadow Xylophone | FREE | Listening, sound contrast and imitation |
| 5 | Soup Pot Counting | FREE | One-to-one counting with small concrete sets |
| 2 | Rainbow Jellyfish | FREE | Early sensory discrimination and colour vocabulary |
| 30 | Sleepy Owl Bedtime | FREE | Familiar practical-life routine |
| 22 | Emotion Monsters | FREE | Naming basic feelings with contextual discussion |
| 4 | Shape Rocket | PREMIUM | Shape recognition and real-object transfer |
| 9 | Submarine Size Sort | PREMIUM | Comparing size and using comparative language |
| 10 | Cupcake Match | PREMIUM | Visual attention and simple memory |
| 14 | Hatching Dino Egg | PREMIUM | Purposeful cause-and-effect exploration |
| 34 | My Daily Routine | PREMIUM | Self-care sequence distinct from bedtime |
| NEW-S1 | Build a Little Bridge | PREMIUM | Construct a simple model from a visual goal; spatial planning |
| NEW-S2 | Seed to Sprout | PREMIUM | Observe and order a simple plant-growth sequence |
| NEW-S3 | My Picture Story | PREMIUM | Put three meaningful events in order and tell what happened |
| NEW-S4 | Helping Hands | PREMIUM | Choose a helpful action in a familiar social situation |
| NEW-S5 | Safe Little Chef | PREMIUM | Follow a simple snack-preparation sequence with adult guidance |

Free-set coverage: language/listening, early mathematics, sensory discovery, practical life and social-emotional learning.

## 3. Curious Explorer — ages 4–5

| ID / concept | Game | Access | Primary reason |
|---|---|---|---|
| 11 | Opposites Hourglass | FREE | Contextual vocabulary and language relationships |
| 8 | Jungle Patterns | FREE | Recognise, complete and explain repeating patterns |
| 25 | Color Mixing Lab | FREE | Predict and observe a simple cause-and-effect result |
| 3 | Magic Laundry Sort | FREE | Classify by a meaningful practical rule |
| 35 | Feelings Garden | FREE | Consider another person's perspective and choose a helpful response |
| 6 | Dino Fossil Dig | PREMIUM | Observation and evidence-based fossil-finding mission |
| 13 | Ice Cream Stack | PREMIUM | Follow and reproduce a multi-step visual recipe |
| 15 | Bunny Vet Clinic | PREMIUM | Apply gentle animal-care decisions to a scenario |
| 17 | Weather Dress-Up | PREMIUM | Choose clothing/actions using weather clues |
| 18 | Shadow Safari | PREMIUM | Infer objects from silhouettes and visual evidence |
| 19 | Farm Harvest Basket | PREMIUM | Classify foods by meaningful attributes and use |
| 24 | Garden Bug Homes | PREMIUM | Match habitat needs and explain shelter/food clues |
| 31 | Color & Shape Detective | PREMIUM | Find an item satisfying two attributes at once |
| NEW-E1 | Measure It! Workshop | PREMIUM | Compare and order lengths using informal units |
| NEW-E2 | Neighborhood Mission | PREMIUM | Solve a community scenario by identifying roles, needs and safe choices |

Free-set coverage: language, mathematics/patterns, science/cause and effect, practical life and social-emotional learning.

## 4. Little Builder — ages 5–6

| ID / concept | Game | Access | Primary reason |
|---|---|---|---|
| 1 | Bubble Letter Pop | FREE | Connect selected speech sounds with letters in the chosen language |
| 32 | Little Number Garden | FREE | Compose quantities and explore early addition with visible groups |
| 36 | Nature Explorer | FREE | Use clues about animal needs and environments to solve a nature problem |
| 21 | Traffic Light Bus | FREE | Apply a road-safety rule to a scenario and predict consequences |
| 29 | Mirror Butterfly | FREE | Reason about corresponding positions and visual symmetry |
| 7 | Space Cat Logic | PREMIUM | Infer a category rule and identify exceptions |
| 12 | Puppy Paw Path | PREMIUM | Plan and execute an ordered route with spatial direction |
| 20 | Firefly Night Jar | PREMIUM | Subitise, estimate, count and compare quantities |
| 23 | Number Bubbles | PREMIUM | Connect numerals, quantities and number words |
| 26 | Star Constellations | PREMIUM | Coordinate fine-motor placement along a planned pattern/path |
| 27 | Alphabet Train | PREMIUM | Sequence or locate missing letters with language-aware rules |
| 28 | Recycling Heroes | PREMIUM | Make multi-attribute material decisions using local-rule context |
| 33 | Sound Detective | PREMIUM | Hear and discriminate phonemes in the child's selected language |
| NEW-B1 | Part-Whole Pizza Studio | PREMIUM | Represent a whole as equal parts and combine visible parts |
| NEW-B2 | Playground Designer | PREMIUM | Plan a layout under simple spatial constraints and explain choices |

Free-set coverage: early literacy, mathematics, science, practical/community safety and spatial reasoning/creativity.

## 5. Rules for choosing and changing free games

1. The five free games in each age band are permanent starter games, not a rotating selection or a time-limited trial.
2. Free games must be complete, satisfying, localized and accessible to the same quality bar as premium games.
3. Free selection is based on learning-domain coverage and product quality, not on preserving current `free: true` flags.
4. If educator review rejects a proposed game, replace it with a concept that fills the same learning gap; do not lower the quality bar to preserve the table.
5. The 36 current entries are candidates. Duplicate mechanics may be merged or retired; a new game should not be added merely to reach 45.
6. Each game must have one primary age band. Do not copy the same activity into multiple bands and just increase numbers, speed or choices.
7. Every new concept needs a separate stable ID, objective, task rules, feedback design, session plan, accessibility review and localization brief.
8. Before changing existing IDs, preserve historical progress, offline events, guest migration references and any entitlement records.

## 6. How to make families want the premium collection

### A. Let the free tier prove the product

- Give parents a useful first session immediately; do not require payment details, a trial or an account before they can understand the product.
- Let a parent see the five free activities and their learning goals before choosing a level.
- After a child completes a free game, show a calm parent-facing summary: what the activity practised, what the child tried, and one optional offline activity.
- Make the free games repeatable. Do not artificially limit daily play, remove content or interrupt a child with a paywall.

### B. Sell a clear next step, not a locked door

- On the parent screen, show the wider curriculum map with premium games clearly labelled and a short description of the skill/scenario each adds.
- Offer a parent-only preview of a premium activity: a short demonstration, screenshots or a guided sample that does not falsely promise a completed full game.
- Recommend a premium game only when it adds a genuinely different learning experience or complements an observed interest. Avoid claiming that the child is behind or needs to pay to progress.
- Keep purchase prompts out of active play. A child should never be asked to persuade a parent to buy.

### C. Make the family bundle the obvious value proposition

- Default premium offer: one family plan unlocks all three age bands, so siblings do not require separate level purchases.
- Offer monthly and annual subscription choices with transparent renewal, cancellation and restore information.
- Consider a one-time full-library purchase for subscription-averse families. Define whether it includes only the 45 games at purchase or future additions too.
- Avoid selling each age band separately as the default. It creates friction for families with children at different ages.
- Do not advertise unlimited future content unless the business can fund and deliver it.

### D. Demonstrate value parents can understand

Premium should offer meaningful breadth and depth: more distinct activities, more learning scenarios, additional practice routes and optional offline extensions. Parent-facing premium insights may add historical trends and cross-domain summaries, but basic progress, safety, privacy and account controls remain free.

Use concrete, modest descriptions such as “explore more pattern and problem-solving activities,” not “make your child smarter,” “guaranteed school readiness,” or claims of proven developmental gains that have not been established.

### E. Build trust before asking for payment

- No third-party ads or behavioural advertising.
- No countdown pressure, manipulative streaks, fake scarcity or repeated purchase interruptions.
- No paywall on privacy, consent, account deletion, safe exit, essential parental controls, language settings or basic progress visibility.
- Clear prices, billing period, renewal terms, cancellation path, refund/restore guidance and data practices.
- Do not use children's activity data to target offers.

## 7. Parent conversion journey

| Moment | Parent experience | Commercial purpose |
|---|---|---|
| First install | See product promise, age bands and privacy approach | Establish trust |
| First play | Start one complete free game without payment friction | Prove quality |
| After first completion | Understand the learning goal and see a simple progress note | Make value tangible |
| After several sessions | See a balanced picture of the free curriculum and optional next activities | Reveal breadth without pressure |
| Parent explores catalogue | Compare all 15 activities in the child's band and the family-wide offer | Explain what premium adds |
| Purchase decision | Choose family subscription or clearly scoped one-time option | Reduce sibling and subscription friction |
| After purchase | Immediate access, restore purchases, clear renewal/cancellation controls | Deliver trust and reduce refunds |

Do not trigger the purchase journey based only on a child's repeated failure, frustration, age or time spent in the app.

## 8. What to measure

Measure parent and family outcomes, not simply clicks on a paywall:

- install-to-first-game start and completion;
- percentage of families who understand the free offer;
- return use at day 7 and day 30;
- repeat use and breadth across the five free learning areas;
- parent-reported usefulness and trust;
- parent catalogue visits and premium preview completion;
- free-to-paid conversion by age band and acquisition channel;
- monthly/annual mix, cancellation, renewal, refunds and chargebacks;
- sibling usage and support requests;
- purchase restoration failures and entitlement discrepancies.

A conversion increase is not a win if refunds, cancellations, negative reviews or parent distrust rise. Do not optimise for longer child screen time.

## 9. Validation plan before pricing or billing

1. Conduct parent interviews in the intended launch markets, including families with one child and siblings in different age bands.
2. Test whether five free games feel genuinely useful and whether parents can explain what premium adds.
3. Compare 3, 4 and 5 free games only through transparent parent-facing research or store/onboarding experiments; do not run manipulative child-facing tests.
4. Test subscription and one-time purchase preference before committing to a single commercial model.
5. Model net revenue after storefront fees, tax, refunds, churn, customer acquisition, support, localization, content production and backend costs.
6. Set local prices only after market and platform research; do not infer a profitable price from competitor headlines.

## 10. Implementation and release gates

This document does not change application behaviour. Before implementing the catalogue or paywall:
- [ ] Educator review approves objectives and age placement.
- [ ] Every retained game has a distinct task and stable ID.
- [ ] The five free games per band meet the same quality standard as premium.
- [ ] The final 45-game catalogue is approved; weak/duplicate candidates are replaced or retired.
- [ ] Catalogue metadata explicitly defines primary age band and entitlement key.
- [ ] Entitlement checks are not trusted to a client-only `free` flag.
- [ ] Billing verification, refunds, revocation, restore and offline entitlement behaviour are tested.
- [ ] Progress, guest migration, offline sync and historical entitlements survive catalogue changes.
- [ ] Parent-facing purchase UX, privacy disclosures and store policies are reviewed.
- [ ] Parent interviews and cohort data support the commercial offer.

**Current status:** proposed allocation and conversion strategy only. No game flags, catalogue code, billing products or paywall flows have been changed by this document.
