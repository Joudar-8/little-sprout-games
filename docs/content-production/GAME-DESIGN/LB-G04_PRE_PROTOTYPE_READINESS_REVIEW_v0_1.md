# LB-G04 Design a Playground — Pre-Prototype Readiness Review (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Prototype slot:** PT-03 / interaction family F18  
**Age band:** Little Builder, 5–6 years  
**Review type:** Desk consistency and interaction-readiness review  
**Status:** Ready to prepare a low-fidelity clickable prototype after PT-02 (CE-G03) review. This document does not itself approve final artwork, audio, runtime implementation, child testing or release.

## 1. Sources checked

- `LB-G04_DESIGN_A_PLAYGROUND_SCREEN_STATE_AND_ASSET_MANIFEST_v0_1.md`
- `LITTLE_BUILDER_10_GAME_PRODUCTION_HANDOFF_v0_1.md`, LB-G04 section and DP-01–DP-06 acceptance tests
- `MONTISPROUT_30_GAME_BILINGUAL_MASTER_REVIEW_PACKAGE_v0_2.md`
- `MONTISPROUT_15_REPRESENTATIVE_PROTOTYPE_COVERAGE_PLAN_v0_1.md`
- `MONTISPROUT_30_GAME_PROTOTYPE_AND_ACCEPTANCE_COVERAGE_MATRIX_v0_1.md`

The product owner has confirmed specialist review of subject areas, including geometry/spatial reasoning, is complete. This review does not request another specialist review; it checks whether the existing design requirements can be expressed as a coherent prototype interaction.

## 2. Readiness conclusion

**Desk result: internally consistent and suitable for PT-03 low-fidelity prototyping, subject to the implementation clarifications in Section 4.**

The learning action is distinct and appropriate to the Little Builder progression: the child plans a top-down layout under two explicit constraints, checks the plan and revises one placement. It is not a shortest-route puzzle, map-reading exercise, bridge-building activity or aesthetic scoring task.

The two initial constraints are logically separable and observable:

1. A continuous path connects the entrance connector to an edge of the Noisy Play Area. Path cells connect only by shared edges (up/down/left/right); diagonal corner contact is disconnected. The path may turn and is not scored for length.
2. The quiet bench footprint is wholly contained in the Quiet Area and does not overlap the Noisy Play Area. The Quiet and Noisy regions are separate authored regions. No numeric distance threshold is invented.

Multiple valid layouts must be accepted by checking these rules against the board state, not by comparing the child's layout with a small list of expected pictures.

## 3. Recommended prototype flow

| State | Purpose | Minimum child-facing action |
|---|---|---|
| DP-S01 Welcome | Establish top-down board, entrance and region labels | Start |
| DP-S02 Requirements | Explain the two constraints separately; allow replay | Continue when ready |
| DP-S03 Demonstration | Model one shared-edge path connection and one valid bench placement without solving the whole board | Watch/replay |
| DP-S04 Build | Select an element, then tap a board location; allow moving items | Place path/bench/play-zone elements |
| DP-S05 Check | Evaluate path and bench requirements independently | Inspect each result |
| DP-S06 Revise | Preserve unaffected items while moving one selected item; support undo and confirmed reset | Revise or finish |
| DP-S07 Finish | Recap which requirements are met; avoid safety certification claims | Finish for now / redesign |

The first prototype must contain exactly two constraints. The optional open-play-area constraint is deferred and must not appear as a hidden test.

## 4. Clarifications to lock in the prototype source

These are interaction-model clarifications, not changes to the approved learning objective or game catalogue.

### 4.1 Board model and evaluator

- Use a small, fixed logical grid with authored cell membership for the entrance connector, Quiet Area, Noisy Play Area and neutral board space.
- Keep the grid visually understated; the board should read as a playground plan, not a spreadsheet.
- Store each placed object's occupied cells and footprint separately from its artwork.
- Use edge-neighbour connectivity only. A path is valid when a graph traversal from the entrance connector reaches a path cell adjacent by an edge to the Noisy Play Area.
- A path segment must not be considered connected merely because it touches another segment diagonally.
- Check the bench by full footprint containment within Quiet Area and zero overlap with Noisy Play Area.
- Do not infer regions from colour or pixel coordinates. Authored board data is authoritative.

### 4.2 Elements and task load

The first prototype should keep the manipulable set deliberately small:
- Path pieces: reusable, identical pieces that form the route.
- Play-zone/slide marker: a fixed target or one clearly placeable element representing the Noisy Play Area connection target.
- Quiet bench: one footprint with a clear boundary.
- Tree/shade: optional neutral element only if it does not introduce a third constraint or obscure the two required relationships.

Do not require the child to decorate the playground. A decorative tree must not affect validity. If the board already defines the play zone as a region, avoid also asking the child to place a second play-zone object unless it serves a clear purpose in the demonstration.

### 4.3 Placement and recovery

- Tap-select then tap-place is the primary interaction. Drag is optional and must not be required.
- Selected items need a clear outline/raised state and a clear way to cancel selection.
- Invalid placement must remain understandable: show the attempted object location and identify the specific conflict; do not silently relocate it.
- Repositioning one object must preserve all unaffected placements.
- Undo reverses exactly one latest placement or move and restores its immediately previous board state.
- Reset-current-layout requires confirmation and clears only child placements in the active round. It does not erase the demonstration, constraints or completed earlier rounds.
- If an item blocks the route, identify the first missing edge connection or blocked segment without colouring the entire board as a failure.

### 4.4 Constraint feedback

Evaluate the two constraints independently and show the evidence on the board:
- Path: highlight the entrance connector, connected path chain and first missing edge connection; explicitly distinguish diagonal-only contact.
- Bench: outline the bench footprint and Quiet Area boundary; explain whether it is outside or overlaps a boundary.
- Use labels, outlines, patterns and symbols in addition to colour.
- Do not display a numeric distance, shortest-path count, star score, safety rating or “perfect playground” judgement.
- Accept all arrangements satisfying the authored rules, including alternate bent routes and different valid bench positions.

### 4.5 Small-screen and RTL behaviour

- Prioritise a phone-width board with large enough touch targets; simplify decoration before shrinking the active board or tray.
- Keep the two constraint cards visible or one tap away.
- The board is a semantic top-down plan and must not be mechanically mirrored in Arabic if mirroring changes spatial relationships.
- RTL applies to surrounding interface text and controls; board coordinates, entrance and target semantics remain stable.
- Use short MSA prompts already covered by the reviewed manuscript. Final shaping, line wrapping, punctuation and pronunciation are separate phone QA.

## 5. Desk acceptance cases for the prototype

| Case | Setup/action | Expected result |
|---|---|---|
| DP-P01 Bent valid path | Place a path with multiple turns; every segment shares an edge; connect entrance to Noisy Play Area boundary; bench fully inside Quiet Area | Both constraints met |
| DP-P02 Alternate valid path | Use a different bent route that still connects by shared edges; place bench in another valid Quiet Area position | Both constraints met; no fixed-solution matching |
| DP-P03 Diagonal-only contact | Create two path groups touching only at corners | Path not connected; show the missing edge connection |
| DP-P04 Bench outside zone | Place bench wholly outside Quiet Area | Bench constraint not met; outline relevant zone |
| DP-P05 Bench overlaps boundary | Place part of bench footprint outside Quiet Area or overlapping Noisy Play Area | Bench constraint not met; no numeric-distance feedback |
| DP-P06 Revise one item | Create a partly valid board, move one path piece or bench | Unaffected placements remain |
| DP-P07 Undo move | Move one placed item, then undo | Exact immediately previous layout restored |
| DP-P08 Reset active round | Confirm reset after several placements | Only active-round child placements cleared |
| DP-P09 Tap-first use | Complete placement without dragging | All core tasks possible |
| DP-P10 Small viewport | Use narrow phone layout | Board, tray, constraints and undo remain usable without horizontal scrolling |
| DP-P11 Arabic RTL | Switch to Arabic and inspect layout | Text is RTL; board's spatial meaning and start/target relationships do not reverse |
| DP-P12 Ambiguous rule guard | Attempt a board state with overlapping/undefined authored region membership | Evaluator returns recoverable design/data error, not a false pass/fail |

## 6. Risks to watch during prototype review

1. **Grid visibility:** A grid is useful to make adjacency deterministic, but a heavy visible grid could make the experience feel like a puzzle worksheet. Keep the underlying cell logic more precise than the visible decoration.
2. **Board complexity:** Two constraints already require planning and revision. Avoid introducing extra requirements through decorative objects or language.
3. **Evaluator correctness:** A visual path that appears connected must be checked against shared-edge connectivity; a diagonal corner must never pass.
4. **Multiple solutions:** Validate by rules, not by a list of authored completed layouts.
5. **Bench footprint:** The asset manifest must define the bench footprint unambiguously; a decorative silhouette with no clear footprint would make containment ambiguous.
6. **Meaning of “play-zone boundary”:** Keep the path endpoint rule explicit and consistent in the board data and child-facing demonstration.
7. **Accessibility claims:** Do not imply that the illustrative path is certified for real-world mobility access or playground safety.
8. **Session length:** The prototype should have a natural stopping point after the two constraints are checked and revised; no timer or speed pressure.

## 7. Explicit non-goals

- No third open-play-area constraint in PT-03.
- No shortest-path optimisation, route-length score or maze-solving.
- No aesthetic scoring or one “perfect” layout.
- No numeric distance between bench and noisy play.
- No real-world playground safety certification or accessibility certification.
- No child profile, analytics, network, persistent data or production runtime changes.
- No final artwork, final voice recording or release approval.

## 8. Gate and next step

The PT-03 prototype may be prepared after the product owner reviews PT-02 (CE-G03), in the approved sequence. This desk review does not treat PT-02 as accepted and does not skip its review gate.

After PT-03 is created, source-level audit must be followed by product-owner visual/interaction review. Browser visual verification, physical-device review, child/caregiver formative review and implementation readiness remain separate evidence gates.

**Decision:** PT-03 is desk-ready with the clarifications in Section 4. No catalogue, learning objective, age band or production scope change is proposed.
