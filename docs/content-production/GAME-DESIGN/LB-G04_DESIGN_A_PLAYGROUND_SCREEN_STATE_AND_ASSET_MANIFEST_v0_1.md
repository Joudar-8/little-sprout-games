# LB-G04 Design a Playground — Screen-State and Asset Manifest (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** E1 screen-design specification for review; not a clickable prototype, artwork approval, implementation ticket or release asset package.  
**Launch identity:** LB-G04 Design a Playground (Little Builder, ages 5–6).  
**Scope:** Existing launch game; no new game or catalogue change.  
**Specialist review:** The owner confirms that all subject areas, including geometry/spatial topics, have been reviewed by specialists.

## 1. Purpose and learning boundary

**Primary learning objective:** Plan a simple playground layout under two initial meaningful constraints, then revise the plan when one requirement is not met. An optional third constraint may be introduced in a later extension.

**Secondary opportunity:** Use spatial language and practise iterative design.

**Core distinction:** This is a layout/design task, not a map-reading or shortest-route puzzle. The child arranges playground elements in a top-down plan and checks requirements. The game must not turn into a path-finding challenge or an aesthetic scoring activity.

**Initial constraint set (first prototype):**
1. A continuous path must connect the entrance to the play-zone boundary.
2. The quiet bench must be placed wholly inside the separately marked Quiet Area, not inside or overlapping the Noisy Play Area.

**Operational representation of “away”:** The board contains two clearly named, non-overlapping authored regions: Quiet Area and Noisy Play Area. The bench footprint must fit entirely inside the Quiet Area. This uses the approved concept of separating quiet and noisy activities without inventing a numeric distance threshold or claiming real-world safety certification. The regions are part of the authored board data, not inferred from decorative pixels.

**Path connectivity rule:** Path pieces connect only when their cells share an edge (up/down/left/right). Diagonal corner contact does not count as a connection. A valid path is one continuous edge-connected chain from the entrance connector to at least one edge of the Noisy Play Area. It need not be the shortest path and may turn.

The optional open-play-area constraint is deferred from the first prototype. More than one layout may satisfy the two initial constraints; the evaluator must accept every arrangement that satisfies the authored board rules.

## 2. Screen-state inventory

| State | Purpose | Required visible content | Child action | Exit condition |
|---|---|---|---|---|
| DP-S01 — Welcome to the plan | Establish top-down playground planning | Empty plan board, entrance marker, simple legend | Start or replay prompt | Child starts |
| DP-S02 — What does the playground need? | Present the two first-prototype constraints clearly | Path-to-play-zone card; quiet-bench-in-Quiet-Area card; board region legend | Inspect/replay each requirement | Child continues when ready |
| DP-S03 — Try one placement | Demonstrate select/place and one requirement | Board, one example element, valid placement preview | Watch or replay demonstration | Demonstration completes |
| DP-S04 — Build your layout | Enable independent arrangement | Board, element tray, visible constraints | Tap-select then tap-place; optional drag; undo | Child places the required elements |
| DP-S05 — Check the plan | Compare the arrangement with each constraint | Requirement checklist and clear visual indicators on the plan | Inspect what is met and what needs attention | At least one revision opportunity is available |
| DP-S06 — Revise the plan | Support iterative design | Current layout preserved; selected item and valid placement area | Move one item, undo or reset current layout | All required constraints are met or child chooses to finish |
| DP-S07 — Finish and reflect | Provide a natural stopping point | Final layout and short recap | Finish for now or redesign | Exit safely or restart |

## 3. Interaction and state rules

### DP-S01 — Welcome to the plan
- Use a directly top-down board; avoid perspective that makes distance and adjacency ambiguous.
- Establish the entrance and board boundary.
- Keep decorative characters outside the active plan area.
- Do not introduce constraints before the child can inspect the board.

### DP-S02 — What does the playground need?
- Present exactly two constraints in the first prototype, each with a simple icon and short phrase.
- Show the Quiet Area and Noisy Play Area as distinct, labelled board regions with redundant pattern/outline cues; do not rely on colour alone.
- Explain “connected” with a visible edge-to-edge path example. Explain “quiet” and “noisy” through the reviewed zone labels/icons.
- The optional open-play-area constraint is deferred; do not reveal it as a hidden third requirement in the first prototype.
- Do not use vague requirements such as “make it beautiful” or “make it perfect”.

### DP-S03 — Try one placement
- Demonstrate one element being selected and placed.
- Show a valid path segment connecting to an adjacent path segment by a shared edge; demonstrate that diagonal corner contact does not connect.
- Show the bench wholly inside the Quiet Area and visibly separate from the Noisy Play Area.
- Do not complete the whole solution for the child or imply there is only one correct layout.

### DP-S04 — Build your layout
- Primary control: tap an element in the tray, then tap a valid board region.
- Optional drag may be tested later; it must not be required for completion.
- Keep both constraint cards visible or one tap away.
- Allow the child to reposition elements without losing the rest of the plan.
- Path segments occupy authored board cells and connect only through shared edges; diagonal-only contact is disconnected.
- The bench must fit fully within the Quiet Area region; partial overlap with the Noisy Play Area or placement outside the Quiet Area does not satisfy the constraint.
- **Undo** reverses only the child's most recent placement or move and restores the immediately previous board state.
- **Reset current layout** clears all child-placed elements in the current round only, after a simple confirmation; it does not reset the reviewed constraints, demonstrations or completed earlier rounds.
- No decorative score, star rating or shortest-route score.

### DP-S05 — Check the plan
- Evaluate each constraint independently.
- Highlight the relevant board region or relationship, not just a red/green badge.
- If the path is disconnected, highlight the first missing edge connection, including diagonal-only contact.
- If the bench is outside or overlaps the Quiet Area boundary, outline the bench footprint and the relevant zone boundary. Do not calculate or display a numeric distance.
- Accept multiple valid arrangements that satisfy both authored rules.

### DP-S06 — Revise the plan
- Preserve all unaffected placements.
- Let the child move one item at a time.
- Recheck only the constraints affected by that move, then refresh the full checklist.
- Undo must restore the immediately previous board state and reverse only one action.
- Reset current layout must be separately confirmed and clear only the active round's child placements; it must not erase completed earlier rounds.
- A child may stop without being told the design is a failure.

### DP-S07 — Finish and reflect
- Recap which requirements the plan meets.
- Avoid claiming that the design is a certified safe playground or a real engineering plan.
- Offer “Finish for now” and “Design another playground”.

## 4. Asset manifest

| Asset ID | Asset | Required variants/states | Production requirements |
|---|---|---|---|
| LB04-BRD-01 | Top-down playground board | Empty, in-progress, completed | Stable grid/coordinate logic; readable at small phone widths |
| LB04-MRK-01 | Entrance marker | Static | Clearly distinct from play-area elements |
| LB04-ELM-01 | Path segments | Tray, selected, placed, connected/disconnected | Edge adjacency only; diagonal corner contact does not connect; evaluate underlying board cells, not artwork alone |
| LB04-ELM-02 | Play zone / slide | Tray, selected, placed | Clear footprint and boundaries |
| LB04-ELM-03 | Quiet bench | Tray, selected, placed | Distinct from noisy play elements |
| LB04-ELM-04 | Tree/shade area | Tray, selected, placed | Avoid implying universal climate or family use |
| LB04-ELM-05 | Open play area | Optional | Include only if the third constraint is enabled |
| LB04-TRAY-01 | Element tray | Default, selected, disabled/unavailable | Large tap targets; clear selected state |
| LB04-CNS-01 | Constraint cards/icons | Path-to-play-zone connection; bench fully inside Quiet Area | Short text plus icon; show Quiet Area and Noisy Play Area as distinct authored board regions; never colour-only |
| LB04-FDB-01 | Requirement feedback overlays | Met, not-yet-met, revised | Point to the relevant relationship; calm and explanatory |
| LB04-UI-01 | Controls | Select, place, undo, reset current layout, replay, continue, finish | Stable placement and accessible labels |
| LB04-UI-02 | Caregiver exit control | Persistent protected placement | Separate from child response area |
| LB04-AUD-01 | Narration and prompts | EN-US, EN-GB and MSA as applicable | Native-speaker recording after script lock; replayable |
| LB04-ACC-01 | Non-colour state cues | Patterns, outlines, labels and connection markers | Preserve meaning in grayscale and for colour-vision differences |

**Asset rule:** Visual decoration must not change the board's underlying placement, connection or distance logic. The same layout data must drive both the illustration and the constraint checks.

## 5. Accessibility and localization

- Design for small Android phone widths first; keep the board and element tray usable without horizontal scrolling.
- Tap-select/tap-place is the primary interaction. Dragging is optional, not mandatory.
- Use large touch targets and visible selection/focus states.
- Do not encode met/not-met only through red and green.
- EN-US, EN-GB and MSA wording must use natural child-directed spatial language.
- Arabic RTL must not reverse the top-down plan's semantic relationships. The plan itself should not be mirrored if mirroring changes the meaning of the layout.
- Keep constraints visible in muted mode; narration is optional and replayable.
- Mobility-aware path representation is not a scored correctness rule in this prototype; do not imply real-world accessibility certification.

## 6. State transitions and recovery

| Event | From | To | Required safeguard |
|---|---|---|---|
| Start | DP-S01 | DP-S02 | Start only once |
| Constraints reviewed | DP-S02 | DP-S03 | Allow replay before proceeding |
| Demo completes | DP-S03 | DP-S04 | Do not pre-fill the child's solution |
| Element selected | DP-S04 | Element selected | Show selection clearly; prevent duplicate selection |
| Element placed | Element selected | DP-S04 | Preserve all other placements |
| Check requested | DP-S04 | DP-S05 | Evaluate each constraint independently |
| Revise selected | DP-S05 | DP-S06 | Preserve the current board and affected item |
| Undo | DP-S04 / DP-S06 | Previous board state | Restore only the last child action |
| Reset current layout | DP-S04 / DP-S06 | Confirm reset, then empty active board | Clear only the active round's child placements; preserve constraints and completed earlier rounds |
| Requirements met | DP-S05 / DP-S06 | DP-S07 | Accept any authored valid arrangement |
| App interrupted | Any active state | Paused | Restore last safe board state without moving items |
| Asset/layout failure | Active state | Recoverable fallback | Do not display a false constraint result |

## 7. Design-review acceptance checklist

- [ ] The board is directly top-down and readable on a small phone.
- [ ] The first task presents only two clear constraints.
- [ ] The path-connection constraint is not turned into shortest-route optimisation.
- [ ] Quiet-zone separation is checked by authored region membership: the bench fits fully inside Quiet Area and does not overlap Noisy Play Area; no arbitrary numeric distance is used.
- [ ] Path connectivity uses shared-edge adjacency; diagonal-only contact is rejected.
- [ ] The optional open-play-area constraint is deferred from the first prototype.
- [ ] More than one valid layout can be accepted by evaluating the board rules, not by matching a small list of pre-authored finished layouts.
- [ ] Validation includes a bent edge-connected path with a bench in Quiet Area, an alternate valid path, a diagonal-only disconnected path, and a bench that overlaps or sits outside Quiet Area.
- [ ] The child can revise one item without losing the rest of the plan.
- [ ] Undo reverses one action; reset requires confirmation and clears only the active round.
- [ ] Feedback points to the specific unmet requirement without punitive cues.
- [ ] Tap-select/tap-place works without dragging.
- [ ] RTL/LTR preserves the plan's semantic relationships.
- [ ] No aesthetic score, timer, leaderboard or real-world safety claim is present.
- [ ] Map Makers remains separate and outside the 30-game launch scope.

## 8. Review boundary and next step

This is a screen-state and asset-list specification, not a visual design, clickable prototype or implementation. Review it against the LB-G04 production handoff, the specialist-reviewed content and the CE-G05/CE-G03 design specifications. Only after design review should a separate low-fidelity clickable prototype be prepared. No runtime catalogue, game ID, database, Firebase, artwork, recording or release changes are authorised here.
