# MontiSprout Pricing and Unit Economics Model v1

**Date:** 2026-12-30  
**Branch:** `phase-freemium-catalog-strategy`  
**Status:** Planning model; prices and assumptions are illustrative, not approved for launch. No billing code or Play Console products are implemented.

## 1. Decision this model supports

Compare three parent-facing purchase formats for the full family library:

1. Monthly family subscription.
2. Annual family subscription.
3. One-time family-library purchase.

One family entitlement should cover all three age bands and siblings in the same household. Do not sell separate age-band subscriptions as the default. The five free games in each age band remain complete, permanent and ad-free.

This document does **not** select a final price. Final prices require parent interviews, willingness-to-pay testing, cost inputs, accountant review and actual retention/conversion evidence.

## 2. Verified platform and tax inputs (checked 2026-12-30)

### Google Play fees in the EEA

Google's published rollout page says the new EEA service-fee structure launched on **30 June 2026**. For auto-renewing subscriptions, the published table lists a **10% service fee plus a 5% billing fee** when Google Play Billing is used. Model subscriptions at **15% combined platform fees** for now.

One-time in-app digital purchases are not priced like auto-renewing subscriptions. The published EEA table shows other-transaction rates that vary by install cohort and program participation:
- Standard, new installs: 20% service fee plus applicable billing fee.
- Standard, existing installs: 25% service fee plus applicable billing fee.
- Apps Experience / Games Level Up participants: 15% (new) or 20% (existing), plus applicable billing fee.
- The first-$1M annual-earnings row lists a 10% service fee plus applicable billing fee.

Therefore the one-time-purchase example below uses **30% combined fees** as a conservative standard-existing-install case, not as a guaranteed rate. The actual blended fee depends on cohort, eligibility, program enrolment and the terms in Play Console. Do not assume a one-time purchase receives the subscription rate.

Sources:
- Google Play, [Service fees](https://support.google.com/googleplay/android-developer/answer/112622?hl=en)
- Google Play, [Understanding Google Play's lower service fees and rollout timeline](https://support.google.com/googleplay/android-developer/answer/16954621?hl=en)

### EU VAT

Google's tax guidance states that for EU customers, Google is responsible for determining, charging and remitting VAT on Google Play Store purchases of digital content made through Google Play Billing. Slovakia is listed among countries with tax-inclusive buyer pricing. The model still shows VAT separately so that gross consumer price is not mistaken for developer revenue.

This does **not** remove the developer's wider tax, accounting, corporate-income-tax, reporting or business-registration obligations. Alternative billing, direct web sales, physical products and sales outside the described Google Play route can have different obligations. Confirm the final setup with a Slovak accountant.

Source: Google Play, [Tax rates and value-added tax (VAT)](https://support.google.com/googleplay/android-developer/answer/138000?hl=en)

## 3. Illustrative price points (not recommendations)

Use these only to compare mechanics. All prices are consumer-facing examples in EUR.

| Offer | Example consumer price | Equivalent monthly consumer price |
|---|---:|---:|
| Monthly family access | €4.99 / month | €4.99 |
| Annual family access | €39.99 / year | €3.33 |
| One-time family library | €69.99 once | Not recurring |

At these examples, annual access is about 33% cheaper than paying monthly for 12 months (€59.88). The one-time price equals about 1.75 years of the annual price. This makes the one-time offer attractive to some parents but creates a long-term content-support obligation without recurring revenue.

Do not promise all future games forever with the one-time offer unless the business has budgeted for future content. Define it as access to the catalogue available at purchase, or define a clearly funded update period.

## 4. Net proceeds calculation

For a tax-inclusive price in a VAT example:

- `Gross consumer price` = price displayed to the parent.
- `Net before platform fee` = gross price / (1 + applicable VAT rate).
- `Developer proceeds estimate` = net before platform fee × (1 − platform fee rate).

For the worked example only, use Slovakia's 23% standard VAT rate as a simplifying assumption and 15% for subscription platform fees. A parent in another EU country may face a different VAT rate; Google localizes tax treatment. Confirm applicable rates and product classification with an accountant before launch.

### Worked subscription example

| Item | Monthly | Annual |
|---|---:|---:|
| Consumer price, VAT-inclusive | €4.99 | €39.99 |
| Illustrative VAT rate | 23% | 23% |
| Price excluding VAT | €4.06 | €32.51 |
| Assumed Google Play fee | 15% | 15% |
| Estimated proceeds after platform fee | **€3.45** | **€27.64 / year** |
| Annual proceeds normalized per month | — | **€2.30 / month** |

These are rounded planning estimates, not a Play Console settlement quote. They exclude refunds, chargebacks, foreign exchange, developer income tax, support, marketing, content production, infrastructure and accounting costs.

### Worked one-time purchase example

For a €69.99 one-time purchase, the same illustrative 23% VAT gives €56.90 excluding VAT. At a 30% combined platform-fee assumption, estimated proceeds are **€39.83**. At a 15% combined fee, proceeds would be **€48.37**. The spread is material, so confirm the actual one-time fee tier before choosing its price.

## 5. Break-even sensitivity

Using the €4.99 monthly example and estimated monthly proceeds of €3.45 per active paying family:

| Monthly operating cost to recover | Paying families needed |
|---:|---:|
| €300 | 87 |
| €750 | 218 |
| €1,500 | 435 |
| €3,000 | 870 |

This is a simple contribution-to-fixed-cost calculation, not a full company break-even. It assumes every counted payer is a monthly subscriber at the same price and has already paid successfully.

Annual subscribers produce about €2.30/month when their annual net proceeds are spread over 12 months. On that basis, recovering €750/month would require about **326 active annual families**, before other costs.

A blended subscriber base will fall between these examples depending on plan mix, promotions, local VAT, fee eligibility, refunds and renewal timing.

## 6. Conversion required to reach a payer target

If the target is 218 paying families (the illustrative €750/month cost case on the monthly plan), required active parent households are:

| Paying conversion from active parent households | Active parent households required |
|---:|---:|
| 3% | 7,267 |
| 5% | 4,360 |
| 8% | 2,725 |
| 10% | 2,180 |

Use **active parent households**, not downloads or child profiles, as the denominator. A family with two children is one paying household, not two customers.

The 3%, 5%, 8% and 10% values are sensitivity assumptions, not claimed industry benchmarks or forecasts. Measure conversion from a clearly defined eligible parent cohort.

## 7. Monthly subscription retention and acquisition sensitivity

A rough subscription revenue lifetime-value proxy is:

`Net monthly proceeds per payer / monthly payer churn rate`

At €3.45 net monthly proceeds:
- 5% monthly churn: about €68.97 gross contribution lifetime value.
- 8% monthly churn: about €43.10.
- 12% monthly churn: about €28.74.

This is **not profit or a validated LTV**. It assumes constant churn and price, and excludes refunds, payment failures, support, variable costs and acquisition cost. Do not spend on paid acquisition until measured cohort retention supports a defensible customer-acquisition-cost ceiling.

For annual plans, measure renewal by annual cohort; do not convert annual renewal into monthly churn without stating the approximation.

## 8. One-time purchase: cash versus sustainability

A one-time purchase brings more cash at checkout but no automatic recurring revenue. It should be evaluated using:
- the expected years of ongoing app support;
- the future content-update promise;
- expected support and cloud costs per family;
- the proportion of customers who would otherwise renew annually;
- the fee tier that actually applies to one-time in-app products.

A one-time purchase is not automatically more profitable just because its upfront price is higher. It can cannibalize recurring subscriptions and create a permanent support obligation. Consider offering it only after retention and annual-plan demand are understood.

## 9. Inputs still required from the project owner

Do not replace these with invented figures. Fill them from the operating plan and real analytics:

| Input | Needed value | Why it matters |
|---|---|---|
| Monthly fixed operating costs | TBD | Hosting, tools, accounting, support baseline |
| Variable cost per active family | TBD | Cloud, storage, messaging, customer support |
| Monthly content production budget | TBD | New games, art, audio, localization |
| Marketing budget and acquisition cost | TBD | Paid growth viability |
| Expected refund / chargeback rate | TBD | Net revenue reduction |
| Monthly payer churn | TBD | Subscription lifetime and revenue stability |
| Annual renewal rate | TBD | Annual-plan cohort economics |
| Monthly vs annual plan mix | TBD | Blended monthly proceeds |
| Target markets and localized prices | TBD | VAT, purchasing power, price rounding |
| One-time entitlement duration | TBD | Lifetime access versus catalogue-at-purchase |
| Sibling and household policy | Family-wide | Prevent per-child charging ambiguity |

## 10. Recommended validation sequence

1. Interview 15–25 parents in the target age range. Ask about value, trust, price sensitivity and whether they prefer monthly, annual or one-time access. Do not present a leading question that assumes they will pay.
2. Test the value proposition and price presentation with parent-only mockups; do not take payments or imply the product is already available.
3. Measure free-tier engagement and repeat use before interpreting purchase intent. A large free install count with weak repeat use is not evidence of subscription demand.
4. Calculate actual cost per active family and content cost per released game.
5. Confirm the exact Google Play fee tier for subscriptions and one-time purchases in Play Console before locking prices.
6. Obtain Slovak tax/accounting review for the actual legal entity and all intended sales channels.
7. Only then approve final prices and implement billing, server-side purchase verification, restore, refunds/revocations and entitlement enforcement.

## 11. Guardrails

- No ads in child-facing play.
- No purchase prompts during gameplay and no child-directed upselling.
- No paywall for account deletion, privacy, safety or basic progress visibility.
- Do not use fake scarcity, countdowns, guilt or claims that a child will fall behind without premium.
- Do not call the app profitable based on gross revenue or downloads.
- Do not ship billing until purchase verification and refund/revocation handling are tested end to end.

## 12. Current conclusion

The subscription path is the clearest recurring-revenue model to test first because one family plan can serve siblings and all age bands. Annual access may improve cash flow and retention but must be priced so that the discount does not underfund ongoing content and support. A one-time offer should remain an option under evaluation, not the default, until its long-term cost and cannibalization risk are measured.

No final price is approved by this document. No billing implementation, Google Play product, production payment flow or entitlement enforcement has been created or deployed.
