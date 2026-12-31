# MontiSprout — Family Access, Subscription and Standalone Level Purchases (v0.1)

**Status:** Product-owner-directed commercial requirements draft. Pricing and entitlement implementation are not approved for production.  
**Parent plan:** [Master Curriculum, Language Strategy & Phased Release Plan](https://github.com/Joudar-8/little-sprout-games/blob/curriculum-master-plan-v0-4-1/docs/montisprout_master_curriculum_and_release_plan_v0_4.md)  
**Decision boundary:** Documentation only. No billing integration, store product, account model, database, entitlement, or runtime changes are authorized.

## 1. Product access principles

MontiSprout has three age-level collections:
- Little Sprout (3–4 years)
- Curious Explorer (4–5 years)
- Little Builder (5–6 years)

Access is managed by the parent in the parent area. The child-facing experience must not contain purchase prompts, locked-content teasers, subscription pressure, or requests for the child to persuade an adult.

The parent may select the age-appropriate profile and content. Making all levels available does not mean the app should push a child into an older level. Recommendations must remain age-appropriate and parent-controlled.

## 2. Subscription entitlement — all levels

A paid monthly or annual subscription unlocks **all three age levels**. It includes all games, stories and activities that are designated as subscription content and are available in the active catalogue across those levels.

- The subscription is not restricted to the child's currently selected age level.
- A parent may select the suitable level for the child without buying a separate level unlock.
- Access to subscription content lasts while the subscription is active, subject to the store's billing, renewal and cancellation rules.
- When a subscription expires or is cancelled, subscription-only access ends; progress records must not be deleted.
- Content purchased separately on a permanent basis remains available after subscription expiry.
- While active, the subscription covers the current included catalogue and future content updates added to the subscription catalogue across all three levels. The exact inclusion and availability of each update must be disclosed in the offer. After the subscription ends, subscription-only access to that content ends, but progress remains.

## 3. Family second-child discount

When a family has a second child profile, the second child's subscription price is **50% of the standard subscription price**.

The discount is intended to apply to the same subscription period selected for the first child:
- Monthly: second child at 50% of the monthly standard price.
- Annual: second child at 50% of the annual standard price.

Illustrative euro calculations (final store price tiers may round):
- Standard monthly proposal: €9.99.
- Second-child monthly calculation: €4.995 before store price-tier rounding.
- Standard annual proposal: €69.99 or €79.99; keep both alternatives open for later decision.
- The second-child annual price is 50% of whichever annual price is ultimately selected.

**Scope still requiring owner confirmation:** this decision defines the second child. It does not yet define pricing for a third or subsequent child, whether the discount can be transferred between profiles, or how eligibility is verified when a family changes its child profiles. Do not silently extend the 50% rule to all additional children.

The implementation should associate eligible child profiles with one family account and make the discounted amount visible only in the parent purchase flow. It must not expose family billing details in the child area.

## 4. Standalone purchase of a higher age level

A family that is not using a subscription may buy access to a higher age level when the child has completed the level currently available to them and the parent wants to continue.

Requirements:
1. The purchase is initiated and confirmed only in the parent area, behind the parent gate.
2. The parent can review what the level includes, its age range, price, language availability and whether the purchase is permanent.
3. A completed lower level remains completed. Buying the next level must not reset, overwrite or hide previous progress.
4. The purchased level is permanently available to that family account if sold as a one-time purchase. This permanence must be stated before confirmation.
5. The one-time purchase unlocks only the level content package explicitly listed and available at the time of purchase (a clearly versioned snapshot). Future additions or updates to that level are not automatically included in the old purchase. If offered, the family may buy a later update or content pack separately as an additional one-time purchase, or access updates included in the subscription catalogue while an active subscription is maintained.
6. If some content in that level is unavailable in the selected language or has not passed release review, it must be clearly excluded from the offer.
7. Completion of a level is a possible parent-facing recommendation point, not an automatic instruction to advance. Age suitability and the child's readiness take priority over completion badges or scores.

**Price:** not finalized. The owner wants to evaluate level-package price points benchmarked against the existing single-game, 3-game-bundle or 5-game-bundle price options. These are pricing hypotheses only, not a confirmed price mapping. A level contains substantially more than one game, so equating its price to a small game bundle may undervalue the package; compare perceived value, content volume, production cost and subscription cannibalisation before deciding.

## 5. Relationship between subscriptions and permanent purchases

The product must explain the difference clearly:
- **Subscription:** access while active to the current subscription catalogue and future included updates across all three age levels.
- **Permanent level purchase:** lasting access to the versioned level package listed at the time of purchase; later additions are excluded, but may be purchased separately when offered.
- **Permanent individual game or bundle purchase:** lasting access only to the specifically purchased game(s), unless the offer explicitly states otherwise.

If a family already owns a level permanently and later subscribes, the subscription may provide access to the remaining included content. When the subscription ends, the permanent level entitlement remains.

Do not charge twice for content the family already owns. Before checkout, show the exact incremental access being purchased. Refund, restore-purchase, cancellation and store-account handling require separate legal and platform review.

## 6. Proposed price hypotheses — not market-validated

| Offer | Current proposal | Status |
|---|---:|---|
| Individual game | €0.99 or €1.99 | Proposed; assign by value/content scope, not difficulty alone |
| Bundle of 3 games | €3.99 | Proposed |
| Bundle of 5 games | €5.99 | Proposed |
| Monthly subscription | €9.99 | Proposed |
| Annual subscription | €69.99 or €79.99 | Two alternatives; undecided |
| Second child's monthly subscription | 50% of selected standard monthly price | Owner decision recorded; store rounding TBD |
| Second child's annual subscription | 50% of selected standard annual price | Owner decision recorded; annual base price TBD |
| Standalone higher-level unlock | Test price points equivalent to the proposed single-game, 3-game-bundle or 5-game-bundle tiers | Hypotheses only; exact mapping and price TBD |

All prices may vary by market. Before launch, calculate net proceeds after VAT/tax, platform commission, refunds, currency conversion and local store price tiers. Test the value relationship between permanent purchases and subscription access so that a one-time purchase is not misleadingly presented as equivalent to an ongoing subscription.

## 7. Parent-area purchase and child-safety requirements

- All purchase, renewal, cancellation, restore and entitlement-management actions are parent-area actions.
- Require the parent gate before entering purchase or account-billing flows.
- Do not use child-directed sales language, countdowns, scarcity, streaks, rewards for purchases or repeated prompts.
- Explain recurring billing, renewal date, cancellation route, included content and post-expiry access before checkout.
- The parent area must show each child's current age-level selection, owned permanent content and active subscription access.
- Do not show billing instruments, transaction details or upsell surfaces in the child area.

The parent gate is a friction barrier for accidental child access, not strong identity authentication. It must be variable, accessible and tested; billing authorization remains the responsibility of the platform/store and adult account holder.

## 8. Decisions captured and still open

**Captured from the product owner:**
- A subscription opens all three age levels.
- The second child's subscription costs 50% of the standard subscription price.
- A parent may buy the next higher age level as a standalone option after the child completes the currently available level and the family wants to continue.
- A one-time level purchase covers only the current, explicitly listed content package at purchase; future updates are not added to the old one-time purchase automatically; separately offered update/content packs may be purchased, while subscription-included updates are accessible during an active subscription.

**Still open before implementation:**
- Final annual price: €69.99 or €79.99.
- Exact price and price mapping for a standalone age-level package; evaluate the single-game, 3-game-bundle and 5-game-bundle price points, without assuming any is appropriate.
- A special individually determined discount for a third or subsequent child; no automatic percentage has been approved.
- Future updates are accessible through an active subscription while it is active, or may be sold separately as additional one-time update/content packs; they are never added automatically to an earlier one-time purchase.
- Whether game bundles and standalone level packages coexist at launch.
- Market-specific price tiers, tax display, refunds, cancellation, restore purchases and store billing details.
- Exact family-account and entitlement data model.

**Approval boundary:** This document records product direction, not a finished legal offer or technical specification. No billing, database or application changes are authorized until the open decisions, store rules, privacy review and implementation design are approved.
