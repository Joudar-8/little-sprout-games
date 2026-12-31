# MontiSprout — First Three New Game Concepts v1

> **Supersession note (31 Dec 2026):** This file is retained as the historical record of the first concept exploration. Concept A (The Gentle Shadow Garden) remains a prototype candidate with the scope reduction recorded in the editorial review. Original Concept B (The Wind's Workshop) and Concept C (The Bridge Test Lab) are withdrawn from the new-game shortlist because of overlap with existing stories. Their replacement candidates are documented in [replacement_game_concepts_b_c_v0_1.md](content-production/GAME-DESIGN/replacement_game_concepts_b_c_v0_1.md). No runtime catalogue or implementation has changed.

**Status:** Early concept briefs for design-process validation; not approved game specifications, age assignments, final art or implementation tickets.  
**Purpose:** Test the new-first workflow with three meaningfully different interaction types across the three intended age bands.

## Selection rationale

These candidates were selected to explore three different kinds of thinking and interaction rather than produce three variations of a matching quiz. Their catalogue distinctness must be checked again against the curriculum map before any is approved.

## Concept A — Little Sprout (3–4): The Gentle Shadow Garden

### One-line experience
A curious garden changes as a friendly lantern moves, and the child explores how an object's shadow changes in size and position.

### Provisional learning objective
Notice and compare a simple shadow change when the light source or object position changes, using visual matching and prediction.

### Core play loop
1. The scene shows one familiar, clearly shaped object and its shadow.
2. The lantern moves to one of two clearly depicted positions.
3. The child predicts which of two shadow outlines will match the new scene.
4. The scene reveals the result with a short, calm animation.
5. The child can try another object or move the lantern again.

### Why it may be valuable
It introduces observation and simple cause-and-effect rather than asking children to memorise unrelated silhouettes. It may provide a stronger rebuild direction for the current Shadow Safari (#18), but only if the final interaction genuinely demonstrates a changing shadow and does not become a static shape-matching quiz.

### Visual direction
A quiet twilight garden with one warm lantern, a small number of recognisable objects, a clear ground plane and crisp, high-contrast shadow shapes. Use a restrained night palette with warm light; keep the scene calm rather than spooky. The object and shadow must remain visually distinguishable.

### Interaction and accessibility
- Two large answer choices initially; add complexity only after the child understands the relationship.
- Never rely on colour alone; silhouette, position and outline must carry the information.
- No rapid movement, flashing or dark/frightening imagery.
- Provide an optional replay of the lantern movement.
- Keep prompts short and narratable.

### Boundaries and risks
- Do not claim to teach the full physics of light.
- Keep light source, object and surface relationships scientifically accurate in the simplified model.
- Avoid showing the shadow moving independently of the object/light.
- Review object familiarity and vocabulary in every locale.

### Open design questions
- Can the child understand the light movement from a visual demonstration without a long explanation?
- Does the task test prediction of shadow change rather than simple outline recognition?
- Is the interaction suitable for the 3–4 age hypothesis after educator review?

### Prototype acceptance gate
A paper or clickable prototype must show that children can predict a simple change after a demonstration, and that incorrect attempts receive a replay/scaffold rather than a punitive response. No child-testing evidence exists yet.

---

## Concept B — Curious Explorer (4–5): The Wind's Workshop

### One-line experience
The child helps a tiny travelling cart move across a meadow by experimenting with different sail shapes and sizes in a simple wind simulation.

### Provisional learning objective
Explore a basic cause-and-effect relationship between a sail's exposed area and how strongly a steady wind moves a lightweight cart in a simplified model.

### Core play loop
1. The child sees the cart, a steady wind indicator and a choice of two sail designs.
2. The child predicts which sail may move the cart farther.
3. The simulation runs at a consistent wind strength.
4. The child compares the outcome using a simple distance marker.
5. A new round changes one variable at a time, then invites a simple explanation or choice.

### Why it may be valuable
It is an exploratory prediction-and-observation experience, not a fixed matching or sorting quiz. It tests whether MontiSprout can support a simple simulation with controlled variables and meaningful feedback.

### Visual direction
A bright, breezy meadow workshop with a friendly cart character, fabric sail shapes, clear wind ribbons and a simple track. Use open space and purposeful motion. The wind should be visible but not represented as a storm or danger.

### Interaction and accessibility
- Large sail cards with both shape and text/audio labels.
- A stable, repeatable simulation; keep wind strength constant while testing sail area.
- Show outcome with position and a simple visual distance comparison, not colour alone.
- Offer replay and a short explanation after observation.
- No countdown or race against another character.

### Boundaries and risks
- This is a simplified simulation, not a universal engineering law. Shape, angle, drag and other variables matter in real systems.
- Do not change multiple variables at once in the same comparison.
- Avoid implying that bigger is always better in every real-world wind condition.
- Keep all interaction on-screen; no real fan, electrical device or outdoor experiment is required.

### Open design questions
- Can the relationship be represented accurately without overclaiming?
- Is distance comparison meaningful for the age band?
- Does the child understand that the wind is held constant across a comparison?

### Prototype acceptance gate
A prototype must keep all but one variable stable, demonstrate repeatable outcomes and use feedback that invites observation rather than presenting a universal rule. Educator and science-accuracy review required.

---

## Concept C — Little Builder (5–6): The Bridge Test Lab

### One-line experience
The child designs a simple bridge across a small stream, tests it with a sequence of light virtual loads, then revises one part when the bridge bends or fails.

### Provisional learning objective
Use a simple design-test-revise cycle: make a structural choice, observe the result and change one feature to improve stability in a simplified construction model.

### Core play loop
1. The child sees a small gap and a limited set of safe virtual bridge pieces.
2. The child places pieces to create a crossing.
3. A virtual test adds one light object at a time.
4. The child observes where the bridge bends or remains stable.
5. The child changes one feature and tests again.
6. The game invites the child to describe what changed.

### Why it may be valuable
It introduces planning, spatial reasoning and iterative problem-solving. It is not simply another shape-placement puzzle if the child can test a design and learn from a visible consequence.

### Visual direction
A friendly miniature maker's workshop beside a shallow illustrated stream. Use clear construction pieces, visible connection points and restrained environmental detail. The stream is a visual setting only; do not imply that children should build or test real bridges.

### Interaction and accessibility
- Snap-to-place pieces with generous targets and undo.
- A small number of components at first; increase only when the design remains understandable.
- Show load and structural response through movement and position, not colour alone.
- Allow experimentation without lives, score penalties or time limits.
- Provide a visual replay of the test.

### Boundaries and risks
- This is a simplified model, not real structural engineering guidance.
- Avoid teaching real-world bridge-building or water-crossing behaviour.
- Do not depict a child entering or crossing an unsafe structure.
- Make the simulation internally consistent; do not reward arbitrary solutions.

### Open design questions
- Can the model communicate why a change improved stability?
- Are the construction constraints simple enough for 5–6 while preserving meaningful choice?
- Does the game reward testing and revision rather than guessing?

### Prototype acceptance gate
The child must be able to form a plan, test it, observe a consequence and revise one feature. The simulation rules must be documented and repeatable. Engineering/science accuracy and educator review required.

---

## Cross-concept comparison

| Dimension | Gentle Shadow Garden | Wind's Workshop | Bridge Test Lab |
|---|---|---|---|
| Age hypothesis | 3–4 | 4–5 | 5–6 |
| Main thinking | Observe and predict | Experiment and compare | Plan, test and revise |
| Interaction | Predict a changing shadow | Controlled simulation | Constructive problem-solving |
| Main risk | Becoming static silhouette matching | Overstating simplified physics | Arbitrary simulation outcomes |
| Likely code need | New light/shadow scene logic | Small controlled simulation | Grid/connection and test model |
| Production art need | Object + light + shadow set | Cart, sail, wind and track | Bridge pieces, connection states, test objects |

## Decision

Do not build all three immediately. First critique these concepts against the existing catalogue, review the learning objectives with an early-childhood educator and check whether each concept can be made distinct and testable. Select one concept for a low-fidelity visual/interaction prototype. Only after that prototype passes review should production implementation begin.

These concepts are candidates, not approved additions to the 45-game target. No claim of child testing, educator approval, localization or release readiness is made.
