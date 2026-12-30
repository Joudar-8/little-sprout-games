# MontiSprout — Repository Asset and Style Inventory v1

**Audited branch:** `phase-content-roadmap-and-game-audit`  
**Audited commit:** `e7251237fd5cc359c7e0c61960c432444115e83c`  
**Scope:** repository tree, `src/style.css`, `src/main.js`, `src/games.js`, `index.html`, public SVG/image files and Android launcher/splash resources.

## 1. Executive finding

The repository has a recognisable cheerful meadow direction, but it does **not yet have a fully governed design system or a production-ready illustration library**. The visual language is currently assembled from a mixture of CSS literals, inline SVG game medallions, emoji, a large hero photograph, and generated Android launcher/splash variants.

This is an inventory, not a visual approval. No assets, colours, typography or components were changed in this audit.

## 2. Asset inventory

The recursive repository tree contains 32 files with image, SVG or font extensions:

- 26 Android density-specific launcher, foreground, round-icon and splash PNGs. These are platform packaging variants, not 26 independent illustrations.
- 1 public hero photograph: `public/hero-meadow.jpg` (740,765 bytes).
- 1 source hero image: `src/assets/hero.png` (13,057 bytes).
- 1 public favicon: `public/favicon.svg`.
- 1 public SVG symbol sheet: `public/icons.svg` (social/developer-style symbols; not a child-facing game illustration set).
- 2 Vite starter assets: `src/assets/javascript.svg` and `src/assets/vite.svg`.

No WOFF/WOFF2, TTF, OTF or other bundled font files were found in the tree. The application CSS declares Nunito first, but the inspected HTML does not load a Nunito font stylesheet and the repository does not contain a font file. Unless another runtime mechanism supplies it, the actual font will fall through to platform/system alternatives.

The hero photograph is used in the welcome screen through `hero-meadow.jpg`. The app also draws a meadow scene directly in `src/main.js` using inline SVG. The relationship between the hero photograph, the CSS body gradient and the SVG meadow needs a deliberate art-direction decision; they currently represent multiple treatments of the same brand setting.

## 3. Illustration and icon implementation

- Game catalogue tiles embed individual inline SVG strings in `src/games.js`. This is a useful lightweight prototype technique, but the illustrations are authored as code fragments rather than maintained as a versioned asset library with source, licence, author, locale and accessibility metadata.
- Game interactions and prompts frequently use emoji as the visible object/icon vocabulary (for example bubbles, jellyfish, laundry, soup and fossils). Emoji appearance varies by operating system, browser, font and locale. That variability is undesirable for a consistent child-facing learning product and can undermine carefully designed visual distinctions.
- The public SVG symbol sheet contains general social/developer symbols. It should not be mistaken for a coherent MontiSprout illustration library.
- The Android launcher and splash resources are raster outputs. Their source artwork and repeatable generation process should be identified before they are treated as the canonical brand master.

**Recommendation:** retain emoji only as explicitly temporary prototype content or non-essential decorative accents. For learning-critical objects, use original, consistent SVG/vector or high-resolution raster illustrations with documented rights and a stable visual vocabulary.

## 4. Current CSS design tokens and observed conventions

The root token set in `src/style.css` is small:

| Existing token | Current value | Observed role |
|---|---|---|
| `--pill-blue` | `#4bb8f0` | Blue pill control |
| `--pill-blue-border` | `#258cc4` | Blue pill lower edge |
| `--sun-gold` | `#ffd43b` | Gold accent |
| `--sun-gold-dark` | `#e6a100` | Dark gold accent |
| `--surface` | `rgba(255,255,255,0.94)` | Translucent white surface |
| `--shadow-soft` | `0 8px 20px rgba(30,58,25,0.16)` | General soft shadow |
| `--shadow-pop` | `0 12px 28px rgba(30,58,25,0.24)` | Elevated game card |

Many other colours remain hard-coded in component rules and inline game data. Examples include sky/meadow greens and blues, purple controls, gold badges, success green, error red, slate neutrals, and per-game backgrounds/ring colours. This makes global consistency, contrast auditing, theming and age-band differentiation difficult.

The CSS is organised into cascade layers: reset, base, components, game and modals. That is a useful structural starting point. Existing conventions include:
- rounded pill controls and circular game medallions;
- white card surfaces with thick white borders and pronounced lower-edge/shadow treatments;
- bright blue and gold primary interactions;
- green success and red error feedback;
- responsive game grids at 780px and 460px breakpoints;
- logical properties in several places and an RTL-specific pagination arrow transform;
- decorative float/wobble animations.

These conventions are not yet expressed as a complete token contract. Spacing, typography scale, radii, borders, motion durations, focus states, elevation and semantic colour roles need explicit governance.

## 5. Typography and multilingual rendering

The body font stack starts with Nunito and falls back through rounded/system fonts and Noto Sans Arabic. Several component selectors repeat slightly different stacks. No font files were found in the repository, and the HTML does not explicitly load Nunito.

Before choosing a final font:
1. verify licensing and offline availability;
2. test real glyph coverage for Arabic, Slovak, Czech, Hungarian, German, French and both English variants;
3. test Arabic shaping, mixed-direction text, punctuation, numerals and inline Latin labels;
4. check long translated labels and text scaling on small screens;
5. consolidate the font stacks into semantic tokens only after the font decision.

A rounded Latin display face must not come at the cost of legibility or correct Arabic shaping.

## 6. Accessibility and motion observations

The CSS includes hover/active transforms and continuous floating animations for bubbles/counting objects. The inspected stylesheet does not show a `prefers-reduced-motion` override in the reviewed rules. Add a complete reduced-motion policy before expanding animation use.

The visual system should also be audited for:
- keyboard focus visibility and touch target size;
- contrast of white text on bright blue/green/gold surfaces;
- colour-independent success/error and game-state communication;
- locked-state overlays and non-colour cues;
- screen-reader labels for icon-only buttons and decorative SVG;
- zoom/text scaling, Arabic RTL and long translations;
- sensory load from movement, sound and simultaneous visual stimuli.

This inventory does not constitute a WCAG conformance test.

## 7. Recommended design-system work, in order

1. **Create an asset register.** Record asset ID, path, purpose, source/creator, licence, age band, locale, accessibility description, dimensions, format, version and replacement status.
2. **Choose one canonical brand scene.** Decide whether the welcome hero photograph or the inline meadow illustration is the master visual direction; avoid unrelated competing treatments.
3. **Define semantic design tokens.** Establish roles for background, surface, text, primary action, secondary action, focus, success, caution, error, disabled and age-band accents. Validate contrast rather than choosing colours by taste alone.
4. **Set typography after glyph review.** Bundle/licence fonts where needed and document fallback behaviour.
5. **Replace learning-critical emoji.** Prioritise objects where visual consistency is part of the learning task; do not perform a mass replacement before the asset style is tested with children.
6. **Create illustration rules and reusable components.** Character model sheets, object proportions, outline/shadow rules, backgrounds, states and localisation-safe composition.
7. **Add motion and accessibility rules.** Reduced motion, no essential information conveyed by colour alone, clear focus and touch states.
8. **Prototype one complete vertical slice.** Apply the proposed system to one game, one story page, one daily-life activity and one parent screen; review on small Android screens and RTL before migrating the whole app.

## 8. Suggested initial asset register status

| Asset/path | Current role | Audit status | Next action |
|---|---|---|---|
| `public/hero-meadow.jpg` | Welcome hero | Existing production-looking image; provenance not established by this code audit | Confirm source/licence and decide if it defines the brand |
| Inline meadow SVG in `src/main.js` | App background | Code-authored prototype illustration | Compare against hero art; standardise or retire one direction |
| Inline SVGs in `src/games.js` | Game medallions | Hand-authored code illustrations | Inventory all 36; review consistency and learning relevance |
| Emoji in game engines/content | Game objects and feedback | Platform-dependent prototype visual vocabulary | Replace learning-critical instances with owned assets |
| `public/favicon.svg` | Browser/app identity | Existing simple sprout mark | Keep as candidate; compare with launcher source |
| `public/icons.svg` | General symbols | Not a child illustration library | Separate from child-facing asset system |
| `src/assets/hero.png`, Vite starter SVGs | Starter/template assets | Potentially unused or legacy | Trace references before removal |
| Android launcher/splash PNGs | Native packaging | Multiple density variants | Identify master source and generation procedure |

## 9. Boundaries and verification

- The asset count is based on the recursive tree at the audited commit; it is not a visual inspection of every raster image.
- This audit did not establish the copyright/licence provenance of any image.
- The CSS findings are based on source inspection, not screenshot comparison across physical Android devices.
- No production artwork has been approved, no font has been selected, and no global CSS migration has been performed.
- No game learning objective or content was changed by this inventory.
