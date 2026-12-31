# MontiSprout — Master Curriculum, Language Strategy & Phased Release Plan (v0.4)

**Version:** 0.4 — consolidated review revision  
**Branch:** `curriculum-master-plan-v0-4-1`  
**Status:** Product-owner study draft. Not educator-approved, child-tested, clinically validated, production-ready, or a guaranteed delivery schedule.  
**Baseline:** Builds on the full 45-game / 21-story / 21-activity curriculum in [v0.3](https://github.com/Joudar-8/little-sprout-games/blob/curriculum-master-plan-v0-3/docs/montisprout_master_curriculum_and_release_plan_v0_3.md). This document is the controlling v0.4 revision: its explicit changes supersede conflicting v0.3 entries; unchanged catalogue entries retain their v0.3 specifications.  
**Decision boundary:** Documentation and planning only. No game, story, activity, language pack, entitlement, timer, database, progress schema, or runtime change is authorized by this document.

---

## 1. Executive decisions proposed in v0.4

v0.4 keeps the product architecture and the long-term content ambition, but changes the release and curriculum plan in response to the two reviews.

1. Keep **15 game concepts per age band** as the long-term curriculum target: 45 games.
2. Keep the planned first commercial release at **10 games per age band + 7 stories + 7 activities per age band**: 72 items in total, subject to readiness gates.
3. Keep the later content wave at **five additional games per age band**: 15 more games, bringing the long-term catalogue to 87 items. “Around three months” remains an internal roadmap target, not a public guarantee.
4. Test the first integrated pilot in **English and Modern Standard Arabic (MSA)** before commercial release.
5. The first commercial language release is **English, MSA Arabic, German and Dutch**.
6. The second language wave is **Slovak, Czech, Hungarian and Polish**.
7. The third language wave is **Spanish, French and Italian**.
8. Arabic content must use **Modern Standard Arabic only**, in age-appropriate simplified MSA; no dialect track is planned.
9. Revise the actual game tables: bring age-appropriate colour and size games forward, add an explicit phonological-awareness game for ages 4–5, and defer the demanding fair-test game for ages 5–6.
10. Add an explicit planning-and-drawing activity for ages 4–5, and revise story concepts to include gentle humour and recognisable family/emotional experiences.
11. Publish a real unit map and assign the pilot exact IDs: **CE-G13 + CE-S07 + CE-A06**.
12. Specify how the timer, daily screen limit, rest lock and parent override work across repeated sessions and app restarts.
13. Hide subscription-locked content from the child-facing experience. Parents may inspect the catalogue and access status in the parent area.
14. Stage production: one integrated pilot first; then a 15-game core production tranche (five per age band); then the remaining Wave 1 content. This is a production sequence, not a reduction of the 72-item release ambition.

## 2. Product promise, age bands and learning foundations

The product promise and developmental assumptions in v0.3 sections 1–4 remain in force. MontiSprout is a learning companion, not a replacement for nursery/kindergarten or responsive adult interaction. Quality, age fit, accessibility, safety and honest learning claims take priority over catalogue size.

The age bands remain flexible design groups:
- **Little Sprout:** 3–4 years.
- **Curious Explorer:** 4–5 years.
- **Little Builder:** 5–6 years.

Cognitive demand labels C1–C5 and prerequisite assumptions P0–P4 retain their v0.3 definitions. They describe task design, not a child's intelligence, diagnosis or fixed ability.

The nine curriculum strands from v0.3 remain, with explicit coverage tracking for:
1. Oral language, listening and communication.
2. Early literacy and language-specific phonological awareness.
3. Early mathematics.
4. Science, nature and inquiry.
5. Sensorial discrimination and perception.
6. Logic, patterns and problem-solving.
7. Fine-motor, visual-motor and emergent mark-making.
8. Gross-motor development and body awareness, primarily offline.
9. Practical life, independence, relationships, social-emotional learning and safety.

---

## 3. Language architecture and phased rollout

### 3.1 Complete language roadmap

The product architecture should be designed from the beginning to support all eleven target languages, even though content is released in stages.

| Stage | Languages | Purpose |
|---|---|---|
| Pilot validation | English; Modern Standard Arabic | Test one integrated unit in two genuinely different language/script environments |
| First commercial release | English; Modern Standard Arabic; German; Dutch | Four reviewed and independently approved language tracks |
| Language wave 2 | Slovak; Czech; Hungarian; Polish | Central European expansion |
| Language wave 3 | Spanish; French; Italian | Further international expansion |
| Long-term target | **11 languages** | All target tracks supported |

A language being technically selectable does not mean its learning content is ready. Each track needs its own editorial, literacy, audio, cultural and acceptance review.

### 3.2 Shared learning framework; independent language tracks

There is no single master language from which all other tracks are mechanically translated.

Shared across languages:
- learning intention and observable objective;
- age band and cognitive demand;
- pedagogical rationale and progression;
- safety, accessibility and privacy requirements;
- evidence limits and parent-reporting principles.

Independently authored or adapted and reviewed in each language:
- vocabulary, phonological awareness, phonics and alphabet/orthography;
- syllables, rhyme, sound–grapheme relationships and reading progression;
- story manuscript, dialogue, humour and cultural references;
- spoken instructions, voice performance, pronunciation and audio pacing;
- examples, assessment prompts and parent guidance.

Every language requires a qualified native-language early-literacy reviewer and native editor. Read-aloud checks are required. The reviewer must be familiar with early-childhood literacy, not merely fluent in the language.

### 3.3 Arabic standard — mandatory

The Arabic track is **Modern Standard Arabic (MSA / العربية الفصحى الحديثة)** only. Do not use colloquial dialect in interface text, instructions, stories, dialogue, audio or parent guidance.

MSA must nevertheless be simple, warm and natural for children aged 3–6. Correct but overly formal or complex Arabic is not acceptable. The Arabic track requires:
- native Arabic early-literacy and editorial review;
- age-appropriate vocabulary and sentence length;
- correct letter names and speech sounds, explicitly distinguished;
- language-specific phonological progression rather than literal translation from English;
- selective diacritics where they support early readers, without clutter;
- correct Arabic shaping, joining, ligatures, punctuation and text direction;
- full RTL testing across menus, cards, progress indicators, navigation, mixed numerals and embedded Latin text;
- native read-aloud review for clarity, rhythm and pronunciation;
- visual review on small Android screens and supported font fallback.

### 3.4 Language release gates

A language may enter a public release only when:
1. Its full content inventory for that release is complete.
2. Native editor and early-literacy reviewer have signed off.
3. Audio, captions and silent-reading alternatives have been checked.
4. Text expansion, typography, directionality and layout pass device tests.
5. Stories sound natural and culturally appropriate, including humour.
6. The learning objective remains valid in that language; if not, the activity is redesigned rather than translated literally.
7. Safety, accessibility and factual reviews are complete.

The pilot in English and MSA Arabic is not evidence that German, Dutch or later tracks are ready. Each requires its own review.

---

## 4. Revised game catalogue decisions

The complete catalogue remains 45 concepts. The following entries are the normative v0.4 overrides to the v0.3 tables. All entries not listed below retain their v0.3 concept and ID, unless later item-level review changes them.

### 4.1 Little Sprout — 3–4 years

| ID | v0.4 title / status | Wave | Decision and rationale |
|---|---|---|---|
| LS-G04 | Big and Small Friends | **Wave 1** | Promote from Wave 2. Size comparison is a foundational sensorial concept expected in the first experience set. Start with two familiar same-type objects. |
| LS-G05 | Colour Around Us | **Wave 1** | Promote from Wave 2. Colour recognition is a core sensorial experience. Never use colour as the only response cue; pair with shape, pattern or spoken naming. |
| LS-G07 | Pattern Train | **Wave 2** | Defer to make room for the two foundational sensorial games. Keep it in the long-term curriculum; do not remove it. |
| LS-G10 | Gentle Music Echo | **Wave 2** | Defer to protect Wave 1 balance and production capacity. It remains a valuable music/listening concept. |

**Wave 1 is exactly 10 games:** LS-G01, LS-G02, LS-G03, LS-G04, LS-G05, LS-G06, LS-G08, LS-G09, LS-G13 and LS-G14.

**Free games remain:** LS-G01, LS-G03 and LS-G06. The newly promoted colour and size games are not automatically free; free access remains balanced across listening, early maths and practical-life classification.

### 4.2 Curious Explorer — 4–5 years

| ID | v0.4 title / status | Wave | Decision and rationale |
|---|---|---|---|
| CE-G09 | Sound Pattern Orchestra | **Wave 2** | Defer the music/rhythm pattern game to make room for an explicit early-literacy game. It remains in the long-term curriculum. |
| CE-G13 | **Rhyme, Syllable and First-Sound Detectives** | **Wave 1** | Replace the former “Mix, Observe, Describe” concept in this slot. This is a specific phonological-awareness game for ages 4–5, not a generic sound-matching quiz. |

CE-G13 must be authored separately for each language. Depending on the language, its progression may include listening for rhyme, clapping or identifying syllables, and noticing an initial sound in familiar words. Do not assume that rhyme, syllable and phoneme tasks have identical difficulty across languages. Do not introduce grapheme/letter matching unless the native early-literacy reviewer confirms that the task is appropriate.

**Wave 1 remains exactly 10 games:** CE-G01, CE-G02, CE-G03, CE-G04, CE-G05, CE-G07, CE-G08, CE-G11, CE-G12 and CE-G13.

**Free games:** CE-G01, CE-G04 and CE-G13. The free phonological-awareness game must be carefully scoped and reviewed in every launched language; if one language version is not ready, do not publish a weak placeholder.

### 4.3 Little Builder — 5–6 years

| ID | v0.4 title / status | Wave | Decision and rationale |
|---|---|---|---|
| LB-G08 | The Fair Test Lab | **Wave 2** | Defer. Comparing trials while controlling variables is too demanding as a default Wave 1 task for this age band and needs a stronger scaffolded design. Keep it as a later concept, not a launch requirement. |
| LB-G12 | Materials and Reuse Detective | **Wave 1** | Promote from Wave 2 as a more concrete alternative. Focus on observable material properties, reuse and safe sorting. Do not teach location-specific recycling rules unless verified for the family's locale. |

**Wave 1 remains exactly 10 games:** LB-G02, LB-G03, LB-G04, LB-G05, LB-G06, LB-G07, LB-G09, LB-G10, LB-G12 and LB-G15.

**Free games:** LB-G02, LB-G04 and LB-G10. Move LB-G01 Letter–Sound Workshop from free to subscription: it is one of the most language-sensitive and difficult experiences to author and review well. It must not be used as the main free sample merely because it looks like a foundational game. The free set should still demonstrate varied, high-quality learning.

### 4.4 Wave 1 / Wave 2 count check

| Age band | Wave 1 | Wave 2 | Long-term total |
|---|---:|---:|---:|
| Little Sprout | 10 | 5 | 15 |
| Curious Explorer | 10 | 5 | 15 |
| Little Builder | 10 | 5 | 15 |
| **Total** | **30** | **15** | **45** |

Wave 2 is a planned content update, with approximately three months as a target only if production, language review, educator review and QA capacity support it. Do not market a fixed date or promise five games per age until the release is genuinely on track.

---

## 5. Updated free and subscription access

The first-release proposal remains 15 free items and 57 subscription items.

| Content type | Free per age band | Free total | Subscription in Wave 1 |
|---|---:|---:|---:|
| Games | 3 | 9 | 21 |
| Stories | 1 | 3 | 18 |
| Daily-life activities | 1 | 3 | 18 |
| **Total** | **5** | **15** | **57** |

### 5.1 Free game selections

- **Little Sprout:** LS-G01 Sound Garden; LS-G03 Little Counting Picnic; LS-G06 Put It Where It Belongs.
- **Curious Explorer:** CE-G01 The Sorting Studio; CE-G04 Number Trail to Ten; CE-G13 Rhyme, Syllable and First-Sound Detectives.
- **Little Builder:** LB-G02 Number Garden: Parts and Wholes; LB-G04 Design a Playground; LB-G10 The Story Problem Studio.

Free story samples remain LS-S01, CE-S01 and LB-S01. Free activity samples remain LS-A01, CE-A01 and LB-A01.

### 5.2 Child-facing visibility and parent-facing catalogue

- The child-facing home screen should show only content the child can actually open under the current family entitlement.
- Do not display locked tiles, padlocks, blurred previews, “ask your parent” prompts, subscription banners or persuasive purchase messages in the child's play path.
- The parent area may show the full catalogue, which items are included, which are subscription-only, and the family's access status.
- A parent may choose to preview or manage subscription content from the parent-gated area.
- Never ask the child to persuade, remind or pressure a parent to subscribe.
- Do not use advertising directed at children, artificial urgency, streak pressure or rewards for extending screen time.
- Pricing, trials, family plans, cancellation, refunds and legal subscription terms are outside this curriculum document and require separate commercial/legal review.

The 15 Wave 2 games are proposed later catalogue additions; their eventual entitlement status must be decided by the product owner before release.

---

## 5.3 Family subscription and standalone level access

The current commercial proposal is specified in the companion document: [Single-Child and Family Subscription Proposal v0.2](https://github.com/Joudar-8/little-sprout-games/blob/curriculum-master-plan-v0-5/docs/montisprout_family_access_subscription_and_level_purchase_proposal_v0_2.md).

Product direction recorded for the proposed initial launch:
- A monthly or annual subscription opens all three age levels and all subscription-designated games, stories and activities available in the active catalogue.
- **Single Child:** one personalized child learning profile; proposed monthly price €9.99.
- **Family:** two independent child learning profiles; proposed monthly price €14.99.
- Each independent profile keeps its own age level, language track, progress, checkpoints, recommendations, session timer, daily rest settings and parent learning summary.
- A profile is designed around one child's learning history. Sharing one profile between children mixes learning and usage data and is unsupported for separate progress, personalization and parent reporting. Do not claim that the app technically prevents shared use unless implemented and tested.
- The proposed Family plan covers two profiles. Third and subsequent profile pricing remains undecided.
- Subscription access includes the current subscription catalogue and future updates designated as included while the subscription remains active.
- Standalone level, individual-game, bundle and separately sold update purchases are deferred from the proposed initial launch. If introduced later, permanent purchases cover only the clearly listed, versioned content available at purchase; future updates are not added automatically to an earlier one-time purchase.

Annual prices, third-child access, market validation, store billing and legal details remain open. This is commercial planning only; no billing, entitlement, database or runtime change is authorized.
## 6. Story curriculum revisions

The full 21-story inventory and story-production gates from v0.3 remain, with the following required editorial overrides.

### 6.1 Revised Little Sprout stories

| ID | v0.4 title | Required story direction |
|---|---|---|
| LS-S06 | **The Little Bear and the Night Light** | A gentle story about a bear who feels uneasy in a dark room. The bear names the feeling, chooses a comforting routine with a trusted adult, and discovers that asking for support is welcome. Do not mock fear, force bravery or imply that a night light is always the answer for every child. |
| LS-S07 | **A New Little Baby at Home** | A family welcomes a new baby. The older child experiences mixed feelings, receives time and attention, and finds a safe, age-appropriate way to participate if they wish. Avoid making the older child responsible for caring for the baby. |

### 6.2 Humour and emotional authenticity across all stories

All 21 stories should include age-appropriate warmth and, where it fits naturally, gentle humour: playful misunderstandings, funny observations, surprising but safe outcomes, expressive characters and recurring comic details. Humour must be authored naturally in each language; puns and wordplay should be recreated rather than translated literally.

Stories should include recognisable everyday experiences as well as imagination: bedtime worries, a new sibling, making a mistake, losing or finding an object, waiting, sharing space, trying again, feeling left out, asking for help and repairing a misunderstanding.

Humour must never depend on humiliating a child, mocking disability, accent, body, family structure or culture. Fear-related stories must validate the feeling and provide supportive adult presence, not a simplistic lesson that the child should not be afraid.

Every story still requires a complete manuscript, scene breakdown, native read-aloud review, illustration/audio brief, cultural review and safeguarding review before production.

---

## 7. Daily-life activity revisions

The full 21-activity inventory from v0.3 remains, with these explicit changes.

| ID | v0.4 title | Observable objective and practice |
|---|---|---|
| CE-A06 | **Neighbourhood Sound Walk** | With a trusted adult, pause and notice a few safe nearby sounds; the child may point, describe, draw or simply listen. Do not approach roads, strangers, animals, private property or unsafe locations. The adult chooses a safe setting and supervises throughout. |
| CE-A07 | **Plan, Draw and Tell** | The child first chooses what they want to represent, makes a simple plan (spoken, pointed or sketched), draws it using age-appropriate materials, then describes one choice. The adult supports grip and materials without judging the picture or requiring recognisable drawing. |

These replace the former CE-A06 “Care for a Plant” and CE-A07 “Make a Welcome Card” as the primary catalogue entries. Plant care may remain an optional extension within a relevant science unit; the welcome-card idea may remain an optional creative prompt, but neither should displace the explicit sound-walk and plan/draw objectives.

Activity safety rules remain: adults control hazards, tools, food safety, traffic and environmental risks; digital completion is never proof that the real-world task was completed.

---

## 8. Integrated learning-unit map

A unit is a coherent learning thread, not a group of three items sharing a theme. Each unit must identify a common learning intention and show how the game, story and activity provide complementary experiences.

### 8.1 Initial unit map

| Unit ID | Age band | Shared learning intention | Game | Story | Real-world activity | Status |
|---|---|---|---|---|---|---|
| CE-U01 | Curious Explorer 4–5 | Listen carefully, notice sound features, describe what is heard and connect listening to words | **CE-G13** Rhyme, Syllable and First-Sound Detectives | **CE-S07** The Day the Garden Went Quiet | **CE-A06** Neighbourhood Sound Walk | **Pilot candidate — requires full specification and review** |
| LS-U01 | Little Sprout 3–4 | Notice familiar sounds and connect them to familiar sources | LS-G01 Sound Garden | LS-S04 The Quiet Drum Parade | LS-A04 Choose Clothes Together is not a suitable sound transfer; activity mapping remains open | Draft — do not treat as a complete unit |
| LB-U01 | Little Builder 5–6 | Plan, test and revise a practical design using observations | LB-G04 Design a Playground | LB-S01 The Bridge That Wasn't on the Map | LB-A07 Plan a Small Reuse Project | Draft — check alignment before approval |

Only CE-U01 is nominated as the first pilot. The other rows are early mapping hypotheses; do not implement them until the unit coherence audit is complete.

### 8.2 Pilot unit: CE-U01 “Listen, Notice and Tell”

**Age:** Curious Explorer, 4–5 years.  
**Pilot languages:** English and Modern Standard Arabic.  
**Items:** CE-G13 + CE-S07 + CE-A06.

**Shared objective:** The child attends to sound, notices a feature or pattern, communicates an observation in an accessible way, and connects careful listening with language. The pilot must not claim to measure hearing, diagnose a speech/language condition, or establish phonological mastery.

**Game — CE-G13:**
- Begin with listening and oral-language play, not a dense letter quiz.
- Use a small, native-reviewed set of familiar words for rhyme, syllable awareness and/or initial-sound noticing.
- The exact progression must be selected independently by the English and MSA early-literacy reviewers.
- Accept pointing, matching, selecting or speaking; speech production is not required for every response.
- Do not penalise accent, dialect exposure in a child's home, speech differences or hearing/accessibility needs.
- Avoid grapheme matching in the first pilot unless reviewers explicitly approve it.

**Story — CE-S07:**
- Revise “The Day the Garden Went Quiet” to include a playful, curious character and gentle humour.
- The character notices a change in familiar sounds, listens again, asks a question and explores safely with an adult.
- Distinguish what the character hears from what the character guesses.
- Include dialogic pause points and a satisfying resolution without a frightening event.

**Activity — CE-A06:**
- A short adult-supported sound walk in a safe home or outdoor setting.
- The child notices up to three sounds and may point, describe, imitate if comfortable, or draw one sound source.
- Adult chooses the route and manages all environmental safety.
- No recording, uploading, geolocation or collection of the child's voice is required.

**Required pilot specification:** complete Appendix B item specifications for all three items; unit-level objective map; English and MSA content packs; audio/text/visual accessibility plan; parent guidance; risk assessment; acceptance criteria; test cases; reviewer sign-offs.

**Initial content drafts:** [CE-U01 integrated pilot content pack](https://github.com/Joudar-8/little-sprout-games/tree/content-production-ce-u01-v0-1/docs/content-production/CE-U01), containing draft specifications for CE-G13, CE-S07 and CE-A06, an English story manuscript and an MSA adaptation draft. These are review drafts only; they are not yet educator-approved, child-tested or approved for implementation.

### 8.3 Unit-map completion rule

Before producing the full 72-item Wave 1 catalogue, map every Wave 1 game, story and activity into:
- a named unit; or
- a clearly documented standalone experience with a reason it should not be grouped.

Audit duplicate learning objectives, missing strands, age progression, free/subscription balance and the relationship between screen and offline practice. Do not force all items into units if doing so creates artificial connections.

---

## 9. Production sequence and release readiness

The 72-item Wave 1 target remains the proposed first commercial catalogue, but it should not be produced as one undifferentiated batch.

### Stage A — one integrated pilot
- Build and review CE-U01 only, in English and MSA Arabic.
- Complete curriculum, educator, native-language literacy, accessibility, safeguarding, audio and design reviews.
- Prototype and run supervised formative sessions with informed caregiver consent and privacy minimisation.
- Revise and retest before seeking implementation approval.

### Stage B — 15-game core production tranche
- Select five games per age band (15 total) for the next production tranche.
- Selection must cover foundational strands and include a balanced range of interaction mechanics.
- The product owner and early-childhood educator must approve the exact 15 IDs after the pilot findings.
- This is a production-priority tranche, not a new free tier and not permission to skip item-level review.

### Stage C — complete Wave 1
- Produce the remaining 15 games, 21 stories and 21 activities.
- Complete the full unit map, language packs and item specifications.
- Launch only after all published items pass the release gates in the relevant languages.

### Stage D — Wave 2
- Develop the remaining 15 games (five per age band).
- Target around three months after the first commercial release only if the schedule is supported by actual production and review capacity.
- Do not promise this update publicly before content is ready.

### 9.1 Language sequencing in production

The pilot uses English and MSA Arabic. The first commercial release requires four complete tracks: English, MSA Arabic, German and Dutch. Do not release an item in a language merely because its text has been machine-translated or its UI labels are translated.

The architecture should separate learning content, locale-specific text/audio/assets and interaction logic. A shared mechanic may be reused only when it serves the learning objective in that language. Do not force phonological content into one universal sound/letter mechanic.

---

## 10. Parent controls: session timer, daily limit and protected rest

The v0.3 timer remains optional and parent-configured. v0.4 adds an explicit daily limit and a persistent rest lock to close the restart loophole.

### 10.1 Session timer settings

- Presets: **3, 5 and 10 minutes**, plus a custom duration.
- Parent may also choose no session timer.
- All settings are behind a parent gate.
- The session timer applies across the active game/story session and must not reset when the child changes screens or sections.
- It is not a speed challenge or a child-facing countdown.

### 10.2 At session expiry

1. Record that the selected time limit has been reached.
2. Do not abruptly close a game or interrupt narration mid-sentence.
3. Allow the child to finish the current bounded activity or story section.
4. Do not allow another game, story or activity to start after expiry.
5. For a short bounded activity, the proposed completion grace is **up to 1–2 minutes**. For a story or activity that cannot reasonably end within that period, stop at the next safe narrative or interaction checkpoint, with a calm explanation. Do not create an unlimited extension.
6. Show a calm closing message and gentle break reminder.
7. Return to the app home screen only after the graceful ending.
8. Save progress before leaving the experience.

The grace period is a maximum, not a target. The design should prefer a natural stopping point within the limit. No alarm sounds, red failure states, shame, streak loss or rewards for extending screen time.

### 10.3 Daily screen-use limit

- A parent may set a daily total screen-use limit, or leave it disabled.
- The daily total counts active child-facing app use across games, stories and activities, not just one game timer.
- Parent-only areas and necessary accessibility/exit flows should be treated separately and documented in implementation design.
- When the daily limit is reached, the child-facing experience ends gently and a **rest lock** prevents starting another child session until the configured reset point.
- The parent can set the daily limit and reset policy in the parent-gated area. The default recommendation is a reset at the next local calendar day, but the parent must be able to review/change the setting.
- If no daily limit is configured, session-timer expiry still ends that session but does not silently create a permanent daily lock.

### 10.4 App restart, repeated sessions and parent override

- Closing and reopening the app must not erase the session history or reset the daily usage total.
- Starting a new session after a session timer expires is allowed only if the daily limit has not been reached and the parent-configured rest policy permits it.
- If the daily limit has been reached, restarting the app must not bypass the rest lock.
- A parent may override or end the rest lock only through the parent-gated area. Do not show the child persuasive “ask for more time” prompts.
- Do not rely only on a volatile in-memory timer. Persist the usage ledger and lock state safely across app restarts and offline periods.
- The implementation must consider device clock changes, time zones, daylight-saving changes, background/foreground transitions, app termination, offline use, multiple devices, and recovery after a crash. A trusted server timestamp may be used when available, with a clearly defined offline policy; do not claim tamper-proof enforcement without testing.

### 10.5 Progress and parent reporting

Persist completed rounds, story position, last safe checkpoint and the reason a session ended. Distinguish:
- `completed`: activity/section completed;
- `timer_expired`: session ended after its selected time limit;
- `interrupted`: app/device interruption before normal completion;
- `daily_limit_reached`: daily cap caused the rest lock.

These are proposed product semantics, not an approved database schema. Do not change Firestore, IndexedDB or existing progress records until a separate technical design and migration review is approved.

Parent reporting should show selected session limit, actual active duration, daily total, content used, end reason and whether progress was saved. It must not imply mastery from duration or completion.

### 10.6 Technical boundary

The current app is not claimed to implement these behaviours. Before code changes, produce a timer lifecycle/state diagram, persistence and recovery design, offline policy, accessibility review, data-minimisation assessment, migration plan and automated/manual test matrix. No runtime, schema, entitlement or production data change is authorized by v0.4.

---

## 11. Curriculum quality, safety and review gates

The v0.3 scorecard and review roles remain in force. The following gates are mandatory for v0.4:

- Early-childhood educator review of age fit, progression and unit coherence.
- Native early-literacy review for every language, especially phonological awareness, phonics and early reading.
- Science/subject review for factual claims and simplified models.
- Specialist safeguarding review for body autonomy, boundaries, help-seeking and emotional content.
- Accessibility review across motor, visual, auditory, cognitive and assistive-technology needs.
- Native read-aloud and cultural review of every story, including humour.
- Parent-flow review for timer, daily limit, rest lock and child-facing subscription visibility.
- Formative testing with appropriate consent and privacy minimisation.

A proposed score average cannot override a critical failure in safety, privacy, factual accuracy, age fit or language-literacy review. Do not describe content as educator-approved, child-tested or effective until the corresponding evidence exists.

---

## 12. Release inventory and count checks

| Content type | Little Sprout | Curious Explorer | Little Builder | Total |
|---|---:|---:|---:|---:|
| Wave 1 games | 10 | 10 | 10 | **30** |
| Wave 2 games | 5 | 5 | 5 | **15** |
| Stories in proposed first release | 7 | 7 | 7 | **21** |
| Activities in proposed first release | 7 | 7 | 7 | **21** |
| **Wave 1 planned items** | **24** | **24** | **24** | **72** |
| **Long-term catalogue** | **29** | **29** | **29** | **87** |

Free access: 3 games + 1 story + 1 activity per age band = **15 free items**. Proposed subscription catalogue in Wave 1: **57 items**.

---

## Appendix A — Required decisions before pilot approval

1. Confirm the revised Wave 1 / Wave 2 game selections and free samples.
2. Confirm CE-G13's exact phonological-awareness progression with English and MSA early-literacy reviewers.
3. Confirm CE-U01 as the first pilot unit.
4. Approve the revised story directions for LS-S06 and LS-S07.
5. Approve CE-A06 and CE-A07 revisions.
6. Confirm the 11-language roadmap and the English/MSA pilot sequence.
7. Confirm that child-facing locked subscription items are hidden.
8. Confirm the parent-controlled daily limit and rest-lock behaviour.
9. Approve the proposed 1–2 minute grace ceiling for short activities, with safe checkpoint handling for stories.
10. Select the exact 15-game production tranche only after the pilot review.

## Appendix B — Mandatory item-level specification

Every game, story and activity needs a separate specification containing:

1. Stable content ID and version.
2. Working title, category and release wave.
3. Primary age band and developmental rationale.
4. Primary learning strand and one observable objective.
5. Cognitive demand and prerequisite assumptions.
6. Secondary objective only where justified.
7. Pedagogical rationale and limits.
8. Child actions and expected decisions.
9. Step-by-step flow and natural stopping point.
10. Progression, modelling and scaffolding.
11. Feedback, error recovery and acceptable alternatives.
12. Transfer task or real-world connection.
13. Session range and timer-expiry behaviour.
14. Text, illustration, audio, animation and interaction brief.
15. Accessibility adaptations.
16. Per-language content and native reviewer requirements.
17. Cultural, safety, emotional and safeguarding review.
18. Caregiver role and optional prompt.
19. Evidence level and what cannot be inferred.
20. Acceptance criteria and test plan.
21. Reviewers, decisions, date and unresolved issues.

## Appendix C — Status vocabulary

- **Concept:** title and intended learning thread only.
- **Curriculum draft:** objective, age hypothesis, cognitive demand and rationale recorded.
- **Specification ready for review:** interaction, progression, feedback, safety and access defined.
- **Educator reviewed:** named reviewer and review date recorded; not yet child-tested.
- **Formative tested:** observed with consent and privacy safeguards; findings documented.
- **Revised:** changes made in response to evidence.
- **Approved for implementation:** product owner and required reviewers approved the specification.
- **Implemented:** code exists; does not imply test success.
- **CI verified:** relevant CI passed on the exact commit.
- **Device tested:** actual target device/browser and test conditions recorded.
- **Release approved:** all product, content, safety, accessibility, privacy, language and operational gates met.

---

## Appendix D — v0.4 controlling decision summary

| Area | v0.4 proposal |
|---|---|
| Long-term content | 45 games + 21 stories + 21 activities = 87 |
| Wave 1 | 30 games + 21 stories + 21 activities = 72 planned items |
| Wave 2 | 15 games, five per age band; readiness-dependent, around three months is only a target |
| Free | 9 games + 3 stories + 3 activities = 15 items |
| Subscription in Wave 1 | 21 games + 18 stories + 18 activities = 57 items |
| Pilot languages | English and Modern Standard Arabic |
| First commercial languages | English, MSA Arabic, German, Dutch |
| Language wave 2 | Slovak, Czech, Hungarian, Polish |
| Language wave 3 | Spanish, French, Italian |
| Arabic standard | Modern Standard Arabic only; age-appropriate simplified MSA; RTL |
| Pilot unit | CE-U01: CE-G13 + CE-S07 + CE-A06 |
| Production sequence | One pilot → 15-game core tranche → remaining Wave 1 content → Wave 2 |
| Timer | Optional 3/5/10/custom; graceful completion; short-task grace up to 1–2 min |
| Daily limit | Parent-configurable daily cap with persistent rest lock and parent-gated override |
| Locked content | Hidden from child-facing play path; catalogue/access status visible in parent area |
| Runtime/database | Frozen; separate technical approval required |

**Approval boundary:** v0.4 is a review draft. It does not certify educational effectiveness, approve the pilot for implementation, guarantee the 72-item release or a three-month update, authorize a language pack for publication, or permit changes to existing app runtime, database, progress or subscription systems.
