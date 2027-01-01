# MontiSprout — Three-Game Asset and Scene Specifications (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E1 asset/scene specification. Specialist review of subject areas is owner-confirmed as completed; no artwork is created or approved by this document.  
**Scope and traceability:** Gentle Shadow Garden (legacy LS-C01) maps to CE-G05 Shadow Scientists; The Measuring Garden (CE-C01) maps to CE-G03 Measure With Footprints; Map Makers (LB-C01) is a reserve/future concept outside the 30-game launch scope and is not authorised for current asset production.  
**Companions:** [Interaction specifications](three_game_interaction_specifications_v0_1.md), [language and voice direction](three_game_language_and_voice_direction_v0_1.md), [content production blueprints](three_game_content_production_blueprints_v0_1.md).

---

## 1. Purpose and production boundary

This document turns the approved-in-principle interaction drafts into an asset plan for later visual design. It identifies scenes, composition, reusable objects, object states, animation requirements, asset identifiers, layout behaviour and fallback states.

It is **not** a visual design, Figma file, illustration, animation, clickable prototype, implementation ticket or approval to change the runtime catalogue. All age-band assignments remain hypotheses. Every asset described below is a requirement or proposal, not an asset already produced.

### 1.1 Shared visual direction

- Create a warm, calm, contemporary children's world. Prefer tactile, recognisable forms and purposeful details over noisy decoration.
- The task object and the action area must dominate the composition. Decorative elements must never compete with the current learning target.
- Use friendly character presence sparingly. A character may invite attention or model an action, but must not solve the task for the child or cover the work area.
- Use clear silhouettes, consistent object proportions and visible contact/alignment relationships.
- Never rely on colour alone. Pair colour differences with shape, outline, pattern, position or labels where appropriate.
- Avoid flashing, rapid zooms, startling transitions, confetti, reward chests, score graphics, countdowns and failure imagery.
- Keep visual language consistent across the three games, while allowing each game a distinct visual identity.
- All essential information must remain available without audio. No visual instruction may depend on reading.
- Build layouts responsively for small Android screens first; do not assume a tablet-sized canvas.

### 1.2 Asset naming and delivery conventions

Use stable IDs below as production identifiers. Suggested filenames use lowercase kebab-case and include the ID, for example `ls-sh-bg-garden-v01.webp`.

Recommended source/delivery approach:
- Editable source: vector artwork (SVG or Figma-native vector layers) wherever practical.
- Raster delivery: transparent WebP or PNG for layered objects; opaque WebP for full backgrounds.
- Prefer separate layers for objects that move, change state or need localisation.
- Keep text out of baked-in illustrations. All child-facing text remains live UI text using the stable string IDs in the language document.
- Do not bake English letters, numbers, or left-to-right arrows into reusable artwork.
- Maintain a source master and export at device-appropriate density. Do not create a separate hand-drawn asset for every screen if a reusable component can safely cover the same role.

Suggested sizing guidance (not a final platform contract):
- Full-screen background: 16:9 composition, with critical content inside a central safe area; export scalable source and test crop on narrow portrait screens.
- Main interactive objects: vector or transparent high-resolution layers; keep edges clean at 1x and 2x display sizes.
- Touch targets: UI hit area at least 48 dp, preferably larger for preschool interactions; visible artwork may be smaller than its hit area.
- Icons: simple vector shapes with a consistent stroke/edge system; never use tiny detail as the only recognition cue.
- Character expression variants: use a small controlled set, not many near-duplicate faces.

### 1.3 Layout, localisation and accessibility

- Design LTR and RTL layouts intentionally. Text blocks and conventional navigation controls may reflow; spatial puzzles and physical relationships must preserve their semantic geometry.
- For Arabic, reserve enough width for natural MSA line wrapping and right-aligned text. Do not mirror object physics, measurement direction, map topology or connection relationships automatically.
- Use mirrored decorative framing only when it does not change task meaning.
- Keep prompts in a stable prompt zone, controls in a separate action zone, and caregiver exit separate from child controls.
- Avoid placing interactive targets near system gesture edges.
- Provide static alternatives for every essential animation and a visible replay option.
- Do not communicate correctness through colour alone or use red/green as the only distinction.
- Check contrast, legibility, visual crowding and target separation on the smallest supported screen before any child-facing trial.

### 1.4 Shared scene-state requirements

Every scene must account for:
1. Normal loaded state.
2. Loading state that does not expose incomplete or misplaced objects.
3. Animation-in-progress state with duplicate taps safely ignored or queued.
4. Reduced-motion/static state.
5. Audio-muted state.
6. Asset-load failure state with a retry and safe exit.
7. Narrow-screen and RTL layout state.
8. Resume state at a safe task boundary, if session resume is later implemented.

No child voice recording, face capture, behavioural analytics or identifiable observation data is required for these visual prototypes.

---

# 2. Gentle Shadow Garden — CE-G05 Shadow Scientists (legacy draft label: LS-C01)

**Age band:** Curious Explorer, 4–5 (approved CE-G05 mapping).  
**Visual learning target:** Notice the shadow of one familiar object becoming larger when that object moves closer to a fixed light source.  
**Visual physics constraint:** The lantern/light source and projection surface remain fixed. The object stays between them. Moving the object toward the light makes the projected shadow larger; moving it toward the surface makes the shadow smaller. The art and animation must show this coherently.

## 2.1 Art direction and composition

A quiet garden corner at a consistent time of day, with one warm lantern, a simple neutral projection surface and enough uncluttered space to see the object-shadow relationship. Avoid a magical or frightening night-time mood. The scene should feel safe, familiar and softly curious.

Use a stable side-on or clear three-quarter view. The light source, object lane and projection surface must be visually legible in one glance. Do not use perspective that makes the object appear to move sideways while its shadow changes for an unexplained reason.

## 2.2 Scene inventory

| Scene ID | Screen | Composition and required visual content |
|---|---|---|
| LS-SH-V01 | SH-S01 Welcome | Establish lantern, watering can, projection surface and visible shadow. One focal action area; no answer choices. |
| LS-SH-V02 | SH-S02 Demonstration | Reuse the same camera and background. Show the watering can at two stable positions on a clearly readable lane; animate object and shadow together. |
| LS-SH-V03 | SH-S03 Prediction | Return to the start pose. Show two large shadow-outcome cards: larger and smaller. Keep both choices equally prominent. |
| LS-SH-V04 | SH-S04 Reveal | Reuse V02 geometry and demonstrate the same movement/result. Overlay no celebratory or punitive effects. |
| LS-SH-V05 | SH-S05 Transfer | Replace watering can with a ball while preserving light, surface, lane, camera and the two meaningful positions. |
| LS-SH-V06 | SH-S06 Completion | Calm garden end state with the lantern, object and shadow as a small recap; leave room for Finish and Explore again controls. |

## 2.3 Asset inventory

| Asset ID | Asset | Required variants / states | Layering and notes |
|---|---|---|---|
| LS-SH-BG-01 | Garden corner background | Daylight-neutral base; optional low-contrast ambience | Static full scene; keep the projection surface visually plain. |
| LS-SH-LGT-01 | Lantern/light source | Off/soft glow; glow must not flicker | Separate from background; position is locked in every scene. |
| LS-SH-SRF-01 | Projection surface | Clean surface with subtle edge/ground contact | Static; same position and scale throughout. |
| LS-SH-OBJ-01 | Watering can | Start position; near-light position; optional neutral idle | Separate movable layer. Shape must clearly read as a watering can after native-language term is confirmed. |
| LS-SH-OBJ-02 | Ball | Start position; near-light position | Separate movable layer for transfer round. |
| LS-SH-SHD-01 | Watering-can shadow | Small and large silhouettes | Must be visibly linked to the can; scale/shape change, not opacity-only change. |
| LS-SH-SHD-02 | Ball shadow | Small and large silhouettes | Same projection direction and surface as the can shadow. |
| LS-SH-LANE-01 | Object movement lane | Start marker and near-light marker | Non-intrusive; may use subtle endpoint markers, never a row of answer slots. |
| LS-SH-CHO-01 | Larger-shadow choice card | Static large-shadow silhouette | Reusable choice component; accessible label supplied by live text. |
| LS-SH-CHO-02 | Smaller-shadow choice card | Static small-shadow silhouette | Same dimensions and visual weight as choice 01. |
| LS-SH-CHR-01 | Garden companion (optional) | Neutral attentive pose; gentle invitation pose | Optional corner presence only. No pointing at the correct choice. Do not let character animation imply light movement. |
| LS-SH-UI-01 | Shared controls | Start, replay, continue, finish, explore again | UI components, not baked into scene artwork. |
| LS-SH-FB-01 | Static fallback scene | Two clear object positions and corresponding shadow examples | Used if animation fails or reduced motion is enabled. |

## 2.4 Animation and state specification

| Animation ID | Trigger | Motion | Constraints |
|---|---|---|---|
| LS-SH-AN-01 | SH-S02 demonstration | Can moves along the lane toward the lantern; shadow grows smoothly | Lantern and surface are pixel-stable; object never crosses behind the light or surface. |
| LS-SH-AN-02 | SH-S04 reveal | Replay AN-01 from the same start/end positions | Deterministic timing and identical geometry. |
| LS-SH-AN-03 | SH-S05 transfer | Ball moves toward lantern; ball shadow grows | Preserve the same physical relationship; do not make the ball bounce as a distraction. |
| LS-SH-AN-04 | Scene entry/exit | Gentle fade or short dissolve | No zoom, shake, flash or rapid parallax. |
| LS-SH-AN-05 | Companion idle (optional) | Very subtle breathing/blink | Must not run continuously if it distracts; freeze during prediction. |

### Required geometric validation

- Draw a fixed light-source anchor and fixed projection-surface plane in the source file.
- Confirm object depth/order: light → object → surface.
- Confirm that the object moves closer to the light, not closer to the surface, in the “shadow grows” animation.
- Confirm the shadow grows in a visually obvious way while remaining attached to the projected region.
- Do not simulate growth by simply enlarging a detached decorative blob.
- Review both object silhouettes to ensure their shadows remain recognisable and physically consistent.
- If the chosen perspective cannot communicate this relationship clearly, change the camera/art construction before producing final assets.

## 2.5 Screen-to-asset mapping

| Screen | Required assets | Required state |
|---|---|---|
| SH-S01 | BG-01, LGT-01, SRF-01, OBJ-01, SHD-01, LANE-01, UI-01 | Can at start; small shadow |
| SH-S02 | Same as SH-S01 | AN-01; shadow grows |
| SH-S03 | BG-01, LGT-01, SRF-01, OBJ-01, SHD-01, CHO-01/02, UI-01 | Start pose; both choice cards visible |
| SH-S04 | Same as SH-S02 | AN-02; calm explanatory reveal |
| SH-S05 | BG-01, LGT-01, SRF-01, OBJ-02, SHD-02, LANE-01, CHO-01/02, UI-01 | Ball transfer; same geometry |
| SH-S06 | BG-01, LGT-01, SRF-01, one object/shadow recap, UI-01 | Static, calm completion |

## 2.6 Visual acceptance checks

- A child can distinguish the object, light source, surface and shadow without reading.
- The object-shadow relationship is visible before a prediction is requested.
- The shadow changes size, not merely darkness or location.
- The lantern and surface do not move between frames or screens.
- The two answer cards are equally legible and not colour-dependent.
- The ball transfer task changes only the object, not the underlying rule.
- The scene remains uncluttered and emotionally calm.
- Arabic layout changes text placement only; it does not reverse the physical scene.

---

# 3. CE-C01 — The Measuring Garden

**Age hypothesis:** Curious Explorer, 4–5.  
**Visual learning target:** Build an end-to-end row of equal measuring tiles, without gaps or overlaps, and compare paths using the same unit.  
**Core visual risk:** If every tile has a pre-drawn slot, the task becomes slot filling rather than informal measurement.

## 3.1 Art direction and composition

A bright, inviting garden path seen from a clear top-down or shallow overhead view. The path should have a distinct start and finish, but no visible measurement ticks or pre-divided slots. Tiles should look like identical repeatable units, not decorative stepping stones of subtly different sizes.

Use a clean neutral path with restrained garden details around the outside. Keep the measurement row and the tile tray visually separate. The garden keeper, if used, stays outside the work area.

## 3.2 Scene inventory

| Scene ID | Screen | Composition and required visual content |
|---|---|---|
| CE-MG-V01 | MG-S01 Meet the path | One straight path, start/finish markers and one sample tile. Demonstrate the first unit touching the start. |
| CE-MG-V02 | MG-S02 Continue the row | Same path with a tray of identical tiles and an emerging row. No individual target slots. |
| CE-MG-V03 | MG-S03 Measure another path | A longer path using the same tile dimension; maintain consistent scale and clear endpoints. |
| CE-MG-V04 | MG-S04 Compare paths | Two completed paths/rows aligned at the same start edge; both rows visible at once. |
| CE-MG-V05 | MG-S05 Repair a row | One deliberate gap OR one deliberate overlap. Do not show both error types in the same initial repair task. |
| CE-MG-V06 | MG-S06 Optional same-unit challenge | Two clearly distinguishable tile-size options and two paths; chosen unit is reused consistently. |
| CE-MG-V07 | MG-S07 Optional equal comparison / finish | Two equal-count path examples in the dedicated equal-length variant; include natural finish/repeat area. |

## 3.3 Asset inventory

| Asset ID | Asset | Required variants / states | Layering and notes |
|---|---|---|---|
| CE-MG-BG-01 | Garden setting | Quiet garden border; no busy detail behind path | Static background, reusable across scenes. |
| CE-MG-PTH-01 | Straight path base | Short 4-unit path, long 6-unit path, repair path, equal-variant path | Geometry must be authored to exact multiples of the tile unit; no visible slots or ticks. |
| CE-MG-MRK-01 | Start marker | Start state and completed-row state | Shape/icon plus position; not colour alone. |
| CE-MG-MRK-02 | Finish marker | Finish state and completed-row state | Distinct from start marker by shape and/or symbol. |
| CE-MG-TIL-01 | Standard measuring tile | Neutral tray state, selected state, placed state, last-placed state | Identical dimensions in every standard-unit round; no stretching to fit. |
| CE-MG-TIL-02 | Optional alternate-size tile | Tray and selected states | Used only in optional unit-consistency challenge; visibly different size and shape cue. |
| CE-MG-TRAY-01 | Tile tray | Empty, available tiles, selected tile | Keep tiles countable and separated; no tiny controls. |
| CE-MG-ROW-01 | Measurement row | Empty, partial, complete | Row is a state assembled from individual tile instances; maintain exact edge-to-edge contact. |
| CE-MG-ERR-01 | Gap example | One clear gap between adjacent tiles | Show the space without red flashing or alarm imagery. |
| CE-MG-ERR-02 | Overlap example | One tile overlaps its neighbour | Use outline/offset to make overlap legible; do not distort tile size. |
| CE-MG-CMP-01 | Comparison frame | Two aligned path rows | Same start baseline and same unit size in fair-comparison rounds. |
| CE-MG-CHR-01 | Garden keeper (optional) | Neutral observing pose; demonstration pose | May demonstrate the first placement only; never obscure path endpoints. |
| CE-MG-UI-01 | Shared controls | Prompt replay, undo last tile, continue, finish, repeat | UI components separate from artwork. |
| CE-MG-FB-01 | Static fallback sequence | Illustrated correct row, gap and overlap examples | Preserves essential information when motion/audio unavailable. |

## 3.4 Measurement geometry and interaction visuals

- Standard tile has one canonical width/height ratio and is reused unchanged.
- Standard path A length equals exactly 4 standard tile lengths; path B equals exactly 6.
- The optional equal-comparison variant uses a separately authored path of 4 tile lengths. Do not silently replace the original 5-unit Path C from the planning data.
- The rendered path must not be stretched to fit the row after tile placement.
- A valid row has no gap and no overlap. Edge-to-edge contact is visible at normal phone scale.
- The tray may show a finite supply, but the child should still make a spatial placement decision.
- Snap assistance may support motor control after a tile is placed near the row; it must not automatically fill the next slot.
- When the child selects a tile, show a clear selected state that is not colour-only.
- Undo removes only the last placed tile and restores it to the tray.
- The gap and overlap examples are separate content states; do not confuse the child with simultaneous defects in the first repair round.

## 3.5 Animation and state specification

| Animation ID | Trigger | Motion | Constraints |
|---|---|---|---|
| CE-MG-AN-01 | Guided first placement | One tile moves from tray to start edge | Demonstrate a single deliberate action; no automatic row completion. |
| CE-MG-AN-02 | Child places tile | Selected tile moves to chosen position and may snap gently to an adjacent edge | Preserve child's spatial decision; no teleporting to a hidden slot. |
| CE-MG-AN-03 | Undo | Last tile returns to tray | Reverse the exact last placement; other tiles remain stable. |
| CE-MG-AN-04 | Comparison reveal | Subtle emphasis traces both rows from shared start | No flashing or rapid counting animation. |
| CE-MG-AN-05 | Repair hint | Gap or overlap is outlined/pulsed once gently | Reduced-motion alternative is a static outline. |
| CE-MG-AN-06 | Scene transition | Short dissolve | Keep the garden/path orientation stable where possible. |

## 3.6 Screen-to-asset mapping

| Screen | Required assets | Required state |
|---|---|---|
| MG-S01 | BG-01, PTH-01, MRK-01/02, TIL-01, TRAY-01, UI-01 | One demonstrated tile at start |
| MG-S02 | BG-01, PTH-01, MRK-01/02, TIL-01, TRAY-01, ROW-01, UI-01 | Partial row and tile placement |
| MG-S03 | BG-01, longer PTH-01 variant, markers, TIL-01, TRAY-01, ROW-01, UI-01 | Six-unit path; same tile dimensions |
| MG-S04 | BG-01, two PTH-01 variants, markers, TIL-01, ROW-01, CMP-01, UI-01 | Rows aligned at same start |
| MG-S05 | BG-01, PTH-01, markers, TIL-01, ROW-01, ERR-01 or ERR-02, UI-01 | Exactly one repair condition |
| MG-S06 | BG-01, two path variants, TIL-01/02, TRAY-01, ROW-01, UI-01 | Optional consistent-unit selection |
| MG-S07 | BG-01, equal-variant paths, markers, TIL-01, ROW-01, CMP-01, UI-01 | Equal-count comparison and stopping point |

## 3.7 Visual acceptance checks

- Standard tiles are visibly identical in size and shape.
- Start and finish are distinguishable without colour alone.
- Paths are exact multiples of the tile dimension.
- No pre-drawn slots turn the activity into simple slot filling.
- Gaps and overlaps are visually clear at phone scale.
- Comparison rows share the same start baseline and unit size.
- Undo and selection states are obvious and recoverable.
- Optional alternate units are not introduced before the core same-unit comparison is understood.
- Arabic text reflows appropriately while the path and measurement geometry remain unchanged.

---

# 4. Map Makers — The Helpful Route (reserve/future concept; outside launch scope)

**Age hypothesis:** Little Builder, 5–6.  
**Visual learning target:** Read a simple top-down map as connected places and plan a valid route from a start to a destination, including an alternate route when one connection is blocked.  
**Map integrity constraint:** Preserve the authored graph relationships. Accept every valid simple path under the current graph rules; do not hard-code only the two example routes. Do not automatically mirror the map for RTL.

## 4.1 Art direction and composition

A friendly illustrated garden/park map viewed from directly above. Locations should be recognisable through distinct silhouettes and landmarks, with clear paths connecting them. The map is a planning space, not a realistic street-navigation lesson. Avoid cars, road crossings, traffic signs or real-world safety claims.

Use a small, readable map with generous spacing between nodes. The start and destination must be visually prominent. Paths should be thick enough for a finger to trace, and nodes large enough to tap. The route trace must remain visually distinct from the underlying path network.

## 4.2 Canonical map topology

Use these stable location IDs and relationships:

| Node ID | Place | Visual landmark suggestion |
|---|---|---|
| H | Home Base (start) | Small friendly home/hut icon |
| G | Garden Gate | Gate/arch landmark |
| P | Pond Lookout | Pond with lily pad |
| L | Little Library | Small book-shaped building or book sign |
| M | Meadow | Distinct flower/grass patch |
| D | Picnic Shelter (destination) | Open shelter/table silhouette |

Canonical undirected edges:
- H—G
- G—P
- P—D
- G—L
- L—M
- M—D
- P—L

The first route task may use H→G→P→D and H→G→L→M→D as visible examples. The graph also permits other valid simple routes. Route validation must use graph connectivity and the current blocked-edge state, not a fixed whitelist of two paths.

In the blocked-edge variation, block P—D only. Keep the remaining topology unchanged; a valid route through L and M remains available. Do not accidentally block P—L or M—D.

## 4.3 Scene inventory

| Scene ID | Screen | Composition and required visual content |
|---|---|---|
| LB-MM-V01 | MM-S01 Meet the map | Entire map visible; H start and D destination highlighted with distinct symbols; all places and connecting paths legible. |
| LB-MM-V02 | MM-S02 Plan a route | Same map and topology; route-building interaction begins at H; destination D remains visible. |
| LB-MM-V03 | MM-S03 Another way | Reuse map; show that more than one valid route can connect H to D. Do not label one as shortest/best. |
| LB-MM-V04 | MM-S04 Connection blocked | Mark edge P—D as unavailable with a clear barrier symbol; preserve all other connections. |
| LB-MM-V05 | MM-S05 Find another way | Child plans a new valid route using remaining edges; show route trace and destination connection. |
| LB-MM-V06 | MM-S06 Map complete | Whole map with chosen valid route highlighted and calm finish/replay choices. |

## 4.4 Asset inventory

| Asset ID | Asset | Required variants / states | Layering and notes |
|---|---|---|---|
| LB-MM-BG-01 | Park/garden map ground | Base terrain, low-detail border | Static top-down base; no decorative paths that look like valid graph edges. |
| LB-MM-NOD-01 | Home Base node (H) | Neutral, start-highlighted, visited | Unique landmark silhouette; stable centre coordinate. |
| LB-MM-NOD-02 | Garden Gate node (G) | Neutral, available, visited/current | Unique landmark silhouette. |
| LB-MM-NOD-03 | Pond Lookout node (P) | Neutral, available, visited/current | Pond/lily pad landmark; avoid tiny detail. |
| LB-MM-NOD-04 | Little Library node (L) | Neutral, available, visited/current | Book/building landmark; distinguish from destination. |
| LB-MM-NOD-05 | Meadow node (M) | Neutral, available, visited/current | Flower/grass landmark; not just a colour patch. |
| LB-MM-NOD-06 | Picnic Shelter node (D) | Neutral, destination-highlighted, reached | Destination shape/icon distinct from start. |
| LB-MM-EDG-01 | Map path segment | Normal, route-selected, blocked | Build from explicit graph edge instances; do not add decorative connecting lines that imply edges. |
| LB-MM-ROU-01 | Route trace | Empty, active partial route, completed route | Separate overlay above path; use line + node markers, not colour alone. |
| LB-MM-BLK-01 | Blocked connection marker | Barrier across P—D; static fallback | Clearly marks only the P—D edge unavailable; does not obscure adjacent P—L path. |
| LB-MM-MRK-01 | Start marker | Start label/icon and current-position state | Use icon + shape; label is live UI text. |
| LB-MM-MRK-02 | Destination marker | Destination label/icon and reached state | Different shape from start marker. |
| LB-MM-CHR-01 | Map helper character (optional) | Neutral, inviting, observing | May introduce the map; must not point out the route. |
| LB-MM-UI-01 | Shared controls | Replay prompt, undo last node, reset route, continue, finish | Separate from map artwork. |
| LB-MM-FB-01 | Static map fallback | Full map with nodes, edges, blocked state and sample route | Used if route animation or audio fails. |

## 4.5 Map layout and graph integrity

- Create one canonical map coordinate system and keep node positions stable across all map scenes.
- Place nodes with sufficient distance for path tracing and tap targets. Avoid line crossings where possible; if unavoidable, visually clarify that crossing lines do not create a connection.
- Every visible path segment must correspond to one canonical graph edge.
- Do not let decorative fences, streams or flower borders look like traversable edges.
- A route is valid if it starts at H, ends at D, follows existing unblocked edges and does not revisit a node in v0.1.
- Accept all valid simple paths under those rules; do not rank by length or label one route as superior.
- When P—D is blocked, show a barrier directly across that edge and keep P—L, L—M and M—D visibly open.
- Keep the map's spatial orientation and topology identical in English and Arabic. Reposition the text/prompt panel for RTL, but do not mirror the graph or swap node connections.
- Ensure route traces sit above path lines and below node labels/icons so the chosen sequence remains legible.

## 4.6 Animation and state specification

| Animation ID | Trigger | Motion | Constraints |
|---|---|---|---|
| LB-MM-AN-01 | Map entry | Gentle fade-in of map, then start/destination emphasis | No sweeping camera or moving node positions. |
| LB-MM-AN-02 | Node selected | Subtle outline/scale emphasis on the selected node | No bounce that shifts its hit target. |
| LB-MM-AN-03 | Route extension | Trace line appears along the selected valid edge to the next node | Only draw along an actual unblocked edge; never jump across the map. |
| LB-MM-AN-04 | Undo/reset | Remove last route segment or clear route in reverse order | Preserve node and edge geometry. |
| LB-MM-AN-05 | Block edge | Barrier appears across P—D | Do not animate other edges or imply the pond itself is closed. |
| LB-MM-AN-06 | Route completion | Calm trace emphasis from H to D | No stars, medals, speed effects or shortest-route badge. |
| LB-MM-AN-07 | Scene transition | Short dissolve | Keep map orientation stable. |

## 4.7 Screen-to-asset mapping

| Screen | Required assets | Required state |
|---|---|---|
| MM-S01 | BG-01, NOD-01..06, EDG-01, start/destination markers, UI-01 | Full canonical graph |
| MM-S02 | Same map assets, ROU-01, UI-01 | Active partial route from H |
| MM-S03 | Same map assets, ROU-01, UI-01 | Show two example valid routes sequentially or as clear alternatives |
| MM-S04 | Same map assets, BLK-01, UI-01 | Only P—D blocked |
| MM-S05 | Same map assets, BLK-01, ROU-01, UI-01 | New valid route through remaining connections |
| MM-S06 | Same map assets, ROU-01, UI-01 | Completed valid route; natural stopping point |

## 4.8 Visual acceptance checks

- All six locations are distinguishable by silhouette/landmark, not colour alone.
- Every visible connection matches the canonical graph.
- No false edge is introduced by decorative artwork.
- The P—D blocked state does not obscure or disable P—L.
- Route trace follows connected edges and never jumps between non-adjacent nodes.
- More than the two example routes can be accepted when valid under the graph rules.
- No shortest-path scoring, route ranking or time pressure is shown.
- RTL does not mirror or alter the graph topology.
- The map remains legible and tappable on a small portrait screen.

---

# 5. Cross-game asset reuse and consistency

Reuse only assets that genuinely serve the same function. A shared UI component may be reused; a learning object should not be reused merely to save illustration effort if it weakens recognition or conceptual clarity.

| Shared family | Reuse rule |
|---|---|
| Prompt panel and replay control | Shared component; supports LTR/RTL text layout and optional audio. |
| Primary/secondary buttons | Shared hit-area, focus and pressed-state behaviour. |
| Caregiver exit control | Shared protected location; visually separate from child task. |
| Transition treatment | Shared short fade/dissolve; no game-specific reward effects. |
| Character system | Shared style guide may be reused, but each game character's role and pose must fit its learning context. |
| Feedback outlines | Shared visual grammar; shape/pattern plus optional colour, never colour alone. |
| Backgrounds and task objects | Do not reuse across games unless the object is genuinely the same and does not blur the learning concept. |

# 6. Production handoff checklist

Before creating final artwork:
- [ ] Owner reviews the three scene plans and any terminology-dependent object choices.
- [ ] Early-childhood educator reviews visual load, age fit and whether imagery gives away the answer.
- [ ] Native English and MSA reviewers confirm object recognition and child-facing terminology.
- [ ] Accessibility review checks contrast, target sizes, reduced motion, audio-off use and RTL.
- [ ] Shadow scene receives a geometry/physics check before animation production.
- [ ] Measuring Garden receives a tile/path geometry check before asset export.
- [ ] Map Makers receives graph/edge verification before map illustration is finalised.
- [ ] Asset IDs and source layers are maintained consistently.
- [ ] Every animated scene has a static fallback.
- [ ] Small-screen crop and legibility are checked before any child-facing session.

# 7. Open decisions and risks

1. **Shadow projection surface:** choose wall/screen/ground plane and maintain one coherent perspective across all scenes.
2. **Watering can terminology:** final English and MSA object labels must match the illustrated object and be confirmed by native reviewers.
3. **Measuring tile terminology:** decide whether the child-facing English term is “measuring tile” or “stepping tile”; artwork should not force a misleading name.
4. **Map placement:** approve the canonical node coordinates after a paper layout check; preserve the graph, not an arbitrary screen orientation.
5. **Character presence:** decide whether each game needs a guide character at all. Removing a character is preferable to adding distraction.
6. **Portrait composition:** final responsive layout needs real device checks; 16:9 is an art-composition reference, not a requirement to letterbox the portrait game.

# 8. Evidence and approval status

- This document is an E0 asset/scene specification draft.
- No artwork, Figma layers, animation files or exported assets are claimed as created.
- No visual review, educator approval, native-language approval, accessibility audit, device validation or child testing is claimed.
- No runtime, database, analytics, catalogue, subscription or production data was changed.
- This document does not authorize implementation. A separate owner decision is required before clickable wireframes, asset creation or runtime work.

**End of document.**
