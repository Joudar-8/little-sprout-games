# MontiSprout — Game Design Specification: The Gentle Shadow Garden v1

**Status:** Detailed concept specification for critique and low-fidelity prototyping. Not educator-approved, child-tested, illustrated, implemented or release-ready.  
**Age hypothesis:** Little Sprout (3–4), pending early-childhood educator review.  
**Potential catalogue relationship:** Rebuild candidate for current #18 Shadow Safari. This document does not disable or replace the current game in code.

## 1. Product decision and learning gap

The current Shadow Safari uses an emoji brightness filter to imitate a silhouette and primarily asks children to match an object to a darkened copy. That is not a robust experience of how shadows form or change.

This concept tests a different and more meaningful experience: the child observes a familiar opaque object between a fixed light source and a fixed screen, then predicts how moving the object along a marked path changes the shadow's size.

**Why this game should exist:** it gives the child an opportunity to observe a visible cause-and-effect relationship, make a prediction, and compare the result. It should not be counted as a general science game or a complete lesson on optics.

## 2. Primary learning objective

After a short demonstration, the child can predict which of two shadow outlines will be larger when the same object is moved closer to a fixed light source, with the screen remaining fixed.

### Observable evidence
- The child selects the larger or smaller shadow that corresponds to one of two object positions.
- After feedback, the child can try a new object/position pair and apply the relationship again.

### What the game does not claim to teach
- The full physics of light, optics or ray diagrams.
- All real-world shadow behaviour under multiple light sources or outdoor conditions.
- Measurement, fractions, units or formal distance concepts.
- That every light source behaves identically; the activity depicts one fixed lamp-like source and one fixed screen. The three-state prototype uses authored qualitative shadow sizes, not a physical optics simulation.

## 3. Developmental rationale and prerequisites

The 3–4 age hypothesis is based on a concrete visual comparison with a small number of choices. The child does not need to read, count, understand technical terms or manipulate a complex tool.

Prerequisites to verify:
- Can attend briefly to a simple demonstration.
- Can visually compare two clearly different sizes.
- Can tap one of two large targets or use an equivalent accessible interaction.

Do not infer suitability from the existing game's unlock level. An educator must review the cognitive, visual and motor demands before the age band is approved.

## 4. Scientific model and interaction rules

### Fixed scene
- One fixed lamp on the left.
- One fixed vertical screen/wall on the right.
- One opaque object placed on a straight track between them.
- One simple, consistent light source; no extra ambient light or second lamp in the simulation.
- The object moves only along the line between lamp and screen. The lamp and screen never move.

### Relationship represented
For the simplified scene, moving the same object closer to the lamp makes its projected shadow on the fixed screen larger. Moving it closer to the screen makes the shadow smaller.

The model must calculate or author shadow scale consistently from object position. Do not select a random shadow size or independently animate a shadow that contradicts object position.

### Simplification guardrails
- Use a single clear object with a simple silhouette and a clear screen plane.
- Avoid transparent, reflective or irregular objects in the first prototype.
- Do not use a sun outdoors, moving clouds or multiple lights in the first prototype.
- Do not use colour as the only clue; show object position, shadow outline and relative size.
- Have a science educator or appropriately qualified reviewer verify the simulation and wording.

## 5. Core child experience

### Child-facing framing
A friendly firefly gardener is curious about the shadow of a flower pot. The child helps discover what happens when the pot moves along a little garden path.

Avoid asking the child to read “light source”, “projection”, “distance” or “opaque”. Use simple narrated or illustrated language such as: “Let's move the pot. What happens to its shadow?”

### Core loop
1. **Notice:** Show the lamp, pot, track and screen. The pot starts at a middle position.
2. **Demonstrate:** Move the pot once toward the lamp. The shadow grows visibly. Move it back toward the screen. The shadow becomes smaller.
3. **Predict:** Place the pot at one of two marked positions and show two possible shadow outlines.
4. **Choose:** The child taps the outline they think will match.
5. **Reveal:** Animate the pot moving to the selected position and show the actual shadow on the screen.
6. **Reflect:** Use a short neutral prompt: “Look, this shadow is bigger.” Do not require a spoken response.
7. **Continue or stop:** Offer one optional new round or a clear finish.

## 6. Proposed progression

Keep the first experience to three short rounds, with a clear finish and optional replay. The target session is approximately 4–6 minutes, but the game must not pad time to reach that range.

| Round | Object and task | Support | Intended step |
|---|---|---|---|
| 1 | Large simple flower pot; predict larger shadow when closer to lamp | Full demonstration immediately before choice; two strongly different outcomes | Notice the relationship |
| 2 | Same pot; predict smaller shadow when closer to screen | Short replay available; two clear outcomes | Apply the relationship in reverse |
| 3 | Familiar watering can with simple silhouette; choose shadow for a marked position | No automatic replay before first attempt; replay remains available | Transfer to a new object |

Do not add more rounds until formative review shows that the relationship is understood and the session remains comfortable. Variation must not change multiple variables at once.

## 7. Feedback and recovery

### Before an answer
- Give the child time to observe.
- Do not animate the correct answer or highlight the correct outline prematurely.
- Keep the two choices visually distinct in size but similar in visual weight and prominence.

### If the child chooses correctly
- Calmly reveal the object moving and its shadow changing.
- Say what happened, not that the child is clever or better than others.
- Example: “Yes. Near the lamp, the shadow grew.”

### If the child chooses differently
- No red cross, buzzer, lost life, score penalty or shame.
- Say: “Let's look together.”
- Replay the movement slowly and show both positions.
- Invite another attempt; allow the child to finish or leave without penalty.

### Repeated difficulty
- Reduce the contrast between neither choice nor the instruction; instead increase the difference between the two shadow sizes.
- Replay the demonstration with the same object.
- Keep the child in control of replay; do not loop automatically.

## 8. Visual direction

### Scene and mood
A quiet early-evening garden workshop: a warm lantern, a simple garden bench/screen and a friendly firefly guide. The scene should feel curious and safe, never dark or spooky.

### Composition
- The light, object track and screen must read clearly from left to right in left-to-right locales.
- For right-to-left locales, mirror the scene only if the physical explanation remains intuitive; do not mirror the sequence or controls automatically without review.
- Keep the learning scene central and large.
- The two answer outlines sit below the scene in separate, generously spaced cards.
- Remove decorative flowers, stars and particles during prediction and answer selection.

### Candidate palette roles
Use the candidate shared palette from `new_first_game_design_foundation_v1.md` as a starting point:
- Paper/soft dusk background for calm scene framing.
- Ink for clear outlines and instructional text.
- Meadow and Leaf for garden environment accents.
- Sun for the warm lamp glow, with no small white text placed on it.
- Sky or Lavender only as restrained secondary accents.

Do not assign semantic correctness to a colour. The shadow itself should use a dark neutral silhouette with a visible boundary against a light screen.

### Character direction
The firefly guide is a small, friendly supporting character, not the teacher who gives away answers. Keep its silhouette, wing count, face and proportions consistent across all screens. It should not flash or pulse rapidly.

### Asset list for a later visual prototype
1. Firefly guide: neutral, curious and encouraging poses.
2. Fixed lantern/light source with clear emission direction.
3. Flower pot silhouette, front/side view as required.
4. Watering can silhouette, matching visual weight to flower pot.
5. Fixed projection screen/wall and ground/track.
6. Three shadow states per object: small, medium and large, or a deterministic scalable vector shadow.
7. Position markers for near-lamp and near-screen.
8. Two answer cards and replay/continue controls.
9. Optional narration and two restrained sound cues.

These are asset requirements, not existing repository assets. No images have been commissioned or generated by this specification.

## 9. Interaction, accessibility and sensory requirements

- Minimum touch target should meet the app's documented mobile accessibility standard; use generous spacing to prevent accidental taps.
- No drag requirement in the first prototype; use two marked positions and a tap-to-select flow to reduce motor demands.
- A later optional drag interaction must have a tap alternative.
- Do not rely on colour; use silhouette size, position and clear shape boundaries.
- Keep narration optional; all essential information is visible through the demonstration.
- Avoid rapid movement, flashing, screen shake, confetti and continuous particle animation.
- Respect reduced-motion preferences; use a simple crossfade or static before/after comparison.
- Maintain strong contrast between screen, object and shadow; test in grayscale.
- Provide accessible labels for controls and meaningful descriptions for informative graphics.
- Avoid time pressure and auto-advancing rounds.

## 10. Localization and language

The game is conceptually locale-neutral, but instructions and narration require native review.

Review for:
- Simple, concrete verbs for “move”, “near”, “far”, “bigger” and “smaller”.
- Whether “near the lamp” and “near the screen” are natural and understandable for the age band.
- Arabic right-to-left layout, scene orientation and narration; preserve physical cause-and-effect when adapting the composition.
- Slovak, Czech, German, Hungarian, French and both English variants as applicable.
- No text embedded in art; all text must be localizable.
- No phonics claim is made by this game.

Do not mark any locale complete based only on string translation.

## 11. Caregiver and educator support

A short parent/educator note may say:
- “This game explores how a shadow can look larger or smaller when an object moves between a light and a screen.”
- “Try noticing shadows together in everyday settings, without shining bright lights into anyone's eyes.”

Do not instruct families to use candles, hot lamps, lasers, electrical equipment or unsafe setups. Do not require a real-world activity to complete the game.

## 12. Privacy and analytics

Collect no child speech, camera, image, precise location or personal feeling data. Do not create a child-level performance profile from this single activity.

If product analytics are used, keep them minimal and parent/service-level where possible:
- game started/completed counts;
- aggregate round completion and technical error rates;
- no stored audio or free-text child responses;
- documented retention and consent basis after privacy review.

Do not treat answer accuracy or completion as proof of durable learning.

## 13. Formative review plan

### Educator review questions
1. Is the objective suitable for the proposed 3–4 age band?
2. Is the simplified light/object/screen model accurate enough for this limited claim?
3. Is the demonstration sufficient before asking for prediction?
4. Are the object silhouettes and shadow differences visually clear?
5. Does the game distinguish observing a change from memorising a static pair?
6. Is the language natural and age-appropriate in each locale?

### Caregiver/child observation prompts
- What does the child look at first?
- Can the child explain or show what changed after the demonstration?
- Does the child understand which way the object moved?
- Does the child use the demonstration on the new object?
- Does the child recover comfortably after an incorrect choice?
- Does the child remain engaged without speed, score or repeated rewards?

Sessions must be voluntary, appropriately consented, privacy-minimising and conducted with child welfare safeguards. No child testing has occurred as part of this document.

## 14. Acceptance criteria before implementation approval

The design is not ready for production implementation until:
- [ ] Early-childhood educator approves or revises the age hypothesis and objective.
- [ ] Science reviewer validates the simplified scene and all shadow states.
- [ ] The concept is confirmed distinct from existing matching, shape and nature games.
- [ ] Low-fidelity prototype shows the child can observe the demonstration and make a meaningful prediction.
- [ ] Error recovery is gentle and does not reveal the answer before the child attempts.
- [ ] No task depends on reading, colour discrimination or audio.
- [ ] Arabic RTL and all required locale layouts are reviewed.
- [ ] Motion, contrast, touch targets and reduced-motion behaviour are checked.
- [ ] Asset rights and final asset inventory are documented.
- [ ] Automated tests cover scene state, object position, deterministic shadow scale, answer validation, replay and exit.
- [ ] Supported Android devices are tested after implementation.
- [ ] Formative observations and resulting revisions are documented.

## 15. Implementation boundary

This document authorizes design critique and low-fidelity prototyping only. It does not authorize:
- changing or deleting current game #18;
- changing global design tokens or app-wide UI;
- generating a production asset batch;
- claiming educator approval or learning efficacy;
- merging to `master`, production Firebase changes, billing activation or Play Store publication.

**Next gate:** create a screen-by-screen low-fidelity storyboard and verify the deterministic shadow model. Review the storyboard before writing game runtime code.


## 10. Three-state qualitative prototype decision

A separate Arabic prototype, `docs/prototypes/gentle-shadow-garden-ar-three-state-v1.html`, now explores the Option A approach from the geometry review. It replaces continuous position adjustment with three named states: near the lantern, middle, and near the screen. The lantern and screen remain fixed; only the object changes position. Each state uses an intentionally authored shadow size, with the same object silhouette retained across positions.

This is a **qualitative teaching model**, not an optics simulation and not a quantitative projection. The three shadow sizes are authored visual states, not values calculated from a physical formula. Do not describe the prototype as a physically accurate simulation or infer exact distance/size ratios from it.

The prototype keeps the initial observation activity separate from the transfer prediction using a watering can. It offers large tap targets, selected-state semantics, stage focus movement, a progress announcement, and reduced-motion CSS. These are source-level design choices only; they still require browser, Android viewport, keyboard, screen-reader, educator, science and child-usability review.

The three-state version is an additional comparison artifact. It does not replace the slider or tap-position prototypes, does not authorise Android integration, and does not change catalogue game #18. The next decision should be based on observed usability and learning evidence, not preference for a simpler implementation alone.


## 11. Three-state prototype visual guardrail

In the three-state qualitative prototype, keep the shadow inside the screen's visible inner area. The prototype uses an SVG clip path for containment; review the watering-can handle and spout at phone sizes to ensure the clipping does not damage object recognition. The side-by-side comparison may use a short, child-controlled visual emphasis sequence, but it must not imply measurement or introduce time pressure.


## 16. Learning evidence and formative interpretation

A correct selection is not sufficient evidence that the child understands the cause-and-effect relationship. Reviewers should distinguish choice success, attention to the object's movement and transfer to the watering can. Do not require a spoken explanation from a 3–4-year-old; pointing, gestures and deliberate choices may provide useful evidence, but gaze alone is not proof of understanding.

Use `docs/gentle_shadow_garden_learning_evidence_protocol_v1.md` for the observation rubric, anti-cueing safeguards, order-effect considerations, privacy limits and decision rules. In particular:

- The first prediction must occur before answer-revealing highlights, animations or adult cues.
- The watering-can task should be considered transfer only when the child predicts before reveal; choices made after replay or prompting must be recorded separately.
- Supervised formative reviewers should record demonstration order and vary it across sessions where feasible. This is a review method, not a requirement to randomise the in-app sequence.
- Do not require speech, reading or scientific vocabulary, and do not infer learning from completion or a single correct tap.
- Use only non-identifying observation notes and stop when a child is uncomfortable.

This addition defines a review method only. It does not claim that child testing has occurred, establish learning efficacy, or authorise runtime integration or catalogue changes.


### Transfer-task answer visibility guardrail

On the watering-can prediction screen, show the watering can at the stated position but keep the projection screen blank until the child has selected an answer. Do not display the cast shadow, a shadow-shaped placeholder, a correctness colour, or another cue that reveals the expected choice before prediction. After selection, reveal the comparison using the same watering-can silhouette in both positions. If the expected shadow is visible before the first choice, the transfer task is not a valid prediction task and must not be used to interpret learning.
