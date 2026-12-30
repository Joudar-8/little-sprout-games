# MontiSprout Family Subscription and Purchase Experience v1

**Date:** 2026-12-30  
**Branch:** `phase-freemium-catalog-strategy`  
**Status:** UX/product specification only. No UI, billing, purchase verification or entitlement code is implemented by this document.

## 1. Product decisions

- Free Starter: five complete, permanent, ad-free games in the selected age band.
- Premium family access: one purchase unlocks all three age bands and all 45 games in the approved catalogue.
- Evaluate monthly and annual subscription options.
- Evaluate a one-time purchase covering the catalogue available at purchase time. Do not promise future additions unless explicitly funded and defined.
- Purchase and upgrade prompts are parent-only. Never interrupt a child's game or ask the child to persuade an adult.
- Basic child profile, safety, privacy, account deletion, language settings and basic progress visibility remain free.
- The catalogue and commercial offer must be described accurately. No claims of guaranteed learning outcomes.

## 2. Information architecture

Parent area navigation should provide:

1. **Home / Child overview** — selected child, age band, recent activity and a concise progress summary.
2. **Game library** — all games for the child's age band, clearly separated into Included and Premium.
3. **Game details** — objective, age band, what the child does, estimated session range, accessibility/language availability and whether it is included.
4. **Family plan** — subscription and one-time purchase comparison, household/sibling explanation, price and renewal terms.
5. **Manage purchase** — current entitlement, renewal/cancellation guidance, restore purchases and support.
6. **Parent settings** — profiles, language, privacy, consent, safety and account controls.

The child-facing play surface must not contain a paywall, price, purchase button, sales banner, countdown or locked-game upsell.

## 3. Screen specifications

### A. Parent Home

Show:
- child profile and selected age band;
- recent completed activities;
- a short factual summary of skills practised;
- a link to the game library;
- a discreet parent-only Family Plan entry.

Do not use anxiety-inducing statements such as "Your child is falling behind" or "Buy now to catch up."

### B. Game Library

Display all 15 activities assigned to the selected age band.

Each card contains:
- title and age band;
- one-sentence learning objective;
- access label: **Included** or **Premium**;
- a parent-facing detail action.

For free games, provide a direct Play action. For premium games without entitlement, open the parent-facing game detail and explain the additional activity. Do not show a purchase modal automatically when the child taps a locked card.

The parent should be able to inspect the full library without entering payment details.

### C. Game Details

For every game show:
- what the child will practise;
- what the activity actually involves;
- the primary age band;
- approximate session target, clearly described as an estimate;
- supported languages and any audio requirements;
- an optional offline extension where available;
- access status.

For a premium game, explain the distinct value rather than saying only "Unlock this game." Example: "Practise planning a route using direction clues" is more informative than "Unlock more fun."

Do not imply that a premium game is necessary for the child's development or progression.

### D. Family Plan

Present one family-wide offer first. Explain in plain language:
- access to all three age bands;
- use by siblings with separate child profiles;
- included game catalogue and the exact scope of future updates;
- subscription price, billing interval, trial if any, renewal date and cancellation route;
- one-time purchase scope, if offered;
- restore-purchase and support routes.

Monthly and annual prices must be shown as actual localized storefront prices, not hardcoded approximations. The annual plan may show its effective monthly equivalent only alongside the full amount charged and billing frequency.

Never preselect a paid plan in a way that hides the price or renewal terms. Do not use fake discounts, fake scarcity or misleading crossed-out prices.

### E. Purchase confirmation and entitlement state

Before store confirmation, show:
- product name;
- total amount and billing period;
- automatic renewal status and cancellation instructions for subscriptions;
- one-time purchase scope;
- link to terms and privacy information.

After successful store confirmation:
- verify purchase with the trusted backend before granting server-authoritative premium access;
- show a clear success state only after verification;
- refresh the family entitlement across all child profiles;
- retain access to permanently free games if verification is delayed or unavailable;
- provide a restore-purchase action.

If verification is pending, show a neutral pending state and retry path. Never tell the user that payment succeeded or premium access is active before the store/backend result confirms it.

## 4. Parent conversion journey

| Stage | Experience | Success condition |
|---|---|---|
| Install | Understand age range, educational approach and privacy stance | Parent can identify what the app offers |
| First use | Start a complete free game with minimal friction | Child completes a meaningful activity |
| Parent review | See objective and basic progress summary | Parent understands the activity's purpose |
| Library exploration | Inspect all games and access labels | Parent can see the breadth of the catalogue |
| Premium evaluation | Read details and inspect a truthful preview | Parent understands what the paid collection adds |
| Purchase | Compare family subscription and one-time offer | Price and terms are understood before purchase |
| After purchase | All family profiles receive verified access | No entitlement mismatch or confusing lock state |
| Ongoing use | Manage subscription, restore, cancel or request support | Parent retains control and trust |

Do not trigger conversion prompts because a child fails a task, repeats an activity, spends a long time in the app, or appears frustrated. Avoid repeated nagging. A parent should be able to dismiss an offer and continue using the free tier.

## 5. Family and sibling model

- A family entitlement applies to all child profiles within the same parent account, subject to store and platform policy.
- Each child retains an independent age-band selection, language, progress history and settings.
- A child moving to another age band does not require a second subscription.
- A parent may choose a different level if age alone does not reflect readiness.
- Account deletion and privacy rights remain available regardless of purchase state.
- Define what happens when the parent account is deleted, a subscription expires, a refund is issued or a purchase is restored on a new device.

Do not assume Google Play family library sharing applies to an in-app subscription or one-time product. Confirm actual platform rules and product configuration before promising cross-account family sharing. The in-app family-account model should be explicit.

## 6. Subscription and one-time purchase comparison

| Dimension | Monthly subscription | Annual subscription | One-time purchase |
|---|---|---|---|
| Access | Full family catalogue while active | Full family catalogue while active | Defined catalogue at purchase |
| Renewal | Monthly automatic renewal unless cancelled | Annual automatic renewal unless cancelled | No recurring renewal |
| Best suited to | Families wanting flexibility | Families expecting ongoing use | Subscription-averse families |
| Business risk | Higher churn and payment fees over time | Renewal/refund and long-term value obligations | Upfront revenue; future content funding risk |
| Must disclose | Monthly price and renewal | Total annual charge and renewal | Exact included content and update policy |

Do not set prices in this document. Price research, tax, storefront fees, regional purchasing power, refund rates, customer acquisition cost, support, localization, content production and backend costs must be modelled first.

## 7. Entitlement state model

The product design should distinguish at least:

- `FREE_ONLY`: parent has access to the permanent free set.
- `PURCHASE_PENDING`: store purchase exists but trusted verification is not complete.
- `PREMIUM_ACTIVE`: trusted verification confirms valid access.
- `SUBSCRIPTION_GRACE`: store/backend confirms a temporary billing grace period, if supported.
- `SUBSCRIPTION_EXPIRED`: paid access ended; free games and basic progress remain available.
- `REFUNDED_OR_REVOKED`: paid access revoked according to verified store/backend state.
- `RESTORE_PENDING`: restore request is being checked.

These are product states, not current implemented enum values. Define exact transitions with the billing provider and backend before coding.

Client-side catalogue metadata may help render labels but must never be the sole authority for granting premium access. The trusted purchase verification flow must be authoritative. The offline client may cache a previously verified entitlement under a documented expiry/reconciliation policy; offline access must not create or extend paid rights indefinitely.

## 8. Required edge cases

- Store purchase succeeds but app closes before entitlement refresh.
- Purchase is pending, cancelled, declined or requires additional approval.
- Subscription renews, expires, enters grace, is refunded or revoked.
- Parent reinstalls the app or changes device.
- Parent uses restore purchases.
- Multiple child profiles belong to one parent.
- Parent account is deleted while a subscription is active.
- Network is unavailable during purchase or entitlement refresh.
- Catalogue item is retired, replaced or split into new IDs.
- App version is old and has stale catalogue metadata.
- Store reports an item as owned but backend verification is unavailable.

Every failure state must explain what the parent can do next without losing access to free activities or historical progress.

## 9. Analytics and ethical guardrails

Measure:
- parent library visits and game-detail views;
- premium preview starts/completions;
- parent-initiated plan views;
- checkout start and verified completion;
- restore success/failure;
- cancellation, refund, renewal and support contacts;
- free-tier retention and parent-reported usefulness.

Do not collect unnecessary child data for monetisation. Keep analytics minimised, disclosed and parent-governed. Never use child performance, emotion or vulnerability to target purchase prompts.

A healthy commercial result combines conversion with retention, low refund rates, low complaint rates and parent trust. Time spent by a child is not a monetisation success metric.

## 10. Acceptance criteria before implementation

- [ ] Parent/child navigation and purchase boundary reviewed.
- [ ] Five free games per age band approved and implemented in the final catalogue.
- [ ] All premium descriptions accurately state distinct learning value.
- [ ] Family-wide access works across sibling profiles.
- [ ] Subscription and one-time product scope approved.
- [ ] Localized store prices and renewal terms displayed accurately.
- [ ] Purchase verification, acknowledgement, restore, refunds and revocation specified.
- [ ] Offline entitlement caching and reconciliation specified.
- [ ] Account deletion and subscription lifecycle interaction specified.
- [ ] Accessibility, Arabic RTL and all supported languages reviewed.
- [ ] Parent usability tests completed; children are not exposed to purchase prompts.
- [ ] Privacy, consumer-law and app-store policy review completed.

**Implementation status:** specification only. No production billing products, payment UI, purchase verification, subscription management or entitlement enforcement have been created or deployed.
