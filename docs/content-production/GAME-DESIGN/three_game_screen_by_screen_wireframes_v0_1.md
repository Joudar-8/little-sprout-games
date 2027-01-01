# MontiSprout — Three-Game Screen-by-Screen Wireframes (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E1 textual screen-layout draft for design review. Not visual artwork, Figma frames, clickable prototype or approved implementation. Specialist review of subject areas is owner-confirmed as completed.  
**Scope and traceability:** Gentle Shadow Garden (legacy LS-C01) maps to CE-G05; The Measuring Garden (CE-C01) maps to CE-G03; Map Makers (LB-C01) is a reserve/future concept outside the 30-game launch scope.  
**Companions:** Interaction specifications, content production blueprints, language/voice direction, and asset/scene specifications in this folder.

---

## 1. Purpose and design constraints

These wireframes define the hierarchy and placement of elements on each game screen before any polished visual design. They are intentionally structural: boxes represent regions, not final shapes, colours or illustrations.

### 1.1 Target layout

- Primary target: Android phone in portrait orientation.
- Design reference: 360 × 800 logical pixels, with responsive behaviour for narrower and taller devices.
- Respect system status/navigation insets. The game content must not sit underneath system bars or gesture areas.
- Keep the central task visible without scrolling. If a smaller device cannot fit the task and controls, simplify decoration before shrinking interactive targets.
- Interactive hit areas should be at least 48 dp, preferably 56 dp or larger for core preschool actions.
- Do not use a fixed 16:9 letterboxed canvas. Scene art may use a landscape composition internally, but the game screen must adapt to portrait.

### 1.2 Common screen zones

Each screen uses the following zones unless the task needs a justified variation:

1. **Top utility strip:** caregiver exit (protected), small stage label/progress cue, optional sound setting.
2. **Prompt zone:** one concise sentence and replay control. Prompt text is live UI, not part of the artwork.
3. **Task canvas:** largest area; contains only the objects and visual relationships needed for the current task.
4. **Action zone:** large choices or task controls, separated from the task canvas.
5. **Bottom navigation zone:** Continue/Finish only when appropriate; never crowd the task controls.

Avoid a permanent toolbar full of tiny icons. Keep the caregiver exit visually separate from the child's primary action and apply the existing parent-gate policy where appropriate.

### 1.3 Common layout notation

- `[ ... ]` = a visual component or region.
- `( ... )` = a control or selectable item.
- `—` = spacing or separation, not a drawn line.
- `TASK CANVAS` = interactive illustration area.
- The wireframes are logical layout diagrams, not pixel-perfect measurements.

### 1.4 Shared phone layout

```text
┌──────────────────────────────┐
│ [Parent exit] [Stage cue] [♪] │  Top utility strip
│                              │
│ [Short prompt          ][↻]  │  Prompt zone
│                              │
│                              │
│                              │
│          TASK CANVAS         │
│                              │
│                              │
│                              │
│                              │
│                              │
│ [Primary action / choices]   │  Action zone
│                              │
│ [Continue / Finish]          │  Bottom action
└──────────────────────────────┘
```

**RTL behaviour:** prompt and utility text reflow for Arabic; text alignment and text-first control order adapt to RTL. The physical scene, measurement row direction where already authored, and map graph coordinates remain semantically unchanged. Do not mirror the task illustration or graph automatically.

### 1.5 Common states

Every screen must define:
- initial stable state;
- active interaction state;
- selected/pressed state;
- feedback state;
- reduced-motion/static state;
- muted-audio state;
- loading and asset-failure fallback;
- safe exit/resume boundary.

No countdown, score, streak, ranking, lives, punitive error treatment or child behavioural analytics is introduced by these wireframes.

---

# 2. Gentle Shadow Garden — CE-G05 Shadow Scientists (legacy draft label: LS-C01)

**Age band:** Curious Explorer, 4–5.  
**Core experience:** observe one demonstration, make a simple prediction, see the result and try a second familiar object.  
**Interaction choice for first wireframe:** three large fixed tap positions for object movement/prediction support; no slider in the first layout.

## 2.1 SH-S01 — Welcome to the garden

**Purpose:** establish the lantern, watering can, surface and shadow before asking for any action.

```text
┌──────────────────────────────┐
│ [Exit]          [Explore] [♪]│
│ [Look at the shadow.     ][↻]│
│                              │
│       ┌────────────────┐     │
│       │    LANTERN     │     │
│       │       ↓ light  │     │
│   [WATERING CAN]       │     │
│       ───────────────  │     │
│       [SHADOW ON WALL] │     │
│       └────────────────┘     │
│                              │
│                              │
│       ( Let's look )         │
│                              │
└──────────────────────────────┘
```

Layout notes:
- Keep the lantern, object and shadow in one clearly legible composition.
- The object must sit between light source and projection surface.
- No answer choices or movement lane controls yet.
- Primary action starts the demonstration. Replay is available for the prompt.

## 2.2 SH-S02 — Watch what happens

**Purpose:** demonstrate the movement and shadow change.

```text
┌──────────────────────────────┐
│ [Exit]       [Watch]      [♪]│
│ [Watch the watering can.][↻] │
│                              │
│       ┌────────────────┐     │
│       │ LANTERN        │     │
│       │    ↓           │     │
│       │  ● START       │     │
│       │       ● NEAR   │     │
│       │  CAN →         │     │
│       │   shadow grows │     │
│       └────────────────┘     │
│                              │
│ [Shadow comparison remains   │
│  visible after movement]     │
│                              │
│       ( Watch again )        │
│       ( Continue )           │
└──────────────────────────────┘
```

Layout notes:
- The movement lane is a subtle guide, not a row of slots.
- Show a stable start and end position. The can moves toward the lantern; the shadow grows.
- Keep the lantern and projection surface fixed between frames.
- Narration should not overlap the key observation pause.

## 2.3 SH-S03 — What do you think?

**Purpose:** ask for a prediction after the demonstration.

```text
┌──────────────────────────────┐
│ [Exit]      [Your idea]   [♪]│
│ [What might happen to the ][↻]│
│ [shadow?                    ]│
│                              │
│          TASK CANVAS         │
│     Can at the start point   │
│     Lantern and surface fixed│
│                              │
│                              │
│  ┌────────────┐ ┌───────────┐ │
│  │ BIGGER     │ │ SMALLER   │ │
│  │ [large     │ │ [small    │ │
│  │ shadow]    │ │ shadow]   │ │
│  └────────────┘ └───────────┘ │
│                              │
│ [Watch again]                │
└──────────────────────────────┘
```

Layout notes:
- Two choices have equal dimensions, contrast and prominence.
- Use silhouette examples, not colour alone.
- Replay sits below or beside the choices but is visually secondary.
- A choice records a prediction and proceeds to reveal; it is not scored.

## 2.4 SH-S04 — Watch and compare

**Purpose:** reveal the observed result calmly.

```text
┌──────────────────────────────┐
│ [Exit]       [Look again] [♪]│
│ [Let's look again.       ][↻]│
│                              │
│          TASK CANVAS         │
│   fixed lantern + surface    │
│   can moves toward lantern   │
│   shadow becomes larger      │
│                              │
│                              │
│ [Neutral observation text   ]│
│ [The shadow grew.            ]│
│                              │
│       ( Replay )             │
│       ( Let's try )          │
└──────────────────────────────┘
```

Layout notes:
- Use one consistent reveal for either prediction.
- The feedback wording may acknowledge the child's observation but must not shame a different prediction.
- Do not add a red cross, sad face, buzzer or celebratory effect.

## 2.5 SH-S05 — Try with the ball

**Purpose:** probe transfer to a second object.

```text
┌──────────────────────────────┐
│ [Exit]       [Try another] [♪]│
│ [Now let's try with a ball.][↻]│
│                              │
│          TASK CANVAS         │
│   same fixed lantern         │
│   same fixed surface         │
│   BALL at start position     │
│   shadow visible             │
│                              │
│                              │
│  ┌────────────┐ ┌───────────┐ │
│  │ BIGGER     │ │ SMALLER   │ │
│  │ [shadow]   │ │ [shadow]  │ │
│  └────────────┘ └───────────┘ │
│                              │
│ [Watch demonstration]        │
│ [Reveal after choice]        │
└──────────────────────────────┘
```

Layout notes:
- Keep all geometry identical to the watering-can task; only the object changes.
- If the demonstration is replayed, show the ball moving toward the light and its shadow growing.
- This is not a mastery test and does not unlock/lock other content.

## 2.6 SH-S06 — Garden complete

**Purpose:** offer a calm stopping point and optional repeat.

```text
┌──────────────────────────────┐
│ [Exit]        [Finished]  [♪]│
│                              │
│          TASK CANVAS         │
│   lantern, chosen object,    │
│   clear shadow recap         │
│                              │
│                              │
│ [We watched the shadow      ]│
│ [change.                     ]│
│                              │
│      ( Finish for now )      │
│                              │
│      ( Explore again )       │
└──────────────────────────────┘
```

Layout notes:
- Both choices are positive and equally respectful.
- Do not add a star/coin/reward chest or a pressure cue to continue.
- Completion art should not introduce a new learning concept.

---

# 3. CE-C01 — The Measuring Garden

**Age hypothesis:** 4–5.  
**Core experience:** place equal tiles end-to-end, measure a second path, compare using the same unit and repair one imperfect row.  
**Interaction choice:** tap-to-select then tap-to-place, with gentle edge snap. Drag is not required in the first wireframe.

## 3.1 MG-S01 — Meet the path

**Purpose:** introduce the path, endpoints and measuring tile.

```text
┌──────────────────────────────┐
│ [Exit]       [Measure]    [♪]│
│ [Let's measure this path.][↻]│
│                              │
│          TASK CANVAS         │
│   START ●──────────────● END │
│                              │
│          [one tile]          │
│                              │
│                              │
│                              │
│  [Tile tray: one sample]     │
│                              │
│       ( Continue )           │
└──────────────────────────────┘
```

Layout notes:
- Use a straight path with clear endpoints.
- The first tile is demonstrated at the start edge.
- Do not draw internal tile slots, ticks or total count.
- A small garden keeper may observe from outside the task area; optional only.

## 3.2 MG-S02 — Continue the row

**Purpose:** child places identical tiles end-to-end.

```text
┌──────────────────────────────┐
│ [Exit]       [Build a row][♪]│
│ [Put the next tile beside ][↻]│
│ [this one.                   ]│
│                              │
│          TASK CANVAS         │
│   START ●[TILE][TILE]__● END │
│                              │
│                              │
│                              │
│  TILE TRAY                   │
│  (Tile) (Tile) (Tile)        │
│                              │
│ [Undo last tile]             │
└──────────────────────────────┘
```

Layout notes:
- The row is assembled by the child; empty path is not pre-divided into slots.
- The tray remains visually distinct from the path.
- Selecting a tile then tapping near the next edge places it; snap assistance may align it.
- Repeated taps during placement must not duplicate or corrupt a tile.
- Undo removes only the last placed tile.

## 3.3 MG-S03 — Measure another path

**Purpose:** independently measure a longer path with the same unit.

```text
┌──────────────────────────────┐
│ [Exit]      [Another path][♪]│
│ [Let's measure another. ][↻]│
│                              │
│          TASK CANVAS         │
│   START ●────────────────●END│
│   [same tile-size scale]     │
│                              │
│                              │
│                              │
│  TILE TRAY                   │
│  (Tile) (Tile) (Tile) (Tile) │
│                              │
│ [Undo last tile]             │
└──────────────────────────────┘
```

Layout notes:
- This path is exactly six standard tile lengths.
- Use the same tile dimension as the previous path.
- Do not shrink the tile or stretch the path to fit the phone width; scale the scene as a whole while preserving proportions.

## 3.4 MG-S04 — Compare paths

**Purpose:** compare two completed rows using the same unit.

```text
┌──────────────────────────────┐
│ [Exit]       [Compare]    [♪]│
│ [Which path used more of ][↻]│
│ [the same tiles?            ]│
│                              │
│          TASK CANVAS         │
│ A  ●[T][T][T][T]             │
│                              │
│ B  ●[T][T][T][T][T][T]       │
│                              │
│                              │
│  ( Path A )    ( Path B )    │
│                              │
│ [Rows share the same start]  │
└──────────────────────────────┘
```

Layout notes:
- Both rows share a clear start baseline.
- Tile size is identical in both rows.
- Choice labels and row identity must remain clear without colour alone.
- Leave enough time for visual inspection; do not animate a rapid count.

## 3.5 MG-S05 — Repair a row

**Purpose:** inspect and fix one gap OR one overlap.

```text
┌──────────────────────────────┐
│ [Exit]       [Check the row][♪]│
│ [Do the tiles touch?     ][↻]│
│                              │
│          TASK CANVAS         │
│ START ●[TILE]  GAP [TILE] END│
│             OR               │
│ START ●[TILE][OVERLAP] TILE END│
│                              │
│                              │
│  (Move selected tile)        │
│                              │
│ [Undo last move]             │
└──────────────────────────────┘
```

Layout notes:
- Only one defect is shown in a given round. The diagram above illustrates alternatives, not simultaneous defects.
- Gap/overlap must be visible at phone scale.
- The child selects a tile and taps its corrected position; do not demand precise dragging.
- A calm outline may highlight the defect; no alarm colour or sound.

## 3.6 MG-S06 — Optional same-unit challenge

**Purpose:** show why a fair comparison uses the same unit.

```text
┌──────────────────────────────┐
│ [Exit]      [Optional idea][♪]│
│ [Let's use the same tile ][↻]│
│ [for both paths.             ]│
│                              │
│          TASK CANVAS         │
│   PATH A          PATH B     │
│   ●────────●      ●──────●   │
│                              │
│  CHOOSE A UNIT               │
│  (Small tile) (Large tile)   │
│                              │
│  [Chosen unit preview]       │
│                              │
│       ( Continue )           │
└──────────────────────────────┘
```

Layout notes:
- Optional only; do not introduce before core same-unit comparison is understood.
- The selected unit is reused unchanged for both paths.
- Do not introduce formal centimetres, rulers or fractions.

## 3.7 MG-S07 — Equal comparison and finish

**Purpose:** provide an optional equal-length comparison and a natural stopping point.

```text
┌──────────────────────────────┐
│ [Exit]       [Finished]  [♪]│
│ [What do you notice?     ][↻]│
│                              │
│          TASK CANVAS         │
│ A  ●[T][T][T][T]             │
│ B  ●[T][T][T][T]             │
│                              │
│ [Both rows use the same     ]│
│ [number of equal tiles.     ]│
│                              │
│       ( Finish for now )     │
│       ( Try another path )  │
└──────────────────────────────┘
```

Layout notes:
- Equal-length example is a separately authored four-unit variant; do not overwrite the original five-unit Path C data.
- The screen should remain a meaningful stopping point even if optional challenge content is skipped.

---

# 4. Map Makers — The Helpful Route (reserve/future concept; outside launch scope)

**Age hypothesis:** 5–6.  
**Core experience:** inspect a top-down map, create a connected route from H to D, then find another valid route when P—D is blocked.  
**Interaction choice:** tap connected nodes to build the route. No freehand drawing is required in v0.1.

## 4.1 Canonical map layout proposal

The map must preserve this graph: H—G, G—P, P—D, G—L, L—M, M—D, P—L. Coordinates below are only a proposed composition and may be adjusted after paper review; connections must not change.

```text
┌──────────────────────────────┐
│          MAP CANVAS          │
│                              │
│       [H: HOME BASE]         │
│              |               │
│       [G: GARDEN GATE]       │
│          /       \           │
│ [L: LIBRARY] — [P: POND]     │
│       |            |         │
│ [M: MEADOW] — [D: SHELTER]   │
│                              │
└──────────────────────────────┘
```

**Topology note:** This schematic is conceptual, not a final coordinate map. It must not be interpreted as permission to add a direct L—D edge. The exact edges are the canonical list above. The line placement in final art must make the P—L connection unambiguous and avoid accidental crossings that look like new nodes.

## 4.2 MM-S01 — Meet the map

**Purpose:** introduce the whole map, start and destination.

```text
┌──────────────────────────────┐
│ [Exit]        [Map]       [♪]│
│ [Help the map helper reach ][↻]│
│ [the picnic shelter.         ]│
│                              │
│          MAP CANVAS          │
│   H Home Base                │
│      |                       │
│   G Garden Gate              │
│    /      \                  │
│ L Library—P Pond             │
│ |             |              │
│ M Meadow — D Shelter         │
│                              │
│ [Start: H]      [Goal: D]    │
│       ( Let's plan )         │
└──────────────────────────────┘
```

Layout notes:
- All six nodes and all seven edges are visible.
- Start H and destination D use distinct symbols/shapes, not colour alone.
- The map helper character, if included, stays outside the graph and does not point toward a solution.
- This screen is for orientation; no route is requested yet.

## 4.3 MM-S02 — Plan a route

**Purpose:** build a route by selecting connected places.

```text
┌──────────────────────────────┐
│ [Exit]      [Plan a route][♪]│
│ [Choose a place connected ][↻]│
│ [to where you are.           ]│
│                              │
│          MAP CANVAS          │
│   H* — G — P — D             │
│         \  /                 │
│          L — M               │
│                              │
│ [Current place: H]           │
│ [Route so far: H]             │
│                              │
│ [Undo last place] [Reset]    │
└──────────────────────────────┘
```

Layout notes:
- Only nodes directly connected to the current node are selectable.
- Route trace overlays actual edges and selected nodes.
- Current position and route history are visible.
- Undo removes the last node; reset clears the route after a simple confirmation to avoid accidental loss.
- The destination remains visible throughout.

## 4.4 MM-S03 — Another way

**Purpose:** show that more than one route can be valid.

```text
┌──────────────────────────────┐
│ [Exit]      [Another way][♪] │
│ [Can you find another way?][↻]│
│                              │
│          MAP CANVAS          │
│  [Route example 1 highlighted]│
│  H → G → P → D               │
│                              │
│  [Route example 2 highlighted]│
│  H → G → L → M → D           │
│                              │
│                              │
│ [Both routes reach the goal]│
│       ( Try a route )        │
└──────────────────────────────┘
```

Layout notes:
- Examples may be shown sequentially to avoid a visually confusing double overlay.
- Do not call one route better, shorter or more correct.
- The child is invited to construct a route; the examples do not limit route validation to these two paths.

## 4.5 MM-S04 — One connection is blocked

**Purpose:** make the P—D edge unavailable while preserving the rest of the map.

```text
┌──────────────────────────────┐
│ [Exit]       [New problem][♪]│
│ [This path is closed. Can ][↻]│
│ [we find another way?        ]│
│                              │
│          MAP CANVAS          │
│   H — G — P   X   D          │
│       \  /                  │
│        L — M ———————— D      │
│                              │
│ [Only P—D is blocked]        │
│                              │
│       ( Find another way )   │
└──────────────────────────────┘
```

Layout notes:
- The barrier is directly on edge P—D only.
- P—L remains open; L—M and M—D remain open.
- Do not overlay a large barrier on the pond or destination node.
- The diagram is illustrative; final map placement must keep the graph topology exact.

## 4.6 MM-S05 — Find another way

**Purpose:** child plans a valid route avoiding P—D.

```text
┌──────────────────────────────┐
│ [Exit]       [Your plan] [♪] │
│ [Choose connected places ][↻]│
│ [to reach the shelter.      ]│
│                              │
│          MAP CANVAS          │
│   H — G — P   X   D          │
│       \  /                  │
│        L — M ———————— D      │
│                              │
│ [Current place: ...]         │
│ [Route so far: ...]           │
│                              │
│ [Undo last place] [Reset]    │
└──────────────────────────────┘
```

Layout notes:
- All valid simple paths under the unblocked graph are accepted.
- Route must begin at H, end at D, follow unblocked edges and not revisit nodes in v0.1.
- Do not hard-code only H-G-L-M-D if other valid simple paths exist.
- Do not score route length or time.

## 4.7 MM-S06 — Map complete

**Purpose:** recap the chosen valid route and offer a stopping point.

```text
┌──────────────────────────────┐
│ [Exit]        [Finished] [♪]│
│                              │
│          MAP CANVAS          │
│  [Chosen valid route trace]  │
│  H — G — L — M — D           │
│  P—D remains visibly blocked │
│                              │
│                              │
│ [You found a connected way  ]│
│ [to the shelter.             ]│
│                              │
│       ( Finish for now )     │
│       ( Explore another )   │
└──────────────────────────────┘
```

Layout notes:
- Show the actual route the child completed, not a fixed sample if another valid path was chosen.
- Keep the blocked edge visible only if this is the blocked-edge round.
- No shortest-path badge, medal, score or timer.

---

# 5. Responsive and RTL layout rules

## 5.1 Portrait and narrow screens

- The task canvas gets priority over decoration and character art.
- On narrow devices, reduce background detail and move optional characters out of the task area.
- Do not reduce tap targets to preserve decorative composition.
- If a comparison screen cannot show both rows at a readable scale, simplify row framing or use a controlled vertical arrangement; do not require horizontal scrolling for the core task.
- Keep the map fully visible. If necessary, simplify terrain detail and labels before shrinking nodes or paths.

## 5.2 Arabic RTL

- Translate/reflow prompt and button text with right alignment where appropriate.
- Preserve the scene's physical orientation: lantern/light relationship, measuring path geometry and map graph must not be automatically mirrored.
- Map node labels may be right-aligned or placed in RTL-friendly callouts, but node IDs and connections remain fixed.
- The child should be able to use icon-based controls even if a text label wraps to a second line.
- Review Arabic line breaks with native MSA reviewers; do not force line breaks based on English.

## 5.3 Audio off and reduced motion

- Every prompt remains visible.
- Replay controls replay audio when available and may also replay a visual demonstration.
- Reduced-motion mode replaces movement with a small sequence of stable illustrated states or a clear before/after comparison.
- No essential information is conveyed only by a sound effect or animation.

---

# 6. Cross-screen consistency checklist

- [ ] Caregiver exit remains in a consistent protected location.
- [ ] Prompt and replay control remain recognisable across all three games.
- [ ] Primary actions are visually distinct from secondary actions.
- [ ] No screen uses colour alone to encode a choice, state or route.
- [ ] No essential task requires reading or spoken response.
- [ ] The scene canvas is not obscured by character art or UI.
- [ ] Loading/failure states provide retry and safe exit.
- [ ] Motion has a reduced-motion/static equivalent.
- [ ] Arabic text reflows without mirroring physical task geometry.
- [ ] The child always has a natural stopping point after a meaningful unit.

# 7. Decisions required before visual wireframing

1. Confirm whether the app's game session is portrait-only at launch. These layouts assume portrait phone use.
2. Confirm whether the common top utility strip should show a small stage cue or no progress cue at all. The cue must not resemble a score or completion pressure.
3. Confirm whether the optional guide characters should appear in any of the three games. The default recommendation is to omit them from task screens unless they demonstrably help comprehension.
4. Confirm the final projection surface for Gentle Shadow Garden (wall, screen or ground plane).
5. Confirm the child-facing term for Measuring Garden's unit (for example, “measuring tile”).
6. Review the proposed map node placement on paper. Preserve the canonical graph exactly.

# 8. Evidence and approval status

- These are E0 textual low-fidelity wireframes.
- No visual artwork, Figma frames, clickable prototype, code or runtime changes are claimed.
- No educator approval, native-language approval, accessibility audit, device test or child testing is claimed.
- No catalogue, database, analytics, subscription or production data was changed.
- Owner review is required before visual mockups or interactive prototyping.

**End of document.**
