# Engine-Level Findings — Second Batch (Evidence-Based)

**Status:** Internal product/engineering review. These findings are not educator approval, child-testing results, or a release decision. No game code is changed by this document.

**Scope inspected:** `src/engines.js`, `src/signatureEngines.js`, and the game metadata/catalogue definitions on `phase-content-roadmap-and-game-audit`.

## Decision framework

For each item, separate:
- what the current code demonstrably does;
- what learning outcome that mechanic can reasonably support;
- what it does not yet demonstrate;
- whether to retain, redesign, merge, or replace.

The catalogue target remains **15 games per age band** (3–4, 4–5, 5–6), but the current `minLevel` metadata is an unlock threshold, not sufficient evidence that a game is correctly designed for one exact age band. Do not count a game toward a band until its age-specific objectives, difficulty progression, accessibility, localization, and formative testing are validated.

## Findings

### #1 Bubble Letter Pop — redesign required; retain only if the literacy objective is clarified

**Observed implementation**
- Selects one alphabet item from the localized alphabet pool.
- Displays two copies of the target letter and four distractor letters.
- The child must pop both copies of the same glyph.
- Three rounds are played; the prompt includes a letter and starter word.

**Assessment**
- This is primarily visual letter-form recognition and target selection.
- The starter word is shown as an emoji/prompt cue, but the child is not asked to identify its initial phoneme, match a spoken sound, or connect a sound to a grapheme.
- Two identical targets add repetition, not a second distinct literacy skill.
- Alphabet content and phoneme correspondence vary by language; a single generic mechanic cannot be assumed valid across locales.

**Recommendation**
- Keep only if the intended objective is explicitly early visual letter recognition.
- Otherwise redesign around a native-language-reviewed sound-to-letter or letter-to-picture task, with carefully chosen phonemic distractors and audio that does not reveal the answer.
- Do not use the same alphabet item bank blindly across languages. Require locale-specific literacy review.

### #23 Bubble Numbers — revise objective or redesign

**Observed implementation**
- Chooses a numeral from 1–9, shows it twice among four distractors, and asks the child to pop both matching numerals.
- The prompt includes the numeral and its localized number word.

**Assessment**
- Demonstrates numeral-symbol matching, not cardinality or one-to-one counting.
- Repeating the same numeral twice does not add quantity understanding.
- The mechanic is structurally very close to #1 Bubble Letter Pop.

**Recommendation**
- If retained, label the objective narrowly as numeral recognition and create a meaningful progression in numeral discrimination.
- If the intended objective is number sense, replace the duplicate-glyph task with varied representations: small sets of objects, stable one-to-one counting, numeral-to-quantity matching, and appropriate number ranges.
- Consider merging the bubble interaction with another letter/number recognition activity only if the resulting learning objectives remain distinct and measurable.

### #27 Alphabet Train — language-specific review and stronger progression required

**Observed implementation**
- Uses localized `content.trainSeqs` data to render a sequence with a missing final tile and multiple-choice answers.
- The shared engine also handles Jungle Patterns, but the train sequence content is separate.

**Assessment**
- This can support sequence completion and letter-order recognition.
- The implementation alone does not establish that each sequence is developmentally appropriate, that distractors diagnose a misconception, or that all supported alphabets have valid sequences.
- Alphabet order, letter inventories, diacritics, and early-literacy sequencing differ across languages. A single generic expectation is unsafe.

**Recommendation**
- Retain provisionally as a sequence-completion mechanic, pending a locale-by-locale content audit.
- Define a progression by age band: short familiar sequences first; longer sequences and missing-position variation only when appropriate.
- Validate every `trainSeqs` entry for every supported locale, including distractor validity and script conventions.
- Add tests for empty, incomplete, duplicate, and malformed sequence data.

### #6 Dino Fossil Dig and #10 Cupcake Match — merge the mechanic or differentiate the learning outcome

**Observed implementation**
- Both use the same six-card memory-pair implementation: three emoji pairs, shuffled, with two-card matching.
- The only material differences in this code path are the icon set and card-cover emoji.

**Assessment**
- The current implementation is a basic visual working-memory/matching task.
- Different themes do not create different learning objectives.
- No difficulty progression is evident in the inspected mechanic: pair count remains three for both.

**Recommendation**
- Do not count these as two meaningfully distinct games solely because the artwork differs.
- Either consolidate into one polished memory game with configurable content and an intentional difficulty progression, or redesign one around a different measurable skill (for example, fossil classification or a concept-matching task).
- If both remain, require different objectives, feedback, and progression—not only different emoji.

### #14 Hatching Dino Egg — redesign the learning loop

**Observed implementation**
- Sets a tap target based on the round (three, four, then five taps).
- Displays the corresponding number of dots; each tap fills one dot and speaks the running count.
- The egg changes into a hatchling when the target is reached.

**Assessment**
- Provides a visual one-tap/one-dot correspondence and a motivating completion reveal.
- Because the number is given in the prompt and the child simply taps until the dots are filled, this is closer to following a counting instruction than independently counting a set or matching a quantity to a numeral.
- The interaction risks becoming repetitive tapping without meaningful variation.

**Recommendation**
- Retain the hatch/reveal theme only if the activity is redesigned to require a real number-sense decision: count a varied set, choose or build the matching quantity, and receive feedback that reinforces one-to-one correspondence.
- Vary item layout and object sets while keeping the count unambiguous.
- Do not add speed pressure or require repeated tapping as a substitute for learning.

### #32 Little Number Garden — promising base, but needs stronger number-sense design and level validation

**Observed implementation**
- At levels 1 and 2, shows a repeated seed count and asks the child to choose the matching numeral.
- At level 3, generates two groups of seeds and asks for their sum, with nearby numerical distractors.

**Assessment**
- This is more directly connected to quantity than #23 because the child sees a set of objects.
- However, repeated emoji display can become difficult to count when the set grows; the code does not establish varied arrangements or explicit one-to-one interaction.
- The level-3 branch introduces addition, but the metadata and implementation do not by themselves prove that this is appropriate for the intended age band or that the child has the prerequisite understanding.
- The number-word label is a useful support, but should not obscure whether the task is quantity recognition or addition.

**Recommendation**
- Retain as a candidate for redesign rather than approving as-is.
- Build a deliberate progression: subitizing small groups where appropriate, counting varied layouts, matching quantity to numeral, composing/decomposing small numbers, and only then age-appropriate addition.
- Include accessible layouts, non-emoji visual assets, and checks for numeral/word availability in every locale.
- Ensure generated answer choices remain unique and valid for the locale's number range.

### #30 Sleepy Owl Bedtime — too shallow as currently implemented

**Observed implementation**
- Presents three fixed prompt/answer rounds: a light-related cue matched to the moon, an owl matched to a bed, and a sheep matched to sleep.
- Each round is a three-choice recognition question.

**Assessment**
- The theme suggests a bedtime routine, but the mechanic is mainly three simple picture associations.
- The associations are not a meaningful sequence of bedtime actions and do not teach a practical routine.
- The second and third prompts are weakly connected to a child's actual bedtime choices; the fixed distractors and answers make replay predictable.

**Recommendation**
- Redesign as a calm, age-appropriate bedtime sequence with meaningful steps (for example, finish play, prepare for bed, brush teeth, choose a story, settle down), while acknowledging that family routines differ.
- Use flexible sequencing where more than one order can be reasonable, and avoid presenting one household's routine as universal.
- Keep the bedtime experience gentle, non-competitive, with no timer, streak pressure, or autoplay.
- If the goal is only visual association, rename and classify it honestly rather than presenting it as routine learning.

### #34 My Daily Routine — useful theme, insufficiently differentiated and oversimplified

**Observed implementation**
- Randomly chooses one of three fixed three-step sequences: handwashing, toothbrushing, or packing a bag.
- The child selects the cards in the programmed order.
- Completion is rewarded after the three steps.

**Assessment**
- The theme is practical and can connect screen learning to daily life.
- Three fixed cards and one fixed order do not cover the real variation in routines, context, or caregiver guidance.
- Toothbrushing steps are simplified and may imply a complete routine without adult support; packing a bag depends on the child's actual destination and caregiver-selected contents.
- The mechanic is still only screen sequencing; it does not ensure transfer to real-life practice.

**Recommendation**
- Retain the practical theme, but redesign it as a bridge to an optional caregiver-supported real-world activity.
- Use scenario-specific sequences, clear adult/caregiver roles, and safe boundaries. Do not make children responsible for medicines, sharp objects, hot water, or other adult-only items.
- Avoid grading household performance. Acknowledge that routines differ by family and culture.
- Link the in-app activity to the daily-life activity catalogue, rather than counting a simple sequence as a complete real-life learning experience.

## Cross-game conclusions

1. **Theme duplication is not meaningful catalogue diversity.** #6/#10 are the clearest example; #1/#23 also share a duplicate-target bubble mechanic.
2. **Recognition is not automatically understanding.** Numeral matching is not cardinality; tapping is not independent counting; picture association is not a routine.
3. **Locale validation is part of the learning design.** Alphabet and phoneme activities need native-language literacy review, not only translated labels.
4. **Practical-life games need transfer beyond the screen.** #30 and #34 should not substitute for the dedicated daily-life activity category.
5. **Age allocation remains unverified.** Existing minimum-level metadata cannot be treated as a final 3–4 / 4–5 / 5–6 curriculum map.

## Proposed disposition summary

| Game(s) | Provisional disposition | Main reason |
|---|---|---|
| #1 Bubble Letter Pop | Redesign or narrow objective | Visual duplication; weak sound/letter learning |
| #23 Bubble Numbers | Redesign or narrow objective | Numeral recognition only; no quantity link |
| #27 Alphabet Train | Retain provisionally; validate per locale | Sequence mechanic needs age and alphabet review |
| #6 Dino Fossil Dig / #10 Cupcake Match | Merge or differentiate | Same three-pair memory mechanic |
| #14 Hatching Dino Egg | Redesign | Tapping loop is not sufficient number-sense evidence |
| #32 Little Number Garden | Retain as redesign candidate | Stronger quantity basis, but progression and level fit need validation |
| #30 Sleepy Owl Bedtime | Major redesign or replace | Picture association is not bedtime-routine learning |
| #34 My Daily Routine | Redesign and connect to real activity | Screen sequencing needs caregiver-supported transfer |

**No deletion or code change is authorized by this audit alone.** Product decisions should be made after objective mapping, educator review, native-language review, and caregiver/child formative sessions. Weak items may be replaced outright to protect the quality of the 15-game target per age band.
