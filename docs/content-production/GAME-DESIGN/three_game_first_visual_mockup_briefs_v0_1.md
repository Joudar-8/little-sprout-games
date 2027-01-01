# MontiSprout — First Three Visual Mockup Briefs (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Historical authored layout/illustration briefs, not rendered mockups or approved artwork. Current launch-design relevance is limited to CE-G05 and CE-G03; Map Makers is a reserve/future concept outside the 30-game launch scope.

## 1. Purpose

Preserve the early visual-direction work while distinguishing current launch candidates from reserve concepts. These briefs are not approval to create artwork or clickable prototypes.

Current launch-design references:
- **CE-G05-S01 — Gentle Shadow Garden:** introduction and first guided noticing (historical label LS-S01).
- **CE-G03-S02 — The Measuring Garden:** first path measurement with equal tiles (historical label MG-S02).

**Reserve-only archive:** MM-S02 — Map Makers remains documented below for traceability, but is not part of current launch design or prototype work.

These screens are selected because each exposes the central learning object and the core interaction. They are not necessarily the final onboarding screens.

## 2. Shared artboard and layout rules

**Reference artboard:** 360 × 800 logical px, portrait.  
**Safe-area assumption for brief only:** reserve approximately 24 px at top and 24 px at bottom; final values must follow actual Android insets.

Shared vertical zones (approximate; adjust after real font rendering):
- Header: y 24–72.
- Stage/title cue: y 84–118.
- Child prompt: y 128–198.
- Main task canvas: y 212–590.
- Primary action / interaction helper: y 610–690.
- Bottom safe area: y 700–776.

Do not force these dimensions if the Arabic text requires more room. The canvas should flex before text is reduced. All measurements are starting layout guidance, not implementation coordinates.

### Shared controls

- Parent/exit control: top start-side corner; minimum 48 × 48 dp hit target; clear icon and accessible label.
- Prompt: one main instruction, preferably no more than two short lines; speaker control separate from text.
- Main action: minimum 48 dp height, preferably 56 dp; clear verb.
- Use `canvas-warm`, `surface`, `ink-primary`, `green-primary`, `line-soft` from the visual system.
- Keep visible focus/pressed states and non-colour state cues.
- No scores, stars, countdowns, confetti or reward bursts.

## 3. Screen brief A — CE-G05-S01: Gentle Shadow Garden (legacy label LS-S01)

### Screen purpose

Introduce the garden setting and direct the child's attention to the relationship between a light source, one familiar object and its shadow. The child should be invited to notice before being asked to predict.

### Composition

- Background: warm, quiet garden environment with a pale ground plane. Keep foliage to the outer edges; no decorative details behind the learning setup.
- Main stage: a stable tabletop or flat receiving surface occupying the central 55–60% of the canvas.
- Light source: clearly visible lamp/sun-like source placed to one side, with a restrained warm glow that does not obscure the object.
- Object: one familiar, simple silhouette positioned between the light source and receiving surface.
- Shadow: one clean, high-contrast silhouette on the receiving surface, visibly connected to the object's orientation.
- Companion character: optional and small, positioned outside the task stage. It must not point in a way that reveals an answer or cover the shadow.

### Visual hierarchy

1. Object and shadow relationship.
2. Light source.
3. Prompt text.
4. Continue control.

### Prompt treatment

Use the approved string from the interaction/language specification after native review. Until then, use placeholder copy in mockups only: **“Look at the object and its shadow.”** Arabic placeholder: **«انظر إلى الجسم وظلّه.»** These are layout placeholders, not approved final strings.

### Interaction cue

A single large continue button below the stage. Do not show three position choices yet; those belong to the later prediction screen. Avoid a slider or draggable affordance.

### Must not happen

- Do not animate the lamp or receiving surface.
- Do not show multiple objects or multiple shadows.
- Do not make the shadow larger while moving the object toward the surface.
- Do not place a strong glow behind the shadow.
- Do not use a character reaction as the primary instruction.

### Acceptance questions

- Can a child identify the object and its shadow without adult explanation?
- Is the light source visually understandable without being mistaken for the object?
- Is the shadow contour clear at phone scale?
- Does the scene remain understandable in grayscale?
- Does the Arabic layout preserve the physical left/right arrangement required by the illustration?

## 4. Mockup B — MG-S02: The Measuring Garden

### Screen purpose

Show a single path and invite the child to measure it by placing equal informal units end-to-end. The first screen should teach the action, not introduce comparison or numbers prematurely.

### Composition

- Background: simplified garden workbench or path surface; low-detail and neutral.
- Main path: one clearly bounded horizontal path across the middle of the canvas, with an unmistakable start and endpoint.
- Tile tray: a compact row of identical measuring tiles below the path.
- Demonstration: show the first tile already aligned at the path's start, or use a clear ghosted placement cue. Do not show a complete answer if the round expects the child to place all units.
- Tile design: same width, height, thickness and perspective for every unit. Use a simple edge treatment to make boundaries visible.
- Optional companion: omit unless a small hand/character demonstrator materially improves comprehension.

### Visual hierarchy

1. Path endpoints.
2. Equal tile units.
3. Tile tray.
4. Prompt.
5. Continue/confirm action, only when the required placements are complete.

### Prompt treatment

Layout placeholder only: **“Cover the path with equal tiles.”** Arabic placeholder: **«غطِّ المسار بقطع متساوية.»** Native language review is required before child-facing use.

### Interaction cue

Use tap-to-place. The tile tray should make the selectable unit obvious. The path should provide enough space for each tile to be placed edge-to-edge. If the screen uses a placement guide, it must not conceal gaps or overlaps.

### Must not happen

- Do not use a ruler, centimetre marks or numeric answer.
- Do not vary tile sizes to fit the path.
- Do not use perspective that makes the far tile appear smaller.
- Do not use a colour-only signal for a gap or overlap.
- Do not make dragging the only possible interaction.

### Acceptance questions

- Do all tiles look identical at the actual display size?
- Can the child distinguish the path from the tile tray?
- Are gaps and overlaps visible without a harsh error treatment?
- Is the endpoint easy to find?
- Does Arabic reflow leave the measuring path physically unchanged?

## 5. Archived reserve concept — MM-S02: Map Makers — The Helpful Route

**Status:** Reference material only. Not a current launch mockup or authorised prototype.

### Screen purpose

Present the first route-planning task with a readable top-down map. The child should understand a start, destination and connected paths before selecting a route.

### Canonical graph — mandatory

Nodes:
- H — Home Base (start)
- G — Garden Gate
- P — Pond Lookout
- L — Little Library
- M — Meadow
- D — Picnic Shelter (destination)

Edges:
- H–G
- G–P
- P–D
- G–L
- L–M
- M–D
- P–L

Do not add an L–D edge. Do not omit P–L. Do not add decorative route-like paths that could be interpreted as graph edges.

### Composition

- Background: flat paper-like park map with muted land and water regions.
- Node positions: arrange for legibility and touch access, but preserve the exact graph above. The final artwork must be checked against an explicit adjacency list, not judged by appearance alone.
- Start node H: distinct start icon/shape and label.
- Destination D: distinct destination icon/shape and label.
- Intermediate nodes: each has a unique, recognisable landmark symbol and accessible name.
- Edges: clear, continuous lines with consistent weight and enough spacing from labels.
- Route interaction: selected edges/nodes become visually distinct through line weight or pattern plus colour; not colour alone.
- Prompt: placed above the map, never over the graph.

### Suggested topology-safe placement concept

This is a placement suggestion only, not a finished map:
- H on the left side.
- G near the centre-left.
- P upper-right of G.
- L lower-right of G.
- M right of L.
- D to the far right, positioned so both P–D and M–D can be drawn clearly.
- P–L must remain a visible direct connection.

Before approving any map illustration, verify each node's neighbours against the canonical edge list. If the composition makes an edge ambiguous, change node positions rather than altering the graph.

### Prompt treatment

Layout placeholder only: **“Find a path from Home Base to the Picnic Shelter.”** Arabic placeholder: **«اعثر على طريق من نقطة البداية إلى مأوى النزهة.»** The Arabic place-name wording remains subject to native review.

### Must not happen

- Do not draw a road network with extra junctions.
- Do not make the shortest path look like the only correct route.
- Do not add traffic signs, real-road crossing instructions or vehicle racing.
- Do not use miniature labels that require precision reading.
- Do not rotate or mirror the graph in Arabic if it changes node connections or spatial logic.

### Acceptance questions

- Can the child identify the start and destination?
- Can every node and edge be distinguished at phone scale?
- Does the map contain exactly the seven listed edges?
- Is P–L clearly visible?
- Can multiple valid simple paths be represented?
- Can a selected route be followed without relying on colour alone?

## 6. Cross-screen comparison criteria

When the three mockups are eventually rendered, review them side by side:

| Criterion | Shadow Garden | Measuring Garden | Map Makers |
|---|---|---|---|
| Dominant visual object | Object and shadow | Equal tile units and path | Map nodes and connections |
| Main child action | Observe | Place equal units | Trace/select a route |
| Visual mood | Quiet natural light | Practical and organised | Exploratory and navigable |
| Main risk | Incorrect shadow physics | Inconsistent tile scale | Incorrect graph topology |
| Avoid | Busy scenery | Ruler-like numeric clutter | Decorative false edges |

Shared UI should look related; learning objects, scene composition and interaction cues should remain distinct.

## 7. Production handoff checklist

Before creating actual mockups:
- [ ] Owner accepts the visual design system or records requested changes.
- [ ] Confirm font candidates and render real English/Arabic strings.
- [ ] Check contrast for all text and interactive boundaries.
- [ ] Confirm exact screen IDs and copy against the interaction specification.
- [ ] Confirm shadow geometry with a physics/education reviewer.
- [ ] Confirm tile dimensions and path data with the content blueprint.
- [ ] Validate map nodes and edges programmatically or with an explicit adjacency checklist.
- [ ] Confirm illustration asset layers and export requirements.
- [ ] Record all artwork sources and licence status.
- [ ] Keep mockups separate from runtime until owner approval and later review gates.

## 8. Current status and boundaries

This brief is ready for visual production handoff, but it is not itself a visual mockup. No rendered image, Figma frame, new illustration, animation, sound asset or runtime code has been created. The Figma workflow is not assumed to be available in this phase.

No runtime/database/catalogue/subscription/production-data changes have been made. The three game concepts remain candidates, not approved releases.

**Evidence status:** E0 authored visual mockup briefs.
