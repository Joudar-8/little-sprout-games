# MontiSprout — Consolidated Master Curriculum & Phased Release Plan (v0.3)

**Version:** 0.3 — consolidated curriculum and phased release proposal  
**Branch:** `curriculum-master-plan-v0-3`  
**Status:** Product-owner review required. Consolidates v0.1 content concepts and v0.2 review decisions. Not educator-approved, child-tested, clinically validated, production-ready, or a guaranteed delivery schedule.  
**Purpose:** Establish the complete long-term learning architecture, define a 10-game-per-age first release, and reserve five additional games per age for a proposed later content update.  
**Decision rule:** Documentation only. No game, story, activity, paywall, timer, database or runtime change is authorized until the product owner approves this v0.3 plan and each relevant item passes its specification and review gates.

---

## 1. Product ambition and honest promise

MontiSprout aims to become a trusted, coherent early-childhood learning companion for families with children approximately 3–6 years old. Every completed experience should have a clear learning intention and should leave the child with an opportunity to notice, practise, express, create, or apply something meaningful.

The product should support learning that families value in high-quality early-childhood settings. It must not claim to replace nursery/kindergarten or to be equivalent to a full early-childhood programme. In-person settings also provide peer relationships, group negotiation, physical movement, outdoor exploration, spontaneous conversation, care routines, and responsive adult interaction that a screen cannot reproduce.

**Product promise we can responsibly work toward:**
- Each experience has one primary, observable learning objective.
- The child actively does something related to that objective; tapping through screens is not enough.
- The experience provides meaningful feedback, practice, and an appropriate stopping point.
- Stories build language, imagination, emotional understanding, and conversation.
- Daily-life activities deliberately connect screen preparation to supervised real-world practice.
- Parents can understand what the child practised without being told that one session proves mastery.
- Quality, safety, accessibility, inclusion, and age fit matter more than catalogue size or screen time.

We should say “designed to practise” or “offers an opportunity to learn,” not “guarantees mastery,” “makes children smarter,” “proves school readiness,” or “replaces kindergarten.”

## 2. Audience and developmental bands

The three age bands remain planning groups, not fixed developmental labels. The initial commercial release is planned around 10 games per band; the long-term curriculum retains 15 game concepts per band.

The age bands are product-design hypotheses, not rigid developmental diagnoses. Children of the same age can differ substantially in language, motor coordination, attention, prior experience, sensory preferences, confidence, and support needs. Difficulty must be adjustable without labelling a child as behind.

| Product band | Approximate age | Working profile (not a checklist) | Typical interaction design | Indicative session |
|---|---:|---|---|---:|
| Little Sprout | 3–4 | Concrete exploration; short familiar sequences; emerging symbolic representation; benefits from modelling, repetition, language and adult co-play | One idea at a time, large targets, obvious cause/effect, few choices, audio + visual cues, simple repeat | 4–6 min |
| Curious Explorer | 4–5 | Growing comparison, classification, narrative sequence, prediction and explanation; can manage a few related steps with support | Two-step tasks, compare/predict, simple rules, guided choice, visible retry and replay | 5–8 min |
| Little Builder | 5–6 | Increasing ability to plan, hold rules in mind, explain reasons, combine concepts and revise a strategy; still needs concrete representation | Multi-step but short challenges, plan–try–review, multiple constraints, transfer to a new example | 7–10 min |

Session ranges are design guidance, not targets or time limits. No countdowns, speed scoring, streak pressure, or rewards for prolonged screen use.

### 2.1 Cognitive-demand vocabulary used in this blueprint

- **C1 — Notice / match:** attend to one salient feature; recognise or match with a visible model.
- **C2 — Compare / classify:** compare two or more examples; sort by one explicit property; identify same/different.
- **C3 — Sequence / predict:** hold a short sequence or rule in mind; predict a missing or next step.
- **C4 — Explain / transfer:** express a simple reason, use a rule in a new context, or revise a plan after observing a result.
- **C5 — Plan / integrate:** coordinate two or more constraints, choose a strategy, test it, and reflect.

These labels describe the task demand, not the child's intelligence or developmental status. Each item must include scaffolded entry, an accessible alternative, and a way to reduce demand when needed.

### 2.2 Prerequisite notation

- **P0:** no special prior knowledge; model the task in the experience.
- **P1:** familiar vocabulary or everyday experience; demonstrate before asking.
- **P2:** can compare or classify one visible property with support.
- **P3:** can manage a short sequence or simple prediction with a model.
- **P4:** can explain a simple relationship or plan a multi-step attempt with prompts.

A prerequisite is a design assumption to test, not a gate used to exclude children.

## 3. Educational foundations and how we will use them

MontiSprout may draw on established early-childhood approaches, but it is not an accredited Montessori school or a reproduction of any one curriculum. We should combine compatible principles thoughtfully and avoid using pedagogical names as marketing decoration.

### 3.1 Montessori-informed design

| Montessori area / principle | Application in MontiSprout | Guardrail |
|---|---|---|
| Practical Life | Real-world routines, care of environment, sequencing, independence, grace and courtesy | Digital rehearsal never counts as completing the real task; adult supervision is explicit |
| Sensorial learning | Discrimination of size, shape, sound, texture concepts, colour and relationships | Do not reduce sensorial learning to rapid multiple-choice quizzes; include meaningful comparison and real-world transfer |
| Language | Naming, listening, oral language, story retelling, vocabulary and locale-specific early literacy | Phonics and alphabet assumptions require native early-literacy specialists |
| Mathematics | Concrete quantity, one-to-one correspondence, cardinality, comparison, pattern and part–whole relationships | Show quantities and relationships; tapping a number of times is not counting |
| Prepared environment | Calm, uncluttered, consistent layouts; materials with clear purpose; child can repeat | Avoid visual overload, arbitrary decoration and hidden interaction rules |
| Control of error | Helpful cues that let the child notice and reconsider | No shaming, punitive sounds, red failure screens or forced retry loops |
| Child agency | Choice, exploration, repetition and a natural stopping point | Choice must not create unsafe options or commercial pressure |

### 3.2 Other complementary approaches

- **Developmentally Appropriate Practice (NAEYC):** age-related knowledge, individual variation, family and cultural context, active learning and intentional teaching. Use as a review lens, not as a claim of endorsement.
- **Guided play:** the child remains active and curious while the design provides a clear learning goal, carefully chosen materials and timely prompts. Avoid turning every experience into a test.
- **Reggio Emilia-inspired inquiry:** curiosity, observation, multiple forms of expression, making and revisiting ideas. Do not claim to implement the Reggio approach as a whole.
- **HighScope-inspired active learning:** plan–do–review in age-appropriate miniature form, especially for 5–6-year-olds.
- **Dialogic reading:** pause, invite prediction, describe illustrations, connect events to the child's experience, and allow multiple thoughtful answers.
- **Executive-function support:** gradually practise attention, working memory, inhibition, cognitive flexibility and planning through short, scaffolded activities—not through speed or pressure.
- **Social-emotional learning:** recognise feelings, perspective-taking, self-regulation with adult support, empathy, boundaries and help-seeking. Never teach that there is only one acceptable feeling or response.

### 3.3 Evidence discipline

A pedagogical rationale is not proof of effectiveness. Each content item progresses through:
1. Desk design review.
2. Subject-matter and early-childhood educator review.
3. Prototype review for language, accessibility, interaction and safety.
4. Supervised formative sessions with caregivers and children, with consent and privacy minimisation.
5. Revision and retest.
6. Only then, a release decision.

A small formative sample can reveal confusion and usability issues; it cannot establish broad learning efficacy. Do not collect children's faces, voices, precise location, or unnecessary personal profiles for this work.

## 4. Curriculum architecture and domain coverage

Every age band should receive balanced opportunities across these strands. A game may touch more than one strand, but it must have one primary objective.

1. Language and communication.
2. Early mathematics and mathematical thinking.
3. Science, nature and inquiry.
4. Sensorial discrimination and perception.
5. Logic, patterns and problem-solving.
6. Practical life, independence and safety.
7. Social-emotional learning and relationships.
8. Creativity, music, movement concepts and expression.
9. Executive-function foundations: attention, memory, flexibility and planning.

Stories and real-world activities are not filler around games. They are core learning formats with their own outcomes.

---

# PART I — THE 45-GAME CURRICULUM

## 5. Game catalogue design rules

- The long-term curriculum retains 15 proposed game concepts per age band (45 total).
- **Wave 1 / initial release:** 10 selected games per age band (30 total).
- **Wave 2 / proposed update:** the remaining 5 games per age band (15 total), targeted for approximately three months after launch, subject to quality review, production capacity and release readiness. This is a planning target, not a guaranteed public promise.
- The selected Wave 1 games are chosen for domain balance and age fit, not simply by their position in the catalogue.
- Three games per age band are proposed as free-to-play samples; the remaining seven Wave 1 games per band are subscription content.
- Each game still needs its own item-level specification, language review, accessibility and safety review, and acceptance criteria.

- Exactly 15 proposed game slots per band; 45 in total. The number is a planning target, not a reason to keep weak games.
- Each game has one primary age band. Do not duplicate the same task across ages by merely adding options, numbers or speed.
- Existing games are candidates, not protected assets. Merge, rebuild, replace or retire when learning value is weak or duplicated.
- A game is not distinct because it has a new theme, character or colour palette.
- No game should depend on colour alone to communicate its answer.
- Every task must distinguish a child's learning from their ability to operate a touch screen.
- Each concept below is a curriculum proposal. Final mechanics, content banks, art, voice, assessment and acceptance criteria require a separate specification.

## 6. Little Sprout — 3 to 4 years (15 long-term concepts; 10 Wave 1 + 5 Wave 2)

| ID | Proposed game | Primary domain | Learning objective — observable child action | Cognitive demand / prerequisites | Learning progression and Montessori-informed rationale |
|---|---|---|---|---|---|
| LS-G01 | **[Wave 1 · launch · FREE] Sound Garden** | Listening / language | Listen to two familiar sounds and indicate which sound was heard or which pair matches | C1; P0 with demonstration | Start with clearly different everyday sounds, then similar pairs; repeat and name sounds. Auditory discrimination before formal phonics. |
| LS-G02 | **[Wave 1 · launch] Shape Basket** | Sensorial / geometry | Match a circle, square or triangle to the same shape among familiar objects | C1; P0 | Match identical shapes, then find the shape in a different size/context. Concrete-to-symbolic sensorial comparison. |
| LS-G03 | **[Wave 1 · launch · FREE] Little Counting Picnic** | Mathematics | Touch or move one item for each count word and choose which small set has the requested number | C1–C2; P0/P1 | Begin with 1–3 objects, then 1–5; keep objects separated and countable. One-to-one correspondence and cardinality, not rapid number tapping. |
| LS-G04 | **[Wave 2 · proposed 3-month update] Big and Small Friends** | Sensorial / language | Compare two same-type objects and indicate which is bigger or smaller | C2; P1 | Contrast only two objects at first, then compare three in a shared frame. Use relational language and real-world transfer. |
| LS-G05 | **[Wave 2 · proposed 3-month update] Colour Around Us** | Sensorial / vocabulary | Match a named or modelled colour to a clear object while using shape/pattern cues as backup | C1; P1 | Start with high-contrast pairs, then add a third colour and varied objects. Colour is never the sole accessibility cue. |
| LS-G06 | **[Wave 1 · launch · FREE] Put It Where It Belongs** | Practical life / classification | Place a familiar object into its clearly modelled home or category | C1–C2; P1 | One category and few objects, then two familiar categories. Prepared-environment and order concepts; no arbitrary sorting rule. |
| LS-G07 | **[Wave 1 · launch] Pattern Train** | Logic / pattern | Continue a simple two-element repeating pattern after seeing a complete example | C2–C3; P1 | Copy AB, complete the final item, then predict the next item. Keep pattern unit visible and reduce visual distractions. |
| LS-G08 | **[Wave 1 · launch] Garden Water Discovery** | Science / cause and effect | Observe that watering changes the soil/plant scene and choose what the plant needs next | C1–C2; P1 | Sequence a simple observation: dry soil → adult waters → observe later. Do not imply instant plant growth or overwatering. |
| LS-G09 | **[Wave 1 · launch] Feelings Faces and Bodies** | Social-emotional / language | Match a simple feeling word to a face/body/context and notice that feelings can differ | C1–C2; P1 | Start with a few common feeling words, then show context. Several feelings/responses may be valid; invite adult conversation. |
| LS-G10 | **[Wave 1 · launch] Gentle Music Echo** | Music / auditory memory | Listen to a short two-sound rhythm and repeat or choose its matching rhythm | C1–C2; P0 | One sound, then two; provide replay and visual rhythm cues. No pitch-perfect requirement; support hearing differences. |
| LS-G11 | **[Wave 2 · proposed 3-month update] Where Does It Fit?** | Spatial reasoning | Place a large familiar shape into a matching outline or opening | C1–C2; P0 | One obvious orientation, then rotate or vary size. Large targets and alternative tap controls support motor variation. |
| LS-G12 | **[Wave 2 · proposed 3-month update] Animal Homes — First Clues** | Nature / science | Match a familiar animal to a suitable shelter using one clear clue | C1–C2; P1 | Begin with familiar, accurate examples; later compare needs. Avoid claiming an animal has only one possible habitat. |
| LS-G13 | **[Wave 1 · launch] My First Story Order** | Language / sequencing | Put three familiar picture events into a sensible beginning–middle–end order | C2–C3; P1 | Model a familiar routine, then let the child order a new sequence. Accept reasonable alternatives where context permits. |
| LS-G14 | **[Wave 1 · launch] Safe Choices With Grown-Ups** | Practical life / safety | Identify when to stop and seek a trusted adult in a simple everyday safety scenario | C1–C2; P1 | Practise help-seeking and stop/wait; never teach a screen signal as permission to act independently. |
| LS-G15 | **[Wave 2 · proposed 3-month update] Shadow Peekaboo** | Science / observation | Notice that an object's shadow changes when an adult or the scene moves it, then match a simple shadow | C1; P0 with demonstration | One object and two clear states; adult-guided demonstration before any prediction. This replaces the current complex shadow concept for this age; no dragging or multi-step inference required. |

### Little Sprout age-fit safeguards

- The child should be able to understand the task after a short demonstration, even without reading.
- Limit competing visual elements and spoken instructions.
- Use familiar vocabulary and real objects; avoid abstract labels without examples.
- Offer audio and visual instructions; never make sound the only route to success.
- Avoid multi-step rules, long memory loads, timed responses and dense choice arrays.
- A caregiver can join, but the activity should not require constant adult explanation to make sense.

## 7. Curious Explorer — 4 to 5 years (15 long-term concepts; 10 Wave 1 + 5 Wave 2)

| ID | Proposed game | Primary domain | Learning objective — observable child action | Cognitive demand / prerequisites | Learning progression and Montessori-informed rationale |
|---|---|---|---|---|---|
| CE-G01 | **[Wave 1 · launch · FREE] The Sorting Studio** | Classification / logic | Sort familiar objects by an announced property and explain or show the rule | C2–C3; P2 | Start with one visible rule, then change the rule and re-sort. Distinguish genuine rule understanding from colour matching. |
| CE-G02 | **[Wave 1 · launch] Pattern Makers' Meadow** | Logic / mathematics | Complete, extend and create repeating patterns with two or three elements | C2–C3; P2 | Copy AB → complete ABB/AAB → create a pattern and identify its repeating unit. |
| CE-G03 | **[Wave 1 · launch] Measure With Footprints** | Mathematics / measurement | Compare lengths using the same informal unit and decide which is longer | C2–C3; P2 | Align objects, use equal non-standard units, compare results. No misleading ruler precision. |
| CE-G04 | **[Wave 1 · launch · FREE] Number Trail to Ten** | Mathematics | Match quantities 1–10 to numerals using visible groups and one-to-one counting | C2–C3; P2 | Small sets → larger sets → count a scattered set systematically. Subitising is invited, not forced. |
| CE-G05 | **[Wave 1 · launch] Shadow Scientists** | Science / prediction | Predict which of two object positions produces a larger shadow in a simplified fixed-light scene | C3; P2 with demonstration | Demonstrate both states, ask one prediction, reveal and compare. This is the appropriate home for the more demanding shadow concept, subject to science review. |
| CE-G06 | **[Wave 2 · proposed 3-month update] Weather Watchers** | Science / observation | Use weather clues to choose suitable clothing or an activity, acknowledging more than one reasonable choice | C2–C3; P1/P2 | Identify visible conditions, compare options, explain a choice. Avoid rigid cultural assumptions or unsafe weather advice. |
| CE-G07 | **[Wave 1 · launch] Story Clue Detectives** | Language / inference | Use two or three story clues to choose a plausible explanation | C3; P2 | One clue with picture support → combine two clues → discuss alternatives. Do not reward unsupported guessing as reasoning. |
| CE-G08 | **[Wave 1 · launch] Build a Balanced Bridge** | Engineering / spatial reasoning | Test a simple bridge design with a small set of constraints and revise after observing a result | C3; P2/P3 | Place one support, test a light virtual load, revise one feature. Keep physics qualitative and truthful. |
| CE-G09 | **[Wave 1 · launch · FREE] Sound Pattern Orchestra** | Music / memory | Reproduce or identify a short rhythm pattern of three or four beats | C3; P2 | Hear, replay, reproduce, then vary one beat. Provide visual alternatives and adjustable audio. |
| CE-G10 | **[Wave 2 · proposed 3-month update] Living Things Need…** | Science / nature | Group living things by a shared need and select a suitable resource for a scenario | C2–C3; P2 | Compare needs such as water/shelter/food, then apply to carefully chosen organisms. Avoid simplistic one-to-one claims. |
| CE-G11 | **[Wave 1 · launch] Feelings and Helpful Choices** | Social-emotional | Choose among several respectful responses to a peer's situation and recognise boundaries | C3; P2 | Include ask, offer help, get an adult, give space and listen. More than one response may be appropriate. |
| CE-G12 | **[Wave 1 · launch] The Everyday Sequence Lab** | Practical life / executive function | Put four or five familiar steps in order and notice what changes if a step is missing | C3; P2 | Familiar routine → missing step → adapt when conditions change. Real-world practice remains caregiver-led. |
| CE-G13 | **[Wave 2 · proposed 3-month update] Mix, Observe, Describe** | Science / cause and effect | Predict and observe the result of combining selected pigment colours in a simplified model | C2–C3; P2 | Use a carefully reviewed pigment model, compare before/after, describe uncertainty. Explain screen limitations. |
| CE-G14 | **[Wave 2 · proposed 3-month update] Map the Neighbourhood** | Spatial / community | Follow a simple picture map to find a destination and identify a safe adult/community helper | C3; P2 | One route with landmarks → alternative route → explain a choice. No real location tracking. |
| CE-G15 | **[Wave 2 · proposed 3-month update] The Caring Animal Clinic** | Science / empathy | Identify an animal's observable need and choose a safe, caring action that includes adult help when needed | C2–C3; P2 | Observe clue → identify need → choose care or ask an adult. Never diagnose, prescribe or simulate child-administered treatment. |

### Curious Explorer age-fit safeguards

- The child should be able to make a simple prediction or comparison, but may need the design to model the task first.
- Keep the number of rules small and explicit.
- Ask for explanations through speech, pointing, ordering or demonstration; speech must not be the only way to show understanding.
- Use distractors that reveal a misconception, not visually confusing trick options.
- Introduce transfer to a new object or context only after the first example is understood.

## 8. Little Builder — 5 to 6 years (15 long-term concepts; 10 Wave 1 + 5 Wave 2)

| ID | Proposed game | Primary domain | Learning objective — observable child action | Cognitive demand / prerequisites | Learning progression and Montessori-informed rationale |
|---|---|---|---|---|---|
| LB-G01 | **[Wave 1 · launch · FREE] Letter–Sound Workshop** | Early literacy | Hear a locale-validated speech sound and connect it to its written representation | C3; P2/P3 | Begin with phonological listening, then a small reviewed set of sound–grapheme links. Must be designed separately for each language. |
| LB-G02 | **[Wave 1 · launch · FREE] Number Garden: Parts and Wholes** | Mathematics | Compose and decompose quantities to ten using visible groups and explain one way to make a total | C3–C4; P3 | Build groups concretely, combine, split, compare strategies. Addition symbols only after quantity meaning is secure. |
| LB-G03 | **[Wave 1 · launch] The Logic Rule Machine** | Logic / executive function | Infer a simple classification rule from examples and apply it to a new item | C4; P3 | One attribute → switch rule → two attributes. Accept alternate valid rules when examples support them. |
| LB-G04 | **[Wave 1 · launch] Design a Playground** | Engineering / spatial reasoning | Plan a layout that satisfies two or three simple constraints and revise it after a test | C4–C5; P3/P4 | Plan → build → test access/space constraints → improve. Encourage multiple workable solutions. |
| LB-G05 | **[Wave 1 · launch] Equal Parts Pizza Studio** | Mathematics | Partition a whole into equal visible parts and combine parts to make a whole | C3–C4; P3 | Halves → quarters with concrete visual models. Avoid abstract fraction notation as the starting point. |
| LB-G06 | **[Wave 1 · launch] Nature Evidence Quest** | Science / inquiry | Use observable clues to infer what an animal may need or what happened in a habitat | C4; P3 | Observe one clue → combine clues → distinguish evidence from guess. Respect wildlife and ecological uncertainty. |
| LB-G07 | **[Wave 1 · launch] Plan the Route** | Spatial / executive function | Plan a short route using direction and obstacle constraints, then debug a failed route | C4–C5; P3 | Sequence commands → add one obstacle → test and revise. Avoid speed-based coding metaphors. |
| LB-G08 | **[Wave 1 · launch] The Fair Test Lab** | Science / inquiry | Compare two trials while changing one factor and keeping another factor the same | C4; P3/P4 | Predict → run a controlled virtual test → compare → describe what changed. Do not overstate the model's real-world fidelity. |
| LB-G09 | **[Wave 1 · launch] Word Builders' Workshop** | Language / vocabulary | Build and use a locale-appropriate word from validated sound/letter units or meaningful syllables | C3–C4; P3 | Oral language → sound/syllable awareness → supported word construction. Native specialist design is mandatory. |
| LB-G10 | **[Wave 1 · launch · FREE] The Story Problem Studio** | Language / reasoning | Retell a problem, identify character goals and propose a solution supported by story clues | C4; P3 | Sequence → infer motive cautiously → compare possible solutions → retell. Avoid moralising one answer. |
| LB-G11 | **[Wave 2 · proposed 3-month update] Community Choices** | Social / civic understanding | Compare how different community helpers contribute and choose whom to ask for help in a scenario | C3–C4; P3 | Match roles to needs → distinguish overlapping roles → choose a safe helper. Include diverse families and communities. |
| LB-G12 | **[Wave 2 · proposed 3-month update] Materials and Recycling Detective** | Science / practical life | Compare material properties and sort objects by a stated property; use local disposal rules only when verified | C3–C4; P3 | Identify material clues → compare properties → apply a verified local rule or focus on reuse/material properties. |
| LB-G13 | **[Wave 2 · proposed 3-month update] Symmetry Mirror Studio** | Mathematics / visual reasoning | Complete a simple mirrored design by placing corresponding elements across an indicated line | C4; P3 | Match pairs → complete half-image → create a symmetric pattern. Ensure the visual task genuinely represents symmetry. |
| LB-G14 | **[Wave 2 · proposed 3-month update] Money and Choice Pretend Market** | Mathematics / practical life | Compare small quantities or simple token prices and make a pretend choice within a visible limit | C3–C4; P3 | Match one token to one item → compare values → plan a small pretend purchase. No real purchases or advertising. |
| LB-G15 | **[Wave 2 · proposed 3-month update] The Change-and-Explain Workshop** | Executive function / science | Make a prediction, change one feature, observe the result and explain what was learned | C4–C5; P3/P4 | Guided experiment → child chooses a variable → compare before/after → transfer to a new example. A capstone, not a high-pressure test. |

### Little Builder age-fit safeguards

- Use multi-step challenges sparingly and provide visible planning support.
- Avoid assuming every child reads fluently; use audio, symbols, demonstrations and alternative response modes.
- Make reasoning visible through ordering, building, choosing, drawing or speaking.
- Do not use timed tasks as a proxy for intelligence or readiness.
- Let the child revise a plan and explain a change without treating an initial error as failure.

## 9. Cross-age progression map

| Strand | 3–4: explore | 4–5: connect | 5–6: reason and apply |
|---|---|---|---|
| Language | Listen, name, match, retell a familiar event | Use clues, sequence events, expand vocabulary | Explain, infer cautiously, construct locale-valid words |
| Mathematics | Count small sets, match, compare | Count to ten, measure with informal units, pattern | Compose/decompose, equal parts, solve simple constraints |
| Science | Notice, observe, match cause/effect | Predict, compare, describe changes | Fair test, evidence, variable and explanation |
| Logic | Same/different, simple fit | Classify, extend, infer with support | Infer rules, switch rules, debug and transfer |
| Practical life | Participate with adult support | Sequence and choose safe actions | Plan, check, adapt and reflect with adult oversight |
| Social-emotional | Name feelings, notice needs | Consider several respectful responses | Perspective-taking, boundaries, collaborative problem-solving |
| Creativity/music | Echo, explore, choose | Reproduce and vary patterns | Compose, revise and explain creative choices |

## 10. Existing 36-game catalogue disposition — provisional, not a deletion list

The current 36 games must be evaluated against the new 45-slot curriculum. This register prevents the team from carrying forward a weak item just because it exists.

| Existing ID | Existing title | Proposed relationship to new curriculum | Current decision status |
|---:|---|---|---|
| 1 | Bubble Letter Pop | Candidate input for LB-G01 or LB-G09 after language-specific rebuild | Rebuild / validate |
| 2 | Rainbow Jellyfish | Candidate input for LS-G05 | Narrow / validate |
| 3 | Magic Laundry Sort | Candidate input for CE-G01 or supervised practical-life content | Rebuild; remove colour-only rule |
| 4 | Shape Rocket | Candidate input for LS-G02 | Retain only if progression and transfer are sound |
| 5 | Soup Pot Counting | Candidate input for LS-G03 | Rebuild around one-to-one correspondence |
| 6 | Dino Fossil Dig | Theme/mechanic candidate; no automatic place | Merge or replace unless distinct objective is designed |
| 7 | Space Cat Logic | Candidate input for LB-G03 | Rebuild with explicit rules and alternate valid answers |
| 8 | Jungle Patterns | Candidate input for LS-G07 / CE-G02 depending actual demand | Rebuild and assign one band only |
| 9 | Submarine Size Sort | Candidate input for LS-G04 | Validate |
| 10 | Cupcake Match | Theme/mechanic candidate; no automatic place | Merge with other memory content or replace |
| 11 | Opposites Hourglass | Possible language resource; not a current priority anchor | Rebuild contextually if gap remains |
| 12 | Puppy Paw Path | Possible sequence component; not a standalone game unless objective distinct | Merge or replace |
| 13 | Ice Cream Stack | Possible pattern component | Merge or replace unless distinct progression |
| 14 | Hatching Dino Egg | No direct carry-forward | Replace; tap count is not counting |
| 15 | Bunny Vet Clinic | Candidate input for CE-G15 | Safety-first rebuild |
| 16 | Meadow Xylophone | Candidate input for LS-G10 / CE-G09 | Review actual audio and objective |
| 17 | Weather Dress-Up | Candidate input for CE-G06 | Rebuild with contextual choices |
| 18 | Shadow Safari | Candidate input for LS-G15 or CE-G05 only after age-specific redesign | Do not continue current complex prototype as 3–4 content |
| 19 | Farm Harvest Basket | No automatic separate slot | Merge into a genuinely distinct classification objective or replace |
| 20 | Firefly Night Jar | Candidate input for LS-G03 only if mechanics/objective differ from #5 | Merge or redesign |
| 21 | Traffic Light Bus | Safety concept may inform LS-G14 / CE-G14 | Rewrite with adult-supervision guardrails |
| 22 | Emotion Monsters | Candidate input for LS-G09 | Rebuild non-judgmentally |
| 23 | Number Bubbles | Candidate input for LS-G03 / CE-G04 only after objective clarified | Rebuild or retire |
| 24 | Garden Bug Homes | Candidate input for CE-G10 / LB-G06 | Science accuracy review |
| 25 | Color Mixing Lab | Candidate input for CE-G13 | Rebuild accurate pigment model |
| 26 | Star Constellations | No automatic place | Replace unless a real spatial/astronomy objective is built |
| 27 | Alphabet Train | Candidate input for LB-G01 / LB-G09 | Native literacy review |
| 28 | Recycling Heroes | Candidate input for LB-G12 | Local rules or material-properties redesign |
| 29 | Mirror Butterfly | Candidate input for LB-G13 | Rebuild true mirrored correspondence |
| 30 | Sleepy Owl Bedtime | Could become a story or caregiver activity, not necessarily a game | Reassess format |
| 31 | Color & Shape Detective | Possible later compound task | Keep only if distinct and accessible |
| 32 | Little Number Garden | Candidate input for LB-G02 | Strong candidate; validate number progression |
| 33 | Sound Detective | Candidate input for LB-G01 / LB-G09 | Native phonological review mandatory |
| 34 | My Daily Routine | Better suited to activity preparation than a game | Reassess format and real-world transfer |
| 35 | Feelings Garden | Candidate input for CE-G11 | Rebuild with multiple respectful choices |
| 36 | Nature Explorer | Candidate input for LB-G06 | Rebuild with evidence and ecological accuracy |

**No deletion, ID migration, runtime change or catalogue replacement is authorised by this document.** Product owner approval and progress/entitlement migration analysis are required before changing the app catalogue.

---

# PART II — THE 21-STORY CURRICULUM

## 11. Story design standard

Stories are not quizzes with illustrations. Each story should give the child a reason to listen, imagine, predict, empathise, notice language and talk with a trusted adult.

Every story must have:
- An original premise, distinctive characters and a clear emotional arc.
- A meaningful but age-appropriate problem; gentle tension, never frightening unresolved suspense.
- A protagonist who tries, notices, asks, collaborates or changes their plan.
- A satisfying resolution that emerges from the story, not a lecture.
- One primary language or developmental objective and one secondary thread at most.
- Optional caregiver conversation prompts with no single required answer.
- Read-aloud rhythm, natural dialogue, repeated phrases where useful, and illustrations that add information rather than merely decorate.
- A calm bedtime presentation option, while remaining enjoyable in daytime.
- Cultural review so family structures, homes, foods, seasons and celebrations are not treated as universal.
- No dangerous imitation, shame, stereotypes, manipulative cliffhangers or moral labels such as “good child/bad child.”

## 12. Little Sprout stories — 3 to 4 years (7 stories)

| ID | Story title | Core story arc | Primary learning / cognitive demand | Language and emotional objective | Optional caregiver conversation |
|---|---|---|---|---|---|
| LS-S01 | **[FREE sample] The Moon's Missing Button** | A small character notices a missing shiny button, looks in familiar places and asks a friend for help | C1–C2; notice clues and follow a simple search | Object vocabulary, describing where something may be; help-seeking | “Where could we look next?” |
| LS-S02 | **[Subscription] The Little Seed That Needed a Turn** | A seedling finds a place in a crowded garden as friends take turns and make room | C1–C2; understand turn-taking in a concrete situation | Patience, sharing space, asking politely | “How can we make room for everyone?” |
| LS-S03 | **[Subscription] Where Did the Red Mitten Go?** | A mitten is found through two familiar clues on a gentle walk | C1–C2; observation and simple description | Clothing vocabulary, location words | “What clue helped us?” |
| LS-S04 | **[Subscription] The Quiet Drum Parade** | Friends make a soft parade and invite a shy participant to choose a comfortable sound | C1–C2; listening and inclusion | Sound words, respecting different comfort levels | “What sound would you choose?” |
| LS-S05 | **[Subscription] Nina's Two Little Shoes** | A child notices two shoes do not match and finds the pair through shape and pattern | C1–C2; matching and visual attention | Same/different, everyday independence | “What is the same about these shoes?” |
| LS-S06 | **[Subscription] A Cloud for the Little Bear** | A cloud changes shape while a bear watches and imagines different forms | C1–C2; observation and imagination | Descriptive language; distinguish seeing from imagining | “What does the cloud look like to you?” |
| LS-S07 | **[Subscription] The Blanket Fort Welcome** | Friends build a small cosy space and decide how to make room for another friend | C1–C2; simple collaborative problem | Belonging, invitation, personal space | “How can we ask before joining?” |

## 13. Curious Explorer stories — 4 to 5 years (7 stories)

| ID | Story title | Core story arc | Primary learning / cognitive demand | Language and emotional objective | Optional caregiver conversation |
|---|---|---|---|---|---|
| CE-S01 | **[FREE sample] The Lantern in the Lily Pond** | Friends notice a light reflected in water and investigate safely with an adult | C2–C3; distinguish object, reflection and observation | Questioning, careful description, safety | “What did they observe, and what did they still need to ask?” |
| CE-S02 | **[Subscription] The Cloud That Changed Its Shape** | Friends compare cloud shapes and revise their first guesses as the clouds move | C2–C3; changing observations | Flexible thinking and descriptive vocabulary | “Can two people see the cloud differently?” |
| CE-S03 | **[Subscription] The Picnic With One Missing Bowl** | A group notices a missing item and solves the problem together without blame | C2–C3; plan and check what is missing | Cooperation, counting and non-blaming language | “What could the group try?” |
| CE-S04 | **[Subscription] The Seed Collector's Surprise** | Different seeds travel in different ways; children observe without disturbing plants or wildlife | C2–C3; classify by visible properties | Nature vocabulary and respectful curiosity | “What clues tell us how a seed might travel?” |
| CE-S05 | **[Subscription] The Bridge Over Puddle Street** | Friends try a safe model bridge, notice it wobbles and change one part | C3; test and revise | Persistence, compare, explain a simple change | “What changed between the first and second bridge?” |
| CE-S06 | **[Subscription] The Map With Two Paths** | A team follows landmarks and compares two possible routes to a meeting place | C3; sequence and route comparison | Position words, collaborative decisions | “Which landmark would help us find the way?” |
| CE-S07 | **[Subscription] The Day the Garden Went Quiet** | Friends notice fewer sounds, observe from a distance and ask an adult what may have changed | C2–C3; gather clues without jumping to conclusions | Listening, uncertainty and care for nature | “What do we know? What are we only guessing?” |

## 14. Little Builder stories — 5 to 6 years (7 stories)

| ID | Story title | Core story arc | Primary learning / cognitive demand | Language and emotional objective | Optional caregiver conversation |
|---|---|---|---|---|---|
| LB-S01 | **[FREE sample] The Bridge That Wasn't on the Map** | A group compares plans, tests constraints and builds a route that works for everyone | C4–C5; plan, test and revise | Reasoning, collaboration and explaining choices | “Which constraint changed their plan?” |
| LB-S02 | **[Subscription] The Map of Three Good Ideas** | A team compares three proposals and chooses a workable shared solution | C4–C5; evaluate alternatives | Negotiation, trade-offs and respectful disagreement | “Could another plan also work?” |
| LB-S03 | **[Subscription] The Museum of Almost-Right Things** | A young maker displays prototypes and explains what each revision taught them | C4; learn from iteration | Resilience, reflection and precise vocabulary | “What did the maker change, and why?” |
| LB-S04 | **[Subscription] The Night Garden's Visitors** | Friends use tracks, sounds and habitat clues to infer which animals may have visited | C4; evidence-based inference | Distinguish evidence from certainty; respect wildlife | “Which clue supports that idea?” |
| LB-S05 | **[Subscription] The Wind's Workshop** | Children compare sail shapes in a safe model and revise one design feature | C4; predict and test one variable | Cause/effect language and fair comparison | “What did they keep the same?” |
| LB-S06 | **[Subscription] The Library of Borrowed Words** | Friends discover that words can sound or mean different things across languages and families | C3–C4; language awareness | Respect for multilingual identity without stereotyping | “What words do people in our family use differently?” |
| LB-S07 | **[Subscription] The Garden That Needed a Plan** | A group has limited space and water for a shared garden and makes a fair, revisable plan | C4–C5; integrate constraints | Fairness, resource awareness and collaboration | “How could they check whether the plan is fair?” |

### Story production gate

A title and summary are not a finished story. Before production, each story requires:
- Full manuscript and read-aloud script.
- Page/scene breakdown with one purpose per scene.
- Character and illustration brief.
- Vocabulary list and language-load review.
- Age-appropriate pacing and estimated read time.
- Optional pause points and caregiver prompts.
- Emotional/safety/cultural review.
- Native-language editorial review, including Arabic RTL and text shaping where applicable.
- Audio direction, captions and silent-reading support.
- Review record and version history.

---

# PART III — THE 21 DAILY-LIFE ACTIVITIES

## 15. Daily-life activity philosophy

The app should prepare children for meaningful participation in family life, not simulate independence that they do not yet have. Activities must invite a child to practise with a trusted adult, respect a child's pace, and adapt to the family's routines, resources and culture.

A digital activity may:
- Show a sequence.
- Help choose materials.
- Practise a decision.
- Invite the child to notice, sort, plan or reflect.
- Offer a caregiver prompt.

It must not claim that the real-world task was completed because the child tapped through a screen. For real tasks, the caregiver remains responsible for safety and confirms what the child can do.

## 16. Little Sprout activities — 3 to 4 years (7 activities)

| ID | Activity | Observable objective | Real-world practice / child role | Adult role and safety | Cognitive demand |
|---|---|---|---|---|---|
| LS-A01 | **[FREE sample] Put the Toys to Bed** | Put a few familiar toys into their agreed storage places | Carry one light toy at a time and match it to a basket | Adult chooses safe items and supervises; no small choking-risk pieces | C1–C2; one category |
| LS-A02 | **[Subscription] Wash-and-Dry Hands** | Follow a simple handwashing sequence with adult help | Wet, soap, rub, rinse, dry with supervision | Adult controls taps/water temperature and supports thorough washing; no timer pressure | C1–C2; model then practise |
| LS-A03 | **[Subscription] Shoes by the Door** | Find a matching pair and place it in a familiar location | Match two shoes and tidy them | Adult ensures the area is safe and shoes fit; left/right is optional | C1–C2 |
| LS-A04 | **[Subscription] Choose Clothes Together** | Choose between two suitable clothing options for the day's conditions | Point to or help select clothes with an adult | Adult makes final weather/safety judgement; climate and family norms vary | C1–C2 |
| LS-A05 | **[Subscription] Snack-Time Helper** | Choose a napkin or cup and help set a place | Carry a lightweight, unbreakable item | Adult handles food prep, hot items, allergens, choking hazards and hygiene | C1–C2 |
| LS-A06 | **[Subscription] Brush, Rinse, Smile** | Recognise the steps of a toothbrushing routine | Participate in brushing with adult supervision | Adult selects age-appropriate toothpaste amount and checks brushing; never imply app completion proves dental care | C1–C2 |
| LS-A07 | **[Subscription] Water the Plant With Me** | Help an adult give a known plant an appropriate small amount of water | Use a small child-safe watering can with adult guidance | Adult identifies the plant, checks soil and controls access to fertiliser/tools; never taste plants or soil | C1–C2 |

## 17. Curious Explorer activities — 4 to 5 years (7 activities)

| ID | Activity | Observable objective | Real-world practice / child role | Adult role and safety | Cognitive demand |
|---|---|---|---|---|---|
| CE-A01 | **[FREE sample] Set a Place at the Table** | Match one safe place setting to each person | Count people and place unbreakable items | Adult handles hot, sharp or breakable objects and verifies the table | C2–C3; one-to-one matching |
| CE-A02 | **[Subscription] Sort the Laundry Together** | Sort a small group of clothes by one agreed property | Group socks or garments with adult | Adult handles machines, detergents and any care labels; avoid colour-only rule | C2 |
| CE-A03 | **[Subscription] Pack a Small Day Bag** | Choose items from a short picture list and show what each is for | Select safe personal items | Adult checks weather, destination, medication and essential safety items | C2–C3 |
| CE-A04 | **[Subscription] Make a Tidy-Up Plan** | Group objects by where they belong and complete one small area | Choose a small area, sort and return items | Adult removes hazards and supports without taking over | C2–C3 |
| CE-A05 | **[Subscription] Prepare a No-Cook Snack** | Follow a short, safe assembly sequence | Assemble a caregiver-approved snack | Adult checks allergens, choking hazards, hygiene and food safety; adult handles knives and appliances | C2–C3 |
| CE-A06 | **[Subscription] Care for a Plant** | Observe whether a known plant needs attention and help with a simple care step | Look, describe and water only if appropriate | Adult identifies plant and controls water/tools; no tasting unknown plants or fertiliser | C2–C3 |
| CE-A07 | **[Subscription] Make a Welcome Card** | Choose a message or picture that helps welcome another person | Draw, dictate or assemble a simple card | Adult supports materials and respects whether the recipient wants contact | C2–C3; expression and empathy |

## 18. Little Builder activities — 5 to 6 years (7 activities)

| ID | Activity | Observable objective | Real-world practice / child role | Adult role and safety | Cognitive demand |
|---|---|---|---|---|---|
| LB-A01 | **[FREE sample] Plan a Morning Sequence** | Put familiar morning steps in order and adapt when one condition changes | Use a family-agreed picture checklist | Adult adapts to family needs; routine is flexible, not a compliance test | C3–C4 |
| LB-A02 | **[Subscription] Pack for an Outing** | Use a short checklist and explain why selected items are useful | Choose clothes/items for a planned outing | Adult verifies essentials, weather, medication and safety equipment | C3–C4 |
| LB-A03 | **[Subscription] Care for a Plant for a Week** | Observe and record simple changes over several days | Draw or dictate observations; help with an agreed care step | Adult chooses safe plant and handles tools, fertiliser and plant identification | C3–C4 |
| LB-A04 | **[Subscription] Laundry Detective** | Match clothing pairs and sort by a visible care category with adult help | Pair socks or sort a small safe load | Adult reads care labels and operates machines/detergents; child does not operate appliances | C3 |
| LB-A05 | **[Subscription] Help Prepare the Table** | Count settings, check what is missing and carry lightweight items | Plan and set out safe items | Adult handles knives, hot food, glass and heavy objects | C3–C4 |
| LB-A06 | **[Subscription] Make a Family Help Plan** | Choose a small helpful task, agree who will support it and reflect afterward | Participate in a chosen task and describe what happened | Adult shares responsibility and avoids assigning roles by gender or age stereotype | C4 |
| LB-A07 | **[Subscription] Plan a Small Reuse Project** | Choose a safe reusable household material and plan a simple new use | Make a simple craft with clean, safe materials | Adult checks sharp edges, choking hazards, hygiene and suitability; no unsafe waste handling | C3–C4 |

### Activity content specification required for every item

Each activity's detailed pack must contain:
1. The digital preparation sequence.
2. The real-world task and materials.
3. Low-cost household alternatives.
4. Child steps in plain age-appropriate language.
5. Adult role at every safety-critical step.
6. Hazards and adult-only steps.
7. Adaptations for motor, sensory, language and disability access.
8. Family/cultural alternatives and no-cost options.
9. A natural stopping point.
10. A gentle reflection prompt.
11. A statement clarifying that screen completion is not real-world completion.

---

# PART IV — ASSESSMENT, TRUST AND QUALITY

## 19. What learning evidence looks like

We should not confuse a correct tap with learning. A child may guess, copy a demonstration, follow a position cue, or understand the idea. These are different forms of evidence.

For every item, the detailed specification should define:
- **Exposure:** what the child sees or hears.
- **Practice:** what the child actively does.
- **Feedback:** what information helps the child notice the relationship.
- **Retry:** how the child can try again without shame.
- **Transfer:** a new example, object or real-world opportunity.
- **Evidence limit:** what we cannot infer from one completion.

### Example evidence ladder

| Level | What we can observe | What we may say |
|---|---|---|
| E0 — Engagement | Child starts or explores the experience | “The child explored this activity.” |
| E1 — Supported attempt | Child succeeds after a model, prompt or demonstration | “The child practised with support.” |
| E2 — Independent task response | Child completes the target action without the model visible | “The child completed this task independently in this session.” |
| E3 — Transfer attempt | Child applies the idea to a new example or context | “The child applied the idea to a new example.” |
| E4 — Retained / generalised learning | Evidence across multiple occasions and contexts, reviewed appropriately | Only make a cautious claim supported by a defined evidence process |

Do not label E0–E3 as mastery. Avoid child ranking, public comparison, deficit labels or predictive claims about school success.

## 20. Parent-facing learning summaries

A parent summary should answer:
1. What idea did this experience practise?
2. What did the child do?
3. Was support or a demonstration provided?
4. What optional offline conversation or activity could extend it?
5. What does this session not prove?

Example:
> “Today, your child explored matching small groups to number symbols. They counted a set with picture support. At home, you could count three safe objects together. One activity does not tell us whether the skill is mastered.”

Keep summaries calm and descriptive. Do not infer a developmental delay or recommend paid content based on mistakes.

## 21. Accessibility, inclusion and localization

### Accessibility baseline
- Large touch targets and generous spacing.
- No reliance on colour alone, sound alone, reading alone or fine motor precision alone.
- Adjustable narration and replay; captions or visual alternatives for audio.
- Reduced motion option and no flashing.
- High contrast and scalable text.
- Clear focus order and screen-reader labels.
- Keyboard and switch-compatible interaction where technically feasible.
- No punitive sounds, harsh error animation or forced time pressure.
- Alternative ways to respond: touch, select, point, speak with caregiver, arrange, or demonstrate.

### Arabic
- Correct RTL layout and bidirectional text handling.
- Correct Arabic shaping, joining, punctuation and number rendering.
- Review dialect-neutral wording versus Modern Standard Arabic by age and context.
- Do not translate English phonics exercises literally; Arabic literacy design requires native specialist input and a clear distinction between letter names, sounds, short vowels and other orthographic features.

### Other languages
Slovak, Czech, German, Hungarian, French and any additional locale require their own vocabulary, phonological, alphabet, number-word, cultural and read-aloud review. Translation alone is not localization.

### Inclusion and family context
- Include different family structures, caregivers, abilities, cultures, homes and community contexts.
- Do not assume a garden, car, particular foods, household appliances or paid materials.
- Offer accessible household alternatives.
- Avoid stereotypes about gender, work, family roles, emotion or ability.

## 22. Child safety and privacy principles

- No third-party advertising in child play.
- No behavioural advertising or child-targeted upselling.
- No countdowns, manipulative streaks, scarcity prompts or public leaderboards.
- No purchase prompts presented to children.
- Parent controls and clear exit are always available.
- Activities involving roads, water, food, hygiene, animals, plants, tools, medicines, heat or small objects require explicit adult-supervision notes.
- No child should be encouraged to diagnose illness, administer medicine, cross a road alone, handle dangerous equipment or approach wildlife.
- Collect the minimum data needed. Do not use child voice, face or precise location for learning analytics.
- Learning data must not be used to shame, rank, pressure or sell to families.

## 23. Universal content scorecard

Score each dimension 0–4. A high score does not override a safety issue or replace expert review.

| Dimension | 0 | 2 | 4 |
|---|---|---|---|
| Objective clarity | Missing or misleading | Partly observable | One clear observable objective |
| Age/cognitive fit | Overloads or under-challenges | Some scaffolding | Appropriate demand with adjustable support |
| Active learning | Passive tapping | Some meaningful action | Child practises the target thinking/action |
| Progression | Repeats same demand | Some variation | Deliberate, justified progression |
| Feedback/recovery | Shaming or answer leakage | Basic correction | Kind, informative, supports reconsideration |
| Transfer | No connection | Optional weak connection | Meaningful new example or real-world link |
| Accessibility | Excludes key response routes | Partial access | Multiple accessible ways to engage |
| Safety/cultural accuracy | Harmful or false | Needs review | Accurate, inclusive and explicitly reviewed |
| Distinctiveness | Duplicates another item | Some difference | Distinct learning value and clear reason to exist |
| Editorial quality | Unclear or awkward | Adequate draft | Read-aloud tested, coherent and age-appropriate |

**Gate:** any unresolved safety, factual, privacy or language-literacy issue blocks release consideration. Do not average away a critical failure.

## 24. Required review roles

| Role | Responsibility |
|---|---|
| Product owner | Scope, priority, trade-offs and final product approval |
| Early-childhood educator | Developmental fit, pedagogy, scaffolding and learning objectives |
| Montessori-informed reviewer | Appropriate use of practical life, sensorial, language and mathematics principles |
| Subject specialist | Science, mathematics, safety, ecology, music or other factual accuracy |
| Native-language early-literacy reviewer | Phonics, alphabet, vocabulary and reading load for each language |
| Accessibility reviewer | Motor, visual, auditory, cognitive and assistive-technology access |
| Child-safety/privacy reviewer | Safeguards, data minimisation and caregiver boundaries |
| Editor/story specialist | Narrative quality, read-aloud flow and emotional arc |
| Illustrator/audio designer | Clear visual hierarchy, recognisable assets, inclusive representation and sound design |
| Caregivers and children in formative sessions | Real-world comprehension, usability and observed confusion with informed consent |

One person may hold more than one role in a small project, but the relevant expertise and review evidence must be explicit. The product owner cannot self-certify specialist approval.

## 25. Workflow and implementation freeze

**Until the product owner reviews and agrees this curriculum:**
- Do not implement more games.
- Do not continue the Gentle Shadow Garden prototype toward production.
- Do not delete, replace or disable existing catalogue items.
- Do not change runtime age assignments, game IDs, entitlements or historical progress.
- Documentation-only work may continue to improve this blueprint, record evidence, and prepare discussion questions.

After review, proceed in this order:
1. Agree curriculum coverage and age-band assumptions.
2. Agree the 45 game concepts and any existing-game mergers/replacements.
3. Agree the 21 story concepts and editorial direction.
4. Agree the 21 activities and caregiver/safety boundaries.
5. Identify gaps, overlap and unrealistic production load.
6. Select one pilot from one age band and one content type.
7. Write a full item-level specification.
8. Obtain relevant educator, subject, language, safety and accessibility reviews.
9. Build a low-fidelity prototype.
10. Conduct formative review and revise.
11. Only then implement and test the runtime version.

The pilot should not automatically be the most visually exciting item. Choose it based on curriculum importance, feasibility, safety, ability to observe learning and value as a test of the product's design system.

## 26. Decisions requested from the product owner

Please review and decide:

1. **Age bands:** Are 3–4, 4–5 and 5–6 the intended core bands, with flexible support rather than rigid gates?
2. **Curriculum balance:** Are the nine learning strands in section 4 the right coverage, or should any be added, removed or weighted differently?
3. **Game list:** Which of the 45 proposed concepts feel essential, unnecessary, duplicated or missing?
4. **Existing catalogue:** Are you comfortable treating all 36 current games as candidates for redesign, merger, replacement or retirement, subject to a separate explicit decision before runtime changes?
5. **Stories:** Do the 21 themes and emotional tone match the kind of original stories you want families to trust?
6. **Daily-life activities:** Is the balance between digital preparation and real-world caregiver-supported practice right?
7. **Learning promise:** Do you agree that the app should aim to complement nursery learning and provide meaningful structured practice, while never claiming to replace the full social and physical experience of nursery?
8. **Languages and launch order:** Which language should be the master editorial language, and which locales require first-wave specialist review?
9. **Quality bar:** Do you agree that content can remain below the 45/21/21 target until enough items meet the standard, rather than filling the catalogue with weak experiences?

---

## 27. Release phasing, free access and subscription model

### 27.1 First release content

The proposed first release contains 10 games for each age band, while retaining all 15 concepts per band in the long-term curriculum. The first release therefore includes 30 games, 21 stories and 21 daily-life activities: **72 planned content items**.

| Age band | Wave 1 games | Wave 2 games | Stories | Activities |
|---|---:|---:|---:|---:|
| Little Sprout (3–4) | 10 | 5 | 7 | 7 |
| Curious Explorer (4–5) | 10 | 5 | 7 | 7 |
| Little Builder (5–6) | 10 | 5 | 7 | 7 |
| **Total** | **30** | **15** | **21** | **21** |

Wave 2 is the remaining five games per age band, bringing the long-term total to 45 games and 87 items across games, stories and activities. The proposed target is approximately three months after the first release. Do not announce a guaranteed date or number until production, review and testing capacity supports it.

### 27.2 Free and subscription access

The proposed free tier should demonstrate the real educational and design quality of MontiSprout rather than act as a deliberately weak teaser.

| Content type | Free per age band | Free total | Subscription in first release |
|---|---:|---:|---:|
| Games | 3 | 9 | 21 |
| Stories | 1 | 3 | 18 |
| Daily-life activities | 1 | 3 | 18 |
| **Total** | **5** | **15** | **57** |

**Free game selections (three per age band):**
- Little Sprout: LS-G01 Sound Garden; LS-G03 Little Counting Picnic; LS-G06 Put It Where It Belongs.
- Curious Explorer: CE-G01 The Sorting Studio; CE-G04 Number Trail to Ten; CE-G09 Sound Pattern Orchestra.
- Little Builder: LB-G01 Letter–Sound Workshop; LB-G02 Number Garden: Parts and Wholes; LB-G10 The Story Problem Studio.

**Free story samples:** LS-S01, CE-S01 and LB-S01 (one per age band).

**Free activity samples:** LS-A01, CE-A01 and LB-A01 (one per age band).

The remaining Wave 1 games, stories and activities are proposed subscription content. The 15 Wave 2 games are intended as later subscription-catalogue additions unless the product owner deliberately chooses otherwise. Free access should remain genuinely usable, with no advertising directed at children, manipulative upsells, streak pressure, artificial urgency or child-facing prompts to purchase. Subscription access rules, family plans, trial terms, pricing, cancellation and parental consent still require separate product and legal review.

### 27.3 Content quality and release sequencing

- Do not select or publish a game solely to meet the 10-game count.
- A Wave 1 item may be delayed if it fails age-fit, language, safety, accessibility or quality gates; replace it only with another reviewed item, not an unreviewed placeholder.
- Wave 2 content must add meaningful learning value and progression, not merely new themes or reskinned mechanics.
- Stories and activities remain full curriculum components; do not treat them as filler for a smaller game count.
- A three-month update is a roadmap target, not an entitlement promise, until delivery capacity and release criteria are proven.

## 28. Integrated v0.2 learning-design decisions

The following revisions consolidate the two reviews of v0.1 and are authoritative wherever they refine or supersede an earlier general statement in this document.

### 28.1 Shared curriculum framework with independent language tracks

Use one shared learning framework, with independent and equally valued Arabic, English and Slovak content tracks. Do not designate one language as the master text for mechanical translation.

Shared across tracks: learning objective, age band, cognitive demand, interaction intent, accessibility requirements, safety principles and evidence limits.

Independently authored or adapted and reviewed for each language: vocabulary, phonological awareness, phonics, alphabet/orthography, syllables, rhyme, reading progression, story wording, voice/audio, cultural examples, assessment prompts and parent guidance. Each track requires a qualified native-language early-literacy reviewer, a native editor and read-aloud checks. Arabic additionally requires RTL layout, shaping, punctuation, numerals and typography checks.

### 28.2 Revised learning strands

Make these strands explicit in the unit map and coverage audit:
1. Oral language, listening and communication.
2. Early literacy and language-specific phonological awareness.
3. Early mathematics and mathematical thinking.
4. Science, nature and inquiry.
5. Sensorial discrimination and perception.
6. Logic, patterns and problem-solving.
7. Fine-motor, visual-motor and emergent mark-making.
8. Gross-motor development and body awareness, primarily through offline activity.
9. Practical life, independence, relationships, social-emotional learning and safety.

The game catalogue is not expected to carry every strand alone. Stories, adult-child interaction and offline activities are essential, particularly for motor development and language.

### 28.3 Integrated learning units

Plan content as connected units with one shared learning intention, typically linking one game, one story and one optional real-world activity. The three formats must practise complementary aspects of the intention rather than repeat the same quiz.

Illustrative pilot candidate: **Listen, Notice and Tell** for Curious Explorer (4–5): an interactive experience comparing familiar sounds; an original playful story about a character following everyday sounds; and a short adult-supported sound walk. This remains a pilot candidate, not an approved production item. The content and literacy elements must be independently authored and reviewed in each language.

### 28.4 Emotional development, relationships and personal safety

Include naming a range of feelings, noticing body clues, calming options with adult support, frustration and transitions, empathy, turn-taking, repairing misunderstandings, asking for help, trusted adults, body autonomy and age-appropriate boundaries. Avoid implying that there is one correct feeling or response.

Safety content must not place responsibility for preventing abuse or managing unsafe adults on the child. No frightening scenarios, graphic detail, secrecy games or guarantees that every trusted adult responds perfectly. Specialist safeguarding review is mandatory.

### 28.5 Fine-motor, emergent writing and gross-motor learning

Use safe offline experiences such as pinching, placing, threading large safe objects, stacking, fitting, drawing, scribbling, mark-making and using age-appropriate crayons or chunky pencils with adult oversight. On-screen tracing is not proof of pencil grip, handwriting readiness or fine-motor mastery.

Offer offline movement prompts for balance, stepping, reaching, rhythm and body awareness, with safe-space instructions, supervision where needed and accessibility alternatives. Do not require filming or tracking the child.

### 28.6 Adaptive learning rules

Adaptation is gentle, reversible and non-diagnostic. It must not create hidden child rankings or infer intelligence, developmental delay, attention or emotional state from taps, speed or session length.

Use a transparent response ladder: model the task; provide a neutral hint; reduce choices or simplify; repeat with support; offer a modest extension after success across varied examples; or stop calmly when the child disengages. One successful attempt is not evidence of mastery. Never use speed as the basis for progression.

### 28.7 Evidence and parent summaries

Retain the evidence ladder:
- E0: exploration or exposure.
- E1: supported attempt.
- E2: independent response within the current task/session.
- E3: application to a new example or context.
- E4: cautious evidence across multiple occasions and contexts under a defined review process.

Do not infer E4 automatically from repeated sessions. A parent prompt is not proof that an offline transfer activity occurred. Parent summaries should say what was explored, what support was used when known, what the observation does and does not establish, and one optional offline extension. Never label a child as behind, advanced, gifted, delayed or mastered from routine app telemetry.

### 28.8 Reusable interaction architecture

Keep three layers separate: (1) interaction mechanics, (2) learning design, and (3) creative expression. A preliminary library of 6–8 reusable mechanics may be explored during technical design, but this is a hypothesis, not a quota. Reuse accessible code components where appropriate; do not force a learning objective into an unsuitable mechanic or mistake a new theme for a new game.

### 28.9 Parent pathway and screen-use controls

Offer a calm suggested path through age-appropriate units, optional shared reading, optional real-world practice (including a five-minute busy-day variant where feasible), and a concise non-diagnostic learning summary. The path is not a daily obligation. Daily screen-use limits should be configurable by parents; do not hard-code one universal daily allowance or present the indicative session lengths as medical/public-health advice. Any published age-specific guidance must be checked against current authoritative sources.

### 28.10 Quality gates and pilot sequence

Proposed review gate: overall mean at least 3/4, no applicable core dimension below 2/4, and non-compensable gates for safety, privacy, factual accuracy, age fit and language-literacy review. These thresholds are proposed for calibration with reviewers, not validated measurement standards.

Recommended sequence: approve the curriculum architecture; map integrated units and skill progression; audit the legacy catalogue without changing runtime; approve one pilot unit; complete its detailed specification; obtain educator, subject, native-language literacy, accessibility and safeguarding reviews; prototype; conduct supervised formative sessions with informed consent and privacy minimisation; revise and retest; only then seek explicit implementation approval.

## 29. Parent-configurable session timer and protected completion

The timer is an optional parent-controlled session limit configured before the child begins a game or story. It is not a speed challenge or a child-facing countdown.

### Configuration
- Presets: **3, 5 and 10 minutes**, plus a custom duration selected by the parent.
- The timer is optional; the parent can choose no session limit.
- Settings and changes are protected behind the parent-gated area.
- The selected duration applies to the active session across the game/story experience; it must not reset merely because the child changes screens or opens another section within the same session.

### Expiry and graceful exit
1. At expiry, mark the session as “time reached — finish current activity”; do not abruptly close the game or interrupt narration mid-sentence.
2. Let the child finish the current bounded activity or story section.
3. Do not allow a new game, story or activity to start after expiry.
4. If the current activity has no natural endpoint, allow only the next short, safe completion point or checkpoint.
5. Show a calm closing message and gentle break reminder.
6. Return to the app home screen only after this graceful ending.

Completion grace applies only to the current activity/section. It is not a new full session or unlimited extension. The timer must not use alarm sounds, red failure states, shame, streak loss or rewards for extending screen time.

### Progress protection
- Save progress continuously or at reliable checkpoints, not only on exit.
- Persist completed rounds, story position and last safe checkpoint.
- If the app is closed, the device is interrupted or the child returns later, offer an age-appropriate continue option where meaningful; do not force replay of completed content.
- Distinguish “activity completed” from “session ended by timer”; do not mark unfinished content complete.
- Session end must not be interpreted as learning mastery.

### Parent visibility
Show the selected limit, actual duration, content used and end reason in the parent area. Keep session history available to the parent. Any override or extension must require the parent-gated area; never ask the child to request more time through persuasive prompts.

### Technical boundary and unresolved design work
This is a product requirement, not a claim that the current app implements it. Before implementation, define session lifecycle, foreground/background behavior, app termination and recovery, offline behavior, clock changes, pause/resume semantics, expiry during animation or narration, unbounded activities, accessibility and test cases. No runtime, Firestore, progress-schema or entitlement change is authorized by this document.

## Appendix A — Catalogue count check

| Content type | Little Sprout 3–4 | Curious Explorer 4–5 | Little Builder 5–6 | Total |
|---|---:|---:|---:|---:|
| Games | 15 | 15 | 15 | **45** |
| Stories | 7 | 7 | 7 | **21** |
| Daily-life activities | 7 | 7 | 7 | **21** |
| **Total experiences** | **29** | **29** | **29** | **87** |

The table above is the **long-term curriculum inventory**, not the first-release content count.

| Release scope | Little Sprout 3–4 | Curious Explorer 4–5 | Little Builder 5–6 | Total |
|---|---:|---:|---:|---:|
| Wave 1 games | 10 | 10 | 10 | **30** |
| Wave 2 games (proposed later update) | 5 | 5 | 5 | **15** |
| Stories in first release | 7 | 7 | 7 | **21** |
| Daily-life activities in first release | 7 | 7 | 7 | **21** |
| **First-release planned items** | **24** | **24** | **24** | **72** |

Free access proposal: 3 games + 1 story + 1 activity per age band (5 items per age band; 15 total). The other 19 first-release items per age band are subscription content (57 total across all bands).

## Appendix B — Item specification template (mandatory before implementation)

For each approved game/story/activity, create a separate specification containing:

1. Stable content ID and version.
2. Working title and category.
3. Primary age band and why the demand fits.
4. Cognitive demand level and prerequisites.
5. One observable primary learning objective.
6. Secondary objective (only if genuinely needed).
7. Montessori-informed principle and other pedagogical rationale, with limits.
8. Child's actual actions and expected decisions.
9. Step-by-step content flow.
10. Progression and scaffolding.
11. Feedback, error recovery and accepted alternatives.
12. Transfer task or real-world connection.
13. Session range and natural stopping point.
14. Illustration, audio, text and animation brief.
15. Accessibility adaptations.
16. Localization and native-review requirements.
17. Safety, emotional and cultural review.
18. Caregiver role and optional prompt.
19. Learning evidence and what cannot be inferred.
20. Acceptance criteria and test plan.
21. Reviewers, decisions, date and unresolved issues.

## Appendix C — Status vocabulary

- **Concept:** title and intended learning thread only.
- **Curriculum draft:** objective, age hypothesis, cognitive demand and rationale recorded.
- **Specification ready for review:** interaction, progression, feedback, safety and access defined.
- **Educator reviewed:** named reviewer and review date recorded; not yet child-tested.
- **Formative tested:** observed with consent and privacy safeguards; findings documented.
- **Revised:** changes made in response to evidence.
- **Approved for implementation:** product owner and required reviewers have approved the specification.
- **Implemented:** code exists; does not imply test success.
- **CI verified:** relevant CI passed on the exact commit.
- **Device tested:** actual target device/browser and test conditions recorded.
- **Release approved:** all product, content, safety, accessibility, privacy and operational gates met.

Never skip a status or infer approval from the existence of a document or prototype.


---

## Appendix D — v0.3 release decision summary

| Decision | v0.3 proposal |
|---|---|
| Long-term games | 15 per age band; 45 total |
| First-release games | 10 per age band; 30 total |
| Later game update | Remaining 5 per age band; target around 3 months after launch, readiness-dependent |
| Stories | 7 per age band; 21 total in first release |
| Daily-life activities | 7 per age band; 21 total in first release |
| Free games | 3 per age band; 9 total |
| Free stories | 1 per age band; 3 total |
| Free activities | 1 per age band; 3 total |
| Total free content | 15 items |
| Subscription content in first release | 21 games + 18 stories + 18 activities = 57 items |
| Language architecture | Shared learning framework; independent Arabic, English and Slovak tracks |
| Parent timer | Optional 3/5/10-minute presets or custom; finish current bounded section, save progress, then return home |
| Existing app/runtime | Frozen until separate explicit approval |
| Pilot | “Listen, Notice and Tell” remains a candidate, not yet approved |

**Approval boundary:** v0.3 is a consolidated proposal for owner review. It does not approve any content for implementation or release, guarantee a three-month update, authorize changes to existing game IDs, or authorize subscription/paywall/runtime implementation.
