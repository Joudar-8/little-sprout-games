# MontiSprout — Game #34 My Daily Routine: Audit, Disposition and Transfer Design v1

**Status:** Design decision proposal; not an implementation approval.  
**Reviewed branch:** `phase-content-roadmap-and-game-audit`  
**Scope:** Current signature game #34 and the nine detailed daily-life activity pilots in packs v1–v3.

## 1. Executive decision

**Do not retain #34 in its current form as a standalone catalogue game.** Its current mechanic is a three-card sequence quiz drawn from three fixed routines: handwashing, toothbrushing and packing a day bag. Two of those routines are already explicit real-world activity pilots, and the third is substantially represented by the morning-sequence activity.

Recommended disposition:

1. Preserve the useful three-step sequencing interaction as a reusable *in-app preparation pattern*, not as a separate learning outcome or a reason to keep a duplicate game.
2. Link it to the relevant caregiver-led activities only where it genuinely helps a child anticipate the steps.
3. Remove #34 from the approved game count pending a new, distinct practical-learning objective. Do not invent a replacement merely to keep the catalogue count.
4. If a replacement cannot demonstrate a distinct objective, transfer, age fit and locale-safe content, leave the slot vacant until a strong design exists.

This is a content-design recommendation only. No game, metadata, runtime code or catalogue entry has been changed by this document.

## 2. What the current game actually does

The current `my-daily-routine` signature engine:

- randomly selects one of three fixed routines;
- presents exactly three labelled picture cards;
- shuffles the cards;
- asks the child to tap them in the hard-coded order 1, 2, 3;
- gives negative feedback for any other order;
- completes the round when all three cards have been tapped correctly;
- uses the same three-round game shell as other engines.

The three data sets are:

| Routine | Current steps | Main concern |
|---|---|---|
| Handwashing | Wet hands → use soap → rinse and dry | Direct duplication of Activity 2, “Wash-and-Dry Hands” |
| Toothbrushing | Put toothpaste → brush gently → rinse mouth | Incomplete and potentially misleading as a complete hygiene routine; adult guidance and age-appropriate brushing supervision are not represented |
| Day-bag packing | Pack book → pack water → zip school bag | Direct overlap with Activity 3, “Pack a Small Day Bag”; the order is not universally fixed |

The current game therefore measures recall of three memorised sequences. It does not currently teach broad independence, planning, flexible thinking or the ability to manage a daily routine.

### Important accuracy issue

The interface implies one universal correct order. Real routines depend on context, family practice, available materials and adult instructions. For example, packing a bag can involve checking the destination and weather first; the exact order of putting items in a bag is usually not a meaningful learning objective. Toothbrushing is also not adequately represented by a three-step quiz.

## 3. Comparison with the daily-life activity pilots

| Real-world activity | Age band | Relationship to current #34 | Decision |
|---|---:|---|---|
| Put the Toys to Bed | 3–4 | Shared idea of putting familiar things in an agreed place, but not one of the game's three sequences | Keep as caregiver-led activity; do not add another toy-cleanup screen game |
| Wash-and-Dry Hands | 4–5 | Direct match to one of the three game routines | Use a short optional sequence preview only; the real activity remains the learning experience |
| Pack a Small Day Bag | 5–6 | Direct match to one of the three game routines | Use a short optional planning preview only; caregiver makes final decisions |
| Sock Pair Picnic | 3–4 | No direct overlap | Keep distinct |
| Snack-Time Helper | 3–4 | No direct overlap | Keep distinct |
| Ready for Outdoor Play | 4–5 | Related to preparation, but its objective is context-aware clothing choice | Keep distinct; do not turn it into another fixed sequence quiz |
| Water the Right Plant | 4–5 | No direct overlap | Keep distinct |
| Plan a Morning Sequence | 5–6 | Broad overlap with the game's routine-sequencing promise; more flexible and context-sensitive | Keep the real-world activity; it is the stronger transfer experience |
| Make a Family Shopping List | 5–6 | Shares planning language, but has a distinct list-making and communication objective | Keep distinct |

The activity portfolio is stronger when the caregiver and child perform the task together. The app should not claim that a child has learned to wash hands, brush teeth, pack a bag or manage a morning simply because they tapped three cards in order.

## 4. Recommended relationship between screen and real life

The screen component should be optional, short and clearly labelled as preparation. It must not be recorded as proof that the real-world activity was completed.

### Activity 2 — Wash-and-Dry Hands

A possible preview may show the main handwashing stages in a calm, simple sequence. It should:
- use the same locally reviewed steps as the caregiver activity;
- avoid implying that a quick tap sequence replaces washing with water and soap;
- avoid timing, streaks, hygiene scores or claims that the child is now independently hygienic;
- leave supervision and practical instruction to the caregiver.

### Activity 3 — Pack a Small Day Bag

A possible preview may ask the child to consider the outing and choose from a small set of adult-approved items. It should:
- start with the destination or purpose, rather than assuming a fixed packing order;
- allow more than one reasonable choice where context supports it;
- exclude medicines, sharp objects, lighters, batteries, heavy objects and other adult-only items;
- state that the caregiver checks the final bag.

### Activity 6 — Plan a Morning Sequence

The real-world activity already does the important work: choosing relevant steps, arranging them, explaining one choice and adapting the plan when circumstances change. A separate #34 game that merely asks for another three-step sequence adds little value. If an in-app visual aid is used, it should be part of the activity flow, not counted as a separate game.

## 5. Why a simple rewrite is not enough

Changing the theme, replacing emojis or adding more fixed three-card sequences would not solve the underlying duplication. A stronger standalone game needs a different, measurable learning objective—not just more routine examples.

The following are not sufficient replacement objectives on their own:

- “Learn daily routines” — too broad to assess.
- “Become independent” — not measurable and risks overstating what a short game can teach.
- “Remember the correct order” — duplicates existing activities and treats flexible routines as universal.
- “Get ready faster” — introduces unnecessary time pressure.
- “Complete tasks without help” — inappropriate as a general expectation for young children.

## 6. Gate for any future replacement

Before a new game occupies #34, its one-page specification must define:

1. **One observable learning objective** that is not already covered by the current games or daily-life activities.
2. **Provisional age rationale** based on developmental expectations, not `minLevel` metadata alone.
3. **A meaningful child decision** rather than a fixed three-item recall quiz.
4. **Transfer evidence** describing what a caregiver could observe away from the screen, without treating app performance as proof of mastery.
5. **Multiple valid paths** where real life permits them, with explanations rather than arbitrary right/wrong feedback.
6. **Safety boundaries** and explicit adult-only responsibilities.
7. **Accessibility** for emerging readers, motor differences, sensory needs and children who communicate by pointing or choosing.
8. **Locale review** for household vocabulary, routines, family diversity and any hygiene or safety guidance.
9. **Assessment design** that distinguishes understanding from guessing, repeated tapping or memorising a single answer.
10. **A distinct catalogue role** demonstrated against the existing 36-game audit and all nine activity pilots.

If these conditions cannot be met, the correct decision is to leave #34 retired rather than pad the catalogue.

## 7. Implementation boundary and acceptance criteria

No implementation should begin until the product owner approves a new, distinct game objective or approves removing #34 as a standalone game.

If the sequencing interaction is reused inside activity preparation, acceptance criteria should include:

- it is optional and does not block the real-world activity;
- it is not counted as a separate completed daily-life activity;
- it does not award independence, hygiene or compliance scores;
- instructions and alternatives are reviewed by an early-childhood educator and relevant safety reviewer;
- no universal household routine is asserted where valid family practice differs;
- the caregiver remains responsible for safety and final decisions;
- screen completion is never described as completion of the real-world task.

## 8. Final disposition

**Proposed status: MERGE THE USEFUL PREPARATION PATTERN INTO THE ACTIVITY EXPERIENCE; RETIRE THE CURRENT STANDALONE #34; HOLD THE CATALOGUE SLOT OPEN.**

This protects the quality of the 45-game target. A vacant slot is preferable to a duplicate game that inflates the catalogue without adding a distinct learning benefit.

**Review limitation:** This is a repository-level design audit, not an educator approval, native-language review, caregiver validation, child study or release sign-off.
