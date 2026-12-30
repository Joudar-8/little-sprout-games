# The Gentle Shadow Garden — Visual Art Direction Brief v1

**Status:** Art-direction proposal for critique. Not an approved brand system, commissioned artwork, final palette, or production asset specification.  
**Audience hypothesis:** Little Sprout, ages 3–4.  
**Purpose:** Give the next visual-design pass a clear target without polishing an interaction or scientific model that has not yet been validated.

## 1. Visual design objective

The child should understand the physical relationship before noticing the decoration:

**lantern → one movable object → fixed screen → visible shadow**

The scene should feel like a quiet, welcoming garden workshop at early evening. It must not feel dark, spooky, magical in a way that confuses the science, or visually busy.

The visual hierarchy is:

1. the moving object and its position;
2. the shadow on the screen;
3. the fixed lantern and the path;
4. short supporting instruction;
5. optional atmosphere and character detail.

If a decorative element competes with the shadow, remove it.

## 2. Recommended visual language

- Original 2D illustration with rounded, recognisable silhouettes and controlled outline weight.
- Friendly and tactile, but not infantile; avoid generic emoji, clip-art, glossy 3D buttons and random mixed illustration styles.
- Use a small number of large shapes. Important objects must remain recognisable at 320 px viewport width.
- Keep the object and its cast shadow recognisably related: same defining outline, different fill and scale.
- Keep the shadow a neutral dark silhouette on a pale, clearly bounded screen plane.
- Use restrained texture in the background only. No texture over the screen or shadow.
- Use one consistent light direction and perspective throughout every scene.
- Avoid rapid blinking, pulsing, particles, confetti, shake and unnecessary looping motion.

## 3. Scene composition

### Stable elements
- **Lantern:** warm, friendly, clearly identifiable as a light source. Its glow is subtle and does not obscure the object.
- **Track:** one straight, high-contrast path between lantern and screen, with two clear endpoint markers and an optional middle marker.
- **Screen:** pale, upright, broad enough to show the entire projected silhouette. It must read as a screen/wall, not as a card floating over the scene.
- **Ground:** simple and quiet, with no extra paths or competing lines.

### Moving element
- **Flower pot:** the primary demonstration object. Use a simple, filled silhouette with a recognisable rim and body. Avoid flowers or leaves that create a more complex shadow than the child needs to compare.
- **Watering can:** the transfer object. Preserve one or two distinctive features (handle and spout) while keeping its silhouette simple enough to compare at phone size.

### Supporting character
The storyboard proposes a small firefly guide, but the current HTML prototype does not contain one. Do not add it automatically. First compare a no-character scene against a restrained firefly placement. If included, keep it outside the path and screen, use a calm neutral pose, and never let it point to or reveal the correct answer.

## 4. Colour roles — not final colour approval

Use the candidate shared palette in `new_first_game_design_foundation_v1.md` only as a starting point:

- **Ink:** outlines, text and high-contrast structure.
- **Paper / white surface:** screen plane and calm interface surfaces.
- **Meadow / Leaf:** limited garden and path accents.
- **Sun:** lantern body and glow; never small white text on a yellow surface.
- **Clay or Sky:** one object accent at a time, not semantic correctness.
- **Shadow:** dark neutral silhouette, independent of the object's decorative colour.

Do not use colour to communicate correct/incorrect, near/far or larger/smaller. Use position, shape, size, labels and state indicators together. Verify contrast in grayscale and with colour-vision simulation before production.

## 5. Screen-by-screen art treatment

| Screen | Visual priority | Remove or reduce |
|---|---|---|
| Welcome | Whole scene, clear lantern/object/screen relationship | Decorative garden detail |
| Demonstration 1 | Object movement and shadow growth are simultaneous and easy to follow | Character animation, extra motion |
| Demonstration 2 | Same object and screen; reverse movement and smaller shadow | Any change in camera, light or screen |
| Prediction | Two equally prominent shadow choices; no answer cue | Glow, green tick, celebratory colour, character pointing |
| Reveal | Actual shadow visibly corresponds to object position; side-by-side comparison is legible | Confetti, score, star rating |
| Finish | Calm stopping point and optional replay | Auto-launch, reward ladder, urgency |

## 6. Asset production list

Do not commission or generate the full set until the science reviewer confirms the scene and projection model.

| Asset | Required variants | Review focus |
|---|---|---|
| Lantern | Main view; optional subtle glow layer | Light direction is unambiguous |
| Screen | Front-facing pale screen with clear boundary | Shadow stays fully inside its plane |
| Track and markers | Near-lantern, middle, near-screen | Markers remain readable at phone size |
| Flower pot | Object silhouette and matching shadow | Same outline; no confusing extra detail |
| Watering can | Object silhouette and matching shadow | Handle/spout remain recognisable |
| Firefly (optional) | Neutral, curious, reassuring poses | Does not distract or give away answers |
| UI controls | Primary, secondary, selected, focus, disabled | Consistent, large and non-colour-only states |

All assets need source files, creator, licence/rights, version, intended use, locale-independent artwork and documented approval. Keep text out of images.

## 7. Motion direction

Motion exists only to reveal cause and effect.

- Move the object along the track; do not move the lantern or screen.
- Update the shadow in the same visual beat as object movement.
- Use a short, smooth transition with a clear pause at the end state.
- Under reduced-motion settings, show a clear static before/after state instead.
- Never animate the shadow independently in a way that could contradict object position.
- Do not auto-play the next round.

The current HTML scene is schematic. Its shadow scaling is a bounded visual approximation, not validated optics. Final art must not make it appear more scientifically precise than it is.

## 8. Mobile composition and accessibility

- Design at 320 px and 360 px widths first, then scale upward.
- Keep the entire screen plane and shadow visible without horizontal scrolling.
- Keep choice targets large and separated; target at least 48 CSS px, preferably larger for this age group.
- Maintain visible keyboard focus and clear selected states using shape/border/check mark, not colour alone.
- Keep Arabic text RTL while preserving the physical scene's reviewed spatial orientation.
- Do not bake directional words, labels or numbers into artwork.
- Review enlarged text, line wrapping, screen-reader descriptions and grayscale output.
- Ensure all essential information remains available without sound.

## 9. Required art review before production

- [ ] Early-years educator confirms the scene is understandable for the proposed age band.
- [ ] Science reviewer confirms the light/object/screen depiction and shadow relationship.
- [ ] Visual designer checks object/shadow silhouette consistency.
- [ ] Screen-plane readability is checked at 320 px and 360 px.
- [ ] Prediction screen does not visually reveal the answer.
- [ ] Contrast and grayscale checks pass; no instruction relies on colour alone.
- [ ] Arabic RTL layout and physical scene orientation are reviewed by a fluent early-years language reviewer.
- [ ] Optional firefly is tested against a no-character version for distraction.
- [ ] Asset source, rights, creator and version are documented.

## 10. Decision boundary

This brief authorises only visual exploration and critique. It does not approve final colours, characters, illustrations, production assets, Android runtime integration, replacement of game #18, or release.

**Next design action:** create two low-detail visual treatments of the same stable scene — one without a character and one with a small firefly guide — then review which better directs attention to the object and shadow. Do not produce a large asset batch yet.


## 11. Low-detail comparison artifact

A side-by-side vector exploration is available at `docs/prototypes/gentle-shadow-garden-art-direction-comparison-v1.html`. It keeps the physical scene consistent and compares a no-character baseline with a small, static firefly placed away from the object path and screen. The artifact is intended to expose the distraction trade-off, not to choose a winner. Its ray cone and shadow silhouette are schematic and must not be interpreted as validated optics.

## 12. Comparison outcome and next visual baseline

The paired vector exploration in `docs/prototypes/gentle-shadow-garden-art-direction-comparison-v1.html` is a controlled comparison of two compositions, not a usability result.

**Provisional baseline: Variant A (no character).** The learning task already contains four meaningful visual elements (light source, movable object, path, screen/shadow). A guide character adds a fifth attention target without yet having a defined instructional function. Keep Variant B as a comparison candidate only.

Reconsider a firefly only if a later formative review identifies a concrete need it can solve (for example, emotional reassurance or a clear transition cue) and the character can perform that role without pointing to the answer, moving during prediction, covering the shadow, or competing with the object.

Before final art, test the shadow and object at 320 px and 360 px widths, check the watering-can silhouette, and validate the visual model against `docs/gentle_shadow_garden_geometry_science_review_v1.md`. The current scene uses a bounded qualitative approximation; do not describe it as a physics simulation.

**Decision boundary:** this provisional no-character baseline authorises only the next low-fidelity exploration. It does not approve final illustrations, runtime integration, replacement of #18, or a child-facing release.