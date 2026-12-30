# MontiSprout — Gentle Shadow Garden Prototype Review v1

**Prototype reviewed:** `docs/prototypes/gentle-shadow-garden-clickable-v1.html`  
**Review status:** Internal design critique; not educator-approved, child-tested, scientifically validated, or release-ready.  
**Purpose:** Identify what must improve before the prototype is treated as an implementation candidate.

## 1. Overall decision

**Keep the concept moving, but do not promote this prototype to production implementation yet.**

The core interaction is worth testing: a fixed lantern, a fixed screen, one opaque object moving along a single path, and a prediction about the resulting shadow. This is a more meaningful learning task than the current #18 Shadow Safari silhouette-matching mechanic.

The HTML prototype is useful for reviewing flow and rough interaction. Its artwork is deliberately schematic. It is not yet a coherent MontiSprout illustration system or a polished child-facing experience.

## 2. What is working

- The lantern and screen remain fixed while the object position changes.
- The child sees a demonstration before being asked to predict.
- The prediction has two large, explicit choices rather than a speed or memory challenge.
- Feedback is calm and non-punitive; the child can replay.
- The final object differs from the demonstration object, providing a first transfer opportunity.
- The prototype has six clear stages, a responsive layout, visible keyboard focus, and a reduced-motion preference.
- No tracking, account flow, external assets, or network calls are required by this standalone prototype.

## 3. Corrections made in this review cycle

### Shadow scale

The first prototype used a hand-tuned linear scale. That was visually serviceable but not a good representation of the simplified point-light model described in the game specification.

The current prototype derives shadow scale from the fixed geometry: as the object approaches the light, the projected shadow grows; as it approaches the screen, it shrinks. The result is still a deliberately clamped visual approximation, not a physics engine.

Before implementation, a science reviewer should verify that the chosen geometry and narration remain accurate enough for the age band. The simulation should never imply that the shadow changes independently of object position.

### Demonstration starting positions

The first demonstration starts with the object near the screen and moves it toward the lantern. The second starts near the lantern and moves it back toward the screen. This now matches the storyboard narration.

## 3A. Follow-up prototype iteration — implemented in the HTML draft

The latest clickable draft now includes:
- an object-shaped projected shadow on the screen instead of the earlier generic oval;
- a watering-can-shaped shadow in the prediction choices;
- a persistent two-state comparison after the second demonstration;
- a live announcement region for the changing demonstration hint;
- larger slider increments and an explicit association between the slider and its hint.

These are design-prototype improvements only. The projected silhouette is a bounded visual approximation, not a validated optics simulation. The before/after comparison uses deliberately simplified silhouettes and still needs visual review at actual phone size.

## 3C. Feedback comparison correction

A review of the actual HTML source found that the reveal screen could label the selected answer as correct while displaying a smaller shadow beneath the "Your choice" label, regardless of what the child selected. That mismatch could undermine trust and teach the wrong association.

The reveal screen has been corrected to show a consistent side-by-side comparison of the same watering-can silhouette:
- near the screen — smaller shadow;
- near the lantern — larger shadow.

The feedback sentence now describes the relationship and separately reflects whether the child's prediction matched it. This is a source-level correction, not evidence of browser, Android, accessibility or child testing.

## 3B. Screen-plane and input iteration

The latest HTML draft now places the cast silhouette visibly inside a broad screen panel, rather than rotating it onto a narrow edge-on rectangle. The silhouette is centered on the screen plane and its size is clamped to remain legible within the panel. This is a visual teaching model; it does not claim to be a full ray-tracing simulation.

The movement demonstration in the slider prototype offers two directional nudge buttons alongside the range slider; these are not a full discrete-position alternative. A separate three-position tap prototype has since been added, allowing a cleaner comparison of continuous slider input against fixed tap positions. Neither input method should be declared superior until observed usability testing.

## 3F. Replay consistency and completion focus follow-up

A further source review found that replay in the slider prototypes reset the range input and scene directly, but did not dispatch the input event used to refresh the hint and Arabic accessible value text. Both English and Arabic slider prototypes now dispatch that input event during replay, keeping the visible scene and associated text in sync. The slider prototypes also move focus to the newly rendered completion heading when the activity is ended. The Arabic tap variant has the same completion-heading focus behaviour.

The tap-position selected state now uses a check mark plus a high-contrast background and border, rather than colour alone. This is an implementation-level improvement, not evidence that the state is understandable to children with different visual or cognitive needs.

**Evidence boundary:** these changes have passed static JavaScript syntax parsing. They have not been verified through browser interaction, keyboard-only walkthrough, screen-reader use, narrow viewport rendering, or child observation.

A final consistency pass aligned the slider's initial near-screen position with its five-point step grid (90 rather than the previous off-grid 88), and aligned the tap prototype's initial scene with its selected 90-position control. The slider replay path uses the same 90-position reset. This removes a source-level mismatch between the visual starting point and the discrete input state.

## 3E. Focus management and discrete tap-control variant

The Arabic slider-plus-nudge prototype now moves keyboard focus to the newly rendered stage heading after each stage render. Its six-step progress indicator also exposes the current step through progressbar values and Arabic value text. These are source-level accessibility improvements; they still require keyboard and screen-reader testing in supported browsers.

A separate Arabic prototype, `docs/prototypes/gentle-shadow-garden-ar-tap-controls-v1.html`, has been added as a discrete-position variant. It replaces the continuous slider and two nudge buttons with three large position choices: near the lantern, middle, and near the screen. The physical scene remains left-to-right within the RTL interface.

**Evidence boundary:** neither the revised slider version nor the tap-position variant has been browser-tested, tested with assistive technology, or evaluated with children. The tap variant is an interaction comparison artifact, not a selected or approved design.

The tap-position draft has since received two source-level refinements: the selected position now has both a check mark and a high-contrast border/background treatment (not colour alone), and the completion screen moves focus to its new heading before offering the restart action. These changes are implemented in HTML/CSS/JavaScript only. They do not establish that the visual state is clear to young children or that focus behaviour works consistently across browsers and screen readers.

## 3D. Arabic RTL layout proof

A separate Arabic prototype file has been added at `docs/prototypes/gentle-shadow-garden-ar-rtl-v1.html`. It provides an initial Arabic-language pass for the six-stage flow, uses `lang="ar"` and `dir="rtl"`, applies right-to-left text layout and logical inline borders, and deliberately keeps the physical lantern-to-screen diagram left-to-right so the spatial experiment does not become visually inverted. The slider track and its endpoint labels are also kept aligned with that physical path.

**Evidence boundary:** this is a first layout and translation proof, not a validated Arabic localization. It has not been reviewed by a native Arabic early-years educator, tested with Arabic-speaking children, checked across Android browsers, or audited for every screen-reader and mixed-direction edge case. The Arabic prototype is a separate file and does not replace the English source.

## 4. Important issues still open

### A. The child interaction needs comparative usability testing

A standard range slider is accessible and useful for adult review, but it may demand more fine-motor precision than necessary for some 3–4-year-olds.

**Next design test:** compare the slider with two large tap-to-move controls or a large draggable object with generous touch tolerance. Do not assume drag is automatically easier; test both with children and caregivers.

### B. Shadow realism and projection still need validation

The prototype now uses object-shaped projected silhouettes, but the simplified projection and shape rendering still need scientific and visual review. Confirm that the silhouette reads as the same object, remains on the screen plane, and scales consistently across object positions.

**Next design test:** render a recognisable, filled silhouette of the same object on the screen. The shadow must stay aligned with the light/object/screen arrangement. Avoid adding decorative shadow details that make the shape harder to compare.

### C. The comparison moment needs child testing

A persistent side-by-side comparison has now been added after the second demonstration. It still needs review for clarity, visual balance and whether children understand which state belongs to which position.

**Next design test:** after each demonstration, briefly show the two end states side-by-side using the same object, same screen and consistent scale. Keep labels short and do not rely on text alone.

### D. The transfer round needs a fairer visual test

The watering-can outline is currently schematic. Before using it as a transfer test, ensure that its silhouette remains recognisable at child viewing size and that its shadow preserves the same defining outline. Avoid making the second object harder to recognise than the learning task itself.

### E. The visual identity is not yet art-directed

The present CSS colours are prototype tokens, not approved brand colours. The SVG objects and scene are geometry placeholders. A final art pass should define:
- a consistent lantern, pot, watering can and screen silhouette language;
- a calm garden setting with one visual focal point;
- character placement only if it supports attention and emotional warmth;
- clear separation between the object, its path and its shadow;
- high-contrast task shapes that do not depend on colour alone.

Do not add a mascot animation, reward burst, decorative particles or extra scenery unless it improves understanding or emotional comfort.

### F. Accessibility and language work remains

- Test all controls with keyboard, touch and screen-reader semantics.
- Give the demonstration state a concise live announcement without repeatedly interrupting screen-reader users.
- Verify that all choices are understandable without colour.
- Add a proper Arabic RTL pass, including punctuation, mixed numerals and control order.
- Review each translated prompt with a fluent early-years language reviewer; direct translation is not enough.
- Offer optional narration and captions/transcripts; do not autoplay audio.
- Confirm tap target sizes on small Android screens and at enlarged text settings.

## 5. Learning-quality risks to test

The child may learn the answer from the demonstration without understanding the relationship. A correct answer alone is not evidence of conceptual understanding.

A useful validation session should observe:
1. Whether the child attends to the fixed lantern and screen.
2. Whether the child notices the object's position changing.
3. Whether the child can predict the direction of shadow-size change after the demonstration.
4. Whether the child can apply the relationship to the second object.
5. Whether the child can explain or indicate what changed, without requiring formal vocabulary.

Do not score children publicly, use streaks, impose a timer, or treat an incorrect first choice as failure. Record only consented, minimal research observations; do not collect identifiable child data in the game.

## 6. Proposed next prototype iteration

| Priority | Change | Acceptance evidence |
|---|---|---|
| P0 | Replace oval with object-specific cast silhouette | Object and shadow are visibly related at phone size |
| P0 | Add stable side-by-side end-state comparison | Both positions can be compared without remembering a previous screen |
| P0 | Test slider against large tap controls | A child can complete the movement without precise dragging |
| P1 | Refine watering-can transfer object | Silhouette remains recognisable and comparable |
| P1 | Add accessible state announcements and narration controls | Keyboard/touch/screen-reader review passes |
| P1 | Create Arabic RTL and one European-language layout proof | No clipped, reversed or confusing controls |
| P2 | Commission final illustration direction | Art supports the learning task and MontiSprout identity |

## 7. Manual review checklist

**Verification status at the time of that review:** CI had not yet completed. It subsequently completed successfully for commit `c9aadd95f56128e4431be1ac3868408f40515363` (run 52831426098). CI does not interact with this standalone prototype in a real browser. The following manual checks remain outstanding:

- [ ] Open the HTML prototype on a desktop browser.
- [ ] Open it on a narrow Android viewport.
- [ ] Complete all six stages using touch.
- [ ] Complete all six stages using keyboard only.
- [ ] Verify that reduced-motion settings do not hide information.
- [ ] Verify that the demonstration narration and starting positions agree.
- [ ] Verify that the shadow grows near the lantern and shrinks near the screen.
- [ ] Review the geometry assumptions against `docs/gentle_shadow_garden_geometry_science_review_v1.md`; the current clamped scale is a schematic approximation, not validated optics.
- [ ] Confirm that any selected shadow model remains monotonic, recognisable and clipped to the screen at all control positions.
- [ ] Review the object silhouette and shadow at actual phone size.
- [ ] Conduct educator/science review before child testing.
- [ ] Conduct consented, supervised child usability research before any release decision.

## 8. Catalogue relationship

This remains a **replacement candidate** for #18 Shadow Safari, not an approved replacement. Do not remove, rename, hide or alter the existing game in runtime until the revised design has passed review and the product owner approves the catalogue change.

**Current evidence boundary:** a standalone HTML interaction prototype and internal design review only. No Android integration, child testing, educator approval, production art, release build or production deployment is claimed.


## 9. Geometry review follow-up

A separate note, `docs/gentle_shadow_garden_geometry_science_review_v1.md`, records the current coordinate assumptions, explains why the clamped scale is not a quantitative projection, and compares schematic, point-source and extended-source approaches. The recommended next concept-test baseline is a deliberately schematic set of clear shadow states; do not silently substitute an unbounded point-source formula.


## 10. Three-state qualitative prototype added

A new comparison artifact is available at `docs/prototypes/gentle-shadow-garden-ar-three-state-v1.html`. It implements the recommended schematic Option A as three discrete positions (near lantern, middle, near screen), with authored qualitative shadow sizes. The lamp and screen remain fixed while the object moves. The watering-can prediction remains a separate transfer step.

**Important modelling boundary:** the shadow sizes are authored states, not calculated optical magnification. This prototype must be described as a qualitative teaching model, not an optics simulation or quantitative physics model. It is intentionally not a replacement for the existing slider or three-position control prototype; it is a third artifact for comparison.

Source-level features include large position buttons, `aria-pressed` selected state, focus movement to each new stage heading, progressbar values, and reduced-motion CSS. These have not yet been verified in a real browser, Android device/emulator, keyboard-only session, or screen reader. No child testing or educator/science approval is claimed.

Repository CI completed successfully on commit `754de048359ba2c12c24dfc5fa5063ee1f8806db` (workflow run [52834667892](https://github.com/Joudar-8/little-sprout-games/actions/runs/52834667892)), which included the initial three-state prototype. The later screen-clipping and guided-comparison changes are on a newer commit and require their own CI completion. CI does not validate real browser interaction or accessibility behaviour.

**Decision remains unchanged:** this is a design comparison artifact only. No Android integration, runtime catalogue change, replacement of #18 Shadow Safari, production art, or release approval is authorised.


## 11. Screen-bound shadow and guided comparison iteration

The three-state Arabic prototype was refined after source inspection:

- The screen's inner area now has an SVG clip path so the authored shadow is visually contained by the screen instead of spilling outside its frame.
- The comparison action now guides attention in three user-controlled steps: near-lantern shadow, near-screen shadow, then an unhighlighted side-by-side view. The Arabic live message follows the highlighted card; the action does not advance the stage.

This is still source-level inspection, not proof that the silhouette reads correctly at phone size or that the interaction is accessible in a real browser/screen reader. In particular, verify that clipping does not cut off the watering-can handle or spout. Manual checks have been added to the QA plan and remain unexecuted.


## 12. Transfer-prediction answer leakage found and corrected

A source inspection of the three-state prototype found that the watering-can prediction stage rendered the large cast shadow on the screen before the child selected an answer. Because the prompt already stated that the watering can was near the lantern, this made the expected answer visible and undermined the intended transfer check.

The prototype now calls the scene renderer with the cast shadow hidden on the prediction stage. The object and its position remain visible; the screen remains blank until the comparison/reveal stage. The shared scene renderer defaults to showing the shadow in observation and comparison contexts.

**Evidence boundary:** this is a source-level correction only. Verify in a real browser that the prediction screen is blank, the answer controls remain usable, and the reveal still shows both comparison states. No browser, Android, screen-reader or child testing is claimed.


## 13. Two-scene comparison diagram candidate

A separate low-fidelity artifact, `docs/prototypes/gentle-shadow-garden-comparison-diagrams-v1.html`, has been added to address a comprehension risk in the existing reveal cards. Instead of presenting only two shadow silhouettes, it places the same watering-can object, the fixed lantern, and the fixed screen in each state:

- near-lantern state: the object is drawn closer to the lantern and its screen shadow is larger;
- near-screen state: the same object is drawn closer to the screen and its screen shadow is smaller.

The candidate is deliberately a separate comparison artifact. It does not replace the current three-state prototype or alter runtime. The diagrams are schematic, use authored shadow sizes, and must not be described as a physically accurate optical simulation. The initial decorative light-cone wedge was removed because it could be mistaken for a precise ray path and distract from the fixed-light/object/screen relationship.

**Source inspection:** two SVG diagrams are present, both reuse the same watering-can path, the lamp/screen are in fixed positions, Arabic RTL page structure is present, and a narrow-screen single-column layout is defined. These are source checks only. The visual proportions, silhouette legibility, Arabic text rendering, and explanatory clarity have not been verified in a browser or on a phone.

**Open design question:** compare this candidate against the current shadow-only cards before choosing either. Check that the shadow is fully contained by the screen frame and that the enlarged screen does not dominate the object.
