# Gentle Shadow Garden — geometry and science review note v1

**Status:** design-review note only. It is not a validated optics model, educator approval, or permission to change the runtime game.

## 1. Learning claim to preserve

For a fixed light source and a fixed screen, moving an opaque object along the line between them changes the size of its projected shadow. In the simplified point-source model, moving the object closer to the source makes the shadow larger; moving it closer to the screen makes it smaller.

The child-facing claim should remain narrow. Do not generalise this one setup into claims about every real-world shadow, where source size, shape, distance, multiple lights, and surface geometry also matter.

## 2. Geometry implied by the current prototype

The current scene uses approximate horizontal coordinates:
- Lantern/light reference: x = 74
- Screen plane: x = 520
- Movable object: x = 110 + 4.4 × position, where position is 10–90

For an ideal point source and a screen perpendicular to the source-object axis, the geometric magnification is:

    M = (screenX - sourceX) / (objectX - sourceX)

With the coordinates above:

    M = 446 / (objectX - 74)

The current prototype instead uses:

    clamp(474 / (objectX - 74), 0.82, 1.8)

This is a bounded visual approximation, not the point-source magnification formula. The constant 474 does not match the scene's 446-unit source-to-screen distance, and the clamp suppresses much of the expected growth near the lantern. Therefore the current animation should not be described as a quantitatively accurate geometric projection.

## 3. Why the point-source formula is not automatically a production fix

The lantern is drawn as a visible object with a glowing area, not a mathematically dimensionless point. A real extended source produces a penumbra (soft edge) as well as an umbra (full shadow). The apparent edge and size depend on the source's physical size and the distances among source, object, and screen.

The current illustration uses a single hard-edged silhouette. That may be acceptable as an intentionally simplified visual model for preschoolers, but it must be a conscious educational choice. A developer should not silently replace the current clamp with a very large exact point-source scale: the resulting silhouette could be clipped, overlap the scene, or imply a precision the lantern artwork does not support.

## 4. Recommended modelling decision before changing code

### Option A — explicitly schematic, recommended for the next child-facing concept test
- Preserve the qualitative relationship only: near lantern = larger; near screen = smaller.
- Use three or a small number of visually distinct, carefully art-directed shadow states rather than implying continuous physical accuracy.
- Keep the shadow fully inside the screen and preserve recognisable silhouette proportions.
- Label internal documentation as a qualitative teaching model, not an optics simulation.
- Test whether children understand the direction of change, not the exact magnitude.

### Option B — simple point-source geometry
- Implement M = screenDistance / objectDistance using the actual scene coordinates.
- Define a deliberate minimum object-source distance so the model cannot become unbounded.
- Clip the projected silhouette to the screen and test its legibility at narrow phone widths.
- Decide how the lantern artwork communicates an idealised point source.
- Have a science educator review the assumptions and visual result.

### Option C — extended-source approximation
- Model both umbra and penumbra using an explicit source width and object/screen distances.
- Keep edge softness subtle and consistent with the age group's visual discrimination.
- This is more complex and is not recommended until the simpler concept has passed formative review.

**Current decision:** do not change the formula in the production code (there is no production implementation yet). For the next clickable prototype, Option A is the safer testable baseline. Keep Option B as a separate science-review experiment if a continuous slider is retained.

## 5. Acceptance checks for any future visual model
- The lantern and screen remain fixed in every state.
- Only the opaque object moves along the marked path.
- The near-lantern state is visibly larger than the near-screen state.
- The same object's silhouette remains recognisable across states.
- The shadow remains on the screen; it does not spill into labels or controls.
- Intermediate positions change monotonically if a continuous control is used.
- The visual never reverses the intended relationship.
- At phone width, children can distinguish the object from its shadow.
- A science reviewer confirms that the explanatory language matches the chosen simplification.

## 6. Evidence boundary

This review is based on source inspection and elementary geometric reasoning. It is not a physics-engine test, optical measurement, educator review, browser/device test, or child study. The HTML prototype remains exploratory. No runtime catalogue change is authorised.