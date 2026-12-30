# MontiSprout — Product Excellence and European Business Readiness Strategy v1

**Status:** Strategic product requirements and decision framework. This document is not legal, tax, accounting, or regulatory advice and does not declare the product launch-ready.
**Product:** MontiSprout
**Long-term ambition:** Establish a credible educational product as the first asset in a larger education business, with Slovakia and the Netherlands both retained as possible company jurisdictions.

## 1. Strategic principle

MontiSprout must be developed as a high-quality educational product that can earn the trust of families, educators, partners, and future investors. It is not sufficient to produce a large catalogue or a visually attractive app.

The product must demonstrate:
- meaningful learning objectives and age-appropriate progression;
- enjoyable, accessible and safe experiences for children;
- clear value and trustworthy controls for parents and caregivers;
- reliable, secure and maintainable technology;
- transparent, sustainable commercial operations;
- evidence of demand and retention before scaling the business.

The product should be architected so that a future company can operate it in Slovakia or the Netherlands without a fundamental rewrite. Country-specific legal, tax, payment, consumer and operational decisions must remain configurable and be validated by qualified local advisers.

## 2. Non-negotiable catalogue targets

Maintain separate progress tracking for each age band and content category.

| Age band | Games | Stories | Daily-life activities | Total |
|---|---:|---:|---:|---:|
| Little Sprout (3–4) | 15 | 7 | 7 | 29 |
| Curious Explorer (4–5) | 15 | 7 | 7 | 29 |
| Little Builder (5–6) | 15 | 7 | 7 | 29 |
| **Total** | **45** | **21** | **21** | **87** |

These are quality-gated catalogue targets, not a reason to retain weak material. Every item must be assessed as keep, improve, merge, replace, or remove. A game or story that fails its learning, age-fit, safety, originality or engagement criteria must not be counted as complete merely to reach the target.

### Content acceptance requirements

Every game:
- one primary observable learning objective;
- documented age band, prerequisites and progression;
- meaningful interaction rather than decorative tapping;
- feedback that helps the child understand, not merely rewards a correct answer;
- replay variation without confusing or arbitrary difficulty;
- accessibility and localization requirements;
- no manipulative reward loops, pressure timers or child-directed upselling.

Every story:
- original, coherent narrative with a compelling goal, character agency, meaningful attempts and satisfying resolution;
- language, vocabulary, length and emotional intensity matched to the age band;
- works in Anytime and calm Bedtime modes;
- read-aloud review, pronunciation and localization validation;
- no unsafe imitation, frightening unresolved ending, shame or manipulative cliffhanger.

Every daily-life activity:
- genuine transfer to a real-world skill or routine;
- clear child steps, caregiver role and supervision level;
- materials and low-cost alternatives;
- explicit adult-only tasks and hazards;
- accessibility and cultural adaptation;
- non-judgmental reflection; never imply that screen completion proves real-world completion.

## 3. Product excellence workstreams

### A. Educational quality
- Build an age-band curriculum map that identifies objectives, prerequisites, progression and gaps across games, stories and activities.
- Avoid duplicate mechanics disguised by different themes.
- Use early-childhood educators and native-language literacy reviewers where relevant.
- Conduct voluntary caregiver/child formative sessions with informed consent and privacy safeguards.
- Track learning evidence carefully; engagement or completion alone is not proof of learning.

### B. Child and parent experience
- Keep the child experience free of advertising, pressure-based streaks, manipulative upsells and confusing paywalls.
- Provide a parent-facing area for account, privacy, subscription, download and deletion controls.
- Make navigation, audio, text, contrast, touch targets and motor/sensory adaptations age-appropriate.
- Make offline behaviour and content availability understandable.
- Avoid collecting data that is not necessary for the service.

### C. Engineering and reliability
- Maintain automated tests for core flows, content integrity, localization, offline behaviour, account lifecycle, security rules and build reproducibility.
- Test on supported Android versions and representative low/mid-range devices, not only in CI.
- Define crash, performance, startup, storage, network failure and recovery acceptance criteria.
- Use secure development practices: least privilege, secret management, dependency monitoring, code review, backups and documented incident response.
- Separate development, test/staging and production environments.
- Do not claim production readiness based solely on a successful build or CI run.
- Do not deploy production Firebase, billing, data deletion jobs or Play Store releases without explicit approval and a documented launch checklist.

### D. Localization and international readiness
- Treat translation as more than string substitution: validate literacy, phonemes, number words, household vocabulary, cultural assumptions, dates, currencies and parent-facing legal text.
- Maintain locale completeness checks and native-speaker review.
- Keep content, prices, subscription terms, tax configuration and store availability country-aware.
- Do not launch a locale because a language selector exists; all essential user journeys and content must be complete.

### E. Commercial product and operations
- Validate the problem, target customer, willingness to pay and acquisition channels before scaling spending.
- Define free versus paid value clearly and fairly.
- Make subscription price, renewal, cancellation, trial and access-after-cancellation rules transparent.
- Do not publish quarterly content quantities or release promises until production capacity and operational costs are proven.
- Track support requests, refunds, cancellations, payment failures and content release quality.
- Create a realistic content production pipeline: editorial brief → learning review → script/content build → localization → QA → release → feedback.

## 4. Child privacy, safety and European compliance workstream

Because the product is intended for young children, privacy and safety must be addressed before public launch. Obtain specialist legal review for the actual product, data flows, target markets, age groups and monetization model.

The compliance assessment must consider, as applicable:
- GDPR and children's data protections, including lawful basis, transparency, data minimisation, retention, access/deletion rights, processor contracts, international transfers and whether a DPIA is required;
- parental consent and age-related requirements in each target market;
- ePrivacy/cookie and analytics consent requirements where relevant;
- Digital Services Act applicability and child-safety expectations, depending on the service model and features;
- consumer protection, distance-selling, subscription renewal, cancellation, refund and digital-content rules;
- app-store family/children policies and payment rules;
- accessibility requirements applicable to the service and business;
- security incident response, breach assessment and notification procedures.

Design safeguards:
- No behavioural advertising or sale of children's data.
- No unnecessary child profiles, precise location, contacts, microphone or camera access.
- Parent-mediated account creation and purchase flows.
- Clear separation between parent controls and child play.
- Documented retention and deletion lifecycle, including backups and processors.
- Avoid collecting a child's full name, birth date or photo unless a reviewed necessity exists.
- Analytics should be privacy-preserving and proportionate; avoid building child-level behavioural dossiers.

A checklist is not proof of compliance. Do not market the app as “GDPR certified”, “fully compliant” or “100% safe” without a valid, scoped basis for the claim.

## 5. Slovakia versus Netherlands — company decision framework

Do not choose the incorporation country based only on headline corporate tax rates or perceived prestige. Compare the real operating situation.

Evaluate:
1. Where the founder actually lives and performs management work.
2. Personal tax residence and any cross-border management/permanent-establishment implications.
3. Corporate tax, accounting, payroll, VAT and annual compliance costs.
4. Availability and cost of local accountants, legal support and banking.
5. Ability to hire, contract and pay contributors in target markets.
6. Grants, incubators and educational partnerships that the company can genuinely access.
7. App-store merchant/payment arrangements and VAT handling for digital services.
8. Investor expectations, IP ownership, governance and future fundraising.
9. Family/residence implications only through qualified immigration advice; company ownership does not automatically grant residence or work rights.
10. Total annual administration cost, not just incorporation cost.

### Preliminary decision rule
- Slovakia may be operationally simpler if the founder is resident and genuinely manages the company there.
- The Netherlands should be considered if there is a concrete commercial, financing, partnership or operational advantage that outweighs higher administration and compliance costs.
- Do not create two companies or move IP between jurisdictions without a clear business need and specialist tax/legal advice.
- Keep ownership of code, brand, content, domains and other IP documented and assigned to the correct legal owner.

This is a framework for a later evidence-based comparison, not a recommendation to incorporate in either country today.

## 6. Evidence required before commercial launch

A launch gate should not be passed until evidence exists for each category:

| Area | Minimum evidence |
|---|---|
| Educational content | Age-band map, educator review, native-language review, formative feedback, documented content acceptance |
| Child experience | Usability observations with appropriate consent, accessibility review, safe parent/child separation |
| Engineering | CI on release candidate, device testing, offline/recovery tests, security review, backup/restore test |
| Privacy and legal | Data inventory, privacy notices, consent flows, processor agreements, deletion evidence, specialist legal review |
| Commercial | Pricing validation, store/payment test, cancellation/refund journey, support process, cost model |
| Operations | Content calendar, release checklist, incident process, support ownership, monitoring |
| Market | Defined target segment, acquisition experiment, willingness-to-pay evidence, retention and feedback analysis |

Report each test status precisely: planned, implemented, CI-verified, emulator-tested, physical-device-tested, independently reviewed, or production-verified.

## 7. Business validation before expansion

Before investing heavily in a larger company or broad product range:
- identify the first customer segment and the parent problem being solved;
- test a small but high-quality product cohort;
- observe activation, repeat use, parent trust, willingness to pay and reasons for churn;
- measure whether content creates learning value, not just screen time;
- test acquisition channels and support costs;
- calculate contribution margin after store fees, VAT, payment costs, content production, localization, support and infrastructure;
- use evidence to decide whether to expand into more languages, age bands, schools, educator tools or other educational products.

Do not use downloads or registrations alone as proof of product-market fit.

## 8. Suggested staged roadmap

### Stage 1 — Product foundation
- Complete game-engine and catalogue audit.
- Complete story and daily-life activity standards and catalogue planning.
- Establish age-band curriculum map and content acceptance templates.
- Fix known technical and account/security issues on feature branches.
- Maintain draft PRs and require explicit approval before merging.

### Stage 2 — Quality prototype
- Produce a coherent, representative experience across all three age bands and all three content categories.
- Complete educator and native-language reviews for the prototype scope.
- Conduct consent-based caregiver/child formative testing.
- Improve based on evidence, replacing weak content where needed.

### Stage 3 — Release candidate
- Complete parent experience, privacy controls, accessibility, localization and subscription design.
- Complete automated and real-device QA.
- Complete legal, privacy, consumer and app-store review.
- Test support, cancellation, refund, deletion and recovery operations end-to-end.

### Stage 4 — Controlled market validation
- Launch only after explicit release approval.
- Monitor reliability, parent trust, learning feedback, retention and unit economics.
- Avoid broad marketing claims that exceed available evidence.

### Stage 5 — Company and portfolio expansion
- Compare Slovakia and Netherlands using actual revenue, costs, tax residence, operational needs and professional advice.
- Expand to additional educational products only when MontiSprout's product and operating model are repeatable.

## 9. Governance and decision rules

- Educational quality outranks preserving existing content or hitting catalogue counts quickly.
- No weak game/story is protected because time was already spent on it.
- No content is labelled educator-approved or child-tested without evidence.
- No production release, PR merge, billing activation, production deployment or Play Store publication without explicit user approval.
- Record significant decisions, evidence, risks, owners and unresolved questions.
- Treat this document as a living strategy; update it when evidence or legal requirements change.

**North-star outcome:** MontiSprout should become a trusted, useful and maintainable educational product that can serve as a credible foundation for a larger European education company—not simply a large collection of children's screen activities.
