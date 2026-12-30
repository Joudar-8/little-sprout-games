# MontiSprout — Engine-Level Findings: First Review Batch

**Status:** Preliminary code inspection on branch `phase-content-roadmap-and-game-audit`. Findings are implementation observations, not child-testing results.  
**Reviewed files:** `src/engines.js`, `src/signatureEngines.js`, `src/games.js`, `src/gameCatalogMeta.js`.  
**Scope:** First review batch focused on repeated sorting/counting mechanics and signature games 31–36.

## 1. Confirmed implementation observations

### A. Three sorting games share one identical fixed-round mechanic
**Affected games:** #3 Magic Laundry Sort, #19 Farm Harvest Basket, #28 Recycling Heroes.  
**Evidence:** `src/engines.js` handles all three engine IDs in one conditional block. Each has exactly three fixed item/category pairs. The round selects `items[(round - 1) % items.length]`, while the shared game controller has three rounds. Therefore each game presents the same three examples in the same order on every session; only the item theme changes.

**Learning risk:** The child may learn three one-off associations rather than practise a generalisable sorting rule. Laundry is sorted by colour with one garment per colour; harvest maps one fruit/vegetable to one basket; recycling maps only paper, bottle and apple core. There is no varied set, explanation of the sorting criterion, or progression from one rule to another.

**Recommendation:** Do not keep these as three separate full games solely because the artwork differs. Redesign the common sorting engine to use a varied item bank and explicit sorting rule, then decide whether each theme adds a distinct objective. Recycling must avoid teaching universal disposal rules where local municipal rules differ. Laundry can progress from colour to item type, but the game should clearly announce the active rule. Harvest can progress from naming to classification (fruit/vegetable) and attributes, not just one fixed match.

### B. Counting games #5 and #20 are the same mechanic with a different theme
**Affected games:** #5 Soup Pot Counting and #20 Firefly Night Jar.  
**Evidence:** Both route through the same `soup-count || firefly-count` branch in `src/engines.js`. Both render a quantity of repeated emoji and ask the child to choose a numeral from 1–5. The theme changes the object and frame emoji; the count logic and response interaction are shared.

**Learning risk:** A second game tile may create catalogue duplication without a distinct numeracy outcome. Current round count varies from 2–5, and the task is numeral selection after viewing a static set. This does not by itself establish one-to-one counting or cardinality understanding.

**Recommendation:** Treat them as one mechanic with two visual themes unless one is redesigned to teach a different skill. A stronger progression could include touching/moving each object while counting, then choosing the numeral, then comparing two groups. Keep sessions short and do not add time pressure.

### C. Emotion and kindness game #35 presents a single approved response
**Affected game:** #35 Feelings Garden.  
**Evidence:** `src/signatureEngines.js` presents a friend who dropped blocks and looks sad or surprised. Of three options, “Share & help pick up” is hard-coded as the only correct answer; “Walk away” and “Take the blocks” are always wrong.

**Learning risk:** This reduces a nuanced social situation to one morally correct button. A child may have a good reason to ask an adult, check whether the friend wants help, or give space. It also risks implying that surprise always requires the same response.

**Recommendation:** Redesign around noticing, asking and offering choices: “Would you like help?”, “Shall I get an adult?”, “Would you like a moment?” Accept more than one safe, context-appropriate response. Avoid grading a child's empathy as a binary moral test. The learning goal should be recognising feelings and responding respectfully, not always choosing physical intervention.

### D. Sound Detective has a locale-specific phonics review gate
**Affected game:** #33 Sound Detective.  
**Evidence:** Level 2 asks which picture starts with a displayed letter and uses the selected locale's alphabet entries. The prompt and displayed letter are tied to the locale's alphabet data.

**Learning risk:** A grapheme's name and its sound are not interchangeable. Letter-to-sound correspondences vary by language, and the current prompt wording can be interpreted as letter-name recognition rather than phoneme awareness. The data must also ensure every distractor is distinct by initial phoneme, not only by letter key.

**Recommendation:** Require a native early-literacy specialist for every language before phonics release. Model the target phoneme and ensure the audio does not reveal the answer. Where a locale's alphabet data cannot support a validated phoneme task, keep the activity at listening/word recognition rather than claiming phonics.

### E. Nature Explorer uses simplified habitat pairings
**Affected game:** #36 Nature Explorer.  
**Evidence:** The current pairs map frog→pond, bee→flower & hive, fish→ocean and owl→forest.

**Learning risk:** These are understandable starter examples but can imply false exclusivity (fish do not all live in oceans; frogs and owls occupy diverse habitats; bees forage across habitats). The prompt “Where does X live?” is too broad for a single fixed answer.

**Recommendation:** Narrow the question to the depicted animal and context (“Where might this frog find water?”) or use carefully chosen species with accurate habitat data. Include multiple plausible habitats where appropriate and avoid presenting one habitat as universally correct.

## 2. Preliminary retain / redesign / merge direction

| Game IDs | Direction | Reason |
|---|---|---|
| 3, 19, 28 | Redesign shared engine; then decide merge vs distinct games | Fixed three-item matching, weak sorting generalisation |
| 5, 20 | Merge mechanic or differentiate learning objective | Same static count-to-numeral interaction |
| 35 | Redesign before pedagogical approval | Binary moral judgement of social response |
| 33 | Keep behind locale specialist review | Phonics validity is language-specific |
| 36 | Refine content and prompt specificity | Habitat generalisations |

No game has been deleted or altered in this pass. These are review recommendations based on code inspection only.

## 3. Next code-review batch

1. Inspect #1 Bubble Letter Pop, #23 Bubble Numbers and #27 Alphabet Train for repetition and language-specific assumptions.
2. Inspect #6 Dino Fossil Dig and #10 Cupcake Match for the actual memory mechanics and progression.
3. Inspect #14 Hatching Dino Egg and #32 Little Number Garden for distinct numeracy outcomes.
4. Review #30 Sleepy Owl Bedtime against #34 My Daily Routine to ensure bedtime content is not simply another sequence-order task.
5. Add automated engine tests for deterministic content variety, no duplicate round targets, and safe alternative responses after the redesigned objectives are agreed.

## 4. Decision boundary

Do not change game code solely to satisfy the recommendations above until the learning objectives and age bands are approved. First confirm the target age band and learning progression, then implement the redesign and test it. This report does not claim that any game has been validated with children or educators.
