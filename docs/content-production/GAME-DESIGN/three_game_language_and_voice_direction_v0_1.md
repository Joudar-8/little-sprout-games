# MontiSprout — Three-Game Language and Voice Direction (v0.1)

**Branch:** `content-production-ce-u01-v0-1`  
**Status:** Bilingual content/voice direction; specialist review of subject areas is owner-confirmed as completed. Final voice recordings and child testing have not been completed.  
**Languages:** English (child-directed) and Modern Standard Arabic (MSA, child-directed).  
**Scope and traceability:** Gentle Shadow Garden (legacy LS-C01) maps to CE-G05; The Measuring Garden (CE-C01) maps to CE-G03; Map Makers (LB-C01) is a reserve/future concept outside the 30-game launch scope.  
**Companion specification:** [Three Game Interaction Specifications](three_game_interaction_specifications_v0_1.md).

## 1. Editorial and performance rules

### 1.1 How to speak to the child
- Speak to the child, not about the child. Prefer concrete verbs and visible objects.
- One idea per prompt. Keep instructions short enough to understand while looking at the scene.
- Invite noticing, trying and explaining; do not turn every screen into a quiz.
- Avoid praise that evaluates intelligence or speed (for example, “You're a genius!”), and avoid shame or correction language.
- When an attempt does not work, describe the scene and offer a next step. Never say “wrong”, “you failed” or “try harder”.
- Do not require spoken answers. Pointing, tapping, watching or choosing are valid participation.
- Narration must not carry information absent from the visual scene when that information is essential to completing the task.

### 1.2 English voice direction
- Warm, calm, curious, clear and natural; never sugary or exaggerated.
- Use a familiar international English delivery. Avoid region-specific idioms and slang.
- Little Sprout: slower pace, short clauses, generous pauses after a prompt.
- Curious Explorer: conversational pace, clear emphasis on action words such as “same”, “touch”, “start” and “finish”.
- Little Builder: confident but collaborative; emphasize relationships such as “connected”, “another way” and “plan”.
- Do not stretch every sentence into a sing-song performance. Character voices, if later added, must remain intelligible and consistent.

### 1.3 MSA Arabic voice direction
- Use natural, contemporary, child-friendly MSA. Avoid stiff textbook constructions and dialect-only vocabulary.
- Prefer short sentences with familiar words. Keep grammatical agreement and pronunciation clear.
- Do not force literal word order from English. Adapt the sentence so it sounds naturally spoken in Arabic.
- Use diacritics in the recording script only where they prevent ambiguity; the on-screen text may use light or no diacritics after native review.
- Use a warm, calm delivery with clear consonants and no theatrical overacting.
- Arabic narration should be recorded by a fluent native MSA performer and reviewed by a children's-language editor. Do not treat machine-generated speech as final audio.

### 1.4 Timing and audio behaviour
- Timing values below are recording targets, not hard playback limits. Leave enough silence for the child to look and act.
- Prompts should normally be spoken once. A replay control repeats the same prompt; it must not automatically repeat or nag.
- Do not speak over a child's action unless the line is essential feedback after the action.
- Keep sound effects quiet, brief and non-startling. Avoid success fanfares, failure buzzers, ticking clocks and reward sounds.
- All information conveyed by audio must also be available visually or through an accessible interaction.
- No voice recording or speech recognition from the child is required.

### 1.5 String conventions
- IDs are stable identifiers; do not reuse an ID for different wording.
- “Spoken + on-screen” means the same concise wording is displayed and may be narrated.
- “Spoken only” is reserved for optional elaboration that does not contain a required instruction.
- The Arabic column is an authored adaptation, not a literal translation.
- Text remains E0 until both language versions are reviewed by native children's-language editors.

---

# 2. Gentle Shadow Garden — CE-G05 Shadow Scientists (legacy draft label: LS-C01; Curious Explorer, 4–5)

**Language goal:** Help the child attend to one visible change and connect an object's position with the size of its shadow. Keep the vocabulary concrete: light, can, ball, shadow, bigger, smaller, closer.

| String ID | Screen / context | English | MSA Arabic |
|---|---|---|---|
| LS_SH_001 | SH-S01; opening prompt | Look at the shadow. | انظر إلى الظلّ. |
| LS_SH_002 | SH-S01; start control | Let's look. | هيا ننظر. |
| LS_SH_003 | Shared; replay control | Hear it again. | استمع إليها مرةً أخرى. |
| LS_SH_004 | SH-S02; demonstration intro | Watch the watering can. | شاهد إبريقَ السقي. |
| LS_SH_005 | SH-S02; movement narration | The can moves closer to the light. | يقترب إبريقُ السقي من الضوء. |
| LS_SH_006 | SH-S02; observation | Look! The shadow gets bigger. | انظر! يكبر الظلّ. |
| LS_SH_007 | SH-S02; replay control | Watch again. | شاهد مرةً أخرى. |
| LS_SH_008 | SH-S03; prediction prompt | What might happen to the shadow when the can moves closer to the light? | ماذا تتوقّع أن يحدث للظلّ عندما يقترب الإبريق من الضوء؟ |
| LS_SH_009 | SH-S03; larger choice | The shadow gets bigger. | يكبر الظلّ. |
| LS_SH_010 | SH-S03; smaller choice | The shadow gets smaller. | يصغر الظلّ. |
| LS_SH_011 | SH-S04; matching observation | You noticed the shadow grow. | لاحظتَ أن الظلّ كبر. |
| LS_SH_012 | SH-S04; differing prediction | Let's look again. The shadow grew as the can moved closer to the light. | هيا ننظر مرةً أخرى. كبر الظلّ عندما اقترب الإبريق من الضوء. |
| LS_SH_013 | SH-S04; continue control | Let's try. | هيا نجرّب. |
| LS_SH_014 | SH-S05; transfer intro | Now let's try with a ball. | والآن، هيا نجرّب بالكرة. |
| LS_SH_015 | SH-S05; prediction prompt | What might happen to the ball's shadow? | ماذا تتوقّع أن يحدث لظلّ الكرة؟ |
| LS_SH_016 | SH-S06; recap | We watched the shadow change. | شاهدنا الظلّ وهو يتغيّر. |
| LS_SH_017 | SH-S06; finish control | Finish for now. | ننتهي الآن. |
| LS_SH_018 | SH-S06; repeat control | Explore again. | لنستكشف مرةً أخرى. |

### LS-SH performance notes
- IDs 001–003: 2–3 seconds each; soft invitation, then pause. Do not make the word “shadow” mysterious or frightening.
- IDs 004–007: 2–4 seconds each. Leave a 1–1.5 second quiet observation pause after the shadow changes. The movement itself should remain visible without narration competing with it.
- ID 008: target 4–5 seconds, then leave at least 3 seconds of silence. The child needs time to inspect the two picture choices.
- IDs 009–010: label the visual choice neutrally; no rising “quiz-show” intonation.
- IDs 011–013: 2–4 seconds. The differing-prediction line should sound like an invitation to observe, not a correction.
- IDs 014–015: introduce the ball clearly; do not imply that the ball behaves differently from the watering can.
- IDs 016–018: warm, calm ending. “Finish for now” must sound like a complete and positive choice, not a rejection of more play.

### LS-SH sound design
- Optional ambience: very soft garden air, without birds or music competing with speech.
- Object movement: one quiet, soft movement cue at most.
- Shadow change: no magical sparkle or dramatic “correct answer” sound.
- No sound should imply the lantern itself moved.

### LS-SH language review flags
1. Confirm with native English reviewers whether “watering can” is the clearest familiar term for the launch markets; keep the illustration consistent with the chosen term.
2. Confirm whether MSA “إبريق السقي” is familiar enough across target markets; alternatives such as “مرشّ الماء” may be more familiar in some regions but can describe a different object.
3. Review the gendered second-person verb in LS_SH_011. The line can be rephrased to avoid assuming the child's gender (suggested neutral alternative: “لقد لاحظنا أن الظلّ كبر.”).
4. Confirm whether “يكبر/يصغر” is the most natural description of the projected shadow in context. The illustration must make size, not merely length, unambiguous.

---

# 3. CE-C01 — The Measuring Garden (Curious Explorer, age hypothesis 4–5)

**Language goal:** Support informal measurement through repeated equal units, end-to-end placement, and fair comparison. Avoid introducing formal measurement vocabulary or making counting the only objective.

| String ID | Screen / context | English | MSA Arabic |
|---|---|---|---|
| CE_MG_001 | MG-S01; opening prompt | Let's measure this path with stepping tiles. | هيا نقيس هذا المسار بقطع الرصف. |
| CE_MG_002 | MG-S01; tile identification | This is one tile. | هذه قطعة واحدة. |
| CE_MG_003 | MG-S02; placement instruction | Put the next tile beside this one. | ضع القطعة التالية بجانب هذه القطعة. |
| CE_MG_004 | MG-S02; adjacency feedback | The tiles touch. | القطع متلامسة. |
| CE_MG_005 | MG-S02; gap feedback | There is a space. Can the tiles touch? | توجد فجوة. هل يمكن أن تتلامس القطع؟ |
| CE_MG_006 | MG-S02; overlap feedback | These tiles are on top of each other. Let's make room for each tile. | تداخلت القطع. هيا نضع كل قطعة في مكانها. |
| CE_MG_007 | MG-S02; wrong target recovery | Let's place the tile beside the row. | هيا نضع القطعة بجانب الصفّ. |
| CE_MG_008 | MG-S02; undo control | Move the last tile back. | أعد القطعة الأخيرة إلى مكانها. |
| CE_MG_009 | MG-S03; completed path | The tiles reach from the start to the finish. | تمتدّ القطع من البداية إلى النهاية. |
| CE_MG_010 | MG-S03; continue control | Let's measure another path. | هيا نقيس مسارًا آخر. |
| CE_MG_011 | MG-S04; comparison prompt | Which path used more of the same tiles? | أيّ المسارين استخدم قطعًا أكثر من الحجم نفسه؟ |
| CE_MG_012 | MG-S04; longer comparison feedback | This path used more of the same tiles. | استخدم هذا المسار قطعًا أكثر من الحجم نفسه. |
| CE_MG_013 | MG-S04; fewer comparison feedback | This path used fewer of the same tiles. | استخدم هذا المسار قطعًا أقلّ من الحجم نفسه. |
| CE_MG_014 | MG-S04; equal comparison feedback | Both paths used the same number of tiles. | استخدم المساران العدد نفسه من القطع. |
| CE_MG_015 | MG-S05; repair prompt | Do the tiles cover the path fairly? | هل تغطّي القطع المسارَ بطريقة صحيحة؟ |
| CE_MG_016 | MG-S05; gap reminder | Let's close the space between the tiles. | هيا نزيل الفراغ بين القطع. |
| CE_MG_017 | MG-S05; overlap reminder | Let's move one tile so they do not overlap. | هيا نحرّك قطعةً حتى لا تتداخل القطع. |
| CE_MG_018 | MG-S06; unit consistency prompt | For a fair comparison, let's use the same tile. | لكي تكون المقارنة عادلة، هيا نستخدم القطعة نفسها. |
| CE_MG_019 | MG-S07; recap | We used the same tiles to compare the paths. | استخدمنا القطع نفسها لمقارنة المسارين. |
| CE_MG_020 | MG-S07; finish control | Finish for now. | ننتهي الآن. |
| CE_MG_021 | MG-S07; repeat control | Try another path. | جرّب مسارًا آخر. |

### CE-MG performance notes
- IDs 001–002: 3–4 seconds; point attention to the tile and path. “Stepping tile” is a design term; if the art depicts a flat square unit, the English label may need to become “measuring tile”.
- IDs 003–008: speak only when needed. Leave the child time to place or adjust a tile. Avoid narrating every tap.
- IDs 005–007: 2–4 seconds, calm and matter-of-fact. Do not use a buzzer or error chime.
- ID 009: pause after “finish” so the child can visually trace the row.
- IDs 011–014: ask once, then leave 4–6 seconds for inspection and choice. Feedback should point to the aligned rows.
- IDs 015–018: keep the repair language specific to the visible gap/overlap. Do not say that the child measured “badly”.
- IDs 019–021: recap in one breath; offer a real stopping point.

### CE-MG sound design
- Placement: optional soft wooden tap, identical for each tile.
- Valid row completion: a quiet settling sound, not a celebratory flourish.
- Gap/overlap: no negative sound; visual highlighting and narration are sufficient.
- Avoid a counting soundtrack or rhythmic beat that pressures the child to place tiles quickly.

### CE-MG language review flags
1. Review “stepping tiles” with native English children's editors. “Measuring tiles” may better express the unit function and avoid suggesting that the child steps on a screen.
2. Review Arabic “قطع الرصف”: it is accurate but may sound technical. Possible child-facing alternatives include “قطع القياس” or “مربّعات القياس”; choose one term and use it consistently.
3. CE_MG_008 is a control instruction, not a child-facing spoken line in every context. Consider a short on-screen “Undo” label plus an accessible icon after usability review.
4. CE_MG_011 must only be used after both paths have been measured with the same unit size. Do not ask a comparison question when that condition is not met.
5. The phrase “fairly” in CE_MG_015 may be abstract. A native editor may prefer a concrete prompt such as “Do the tiles touch, with no spaces or overlaps?”

---

# 4. Map Makers — The Helpful Route (reserve/future concept; outside launch scope; legacy draft label: LB-C01)

**Language goal:** Use map landmarks and connected paths to plan a route, then revise it when a segment is blocked. Do not imply that the fictional map teaches real-world road-crossing or independent navigation.

| String ID | Screen / context | English | MSA Arabic |
|---|---|---|---|
| LB_MM_001 | MM-S01; opening prompt | Here is the park map. | هذه خريطة الحديقة. |
| LB_MM_002 | MM-S01; start/destination prompt | The helper is at Home Base. Can you find the picnic shelter? | المساعد في نقطة البداية. هل تستطيع العثور على مأوى النزهة؟ |
| LB_MM_003 | MM-S01; start landmark | Home Base. | نقطة البداية. |
| LB_MM_004 | MM-S01; destination landmark | Picnic Shelter. | مأوى النزهة. |
| LB_MM_005 | MM-S02; route instruction | Choose a path connected to where you are. | اختر مسارًا متصلًا بالمكان الذي وصلت إليه. |
| LB_MM_006 | MM-S02; route action control | Let's go. | هيا ننطلق. |
| LB_MM_007 | MM-S02; non-adjacent recovery | That path does not join here. Find a path that connects. | هذا المسار لا يتصل بهذا المكان. ابحث عن مسار متصل. |
| LB_MM_008 | MM-S02; undo control | Undo the last path. | تراجع عن الجزء الأخير من المسار. |
| LB_MM_009 | MM-S02; clear control | Clear the route. | امسح المسار. |
| LB_MM_010 | MM-S03; arrival feedback | We reached the picnic shelter! | وصلنا إلى مأوى النزهة! |
| LB_MM_011 | MM-S03; incomplete route feedback | The path ends here. How can we keep going? | ينتهي المسار هنا. كيف نتابع الطريق؟ |
| LB_MM_012 | MM-S04; blocked-path prompt | This path is closed. Can you find another way to the picnic shelter? | هذا المسار مغلق. هل تستطيع إيجاد طريق آخر إلى مأوى النزهة؟ |
| LB_MM_013 | MM-S04; blocked segment label | Closed path. | مسار مغلق. |
| LB_MM_014 | MM-S04; alternative route invitation | Let's make a new plan. | هيا نضع خطةً جديدة. |
| LB_MM_015 | MM-S05; compare prompt | What changed in our plan? | ما الذي تغيّر في خطتنا؟ |
| LB_MM_016 | MM-S05; blocked-path observation | This path is closed now. | هذا المسار مغلق الآن. |
| LB_MM_017 | MM-S05; new-route observation | We found another way. | وجدنا طريقًا آخر. |
| LB_MM_018 | MM-S06; recap | We planned a path and changed it when one path was blocked. | خطّطنا لمسار، ثم غيّرنا خطتنا عندما أُغلق أحد المسارات. |
| LB_MM_019 | MM-S06; finish control | Finish for now. | ننتهي الآن. |
| LB_MM_020 | MM-S06; repeat control | Try another map. | جرّب خريطةً أخرى. |

### LB-MM performance notes
- IDs 001–004: 2–4 seconds; allow the child to look between each landmark. Landmark names must be spoken consistently and match the visual icons.
- IDs 005–009: use concise, calm direction. Do not speak continuously while the child is planning. “Let's go” should only become active when the route reaches the destination.
- IDs 007 and 011: neutral problem-solving tone; leave a pause after the question.
- IDs 010 and 012–014: moderate pace. The blocked-path prompt should not sound alarming; the obstacle is an ordinary planning constraint.
- IDs 015–017: allow pointing/tapping instead of spoken explanation. Never insist on a verbal answer.
- ID 018: speak after the helper has arrived, not while the route is animating.

### LB-MM sound design
- Map selection: quiet, soft confirmation sound.
- Helper movement: optional low-volume footsteps, one per node at most; no fast rhythmic sequence.
- Blocked path: no alarm, crash or warning buzzer. A calm visual barrier is sufficient.
- Arrival: subtle environmental sound, not a prize sound.
- Do not use traffic sounds, sirens, car horns or road-crossing cues; this is a fictional park map.

### LB-MM language review flags
1. “Home Base” is a game label, not a literal home. Arabic “نقطة البداية” is clearer for children but less characterful. Native reviewers should choose whether to use “قاعدة المساعدة” or retain the functional “نقطة البداية”.
2. “Picnic Shelter” may be unfamiliar in some English markets. Confirm whether the illustration depicts a roofed shelter, picnic pavilion or simple picnic spot, then use the exact familiar label.
3. Arabic “مأوى النزهة” can sound like an emergency shelter. If the art shows an open picnic pavilion, “مظلّة النزهة” or “استراحة النزهة” may be more natural.
4. Review the gender-neutrality and naturalness of “هل تستطيع” for Arabic. Consider an impersonal construction such as “هل يمكننا العثور على…؟” to avoid addressing the child by gender.
5. Ensure “path” is consistently distinguished from a real road in both languages; the map must visibly depict footpaths inside a fictional park.

---

# 5. Shared non-spoken UI labels and accessibility text

These labels should normally be shown as text with an icon; do not narrate them automatically on every screen.

| String ID | Function | English | MSA Arabic |
|---|---|---|---|
| UI_GAME_REPLAY | Replay prompt/demo | Replay | أعد العرض |
| UI_GAME_BACK | Back | Back | رجوع |
| UI_GAME_UNDO | Undo last action | Undo | تراجع |
| UI_GAME_CLEAR | Clear current plan | Clear | مسح |
| UI_GAME_CONTINUE | Continue | Continue | متابعة |
| UI_GAME_FINISH | Finish session | Finish for now | ننتهي الآن |
| UI_GAME_TRY_AGAIN | Repeat activity | Try again | حاول مرةً أخرى |
| UI_GAME_SOUND_ON | Enable narration | Sound on | تشغيل الصوت |
| UI_GAME_SOUND_OFF | Disable narration | Sound off | إيقاف الصوت |
| UI_GAME_PARENT_EXIT | Caregiver exit | Grown-up area | مساحة الوالدين |

**Accessibility notes**
- Icon-only controls need accessible names matching the labels above.
- Do not rely on screen-reader announcements alone for the core spatial task; the map, path and shadow relationships need visual clarity.
- Focus order should follow the visual task order and be checked separately in LTR and RTL.
- If narration is disabled, no required instruction may disappear.

---

# 6. Recording and review workflow

## 6.1 Before recording
1. Owner reviews the concepts, age-band assumptions and all wording.
2. Native English children's-language editor reviews English vocabulary, rhythm and developmental fit.
3. Native MSA children's-language editor reviews Arabic vocabulary, grammar, gender neutrality, diacritics and spoken naturalness.
4. Early-childhood educator reviews cognitive load, prompt timing and whether each line supports the intended learning action.
5. Art/interaction review confirms that every spoken reference matches the actual object, position and animation.
6. Only then prepare a final recording script and pronunciation sheet.

## 6.2 During recording
- Record English and Arabic as separate language sessions with the same scene timing references.
- Record each string as an isolated take with a short clean lead-in and tail.
- Capture one natural alternate take for lines flagged by editors, not multiple theatrical character performances.
- Record no child voice.
- Keep room tone and microphone distance consistent.
- Do not add music or sound effects until narration intelligibility is checked.

## 6.3 After recording
- Review every take against the approved string ID and on-screen event.
- Check pronunciation, clipping, loudness consistency, pauses and synchronization.
- Test narration on a phone speaker at a modest volume.
- Test captions/on-screen text with sound disabled.
- Obtain owner approval before assets are treated as final.

## 6.4 Evidence status
| Evidence | Current status |
|---|---|
| Bilingual first-pass strings | E0 draft in this document |
| Native English review | Not completed |
| Native MSA review | Not completed |
| Educator review | Not completed |
| Final voice script | Not approved |
| Voice recording | Not recorded |
| Device audio QA | Not performed |
| Child formative testing | Not performed |

**Boundary:** This document does not authorize audio asset production, runtime changes, database changes, catalogue changes or release. It is a content-design handoff for review only.
