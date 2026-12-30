# MontiSprout — Curriculum Mapping and Age-Band Gap Register v1

**Audited branch:** `phase-content-roadmap-and-game-audit`  
**Source commit:** `a641ce5c6cf40f14a50271dc40a93748af821ae1`  
**Evidence inspected:** `src/games.js`, `src/gameCatalogMeta.js`, `src/engines.js`, `src/signatureEngines.js`, and the preliminary 36-game quality audit.  
**Status:** Provisional curriculum map and gap register. Not an educator-approved curriculum, age assignment, or release approval.

## 1. Why this document exists

The catalogue currently exposes 36 games, category labels, skill labels, engine identifiers and `minLevel` unlock thresholds. It does not consistently encode a reviewed primary age band, measurable learning objective, prerequisite, progression model or evidence status.

**Important:** `minLevel` is an access/unlock rule, not evidence that a game is developmentally suitable for a particular age. This document deliberately leaves the primary age band **unassigned** until a curriculum review verifies the objective, cognitive demand, language load, motor demand, session design and safety.

The product's target catalogue remains 15 games per age band (45 total), but this mapping does not allocate the existing 36 games to fill those quotas. Quality and distinct learning value take priority over preserving the current count.

## 2. Curriculum map — current 36 games

The learning objective below is a **candidate objective to validate**, not a claim that the current implementation achieves it.

| ID | Current game | Engine | Current category | Candidate primary learning objective | Observed mechanic / evidence | Provisional disposition |
|---:|---|---|---|---|---|---|
| 1 | Bubble Letter Pop | `bubble-letters` | language | Notice a target letter and connect it with a familiar spoken word; phoneme work only if validated per locale | Two copies of a target letter among four distractors; alphabet data is locale-specific | Redesign or narrow objective; duplicate targets and letter/phoneme ambiguity require review |
| 2 | Rainbow Jellyfish | `jellyfish-colors` | sensorial | Discriminate and name a colour | Four colour choices; target colour is prompted in localized text | Retain only after accessibility and meaningful progression review |
| 3 | Magic Laundry Sort | `laundry-sort` | practical | Classify clothing by an explicit attribute | Three fixed clothing examples sorted into colour-coded categories | Redesign shared sorting system; colour-only cue and tiny fixed set |
| 4 | Shape Rocket | `shape-rocket` | sensorial | Identify common two-dimensional shapes | Four shape choices with localized shape names | Retain provisionally; test transfer across size, orientation and context |
| 5 | Soup Pot Counting | `soup-count` | math | Count a small visible set and select its numeral | Repeated emoji set and numeral choice 1–5; shares engine with #20 | Merge or differentiate; one-to-one correspondence/cardinality not yet demonstrated |
| 6 | Dino Fossil Dig | `fossil-dig` | science | Use visual working memory to find matching pairs | Six-card, three-pair memory task with fossil-themed emoji | Merge or substantially differentiate from #10; science objective currently weak |
| 7 | Space Cat Logic | `odd-one-out` | logic | Identify an item that does not share the displayed group relationship | Fixed sets of three related emoji and one unrelated item | Redesign prompts to surface the grouping rule and consider defensible alternatives |
| 8 | Jungle Patterns | `jungle-pattern` | logic | Predict the missing element in a repeating visual pattern | Three fixed emoji sequences with one missing item | Retain provisionally; expand progression beyond three memorised sequences |
| 9 | Submarine Size Sort | `submarine-size` | sensorial | Compare relative size using big/small language | Same creature rendered at three scales; alternating biggest/smallest prompt | Retain provisionally; test perceptual clarity and real-world transfer |
| 10 | Cupcake Match | `cupcake-memory` | logic | Use visual working memory to find matching pairs | Same six-card, three-pair memory mechanic as #6 with different theme | Merge or differentiate from #6; theme alone is insufficient |
| 11 | Opposites Hourglass | `opposites-match` | language | Understand selected opposite concepts in context | Three fixed opposite-pair prompts with distractors | Rebuild for richer contextual contrasts and vocabulary progression |
| 12 | Puppy Paw Path | `puppy-path` | math | Recognise and order numerals 1–5 | Tap shuffled numbered tiles in ascending order; shares mechanic with #26 | Merge mechanic or differentiate objective from #26 |
| 13 | Ice Cream Stack | `ice-cream-stack` | sensorial | Reproduce or extend a colour sequence | Current engine needs further progression and error-feedback review | Review overlap with #2, #25 and #31 before retaining |
| 14 | Hatching Dino Egg | `egg-hatch` | math | Count a set of actions or objects only if quantity is represented meaningfully | Repeated taps fill dots; tap count is the main state | Major redesign; tapping is not equivalent to independent counting |
| 15 | Bunny Vet Clinic | `bunny-vet` | practical | Recognise basic care-related objects and seek appropriate adult help | Prompt-and-match choices include medical-themed objects | Safety and medical-accuracy review required; avoid child diagnosis/treatment framing |
| 16 | Meadow Xylophone | `piano-meadow` | sensorial | Explore sound, pitch or simple auditory patterns | Engine-specific review required before objective can be fixed | Inspect actual sound sequence, feedback, accessibility and audio independence |
| 17 | Weather Dress-Up | `weather-bear` | science | Relate observed weather conditions to suitable clothing choices | Prompt-and-match task; inspect exact scenario bank and cultural assumptions | Review cultural/context variability and avoid one rigid clothing rule |
| 18 | Shadow Safari | `shadow-safari` | logic | Match an object to its silhouette or reason about shape | Prompt-and-match task; inspect exact options and progression | Review whether it teaches shape/visual reasoning or simple recognition only |
| 19 | Farm Harvest Basket | `harvest-sort` | practical | Classify familiar produce using a meaningful rule | Three fixed produce/category pairs in shared sorting engine | Redesign shared sorting system; consider food variety and non-moralising language |
| 20 | Firefly Night Jar | `firefly-count` | math | Count a small visible set and select its numeral | Same count-and-select engine as #5, with firefly theme | Merge or differentiate from #5; review ecological portrayal |
| 21 | Traffic Light Bus | `traffic-light` | practical | Recognise basic pedestrian-safety signals and adult-supervision boundaries | Prompt-and-match task; inspect whether safe crossing is modelled accurately | Safety-critical rewrite and adult-supervision framing required |
| 22 | Emotion Monsters | `emotion-monsters` | sel | Recognise and name a range of feelings | Prompt-and-match task; inspect whether feelings are treated non-judgmentally | Review emotional vocabulary, cultural nuance and multiple acceptable responses |
| 23 | Number Bubbles | `bubble-numbers` | math | Recognise numeral symbols | Duplicate-target selection mechanic; current audit found no quantity matching | Narrow objective or redesign to connect numeral and quantity |
| 24 | Garden Bug Homes | `bug-habitat` | science | Relate a carefully selected organism to a suitable habitat | Prompt-and-match task; inspect species-specific accuracy | Validate ecology, avoid false exclusivity and consider local species |
| 25 | Color Mixing Lab | `color-mix` | sensorial | Explore cause and effect when mixing selected colours | Engine-specific review required before objective can be fixed | Check physical-model accuracy, screen colour accessibility and progression |
| 26 | Star Constellations | `star-connect` | logic | Order numerals 1–5 while connecting points | Same sequence-tap mechanic as #12 | Rename/rebuild if it does not teach a distinct astronomy or spatial concept |
| 27 | Alphabet Train | `train-letters` | language | Recognise locale-specific alphabet order | Uses localized `trainSeqs` and missing-tile selection | Retain provisionally; native literacy validation and alphabet coverage required |
| 28 | Recycling Heroes | `recycle-sort` | practical | Classify waste only according to a verified local rule | Shared sorting engine; fixed examples and category bank | Rebuild with verified jurisdiction-specific guidance or teach material properties instead |
| 29 | Mirror Butterfly | `butterfly-mirror` | logic | Recognise a matching mirrored pattern | Selects matching pattern preview; current examples are three fixed emoji patterns | Major redesign; inspect whether true symmetry is represented |
| 30 | Sleepy Owl Bedtime | `bedtime-owl` | practical | Understand a flexible sequence of calming bedtime actions | Three fixed picture-association rounds, not a complete routine sequence | Replace or rebuild as a genuine flexible sequence; avoid prescribing one family routine |
| 31 | Color & Shape Detective | `color-shape-detective` | sensorial | Attend to two attributes simultaneously: colour and shape | Combined colour/shape choice; level 1 has two shapes, later levels four | Retain as candidate only if distinct from #2/#4 and accessible without colour-only cues |
| 32 | Little Number Garden | `little-number-garden` | math | Connect visible quantity with numeral; later explore simple addition | Levels 1–2 show seed quantities and numeral options; level 3 presents addition | Stronger numeracy candidate; verify progression, visual grouping and age suitability |
| 33 | Sound Detective | `sound-detective` | language | Attend to spoken words and initial sounds | Level 1/3 word listening and level 2 initial-letter prompt over localized alphabet | Native early-literacy review required for every locale; letter name is not automatically a phoneme |
| 34 | My Daily Routine | `my-daily-routine` | practical | Sequence familiar daily-life steps | Randomly chooses one of three fixed three-step routines | Keep only as a screen-supported preparation tool; caregiver-supported real-life transfer needed |
| 35 | Feelings Garden | `feelings-garden` | sel | Consider supportive responses when a peer is upset | One fixed “help” option versus walking away/taking blocks | Rebuild; allow asking, offering help, getting an adult and respecting space |
| 36 | Nature Explorer | `nature-explorer` | science | Explore organism–habitat relationships | Four broad animal/habitat associations in a matching task | Rebuild with precise, non-exclusive ecology and species/context accuracy |

## 3. Catalogue-wide findings from the code map

### A. Shared engines and possible duplication

The current code shares several mechanics across multiple game IDs:

- Sorting engine: #3, #19 and #28.
- Count-and-select engine: #5 and #20.
- Memory pairs: #6 and #10.
- Pattern completion: #8 and #27, although their content sources differ.
- Sequence tapping 1–5: #12 and #26.
- Prompt-and-match engine: #11, #15, #17, #18, #22 and #24.

A shared engine is not automatically a problem. It becomes a catalogue problem when the child performs the same cognitive action and the learning objective differs only in theme or title. Distinct content, feedback, reasoning and progression must justify separate entries.

### B. The current three-round wrapper is not a progression model by itself

The common engine wrapper begins with three rounds. Three rounds can provide a clear stopping point, but do not by themselves establish increasing challenge, adaptive support or durable learning. Each game needs an explicit progression design and a reason for its session duration.

### C. Learning-critical content currently depends heavily on emoji

Emoji currently represent letters, objects, food, habitats, routines, feelings and safety symbols. These are platform-dependent glyphs, not controlled educational illustrations. For visual tasks, the image itself can determine the answer; inconsistent rendering is therefore a learning-quality issue, not only a branding issue.

### D. Localization is curriculum work

The code has locale-specific content paths, but language coverage alone is not evidence of literacy suitability. Phonics, alphabet order, number naming, object vocabulary, reading load and cultural context require native specialist review. Do not copy English phonics assumptions into Slovak, Czech, German, Hungarian, French or Arabic.

## 4. Age-band assignment gate

Do not assign a game to Little Sprout (3–4), Curious Explorer (4–5) or Little Builder (5–6) solely from `minLevel`, title, category or current free/paid status.

For every game, record and approve:

1. One observable primary learning objective.
2. Prerequisite skills and vocabulary.
3. Required language comprehension and whether audio is optional.
4. Visual discrimination, working-memory and motor demands.
5. Error support and whether the child can recover without guessing.
6. A meaningful progression across at least the intended play levels.
7. A suitable session range: 4–6 minutes (3–4), 5–8 (4–5), 7–10 (5–6), with no timer pressure or padding.
8. Accessibility, safety, emotional and cultural review.
9. Evidence from educator review and caregiver/child formative sessions.

Only then assign one primary age band and, where appropriate, a carefully justified adjacent-band adaptation. Do not automatically duplicate a game across bands by changing the number of options.

## 5. Priority review queue

| Priority | Candidate set | Why first | Required decision |
|---|---|---|---|
| P0 | #15, #21, #28, #33, #35, #36 | Medical/safety, local rules, literacy, emotional and factual accuracy | Safety/accuracy review before release consideration |
| P1 | #3, #5, #6, #10, #14, #19, #20, #23, #26, #30 | Clear duplicate mechanics or weak learning evidence | Merge, redesign, replace or narrow the objective |
| P2 | #1, #2, #4, #7, #8, #9, #11, #12, #13, #16, #17, #18, #22, #24, #25, #27, #29, #31, #32, #34 | Need progression, age fit, distinctiveness or expert validation | Complete engine-level review and curriculum assignment |

Priority indicates review order, not an automatic release block for every item in that row. Safety concerns remain blockers regardless of catalogue priority.

## 6. Required next data structure

Before adding age assignments to runtime metadata, create an educator-reviewed curriculum record for each game with fields equivalent to:

- `id`
- `status` (draft, needs-redesign, educator-review, formative-test, approved)
- `primaryAgeBand` (nullable until approved)
- `primaryObjective`
- `secondaryObjectives`
- `prerequisites`
- `skillDomain`
- `childAction`
- `feedbackStrategy`
- `progression`
- `accessibilityNotes`
- `safetyAndCulturalNotes`
- `localeReviewStatus`
- `evidenceLinks`
- `reviewOwner` and `reviewDate`

Do not add speculative age-band fields to production catalogue metadata. Keep this curriculum record editorial until review gates are met.

## 7. Decision summary

- No game receives a confirmed age-band assignment in this version.
- No game is approved as educationally effective by code inspection alone.
- The 36 existing games are not protected from merger, replacement or removal.
- Shared engines should be reused only when the child action and learning objective genuinely match.
- New games should be designed to fill verified curriculum gaps, not to reach 45 by count.
- Stories and daily-life activities remain parallel core content categories and are not displaced by this game audit.
