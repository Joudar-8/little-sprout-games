# MontiSprout — 36-game catalogue disposition and redesign gate v1

**Branch:** `phase-content-roadmap-and-game-audit`  
**Basis:** the curriculum map and four engine-level review batches on this branch.  
**Status:** product decision proposal for review; not a deletion order, educator approval, age assignment, or implementation sign-off.

## 1. Decision principles

The current 36 entries are not a protected catalogue. The target remains 15 distinct, quality-approved games per age band (45 total), but no entry earns a place merely because it already exists or because a target count needs filling.

A game should count as a distinct catalogue item only when it has:
- one clear, observable primary learning objective;
- a meaningful interaction that practises that objective;
- progression and feedback that support learning rather than only completion;
- distinct learning value from other entries;
- age, language, accessibility, safety and cultural review;
- a credible path to real-world transfer where relevant.

A shared technical engine is acceptable when the child is doing meaningfully different learning work. A different theme or illustration alone is not enough.

## 2. Provisional disposition register

The words **retain**, **redesign**, **merge**, and **replace** below describe the next design decision, not a final release status.

| ID | Current title | Proposed next decision | Reason / required distinction |
|---:|---|---|---|
| 1 | Bubble Letter Pop | Redesign | Clarify visual letter recognition vs sound–grapheme learning; locale-specific literacy validation. |
| 2 | Rainbow Jellyfish | Retain narrowly, then redesign | Colour-word recognition only; add varied contexts and non-colour accessibility cues. |
| 3 | Magic Laundry Sort | Redesign shared sorting engine | Explicit sorting rule, varied examples, multiple attributes; avoid colour-only sorting. |
| 4 | Shape Rocket | Retain narrowly, then redesign | Basic canonical shape naming only; test orientation, size and object transfer. |
| 5 | Soup Pot Counting | Merge or differentiate with #20 | Same count-and-select engine; a distinct numeracy outcome is required to keep both. |
| 6 | Dino Fossil Dig | Merge or differentiate with #10 | Same three-pair memory task; fossil theme alone does not create a science objective. |
| 7 | Space Cat Logic | Redesign | Make category rule explicit; avoid relying on visual oddness or hidden assumptions. |
| 8 | Jungle Patterns | Redesign | Scaffold pattern families and include extending/creating patterns, not only fixed completion. |
| 9 | Submarine Size Sort | Redesign narrowly | Relative-size discrimination only; compare objects in a shared frame and clarify labels. |
| 10 | Cupcake Match | Merge or differentiate with #6 | Same memory mechanic; keep separately only with a different objective/progression. |
| 11 | Opposites Hourglass | Redesign | Contextual vocabulary and coherent concept families; avoid treating all opposites as absolute. |
| 12 | Puppy Paw Path | Merge or differentiate with #26 | Both order numerals 1–5; one may focus on numeral order, the other needs a genuinely distinct objective. |
| 13 | Ice Cream Stack | Redesign or merge | Sequence copying overlaps colour activities; add progression and non-colour cues or consolidate. |
| 14 | Hatching Dino Egg | Replace or rebuild | Tapping a target number of times is not equivalent to counting quantities/cardinality. |
| 15 | Bunny Vet Clinic | Retain only after safety redesign | Care vocabulary and adult help, not child diagnosis, treatment or medicine decisions. |
| 16 | Meadow Xylophone | Retain as candidate, redesign support | Distinct auditory-sequence opportunity; add replay/scaffolding and deliberate progression. |
| 17 | Weather Dress-Up | Redesign | Contextual weather choices; avoid rigid clothing rules and cultural assumptions. |
| 18 | Shadow Safari | Replace or rebuild | Current silhouette treatment is not a robust light/shadow learning experience. |
| 19 | Farm Harvest Basket | Redesign shared sorting engine | Distinguish from #3/#28 through food classification or another explicit objective. |
| 20 | Firefly Night Jar | Merge or differentiate with #5 | Same counting mechanic; ecological framing and distinct numeracy value needed. |
| 21 | Traffic Light Bus | Replace or rebuild | Safety-critical content must teach adult-supervised road awareness accurately; green never means cross without checking. |
| 22 | Emotion Monsters | Redesign | Expand nuanced emotional vocabulary and context; feelings are not fixed emoji labels. |
| 23 | Number Bubbles | Retain narrowly or redesign | Current task is numeral-symbol recognition; add quantity connection only if redesigned. |
| 24 | Garden Bug Homes | Replace or rebuild | Correct species-specific food/shelter/habitat relationships; avoid false one-to-one habitat claims. |
| 25 | Color Mixing Lab | Replace or rebuild | Current quiz is not an experiment; model pigment mixing accurately and explain screen limitations. |
| 26 | Star Constellations | Merge or replace | Shares #12 sequence-tap mechanic; rebuild only if it teaches a real spatial/astronomy concept. |
| 27 | Alphabet Train | Retain provisionally, validate | Locale-specific sequence can be useful; validate complete alphabet order and age-specific literacy. |
| 28 | Recycling Heroes | Rebuild with local-rule guardrails | Recycling rules vary by municipality; alternatively teach material properties rather than disposal instructions. |
| 29 | Mirror Butterfly | Replace or rebuild | Matching repeated symbols does not demonstrate symmetry; create a true mirrored-half task. |
| 30 | Sleepy Owl Bedtime | Replace or rebuild | Current fixed associations are not a bedtime sequence; make routine flexible and family-inclusive. |
| 31 | Color & Shape Detective | Retain only as later compound task | Separate colour and shape prerequisites; systematically diagnose one-attribute errors. |
| 32 | Little Number Garden | Retain as strongest numeracy candidate, then validate | Quantity-to-numeral and later addition offer a stronger basis; verify progression and visual grouping. |
| 33 | Sound Detective | Redesign after native specialist review | Phoneme/letter correspondence differs by locale; cannot use generic translated prompts. |
| 34 | My Daily Routine | Keep as caregiver-supported companion or redesign | Screen sequencing must transfer to real routines; current routines need safety and family flexibility. |
| 35 | Feelings Garden | Replace or rebuild | Replace binary moral answer with multiple safe options: ask, offer help, get an adult, or give space. |
| 36 | Nature Explorer | Replace or rebuild | Use accurate, contextual ecological relationships and avoid exclusive animal-to-place mappings. |

## 3. Catalogue consolidation candidates

These clusters need explicit product decisions before new game specifications are written.

### A. Sorting family: #3, #19, #28
**Proposed architecture:** one reusable sorting interaction framework, but only separate game entries if their learning objectives differ:
- #3: classify clothing by an announced attribute (for example, item type, pattern or use), not just colour;
- #19: explore food categories or observable produce attributes, without food moralising;
- #28: teach material properties (paper/plastic/metal/organic) unless jurisdiction-specific disposal guidance is verified for each locale.

### B. Counting family: #5, #20, #14, #23, #32
Do not present all five as equivalent counting games.
- #5/#20 are candidates for one quantity-to-numeral game, unless one becomes a genuinely different objective.
- #14 needs a full redesign; taps are actions, not a visible set to count.
- #23 can remain numeral-symbol recognition if labelled honestly, or be redesigned to connect symbols and quantity.
- #32 is the strongest candidate for a scaffolded quantity-to-numeral progression; validate before treating it as the anchor.

### C. Memory family: #6, #10
Use one memory game with selectable themes, or make the second game practise a distinct strategy (for example, categorisation plus recall). Do not count theme swaps as two learning products.

### D. Sequence and pattern family: #8, #12, #13, #26, #27
Keep separate only when the child practises distinct thinking:
- repeating-unit prediction/creation (#8);
- numeral order (#12);
- auditory or visual sequence reproduction (#13/#16 as appropriate);
- alphabet order (#27, locale-specific);
- #26 only if rebuilt beyond tapping numerals 1–5.

### E. Attribute recognition: #2, #4, #9, #31
Build a clear progression from single-attribute recognition to comparison and then compound attributes. Avoid making colour the only clue. #31 should not duplicate the outcomes of #2 and #4.

### F. Prompt-and-match group: #11, #15, #17, #18, #22, #24
A shared UI component is fine; the learning objectives are not interchangeable. Each needs its own accurate scenario bank, distractor logic, feedback and review gate.

## 4. Recommended order of work

1. **Safety and misleading-claim corrections:** #15, #21, #24, #28, #30, #35, #36.
2. **High-value curriculum anchors:** #32, #16, #27, #8, #7, #11.
3. **Consolidation and duplication decisions:** sorting #3/#19/#28; counting #5/#20; memory #6/#10; sequence #12/#26; attribute tasks #2/#4/#31.
4. **Visual and interaction rebuilds:** #18, #25, #29, #14.
5. **Only then** create new game concepts to fill demonstrated curriculum gaps and map each approved concept to one age band.

This order puts child safety, factual accuracy and avoidable duplication ahead of catalogue growth.

## 5. Design specification gate

Before a game implementation starts, its one-page specification must contain:
1. Primary objective written as an observable child action.
2. Age-band hypothesis and prerequisite skills (not inferred from `minLevel`).
3. Learning progression and why each step is harder.
4. Item bank, correct answers, distractor rationale and accepted alternatives.
5. Feedback and recovery path after an error.
6. Audio, text, illustration and localization requirements.
7. Accessibility and sensory-load requirements.
8. Safety, emotional and cultural review where relevant.
9. Target session length and a natural stopping point; no speed timer.
10. Success evidence and formative-test questions for caregivers/educators.

## 6. What this document does not authorise

- It does not delete or disable any existing game.
- It does not approve any game for a specific age band.
- It does not authorise production art, paid-content packaging, subscription promises or Play Store publication.
- It does not claim that any learning outcome has been proven by child testing.
- It does not change code, Firebase, billing, production configuration or user data.

The next deliverable should be the first set of game design specifications, starting with the safety-critical rebuilds and the clearest curriculum anchors. Each specification should be reviewed before implementation.
