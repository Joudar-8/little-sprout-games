# MontiSprout Freemium Catalogue and Entitlement Strategy v1

**Date:** 2026-12-30  
**Status:** Product strategy proposal — not implemented and not yet validated by market experiments  
**Target catalogue:** 45 distinct age-specific games

## 1. Decision summary

Use a **5 free + 10 premium** starting allocation in each age band:

| Age band | Games in target catalogue | Permanently free | Premium |
|---|---:|---:|---:|
| Little Sprout (3–4) | 15 | 5 | 10 |
| Curious Explorer (4–5) | 15 | 5 | 10 |
| Little Builder (5–6) | 15 | 5 | 10 |
| **Total** | **45** | **15 (33.3%)** | **30 (66.7%)** |

The free tier should be a real product sample, not a crippled demo. A family should be able to install MontiSprout, create a child profile, choose the appropriate age band, play five complete games indefinitely, and see useful basic progress without entering payment details.

The 5+10 split is a reasoned starting hypothesis—not a proven optimum. Do not change the catalogue or existing entitlements until the 45-game learning map and compatibility plan are approved.

## 2. Why this balance

The market has two relevant reference points:

- Khan Academy Kids offers a very large library free with no ads or subscriptions. Competing on quantity of free content is therefore not a realistic differentiator for a small independent product.
- Lingokids offers a limited permanent free plan and a much larger paid catalogue. Pok Pok uses a subscription model to unlock its full toy library.

MontiSprout should compete on carefully differentiated age-specific activities, a calm ad-free experience, transparent parent controls, multilingual support, and a genuinely useful starter tier. Five games in each age band is enough to let parents assess the child's fit across several learning areas, while 30 premium games create room for a sustainable paid collection.

## 3. How to select the five free games

Select exactly five only after the age-specific catalogue is educationally reviewed. The preferred coverage is one strong starter activity from each broad learning area:

1. Language and communication.
2. Mathematics and early STEM.
3. Science and discovery.
4. Practical life and independence.
5. Creativity and social-emotional development.

This is a coverage guide, not a rigid taxonomy. Some activities legitimately span more than one domain. Do not force a weak game into a free slot to satisfy the table.

Each free activity must:
- have a clear, complete learning objective and a satisfying ending;
- be age-appropriate and meaningfully different from games in the other age bands;
- include accessible instructions, feedback, retry and natural stopping points;
- have localization/audio quality comparable to premium activities;
- remain free permanently, not rotate out or expire;
- be representative of MontiSprout's actual quality.

The premium ten should expand depth and variety, not contain all the best-designed games while leaving the free tier deliberately poor.

## 4. Family offer

### Free Starter
- Five permanent games in the selected age band.
- No advertising, no payment card and no expiring trial.
- One child profile as an initial commercial assumption; review this with family testing before implementation.
- Basic progress summary and access to essential parent, privacy and safety controls.
- No purchase prompts shown directly in the child play flow.

### MontiSprout Family
- Unlock all 45 games across all three age bands, including future catalogue additions defined by the offer.
- Support siblings at different developmental stages under one family subscription.
- Consider offline access, richer historical progress insights, favourites and convenience features as additional benefits.
- Include a clear cancellation path and transparent renewal terms.

### One-time purchase
Offer a one-time full-library purchase alongside subscription if store economics and ongoing content costs allow it. This gives subscription-averse families a clear alternative. Define precisely whether it covers future content or only the catalogue available at purchase; never imply unlimited future updates unless that is financially supportable.

Do not sell separate age-band subscriptions as the default. A household with children aged 3 and 5 should not have to pay twice to use the product as intended.

## 5. What must never be paywalled

The following are trust and safeguarding requirements, not premium perks:
- privacy settings, consent and account deletion;
- essential parental controls and safe exit/pause;
- basic visibility into a child's activity and progress;
- correction of child profile details and language settings;
- access to the child's existing history;
- required accessibility features.

Premium may offer richer historical trends or extra convenience, but a parent should never have to pay to understand whether the app is being used or to keep the child safe.

No third-party ads, behavioural advertising, manipulative streaks, forced countdowns, or purchase prompts in the child experience. Do not use a child's learning data as an advertising or monetisation asset.

## 6. Entitlement and catalogue implementation rules

The current repository has 36 candidate entries and eight global `free: true` flags (core IDs 1–5 and signature IDs 31, 32 and 34). There is no explicit primary age-band field today, so those flags cannot be interpreted as a balanced per-level offer.

When implementation begins:
- Every retained game must have a stable ID, explicit primary age band, learning objective and entitlement key.
- Separate age assignment from entitlement. `minLevel` is not a primary age-band field.
- Do not use a client-side `free` flag as the only purchase/security boundary. Validate paid entitlements through the trusted billing/backend design.
- Keep free access permanent even when a user is offline; define a safe local entitlement cache and later reconciliation.
- Preserve historical completion and purchases when games are retired, split, merged or replaced.
- Do not silently move a paid entitlement to a different learning objective.
- Add tests for free access, paid access, expired/cancelled subscription, restored purchases, offline behaviour, family profiles and catalogue migrations.
- Do not implement billing until store products, purchase verification, refund/revocation handling, family-sharing rules and privacy disclosures are specified.

## 7. Pricing and experimentation

Do not lock a price from competitor headlines alone. Prices differ by country, storefront, promotions, tax and billing channel. Run a small pricing study for the intended launch markets (initially EU/EEA markets and any later expansion) and test localized monthly, annual and one-time offers.

Before launch, compare 3, 4 and 5 permanent free games per age band with parent interviews and store-page/onboarding experiments where feasible. Do not run deceptive child-facing paywall experiments.

Track:
- install-to-child-profile completion;
- first-game start and completion;
- return use at day 7 and day 30;
- free-game repeat use and breadth across learning domains;
- parent understanding and trust;
- free-to-paid conversion;
- subscription cancellation, refund and renewal rates;
- purchase restoration/support failures;
- app-store reviews and reasons for paywall exits.

Interpret metrics together. High conversion with poor retention, high refunds or parent distrust is not success. Do not optimise for longer child screen time.

## 8. Simple commercial model

Use actual cohort data rather than guessed market conversion rates. For a planning model:

- Eligible active families = (F)
- Paid conversion rate = (c)
- Average net monthly revenue per paying family after store fees, tax and refunds = (R)
- Monthly fixed and variable operating costs = (C)

Estimated monthly contribution before other overheads is:

`(F × c × R) − C`

Model monthly and annual subscribers separately, account for churn and annual renewal timing, and include customer acquisition cost, support, localization, content production, backend, legal/privacy and payment costs. Do not treat gross storefront price as revenue received.

The 5+10 split alone cannot prove profitability. It creates a plausible free-to-paid boundary; pricing, retention, acquisition cost and ongoing content cost determine whether the business works.

## 9. Release gates

Do not ship the paywall or change existing flags until:
- [ ] The 45-game curriculum and age-specific allocation are approved.
- [ ] Five genuinely valuable free games are selected in each age band.
- [ ] Parent interviews validate that the free tier feels fair and useful.
- [ ] Paid value is clear without blocking safety or basic progress.
- [ ] Store pricing and terms are reviewed for each launch market.
- [ ] Billing verification, refunds, revocation and restore flows are tested.
- [ ] Offline access and entitlement reconciliation are tested.
- [ ] Child privacy, parental consent and store policy reviews are complete.
- [ ] Analytics measure retention and trust, not just conversion and time-on-screen.

## 10. Current implementation status

- Existing catalogue inventory: 36 candidates.
- Existing global free flags: 8 of 36.
- Explicit primary age-band assignment: not yet implemented.
- 45-game catalogue: product target, not implemented.
- Five free / ten premium per band: recommended planning allocation, not implemented.
- Billing and server-authoritative entitlement flow: not yet released or production-tested.

**Decision:** plan around 15 permanent free games and 30 premium games across the 45-game target, with five free in every age band. Revisit the split using parent feedback and real cohort data before final pricing and release.
