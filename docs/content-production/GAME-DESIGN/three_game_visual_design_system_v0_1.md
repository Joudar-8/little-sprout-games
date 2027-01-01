# MontiSprout — Three-Game Visual Design System (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Visual-direction reference for design review. This is a specification, not approved brand artwork, a visual mockup, a Figma file, a clickable prototype or production UI. Specialist review of subject areas is owner-confirmed as completed.

## 1. Purpose and design position

This system preserves visual-direction work for two current launch-game design directions and one reserve concept:

- **The Gentle Shadow Garden / CE-G05 Shadow Scientists** — noticing light, object position and shadow size.
- **The Measuring Garden** — measuring and comparing lengths with equal informal units.
- **Map Makers — The Helpful Route** — reserve/future concept only; outside the 30-game launch scope.

The games should feel like parts of one thoughtful children's product, but they must not look like the same game with different backgrounds. Each visual identity should communicate its learning task at a glance.

### Shared principles

1. **Calm, not sleepy:** warm and welcoming, with enough contrast and visual energy to hold attention.
2. **Purposeful simplicity:** every visible object should support orientation, comprehension, interaction or atmosphere.
3. **Concrete before decorative:** show the real learning object clearly; avoid ornamental details around the task.
4. **Warm and respectful:** child-friendly without babyish proportions, exaggerated facial expressions or noisy reward effects.
5. **Predictable interaction:** consistent placement and shape for controls across games.
6. **Room to think:** generous whitespace; avoid filling every empty area.
7. **Inclusive by design:** do not encode correctness, danger or progress through colour alone.
8. **No pressure mechanics:** no countdown display, streaks, leaderboards, score fireworks, flashing or punitive red error screens.

## 2. Shared colour tokens

These are initial proposals, not final brand decisions. They require contrast testing in actual components, both themes if themes are later supported, and across English/Arabic text. Do not claim WCAG compliance until measured.

| Token | Proposed HEX | Intended use |
|---|---:|---|
| `canvas-warm` | `#FFF8EF` | Main warm off-white background |
| `surface` | `#FFFFFF` | Cards and task panels |
| `ink-primary` | `#263238` | Main text and important outlines |
| `ink-secondary` | `#52616A` | Supporting text and labels |
| `line-soft` | `#D9DED9` | Dividers and quiet boundaries |
| `green-primary` | `#39745B` | Main positive action and nature accents |
| `green-soft` | `#DDEBDD` | Soft green surfaces |
| `blue-primary` | `#356B86` | Water, sky and secondary action accents |
| `blue-soft` | `#DCEBF1` | Quiet blue surfaces |
| `sun-primary` | `#E6B64C` | Small warm highlights; not small text on white |
| `clay-primary` | `#B96D52` | Earth/clay accent and selected illustration details |
| `clay-soft` | `#F2E0D7` | Warm supporting surfaces |
| `focus-ring` | `#245E9A` | Keyboard/accessibility focus indicator |
| `disabled-fill` | `#E8E9E6` | Disabled control background |
| `disabled-ink` | `#687176` | Disabled label; verify contrast in context |

### Colour rules

- Primary text uses `ink-primary`; do not place body text over busy illustrations.
- Yellow is an accent, not a default text colour or the only indication of selection.
- Correct/accepted states combine a shape or icon, a short supportive phrase and colour.
- Error/recovery states use neutral guidance and a clear next action, not red alarm styling.
- Keep the map's route distinguishable through line style/width and node sequence as well as hue.
- Shadow size and position must remain legible in grayscale.
- Validate text and non-text contrast after component dimensions and actual font weights are selected.

## 3. Typography

### Requirements

- Use a readable rounded or humanist sans-serif with full Arabic shaping support, clear Arabic punctuation, numerals and diacritics where needed.
- English and Arabic are authored as parallel language experiences. Do not assume the same line breaks, width or word count.
- Arabic must be tested with actual strings, not just sample glyphs. Verify joining, baseline, punctuation, mixed numerals and fallback behaviour.
- Avoid thin weights, condensed display fonts, all-caps child prompts and long italic passages.
- Use sentence case for English. Use natural MSA phrasing and correct Arabic punctuation for Arabic.

### Initial type scale (logical px at 360 × 800 reference)

| Style | Size / line height | Use |
|---|---|---|
| Display | 28 / 34 | Short welcome or game title only |
| Screen heading | 23 / 30 | Main screen title |
| Child prompt | 20 / 28 | Main spoken/on-screen instruction |
| Body | 17 / 25 | Supporting explanation |
| Button | 17 / 22, medium/semibold | Action label |
| Helper | 14 / 20 | Secondary caregiver-facing or contextual text |
| Micro-label | 12 / 16 | Rare metadata only; never essential child instruction |

These are starting values. Increase sizes if actual child comprehension or device testing indicates a need. Do not shrink Arabic to force it into an English-sized text box.

### Font selection gate

Candidate fonts must be checked for:
- Arabic and Latin coverage in the same family or a deliberately paired family.
- Readability at small phone sizes.
- Correct Arabic shaping on supported Android versions.
- Licence and redistribution permissions.
- Consistent rendering in the app's chosen font-loading approach.

No font is selected or licensed by this document.

## 4. Shape, line and component language

### Shape language

- Prefer rounded rectangles with moderate corner radii, soft organic curves and clear silhouettes.
- Use circles for simple selectable positions or map nodes where their meaning is obvious.
- Avoid excessive pill shapes, tiny decorative dots and complex layered frames.
- Use one consistent outline family. Suggested illustration outlines: 2–3 logical px at reference size; task-critical boundaries may use 3–4 px.
- Keep outlines dark enough to separate objects from the background without making the artwork harsh.

### Shared components

| Component | Visual direction | Behavioural states |
|---|---|---|
| Main action | Solid green rounded rectangle, high-contrast label, clear verb | Default, pressed, focused, disabled |
| Secondary action | White or soft neutral fill with ink outline | Default, pressed, focused, disabled |
| Choice tile | Large rounded surface with a clear icon/object and optional label | Unselected, selected, focused, unavailable |
| Prompt panel | Quiet surface, one primary instruction, optional speaker control | Static; no bouncing prompt |
| Progress cue | Small sequence markers or section labels; no score | Current, completed, upcoming |
| Feedback panel | Calm neutral/soft green surface and concise text | Accepted, try-again, explanation |
| Exit/parent control | Consistent location, visually separate from child task | Available; protected by parent gate where required |

### Touch and focus

- Target at least 48 × 48 logical dp for primary interactive controls; larger is preferable for preschool children.
- Keep sufficient spacing between adjacent touch targets.
- Do not rely on hover.
- Provide visible pressed and focus states; focus must not be conveyed by colour alone.
- Disabled controls must remain understandable and must not look like active controls.
- Avoid accidental activation when a child taps near a control's edge.

## 5. Illustration and material direction

### Illustration style

Use a polished, tactile 2D illustration language with:
- Simple, recognisable silhouettes.
- Gentle asymmetry and natural proportions.
- Soft, controlled texture rather than noisy grain.
- Light shading that clarifies form, not dramatic cinematic lighting.
- Small details only where they help identify an object or establish a setting.
- Consistent perspective within each scene.

Avoid:
- Generic glossy 3D toy aesthetics.
- Overly thin outlines or photorealistic textures.
- Excessive gradients, sparkles, confetti or decorative particles.
- Unnecessary facial expressions on inanimate learning objects.
- Background details that compete with the task.

### Material cues

- Garden objects: matte painted wood, paper, leaves, soil and simple ceramic.
- Measuring tiles: clearly identical physical units, with restrained material texture.
- Map: flat printed-paper or tabletop map language; route and nodes remain crisp and readable.

Texture must never obscure object boundaries, unit edges, map connections or shadow contours.

## 6. Character and companion policy

Characters are optional, not mandatory on every screen. A companion may welcome the child, model one action or acknowledge effort, but should not narrate every step or compete with the learning object.

- Use a small, stable set of familiar human/animal characters across the product only where they add warmth or continuity.
- Human characters use human names; animal characters use distinct animal-appropriate names.
- Keep character proportions, clothing, colours and facial features consistent across assets.
- Avoid making a character's expression the sole carrier of correctness or emotion.
- Do not place a character over the task area or animate them during a child's precision action.
- No character should shame, rush or express disappointment when the child makes a mistake.

Character designs are not created or approved by this specification.

## 7. Game-specific visual identities

### 7.1 Gentle Shadow Garden — CE-G05 Shadow Scientists: light, object and shadow

**Visual mood:** quiet morning garden, warm daylight, uncluttered and observational.

**Palette emphasis:** warm canvas, leaf greens, muted sky blues and restrained sun accents.

**Core visual hierarchy:**
1. Light source.
2. One familiar object between light source and receiving surface.
3. Clearly visible shadow on the surface.
4. Two large prediction choices (larger / smaller shadow), plus a separate neutral “Not sure” control as part of the baseline interaction.

**Geometry and science constraints:**
- Keep the light source and receiving surface fixed during the core comparison.
- Keep the object between the source and surface.
- Moving the object closer to the light source makes the shadow larger; moving it closer to the receiving surface makes it smaller, within the intended simplified setup.
- Show a distinct, readable shadow silhouette. Do not use decorative blur that makes its boundary ambiguous.
- Do not move the lamp, surface and object simultaneously.
- Keep the object and shadow visually linked; use consistent orientation and scale cues.
- Any final illustration must be checked against the actual geometry before use in child-facing teaching.

**Screen treatment:** use one large central stage. Show two large, equally weighted prediction cards for larger and smaller shadow, plus a separate neutral “Not sure” text control as part of the baseline. It is not a third scored card. Do not introduce a slider in v0.1.

**Motion:** a short, smooth object movement followed by the shadow changing. Avoid flashing or exaggerated elastic motion. Provide a reduced-motion transition (crossfade or static before/after state).

### 7.2 The Measuring Garden — equal units and length comparison

**Visual mood:** bright, practical garden workbench; calm and organised rather than busy.

**Palette emphasis:** greens and warm neutrals, with blue used for secondary path or measurement cues.

**Core visual hierarchy:**
1. Start and end of the path.
2. Identical measuring tiles.
3. The measured row and any visible gap/overlap.
4. A clear comparison between paths.

**Measurement constraints:**
- All tiles used as units in a comparison must have exactly the same visual length and thickness.
- The tile's physical dimensions must remain consistent across the screen and all rounds.
- A placed tile must align edge-to-edge with the previous tile; gaps and overlaps should be visible enough to notice without a harsh error state.
- Path boundaries and endpoints must be visually clear.
- Do not use a centimetre ruler or numeric units in the initial informal-measurement experience.
- Do not use perspective or shadows that make identical tiles appear different lengths.

**Screen treatment:** place the path horizontally in the task area with generous room for tiles. Use tap-to-place as the primary action; do not make drag precision a prerequisite.

**Motion:** tile placement is short and deliberate. A misplaced tile can return gently to the tray or remain available for correction. No snapping animation that hides a gap/overlap before the child can notice it.

### 7.3 Map Makers — The Helpful Route (reserve/future concept; outside launch scope)

**Visual mood:** friendly illustrated park/mini-village map, viewed from directly above; exploration without urgency.

**Palette emphasis:** paper-like warm neutral base, green land areas, muted blue water and high-contrast route lines.

**Core visual hierarchy:**
1. Start point.
2. Destination.
3. Recognisable landmarks/nodes.
4. Available connections.
5. The child's selected route.

**Canonical graph must be preserved exactly:**
- Nodes: H (Home Base), G (Garden Gate), P (Pond Lookout), L (Little Library), M (Meadow), D (Picnic Shelter).
- Edges: H–G, G–P, P–D, G–L, L–M, M–D, P–L.
- In the later blocked-edge round, P–D is unavailable; the route through G–L–M–D remains valid.
- Accept all valid simple paths in the defined graph; do not hard-code only two routes.
- Do not add an L–D connection to make a layout easier.
- Do not use decorative paths that look like navigable edges.
- Do not change the graph topology to fit an attractive illustration. The final map composition must be designed around the graph.

**Node design:** nodes need distinct shapes/icons and labels or accessible spoken names. Start and destination should differ by shape/icon and label, not colour alone.

**Route design:** use a clear continuous line with a visible selected state. Blocked edges should use a different line treatment and an explicit symbol or barrier, not colour alone.

**Screen treatment:** top-down map, stable node positions within a round, large touch targets and no unnecessary miniature landmarks. Avoid map rotation or perspective.

**Motion:** route segments appear progressively in response to child selection. Reduced-motion mode can display the selected path immediately. No animated vehicle racing to the destination.

## 8. Layout, portrait and RTL rules

**Reference viewport:** 360 × 800 logical px, portrait-first. This is a design reference, not a claim that every device has this exact viewport.

Shared screen zones:
1. Safe-area/header zone with parent exit control.
2. Stage cue or short title.
3. Main child prompt.
4. Task canvas.
5. Primary action or choice controls.
6. Bottom navigation/continuation area when needed.

Rules:
- Respect Android status/navigation bars and device cut-outs.
- Keep critical actions away from screen edges.
- Do not make the task canvas so small that the child must use precise gestures.
- Support smaller and larger screens by reflowing, not simply scaling every element.
- Avoid vertical scrolling within a core interaction round unless specifically justified.
- Keep the child task visible when a prompt or feedback panel appears.

### RTL behaviour

- Mirror text alignment, reading order, and directional UI affordances where semantically appropriate.
- Do not mirror physical-world diagrams, shadow geometry, map topology, object handedness or measurement direction automatically.
- The map's graph connections and node identities remain exactly the same in Arabic.
- Use logical start/end layout constraints rather than hard-coded left/right for text and common UI.
- Check mixed Arabic/Latin labels and numerals for bidi correctness.
- The physical order of task objects must remain pedagogically correct, not mirrored merely for visual symmetry.

## 9. Motion, sound and reduced-motion direction

### Motion tokens

- **Micro feedback:** 120–180 ms, subtle opacity or scale change.
- **Object placement:** 160–240 ms, direct and predictable.
- **Scene transition:** 180–260 ms, simple fade or short positional transition.
- Durations are initial guidance; avoid motion that delays the child's next action.

No looping idle animation on task-critical objects. No continuous character bouncing, flashing, confetti or reward bursts.

### Sound

- Use short, soft interaction sounds only where they provide useful confirmation.
- Spoken prompts should be clear, natural and paced for the age band.
- Do not use sound as the only feedback channel.
- Provide a visible speaker/mute control and respect device/app sound settings.
- No final TTS or voice recordings are implied by this document; native-language review and recording direction remain separate gates.

### Reduced motion and sensory access

- Provide static or fade alternatives for movement.
- Avoid sudden loud sounds, rapid visual changes and repeated sound loops.
- Ensure all essential information remains available without audio.
- Do not use vibration as the only indication of a state.

## 10. Iconography

- Use simple, familiar, filled or medium-weight line icons with consistent visual weight.
- Icons must be paired with text or spoken labels when their meaning is not obvious.
- Avoid relying on abstract icons for preschool instructions.
- Use the same icon for the same action throughout the product.
- Do not use emoji as production UI icons.
- Ensure icon silhouette remains recognisable at 24–32 logical px.

## 11. Asset production and naming

### Asset naming

Use stable IDs and descriptive names. Suggested pattern:

`MS_[GAME]_[SCENE]_[ASSET]_[STATE]_[LANG/VARIANT]_v01`

Examples:
- `MS_SH_S03_LAMP_STATIC_v01`
- `MS_SH_S03_OBJECT_NEAR_LIGHT_v01`
- `MS_MG_S04_TILE_UNIT_DEFAULT_v01`
- `MS_MM_S02_NODE_GARDEN_GATE_v01`

Use language suffixes only for text baked into an asset. Prefer live/localised text rather than baked text.

### Export guidance

- Prefer vector assets for simple UI icons and scalable shapes.
- Use raster images for textured illustrations where vector is unsuitable.
- Export transparent assets with clean edges and no unintended matte.
- Provide source files and documented export dimensions.
- Keep background, foreground, character, object and interaction layers separate where animation or localisation may require it.
- Avoid embedding essential labels in background art.
- Record asset owner, source, licence, version and review status in the asset register.
- No asset should be marked approved until visual, educational, accessibility and language checks are complete.

### Component inventory for later visual mockups

- App canvas and safe-area frame.
- Header/parent exit control.
- Game title and stage cue.
- Prompt panel and audio control.
- Primary/secondary buttons.
- Choice tile.
- Progress cue.
- Feedback panel.
- Shadow stage and position selector.
- Measuring path, tile tray and tile unit.
- Map node, map edge, blocked edge and selected route.
- Character/companion slot (optional).
- Loading, unavailable and recovery states.

## 12. Quality and approval checklist

Before any visual system is approved:
- [ ] Owner accepts the overall visual direction and palette.
- [ ] Actual English and MSA Arabic strings are rendered and checked.
- [ ] Arabic font coverage, shaping, punctuation and bidi behaviour are verified on Android.
- [ ] Text and non-text contrast are measured in actual components.
- [ ] Touch targets and spacing are reviewed at the reference viewport and smaller screens.
- [ ] Colour-independent state cues are present.
- [ ] Shadow geometry is scientifically and visually checked.
- [ ] Measuring tiles are demonstrably identical in size.
- [ ] Map graph matches the canonical node/edge list exactly.
- [ ] Reduced-motion and no-audio use remain understandable.
- [ ] Asset licences and export quality are documented.
- [ ] Early-childhood educator and accessibility review are completed.
- [ ] Child-facing visuals are tested appropriately with caregiver consent and safeguarding.

## 13. Explicit non-goals and status

This document does not:
- Create or approve illustrations, characters, logos, mockups or Figma assets.
- Select a final font or establish a legally cleared brand identity.
- Claim contrast, accessibility, educational or child-testing compliance.
- Change application code, runtime assets, database, game catalogue, subscription logic or production data.
- Authorise implementation or release.

**Evidence status:** E0 visual-direction proposal. Owner review is required before visual mockups. Native-language, educator, accessibility and child-formative review remain outstanding.
