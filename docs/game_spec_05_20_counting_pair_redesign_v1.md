# Games 5 and 20 — Counting Pair Redesign Specification v1

**Status:** Curriculum/design proposal; not approved for implementation or release.  
**Current engines:** `soup-count` (#5 Soup Pot Counting) and `firefly-count` (#20 Firefly Night Jar), both in `src/engines.js`.  
**Decision:** Share accessible counting foundations but give the two games distinct mathematical objectives. If the distinction cannot be demonstrated in child testing, merge them and free one catalogue slot for a genuinely different numeracy experience.

## 1. Evidence from the current implementation

Both games currently use the same engine branch:
- a random quantity is calculated as `round + 1 + random(0 or 1)`, then clamped to 1–5;
- the engine renders that many repeated emoji;
- the child selects a numeral from 1 to 5;
- the prompt and answer flow are otherwise identical, with theme-specific item/container imagery.

The current implementation does not require the child to touch or move each object while counting, does not verify one-to-one correspondence, and does not ask the child to compare quantities or explain how they know. Replacing soup ingredients with fireflies changes the theme, not the learning objective. Random quantities also make it difficult to guarantee a deliberate progression or balanced exposure to each number.

## 2. Shared design foundations

Both games should:
- use small, deliberately authored quantity sets and a documented progression;
- present objects with sufficient spacing and no accidental overlap;
- support spoken prompts, replay and accessible labels;
- avoid relying on colour or visual brightness as the only cue;
- accept different counting strategies and provide gentle scaffolding;
- avoid countdowns, speed scores, penalties, streaks and forced resets;
- use original/licensed illustrations rather than emoji as production assets;
- be reviewed for numeracy vocabulary and numeral forms in each supported locale.

Do not mistake recognition of a numeral glyph for understanding quantity.

## 3. Game 5 — Soup Pot Counting

**Provisional age band:** Little Sprout (3–4), subject to educator and child review.  
**Primary objective:** Develop one-to-one counting for small sets and connect the final count word to “how many” (cardinality).

### Proposed experience

1. Show a small set of distinct, well-spaced ingredients beside the pot.
2. Invite the child to count each ingredient, with a clear visual response as each item is touched, tapped or selected.
3. After all items have been counted, ask “How many are there altogether?”
4. Present a small numeral choice set appropriate to the level.
5. Offer an optional “count together” scaffold that highlights one item at a time.
6. Vary positions and object types without changing the intended quantity.

### Progression

- Entry: quantities 1–3, stable layouts, adult/caregiver narration optional.
- Developing: quantities 1–4, varied but non-overlapping layouts.
- Extension: quantities 1–5, mixed ingredient pictures and a second representation (for example, five objects alongside five dots).

The game should not jump to five simply because a random number generator selected it. Level and age progression must be explicit.

### Feedback

Use language such as “You counted one, two, three. There are three ingredients.” If the child loses track, offer to count together. Do not mark an interrupted count as failure.

## 4. Game 20 — Firefly Night Jar

**Provisional age band:** Curious Explorer (4–5), subject to educator and child review.  
**Primary objective:** Compare small quantities and begin recognising familiar small groups without counting every item, while keeping counting available as a valid strategy.

### Proposed experience

1. Present two clear groups of fireflies, with quantities chosen from a carefully controlled range.
2. Ask “Which group has more?” or “Do these groups have the same number?”
3. In later levels, briefly show a small group and ask the child to choose the matching quantity representation.
4. Invite the child to explain or demonstrate by counting if they prefer.
5. Vary arrangement so the child does not learn only a fixed spatial pattern.

This game must not simply repeat #5 with a different picture. Its main task is comparison/equivalence and flexible quantity recognition, not repeated numeral selection after counting a single set.

### Progression

- Entry: compare 1–3 with clearly separated groups.
- Developing: compare 1–5, including equal sets with different spatial arrangements.
- Extension: match a small group to a dot pattern or numeral and explain “same”, “more” or “fewer”.

Avoid subitizing claims unless the task and child evidence actually support rapid quantity recognition; counting remains an acceptable route.

### Feedback

Explain the relationship: “This side has one more firefly” or “Both groups have three.” If incorrect, encourage the child to count each group together.

## 5. Distinction and catalogue decision

| Dimension | #5 Soup Pot Counting | #20 Firefly Night Jar |
|---|---|---|
| Core outcome | One-to-one counting and cardinality | Compare, match and recognise small quantities |
| Main action | Count each object once | Compare two groups or match a representation |
| Provisional age band | 3–4 | 4–5 |
| Key evidence | Child coordinates one count word per object and identifies total | Child identifies more/fewer/same and can justify by counting or recognition |

If implementation constraints force both games to use the same “count one set, pick numeral” mechanic, **do not retain both**. Merge into one stronger game with a deliberate progression and replace the second slot with a different numeracy objective (for example, composing/decomposing small quantities or spatial patterning) only after a separate specification is approved.

## 6. Localization and accessibility

Review en-US, en-GB, fr-FR, sk-SK, cs-CZ, de-DE, hu-HU and Arabic. Native early-numeracy reviewers must check:
- number words and grammatical forms;
- numeral glyphs and directionality, including Arabic layout;
- spoken counting pace and pronunciation;
- whether the selected objects and imagery are familiar and culturally appropriate.

Ensure touch targets are large, audio can be replayed, visual focus is clear and no task depends solely on hearing or colour. Provide a non-tap alternative for children with motor differences.

## 7. Acceptance gates before implementation

1. Early-years numeracy educator approves distinct objectives and age bands.
2. Every level has an explicit quantity progression and balanced content coverage.
3. Automated tests validate item count, unique object identity, one-to-one interaction state, correct totals, comparison logic and localized labels.
4. Formative sessions verify children count objects rather than guess from layout or memorise positions.
5. Accessibility and native-language reviews pass.
6. Child testing confirms the two games feel educationally distinct; otherwise merge and replace one.
7. Session length remains within the age-appropriate target and has a clear stopping point.

## 8. Explicit non-goals

Neither game is a timed arithmetic test, a test of intelligence, or a measure of a child's developmental status. Do not infer a child's ability from a few game responses.
