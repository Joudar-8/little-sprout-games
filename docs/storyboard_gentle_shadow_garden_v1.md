# MontiSprout — Low-Fidelity Storyboard: The Gentle Shadow Garden v1

**Status:** Text storyboard for first interaction review. It is not a rendered mock-up or production UI.  
**Companion specification:** `docs/game_spec_gentle_shadow_garden_v1.md`

## Screen 1 — Welcome to the garden

**Purpose:** Establish a calm setting and a single clear task.

**Composition**
- Soft dusk garden background with restrained details.
- Firefly guide sits in a corner, away from the task area.
- Large central lantern, flower pot, straight track and fixed pale screen.
- One primary action: “Let's look” (localized).

**Behaviour**
- No autoplay narration; optional tap-to-hear.
- No countdown, reward animation or unrelated navigation prompt.
- The task scene is visible immediately so the child knows what the game is about.

**Review risk:** If the scene is too decorative, the child may focus on the character rather than the light/object/screen relationship.

## Screen 2 — Demonstration: move toward the lamp

**Purpose:** Show the cause-and-effect relationship before testing prediction.

**Composition**
- Keep lantern and screen fixed.
- Show a clear near-lamp position marker and near-screen position marker on the same straight track.
- Pot begins at the near-screen marker.

**Behaviour**
1. A hand-shaped cue or simple path indicator demonstrates the pot moving toward the lamp.
2. The pot moves along the track; the shadow grows smoothly on the fixed screen.
3. Pause on the result.
4. Narration: “Near the lamp, the shadow grows.”
5. A replay control remains available.

**Important:** The shadow must change deterministically from the pot's position. Do not animate the shadow separately with an arbitrary scale.

## Screen 3 — Demonstration: move toward the screen

**Purpose:** Contrast the relationship in the opposite direction.

**Behaviour**
1. Move the same pot back toward the screen.
2. The shadow becomes smaller.
3. Narration: “Near the screen, the shadow gets smaller.”
4. Show both end states side-by-side briefly, with the same object and fixed scene.

**Accessibility:** A reduced-motion version should show a clear before/after state change without sliding animation.

## Screen 4 — Prediction: choose the shadow

**Purpose:** Ask the child to predict rather than copy a static match.

**Composition**
- Keep the lantern and screen fixed.
- Place the pot at one marked position.
- Show two shadow outline options in large, equally prominent cards below the scene.
- Do not display a green tick, glow, colour cue or other answer hint before selection.

**Behaviour**
- Child taps one outline.
- Selection receives a clear pressed/focus state.
- The child may change their selection until confirming, if the interface needs a separate confirm step; avoid accidental one-tap lock-in.

**Question:** “What will its shadow look like?”

## Screen 5 — Reveal and feedback

**Purpose:** Connect prediction to visible outcome.

**Correct path**
- Move the pot to the chosen position.
- Reveal the actual shadow.
- Calm feedback: “Look, it grew near the lamp.”
- Do not award stars or compare performance.

**Other choice**
- Neutral feedback: “Let's look together.”
- Replay the demonstration with the same object and positions.
- Offer another attempt.
- No loss of life, negative sound, red cross or shame language.

**State rule:** The actual shadow must always correspond to the final pot position. The answer cannot be changed after reveal without restarting the round.

## Screen 6 — Transfer and finish

**Purpose:** Check whether the child can apply the relationship to a new familiar object, then stop cleanly.

**Round 3**
- Replace the pot with a watering can silhouette.
- Keep lantern, screen and track unchanged.
- Ask the child to select the shadow for a marked position.
- Use the same interaction and feedback pattern.

**Finish**
- Show a calm garden scene and one sentence: “You noticed how a shadow can change.”
- Offer two choices: “Try again” and “Finished”.
- Do not auto-launch another game or autoplay a new round.

## Interaction-state inventory

| State | Required visual behaviour | Required input |
|---|---|---|
| Intro | Stable scene, task visible | Hear prompt / continue |
| Demonstration | Object moves; shadow scale follows position | Replay / continue |
| Prediction | Two neutral shadow choices | Select choice |
| Selected | Visible focus/selected outline | Confirm or change |
| Reveal | Deterministic final object and shadow state | Continue |
| Support | Replay same demonstration | Try again / continue |
| Finish | Clear stopping point | Replay / exit |

## Layout and RTL notes

- The left-to-right storyboard is a concept layout, not a mandatory physical orientation.
- Arabic RTL must receive a deliberate composition review. Do not simply reverse every object: the lantern must remain on one side of the object and the screen on the other, and the directional explanation must still make sense.
- The object track should be visually continuous and large enough to understand on a small phone.
- Answer cards must remain in a predictable order and be announced in an accessible reading order.

## Prototype review checklist

- [ ] Can a child identify the lantern, object and screen without explanation?
- [ ] Is the object path unambiguous?
- [ ] Does the demonstration show the shadow changing at the same time as object movement?
- [ ] Is the shadow-size difference large enough to notice without being cartoonishly misleading?
- [ ] Does the prediction screen avoid revealing the answer?
- [ ] Can the child replay without penalty?
- [ ] Does the reveal always match the simulation state?
- [ ] Is there a clear stop point?
- [ ] Does the scene remain understandable in Arabic RTL and on narrow screens?

## Decision

Do not implement runtime code from this storyboard alone. First create a clickable or paper prototype and review it with an early-childhood educator and a science reviewer. Revise any confusing spatial cue before asset production.
