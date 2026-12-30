# Game Catalogue Pedagogical Review v1 — Age-Specific Allocation

**Date:** 2026-12-30  
**Repository:** `Joudar-8/little-sprout-games`  
**Review branch:** `phase-game-readiness-audit`  
**Scope:** Read-only review of the current 36 catalogue entries, their stated curriculum aims, engine dispatch and selected signature-engine mechanics. This is a working design proposal, not a validated curriculum or a claim of child-outcome effectiveness.

## 1. Product decision

The catalogue must be organised as three **different age-specific experiences**:

- **Little Sprout (3–4):** concrete recognition, sensory discrimination, simple matching, one-step choices, early quantity, naming feelings, and familiar routines.
- **Curious Explorer (4–5):** classification by meaningful attributes, repeating patterns, simple sequences, cause and effect, practical-life decisions, vocabulary relationships, and guided exploration.
- **Little Builder (5–6):** multi-step reasoning, early symbolic literacy and numeracy where developmentally appropriate, rule-based logic, prediction, simple addition, environmental systems, and planning/debugging.

These are design starting points, not rigid developmental diagnoses. Children vary; the parent must be able to choose or adjust the level without penalty. Age alone should not be the only adaptation signal.

**Non-negotiable:** a game is assigned to one primary age band in the catalogue. It must not be repeated in all three bands with only more answer choices, larger numbers, faster movement or a harder timer. Shared rendering or input code is allowed, but a cross-band reuse proposal must demonstrate a genuinely different child-facing task, learning objective, scenario, rules and reasoning pattern. Otherwise it is a separate game or it is not reused.

The current `minLevel` metadata is an unlock threshold, not an age assignment. It cannot be used as evidence that a game is appropriate for every level above it.

## 2. Preliminary catalogue allocation

The following allocations are a practical first proposal based on the stated aims in `src/montessori.js`, the catalog descriptions and the observed engine mechanics. They must be validated against the child's actual task demands and the final curriculum map before release. A title alone is not enough to approve a game.

### Little Sprout — 3–4 years

| ID | Current game | Proposed role and learning focus | Decision |
|---:|---|---|---|
| 2 | Rainbow Jellyfish | Discriminate a small set of familiar colours using clear, non-colour-only cues. | KEEP / REDESIGN feedback and accessible cues |
| 4 | Shape Rocket | Match and name a small set of basic shapes; later add real-object shape hunt. | KEEP / verify shape contrast |
| 5 | Soup Pot Counting | One-to-one correspondence with small concrete sets, initially 1–3; numeral matching only when ready. | REDESIGN sequence and representation |
| 9 | Submarine Size Sort | Compare two clearly different sizes; use comparative language and real-object follow-up. | KEEP / add meaningful comparison |
| 10 | Cupcake Match | Match a small number of identical pictures; no speed pressure. | KEEP / limit memory load |
| 14 | Hatching Dino Egg | Count purposeful taps/actions in a short cause-and-effect sequence; avoid arbitrary repeated tapping. | REDESIGN mechanic |
| 16 | Meadow Xylophone | Explore sound contrast and simple auditory imitation; not a test of musical pitch labels. | KEEP / improve sound activity |
| 22 | Emotion Monsters | Recognise and name a small set of basic facial/emotional cues without declaring one expression universally correct. | REDESIGN with context |
| 30 | Sleepy Owl Bedtime | Put familiar bedtime actions into a simple two/three-step routine. | KEEP / check routine accuracy |
| 34 | My Daily Routine | Practice one familiar self-care sequence through guided picture ordering and an off-screen prompt. | REDESIGN; do not duplicate #30's bedtime content |

### Curious Explorer — 4–5 years

| ID | Current game | Proposed role and learning focus | Decision |
|---:|---|---|---|
| 3 | Magic Laundry Sort | Classify clothing by a meaningful rule (type, owner, or care), not colour alone; explain the rule. | REDESIGN; current tiny colour-only set is insufficient |
| 6 | Dino Fossil Dig | Memory and observation through a short fossil-finding/recording mission, not merely a generic pair game. | REDESIGN; differentiate from #10 |
| 8 | Jungle Patterns | Complete and explain repeating patterns (e.g. AB, AAB); eventually create a pattern. | KEEP / expand rule reasoning |
| 11 | Opposites Hourglass | Build expressive vocabulary by choosing and explaining contextual opposites. | KEEP / avoid ambiguous distractors |
| 13 | Ice Cream Stack | Follow and reproduce a multi-step visual order or recipe; focus on planning, not colour memorisation. | REDESIGN |
| 15 | Bunny Vet Clinic | Choose appropriate care tools for a simple animal-care scenario and explain gentle care. | REDESIGN scenario-based |
| 17 | Weather Dress-Up | Choose clothing and actions for weather conditions; distinguish observation from safety. | KEEP / add contextual reasoning |
| 18 | Shadow Safari | Match an object to its silhouette and explain the visual clue; use more than animal recognition. | KEEP / validate silhouettes |
| 19 | Farm Harvest Basket | Sort foods by botanical/food-use attributes and build a balanced harvest; avoid simplistic healthy/unhealthy labels. | REDESIGN |
| 24 | Garden Bug Homes | Match living things to habitats and explain a basic need (food/shelter), not just picture pairs. | REDESIGN |
| 25 | Color Mixing Lab | Predict and observe cause/effect when combining colours; pair screen result with real paint/water activity. | KEEP / add prediction stage |
| 31 | Color & Shape Detective | Find an item matching two attributes simultaneously; introduce simple attribute conjunction. | REDESIGN; this is more than basic colour/shape naming |
| 35 | Feelings Garden | Respond to a social story with multiple reasonable helping choices and discuss perspective. | REDESIGN; current single “correct” prosocial answer is too simplistic |

### Little Builder — 5–6 years

| ID | Current game | Proposed role and learning focus | Decision |
|---:|---|---|---|
| 1 | Bubble Letter Pop | Sound-to-symbol/letter work with phonemic awareness and meaningful word examples; not random letter tapping. | REDESIGN; validate language-specific phonemes |
| 7 | Space Cat Logic | Categorise by a stated or discovered attribute and identify exceptions; require the child to infer the rule. | KEEP / strengthen explanation |
| 12 | Puppy Paw Path | Plan and execute an ordered route with a clear sequence; consider spatial direction rather than only 1–5 taps. | REDESIGN |
| 20 | Firefly Night Jar | Subitise small quantities, estimate, then count/compare; separate from generic counting. | REDESIGN |
| 21 | Traffic Light Bus | Apply a road-safety rule to a scenario, predict consequences and practise stopping/waiting. | REDESIGN; avoid reducing safety to colour recognition |
| 23 | Number Bubbles | Connect numerals, quantities and number words across a suitable range; no speed scoring. | KEEP / build number sense |
| 26 | Star Constellations | Follow a planned sequence while coordinating fine-motor placement; use patterns/shape paths, not another 1–5 tap task. | REDESIGN |
| 27 | Alphabet Train | Sequence letters or locate a missing letter with language-aware ordering; distinguish from #1 sound-symbol work. | REDESIGN |
| 28 | Recycling Heroes | Make multi-attribute material/disposal decisions and learn that local recycling rules differ. | REDESIGN; avoid universal claims |
| 29 | Mirror Butterfly | Complete a visual symmetry task by reasoning about corresponding positions, not simply selecting a matching picture. | KEEP / add construction |
| 32 | Little Number Garden | Develop quantity composition and early addition with visible groups and explainable strategies. | REDESIGN; current level 3 addition only is not a full progression |
| 33 | Sound Detective | Hear and discriminate phonemes/initial sounds using the child's learning language; keep auditory task distinct from letter tapping. | REDESIGN; phoneme/audio validation needed |
| 36 | Nature Explorer | Solve a habitat/ecosystem problem using animal needs and environmental clues, not simple one-to-one habitat matching. | REDESIGN |

**Allocation note:** all 36 current IDs have one proposed primary band in this draft; this does not mean all 36 must survive. If a game fails its objective or duplicates another game's mechanic, retire, merge or replace it. Do not preserve an ID at the cost of a coherent learning path.

## 3. Cross-catalogue duplication and design risks

The current code reuses several generic engine paths across multiple catalogue entries. Reuse is not inherently wrong, but the current implementations often differ mainly by theme or icon, which is not enough to establish different learning experiences:

| Shared engine path | Current entries | Problem to resolve |
|---|---|---|
| Sorting baskets | #3 Laundry, #19 Harvest, #28 Recycling | All are a basket/category sort. Each needs a different real-world decision and reasoning rule, or merge/replace. |
| Memory pairs | #6 Fossil Dig, #10 Cupcake Match | Same pair-flipping interaction. Keep only if the learning purpose, information structure and challenge are genuinely distinct. |
| Pattern next | #8 Jungle Patterns, #27 Alphabet Train | Both complete a sequence. Alphabet order is not automatically a distinct mechanic; #27 needs a language-specific literacy task. |
| Count objects | #5 Soup Pot, #20 Firefly Night Jar | Both count objects and choose a numeral. Separate early one-to-one correspondence from subitising/estimation/comparison. |
| Sequence tap | #12 Puppy Path, #26 Star Constellations | Both tap numerals 1–5 in order. One must become a meaningfully different spatial/planning task or be retired. |
| Pair/choice matching group | #11, #15, #17, #18, #22, #24 | A shared choice-grid renderer is fine; the scenarios and reasoning must not collapse into the same “pick one picture” experience. |

A shared engine is an implementation detail, not a product requirement. Do not force one mechanic to carry multiple titles just to keep the catalog count.

## 4. Implementation gap: the current catalogue cannot yet enforce these age assignments

A source check of `src/games.js` and `src/gameCatalogMeta.js` confirms that the current catalogue objects expose category and `minLevel`, but do not expose an explicit primary age-band field. The `minLevel` value is an unlock threshold; it must not be reinterpreted as a target age or as permission to show a game to every older band. The catalogue currently combines the 30 numbered games and six signature games without a demonstrated age-specific selection contract.

The numbered-game controller in `src/engines.js` currently sets `totalRounds = 3` for its shared round lifecycle. That is a technical default, not evidence that each game reaches its intended session duration or learning objective. The session task structure must be designed per activity and validated; simply raising the round count would not be an acceptable fix.

### Required catalogue implementation contract

- Add an explicit stable `primaryAgeBand` (or equivalent validated enum) to every retained game; allowed values must map to Little Sprout (3–4), Curious Explorer (4–5), and Little Builder (5–6).
- Make age-band selection explicit in the child-facing catalogue. Do not use `minLevel` as a substitute for age assignment; retain it only if it has a separate, clearly defined unlock purpose.
- Validate that each retained game appears in exactly its assigned primary band unless an approved design explicitly creates a separate, substantively different activity with its own stable ID and objective.
- Keep shared renderers and low-level engines where useful, but do not reuse the same child-facing task across age bands.
- Give each activity its own task plan/session structure and natural stopping point. Remove the global three-round assumption where it prevents meaningful, age-appropriate practice; do not inflate rounds merely to hit a time target.
- Add catalogue integrity tests proving there are no missing/invalid age assignments, accidental cross-band duplicates, retired-ID collisions or entitlement leaks.
- Add regression tests for historical progress, parent reports, offline outbox, guest migration and entitlements before changing catalogue IDs or assignments.

**Implementation status:** not yet implemented. This section records source-inspection findings and a required contract; it does not claim that age-specific filtering or per-game session pacing already exists.

## 5. Issues observed in current implementation

1. **Universal three-round session:** `src/engines.js` currently sets `totalRounds = 3` for the numbered games. This is not evidence of a meaningful session. Three very quick taps may be over before the child has practised anything; conversely, forcing a long session would also be inappropriate.
2. **Signature games still depend on the same round helper:** several signature activities call `nextRoundOrWin()`, so their actual session length is also tied to the shared round lifecycle. The duration must be designed per activity, not assumed from the game title.
3. **Level parameters are too coarse:** examples include choice count, range of numbers, and level-specific prompt wording. These changes alone do not satisfy the product-owner age-differentiation requirement.
4. **Potentially premature literacy demands:** alphabet/letter tasks need to distinguish phonological awareness, letter recognition and formal sequencing, and must respect language-specific alphabet/phoneme differences. A single generic alphabet assumption is unsafe across all supported languages.
5. **Over-simplified SEL correctness:** an empathy activity should not teach that there is one universally correct response to every social situation. Provide context, safe choices and adult discussion prompts.
6. **Practical-life simulation limits:** tapping a digital laundry basket or bedtime icon does not itself teach the physical skill. Add optional real-world parent/child extensions.
7. **Accessibility:** colour cannot be the only signal; sound must never be the only way to complete a task; visual prompts, labels, contrast, motor tolerance, and reduced-stimulation options need game-level review.
8. **No measured session duration evidence:** source inspection cannot tell us how long a child takes or whether they remain engaged. Do not claim that a target duration is achieved until observed in usability sessions.

## 6. Session pacing specification

Use these as initial design targets for a complete activity session, not minimums, quotas or timers:

| Age band | Initial target | Design implication |
|---|---:|---|
| 3–4 | 4–6 minutes | Very short task cycles, concrete prompts, frequent calm feedback, easy natural stopping points. |
| 4–5 | 5–8 minutes | Several meaningful decisions, optional explanation/prediction, gentle scaffolding. |
| 5–6 | 7–10 minutes | A coherent multi-step mission with planning/reasoning and a clear completion point. |

The child must never be pressured by a countdown or forced to continue to reach a duration. Each game needs:
- a meaningful task count/structure justified by its objective;
- a natural completion point and immediate exit;
- optional continuation/replay without penalty;
- no padding, repetitive taps or artificial waiting to inflate time;
- a parent-facing off-screen extension where appropriate.

Measure elapsed time, task completion, retries, abandonment and observable frustration/engagement in age-appropriate usability sessions. Do not infer educational benefit from time-on-task alone. Adjust the target if evidence shows the activity is too long or too short.

## 7. Required design record for every retained/new game

Before implementation approval, each game specification must contain:

1. One primary age band and an explicit reason for that placement.
2. One observable learning objective (not a vague skill label).
3. Prerequisite skills and what the child actually sees/hears/does.
4. A distinct scenario, rules, interaction pattern and reasoning demand.
5. A progression that changes the learning task, not just choice count/speed.
6. Feedback, retry, hint/scaffold and completion behavior.
7. Estimated session pacing with a task-count rationale and natural exit.
8. Accessibility and sensory-load requirements.
9. Content/audio requirements for every supported language, including Arabic RTL and phoneme-specific assets.
10. A parent-facing off-screen activity or explanation where useful.
11. Progress-data compatibility decision for the existing game ID and any retired/split game.
12. Automated rule tests plus human review with children/educators before release.

## 8. Progress, entitlement and migration safety

The catalogue may change, but historical records must not be silently reinterpreted:
- Keep an existing ID only if the learning objective remains substantially the same.
- If one game is split into multiple new experiences, define an explicit old-ID-to-new-ID compatibility rule; do not award mastery for a new objective based on an unrelated old completion.
- If a game is retired, preserve historical completion and entitlement records as archived history.
- Do not silently move a paid entitlement to a different game or bundle.
- Add migration tests for progress history, parent reports, offline outbox events, guest migration snapshots and entitlement checks before changing IDs or catalog membership.

## 9. Acceptance gate

The catalogue is not ready for implementation/release merely because every entry has an engine or CI passes. The educational gate passes only when:
- each retained game has exactly one primary age-band assignment in the catalogue;
- no identical game is repeated across age bands with only parameter changes;
- cross-game mechanic overlap has been reviewed and justified;
- each game meets the complete design record in Section 6;
- session pacing has a reasoned design and is later measured with representative users;
- a qualified early-childhood educator reviews the learning objectives and social-emotional content;
- language, accessibility, privacy, and progress compatibility checks are complete.

**Current decision: NOT APPROVED.** This document is a first allocation proposal and code-informed audit. It is not a substitute for educator review, child usability testing, parent feedback or product-owner approval.

## 10. Source files reviewed

- `src/games.js` — numbered catalog entries and titles.
- `src/gameCatalogMeta.js` — categories, `minLevel` metadata and signature-game catalog.
- `src/engines.js` — numbered engine dispatch and shared round lifecycle.
- `src/signatureEngines.js` — signature activity mechanics.
- `src/montessori.js` — stated Montessori area and learning aims.



## 11. Freemium allocation proposal for the 45-game target

The current source catalogue contains 36 candidates and eight global `free: true` flags (IDs 1–5, 31, 32 and 34). Because no primary age-band field exists yet, those flags do not establish how many free games are available in any particular age level. Do not infer a per-level free count from the current global list.

For the proposed 45-game product target, use this provisional commercial split:

| Age band | Total target | Free | Premium |
|---|---:|---:|---:|
| Little Sprout (3–4) | 15 | 5 | 10 |
| Curious Explorer (4–5) | 15 | 5 | 10 |
| Little Builder (5–6) | 15 | 5 | 10 |
| **Total** | **45** | **15** | **30** |

Each age band should have five complete, permanently free starter games. Aim for coverage across five broad learning areas: language/communication, mathematics/early STEM, science/discovery, practical life/independence, and creativity/social-emotional learning. The actual titles must be chosen only after the age-specific curriculum and 45-game catalogue are reviewed; do not assign free status merely to preserve today's IDs or because a game is already free.

The ten premium games in each band should offer additional depth, variety and distinct learning experiences—not essential safety or core parent functionality. The premium family offer should unlock all three bands for siblings, rather than requiring separate purchases for each age. Consider both subscription and one-time full-library purchase options. Keep the free tier ad-free, usable without a payment card or trial expiry, and sufficiently valuable to demonstrate product quality.

Basic parent progress visibility, privacy controls, account deletion and essential safety controls must not be paywalled. A purchase may add richer historical insights, offline downloads, extra convenience and future premium content. Never imply that premium access guarantees better educational outcomes.

This 5-free/10-premium split is a hypothesis to test, not a market-proven optimum. Before finalising, compare parent trust and conversion across 3, 4 and 5 free games per band, monitor retention/refunds/cancellations as well as conversion, and ensure the free starter set is not intentionally weakened to force payment. The commercial allocation must follow the final pedagogical review.

**Status:** planning recommendation only. The app's current flags have not been changed and no age-specific entitlement enforcement has been implemented.
