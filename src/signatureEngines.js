import { sound } from './audio.js';
import { UI_STRINGS, gc, normalizeLang } from './i18n.js';

const COLOR_HEX = {
  red: '#EF4444',
  blue: '#3B82F6',
  yellow: '#FACC15',
  green: '#22C55E',
  purple: '#A855F7',
  orange: '#F97316'
};

const SHAPE_SVGS = {
  circle: (c) => `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="28" fill="${c}" stroke="#fff" stroke-width="4"/></svg>`,
  triangle: (c) => `<svg viewBox="0 0 80 80"><polygon points="40,10 70,66 10,66" fill="${c}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`,
  square: (c) => `<svg viewBox="0 0 80 80"><rect x="14" y="14" width="52" height="52" rx="8" fill="${c}" stroke="#fff" stroke-width="4"/></svg>`,
  star: (c) => `<svg viewBox="0 0 80 80"><polygon points="40,8 49,28 72,30 54,46 59,68 40,56 21,68 26,46 8,30 31,28" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const SIG_TEXT = {
  'en-US': {
    findColorShape: 'Find the {c} {s}!',
    plantCount: 'Count the seeds in the garden!',
    addGarden: '{a} + {b} = ?',
    listenMatch: 'Listen and find: {w}!',
    firstSound: 'Which picture starts with {l}?',
    routineTitle: 'Tap the steps in order!',
    routineDone: 'Great routine!',
    feelingPrompt: 'A friend dropped their blocks and looks {e}. How can you help?',
    feelingHelp: 'Share & help pick up',
    feelingIgnore: 'Walk away',
    feelingGrab: 'Take the blocks',
    natureHabitat: 'Where does {a} live?',
    pond: 'Pond', forest: 'Forest', hive: 'Flower & Hive', ocean: 'Ocean',
    wash1: 'Wet hands', wash2: 'Use soap', wash3: 'Rinse & dry',
    brush1: 'Put toothpaste', brush2: 'Brush gently', brush3: 'Rinse mouth',
    bag1: 'Pack book', bag2: 'Pack water', bag3: 'Zip school bag'
  },
  'en-GB': {
    findColorShape: 'Find the {c} {s}!',
    plantCount: 'Count the seeds in the garden!',
    addGarden: '{a} + {b} = ?',
    listenMatch: 'Listen and find: {w}!',
    firstSound: 'Which picture starts with {l}?',
    routineTitle: 'Tap the steps in order!',
    routineDone: 'Well done!',
    feelingPrompt: 'A friend dropped their bricks and looks {e}. How can you help?',
    feelingHelp: 'Share & help tidy up',
    feelingIgnore: 'Walk away',
    feelingGrab: 'Take the bricks',
    natureHabitat: 'Where does {a} live?',
    pond: 'Pond', forest: 'Woodland', hive: 'Flower & Hive', ocean: 'Ocean',
    wash1: 'Wet hands', wash2: 'Use soap', wash3: 'Rinse & dry',
    brush1: 'Put toothpaste', brush2: 'Brush gently', brush3: 'Rinse mouth',
    bag1: 'Pack book', bag2: 'Pack water', bag3: 'Zip school bag'
  },
  'fr-FR': {
    findColorShape: 'Trouve : {s} {c} !',
    plantCount: 'Compte les graines dans le jardin !',
    addGarden: '{a} + {b} = ?',
    listenMatch: 'Écoute et trouve : {w} !',
    firstSound: 'Quelle image commence par {l} ?',
    routineTitle: 'Touche les étapes dans l’ordre !',
    routineDone: 'Bravo !',
    feelingPrompt: 'Ton ami a fait tomber ses cubes et semble {e}. Que fais-tu ?',
    feelingHelp: 'Aider à ramasser',
    feelingIgnore: 'Partir',
    feelingGrab: 'Prendre les cubes',
    natureHabitat: 'Où vit {a} ?',
    pond: 'Mare', forest: 'Forêt', hive: 'Fleur & Ruche', ocean: 'Océan',
    wash1: 'Mouiller les mains', wash2: 'Mettre du savon', wash3: 'Rincer et sécher',
    brush1: 'Mettre du dentifrice', brush2: 'Brosser doucement', brush3: 'Rincer la bouche',
    bag1: 'Mettre le livre', bag2: 'Mettre l’eau', bag3: 'Fermer le sac'
  },
  'sk-SK': {
    findColorShape: 'Nájdi: {c} {s}!',
    plantCount: 'Spočítaj semienka v záhradke!',
    addGarden: '{a} + {b} = ?',
    listenMatch: 'Počúvaj a nájdi: {w}!',
    firstSound: 'Ktorý obrázok začína na {l}?',
    routineTitle: 'Ťukaj na kroky po poradí!',
    routineDone: 'Výborne!',
    feelingPrompt: 'Kamarátovi spadli kocky a je {e}. Ako mu pomôžeš?',
    feelingHelp: 'Pomôcť pozbierať',
    feelingIgnore: 'Odísť preč',
    feelingGrab: 'Zobrať kocky',
    natureHabitat: 'Kde býva {a}?',
    pond: 'Jazierko', forest: 'Les', hive: 'Kvet a úľ', ocean: 'Oceán',
    wash1: 'Namočiť ruky', wash2: 'Namydliť mydlom', wash3: 'Opláchnuť a osušiť',
    brush1: 'Dať pastu', brush2: 'Jemne čistiť', brush3: 'Vypláchnuť ústa',
    bag1: 'Zbaliť knižku', bag2: 'Zbaliť vodu', bag3: 'Zapnúť tašku'
  },
  'cs-CZ': {
    findColorShape: 'Najdi: {c} {s}!',
    plantCount: 'Spočítej semínka v zahrádce!',
    addGarden: '{a} + {b} = ?',
    listenMatch: 'Poslouchej a najdi: {w}!',
    firstSound: 'Který obrázek začíná na {l}?',
    routineTitle: 'Ťukej na kroky postupně!',
    routineDone: 'Výborně!',
    feelingPrompt: 'Kamarádovi spadly kostky a je {e}. Jak mu pomůžeš?',
    feelingHelp: 'Pomoci posbírat',
    feelingIgnore: 'Odejít pryč',
    feelingGrab: 'Vzít kostky',
    natureHabitat: 'Kde bydlí {a}?',
    pond: 'Rybníček', forest: 'Les', hive: 'Květ a úl', ocean: 'Oceán',
    wash1: 'Namočit ruce', wash2: 'Namydlit mýdlem', wash3: 'Opláchnout a osušit',
    brush1: 'Dát pastu', brush2: 'Jemně čistit', brush3: 'Vypláchnout ústa',
    bag1: 'Sbalit knížku', bag2: 'Sbalit vodu', bag3: 'Zapnout aktovku'
  },
  'de-DE': {
    findColorShape: 'Finde: {c} {s}!',
    plantCount: 'Zähle die Samen im Garten!',
    addGarden: '{a} + {b} = ?',
    listenMatch: 'Hör zu und finde: {w}!',
    firstSound: 'Welches Bild beginnt mit {l}?',
    routineTitle: 'Tippe die Schritte der Reihe nach!',
    routineDone: 'Super gemacht!',
    feelingPrompt: 'Ein Freund hat seine Bauklötze verloren und ist {e}. Wie hilfst du?',
    feelingHelp: 'Gemeinsam aufheben',
    feelingIgnore: 'Weggehen',
    feelingGrab: 'Klötze wegnehmen',
    natureHabitat: 'Wo lebt {a}?',
    pond: 'Teich', forest: 'Wald', hive: 'Blume & Bienenstock', ocean: 'Ozean',
    wash1: 'Hände nass machen', wash2: 'Einseifen', wash3: 'Abspülen & trocknen',
    brush1: 'Zahnpasta auftragen', brush2: 'Sanft putzen', brush3: 'Mund ausspülen',
    bag1: 'Buch einpacken', bag2: 'Wasser einpacken', bag3: 'Rucksack schließen'
  },
  'hu-HU': {
    findColorShape: 'Keresd meg: {c} {s}!',
    plantCount: 'Számold meg a magokat a kertben!',
    addGarden: '{a} + {b} = ?',
    listenMatch: 'Hallgasd meg és keresd: {w}!',
    firstSound: 'Melyik kép kezdődik {l} betűvel?',
    routineTitle: 'Koppints a lépésekre sorrendben!',
    routineDone: 'Ügyes vagy!',
    feelingPrompt: 'A barátod elejtette a kockáit és {e}. Hogyan segítesz?',
    feelingHelp: 'Segítek összeszedni',
    feelingIgnore: 'Elsétálok',
    feelingGrab: 'Elveszem a kockákat',
    natureHabitat: 'Hol él a(z) {a}?',
    pond: 'Tó', forest: 'Erdő', hive: 'Virág és kaptár', ocean: 'Óceán',
    wash1: 'Kéz vizezése', wash2: 'Szappanozás', wash3: 'Öblítés és törlés',
    brush1: 'Fogkrém a kefére', washDone: 'Kész!', brush2: 'Gyengéd mosás', brush3: 'Szájöblítés',
    bag1: 'Könyv elpakolása', bag2: 'Kulacs elpakolása', bag3: 'Táska becsukása'
  },
  ar: {
    findColorShape: 'ابحث عن {s} {c}!',
    plantCount: 'عد البذور في الحديقة!',
    addGarden: '{a} + {b} = ؟',
    listenMatch: 'استمع وابحث عن: {w}!',
    firstSound: 'أي صورة تبدأ بحرف {l}؟',
    routineTitle: 'اضغط على الخطوات بالترتيب!',
    routineDone: 'عمل رائع!',
    feelingPrompt: 'سقطت مكعبات صديقك ويبدو {e}. كيف تساعده؟',
    feelingHelp: 'أساعده في جمعها',
    feelingIgnore: 'أبتعد عنه',
    feelingGrab: 'آخذ المكعبات',
    natureHabitat: 'أين يعيش {a}؟',
    pond: 'البركة', forest: 'الغابة', hive: 'الزهرة والخلية', ocean: 'المحيط',
    wash1: 'بلّل اليدين', wash2: 'ضع الصابون', wash3: 'اشطف وجفّف',
    brush1: 'ضع المعجون', brush2: 'نظّف بلطف', brush3: 'مضمض الفم',
    bag1: 'ضع الكتاب', bag2: 'ضع الماء', bag3: 'أغلق الحقيبة'
  }
};

export function runSignatureEngine({ engine, lang, audioLang, level, container, helpers }) {
  const normLang = normalizeLang(lang);
  const normAudio = normalizeLang(audioLang || lang);
  const st = SIG_TEXT[normLang] || SIG_TEXT['en-US'];
  const ast = SIG_TEXT[normAudio] || SIG_TEXT['en-US'];
  const dict = UI_STRINGS[normLang] || UI_STRINGS['en-US'];
  const adict = UI_STRINGS[normAudio] || UI_STRINGS['en-US'];
  const content = gc(normLang);
  const acontent = gc(normAudio);
  const { renderChoiceGrid, renderPromptBar, attachSpeak, showFeedback, nextRoundOrWin, numGlyph } = helpers;

  function resolveAudioWord(targetObj) {
    if (!targetObj) return null;
    if (normAudio === normLang) return targetObj.word ?? null;
    const alpha = Array.isArray(acontent?.alphabet) ? acontent.alphabet : [];
    const byEmoji = alpha.find((x) => x && x.emoji === targetObj.emoji);
    if (byEmoji?.word) return byEmoji.word;
    const lowerWord = String(targetObj.word || '').trim().toLowerCase();
    if (!lowerWord) return null;
    const wordKey = Object.keys(content?.words || {}).find(
      (k) => String(content?.words?.[k] || '').trim().toLowerCase() === lowerWord
    );
    if (wordKey && acontent?.words?.[wordKey]) return acontent.words[wordKey];
    const itemKey = Object.keys(dict?.items || {}).find(
      (k) => String(dict?.items?.[k] || '').trim().toLowerCase() === lowerWord
    );
    if (itemKey && adict?.items?.[itemKey]) return adict.items[itemKey];
    return null;
  }

  if (engine === 'color-shape-detective') {
    const colorKeys = ['red', 'blue', 'yellow', 'green'];
    const shapeKeys = level === 1 ? ['circle', 'square'] : ['circle', 'triangle', 'square', 'star'];
    const targetColor = colorKeys[Math.floor(Math.random() * colorKeys.length)];
    const targetShape = shapeKeys[Math.floor(Math.random() * shapeKeys.length)];
    const pool = [{ c: targetColor, s: targetShape, ok: true }];
    while (pool.length < (level === 1 ? 3 : 4)) {
      const c = colorKeys[Math.floor(Math.random() * colorKeys.length)];
      const s = shapeKeys[Math.floor(Math.random() * shapeKeys.length)];
      if (!pool.some((p) => p.c === c && p.s === s)) {
        pool.push({ c, s, ok: false });
      }
    }
    const promptText = st.findColorShape
      .replace('{c}', dict.colors[targetColor])
      .replace('{s}', dict.shapes[targetShape]);
    const speakText =
      ast?.findColorShape && adict?.colors?.[targetColor] && adict?.shapes?.[targetShape]
        ? ast.findColorShape
            .replace('{c}', adict.colors[targetColor])
            .replace('{s}', adict.shapes[targetShape])
        : null;
    renderChoiceGrid(
      promptText,
      '',
      shuffle(pool).map((p) => ({
        visual: SHAPE_SVGS[p.s](COLOR_HEX[p.c]),
        ok: p.ok
      })),
      (opt) => {
        if (opt.ok) {
          showFeedback(true);
          nextRoundOrWin();
        } else {
          sound.playOops();
          showFeedback(false);
        }
      },
      speakText
    );
    return true;
  }

  if (engine === 'little-number-garden') {
    if (level === 3) {
      const a = 1 + Math.floor(Math.random() * 6);
      const b = 1 + Math.floor(Math.random() * 6);
      const sum = a + b;
      const choices = shuffle([sum, sum + 1, Math.max(1, sum - 1), sum + 2]).slice(0, 4);
      if (!choices.includes(sum)) choices[0] = sum;
      const promptText = st.addGarden.replace('{a}', numGlyph(a)).replace('{b}', numGlyph(b));
      const audioA = acontent?.numGlyphs?.[a] ?? null;
      const audioB = acontent?.numGlyphs?.[b] ?? null;
      const audioPromptText =
        ast?.addGarden && audioA && audioB
          ? ast.addGarden.replace('{a}', audioA).replace('{b}', audioB)
          : null;
      const seedsHtml = `<div class="garden-bed">${'🌱'.repeat(a)} <strong>+</strong> ${'🌱'.repeat(b)}</div>`;
      renderChoiceGrid(
        promptText,
        seedsHtml,
        shuffle(choices).map((n) => ({
          visual: `<span class="big-glyph">${numGlyph(n)}</span>`,
          label: content.numWords[n] || String(n),
          ok: n === sum
        })),
        (opt) => {
          if (opt.ok) { showFeedback(true); nextRoundOrWin(); }
          else { sound.playOops(); showFeedback(false); }
        },
        audioPromptText
      );
    } else {
      const max = level === 1 ? 5 : 10;
      const target = 1 + Math.floor(Math.random() * max);
      const opts = new Set([target]);
      while (opts.size < 4) opts.add(1 + Math.floor(Math.random() * max));
      const seedsHtml = `<div class="garden-bed">${'🌱'.repeat(target)}</div>`;
      renderChoiceGrid(
        st.plantCount,
        seedsHtml,
        shuffle([...opts]).map((n) => ({
          visual: `<span class="big-glyph">${numGlyph(n)}</span>`,
          label: content.numWords[n] || String(n),
          ok: n === target
        })),
        (opt) => {
          if (opt.ok) { showFeedback(true); nextRoundOrWin(); }
          else { sound.playOops(); showFeedback(false); }
        },
        ast?.plantCount ?? null
      );
    }
    return true;
  }

  if (engine === 'sound-detective') {
    const alpha = Array.isArray(content?.alphabet) ? content.alphabet : [];
    if (!alpha.length) return false;
    const items = shuffle(alpha).slice(0, level === 1 ? 3 : 4);
    const target = items[0];
    const promptText = level === 2
      ? st.firstSound.replace('{l}', target.letter)
      : st.listenMatch.replace('{w}', target.word);
    let speakText = null;
    if (level === 2) {
      // Only speak the initial-sound prompt when learning and audio languages match,
      // without revealing the answer word or contradicting the displayed letter/phoneme.
      if (normAudio === normLang && ast?.firstSound && target?.letter) {
        speakText = ast.firstSound.replace('{l}', target.letter);
      }
    } else {
      // Levels 1 & 3 (listenMatch): speak the audio-language word alone so existing
      // audioManifest.json neural MP3 entries match directly, or skip safely when null.
      speakText = resolveAudioWord(target);
    }
    renderChoiceGrid(
      promptText,
      `<span class="big-emoji">🔊</span>`,
      shuffle(items).map((item) => ({
        visual: `<span class="big-emoji">${item.emoji}</span>`,
        label: level === 3 ? item.word : item.letter,
        ok: item.letter === target.letter
      })),
      (opt) => {
        if (opt.ok) { showFeedback(true); nextRoundOrWin(); }
        else { sound.playOops(); showFeedback(false); }
      },
      speakText
    );
    return true;
  }

  if (engine === 'my-daily-routine') {
    const routines = [
      [
        { step: 1, icon: '💧', label: st.wash1 },
        { step: 2, icon: '🧼', label: st.wash2 },
        { step: 3, icon: '🧻', label: st.wash3 }
      ],
      [
        { step: 1, icon: '🪥', label: st.brush1 },
        { step: 2, icon: '😁', label: st.brush2 },
        { step: 3, icon: '🥤', label: st.brush3 }
      ],
      [
        { step: 1, icon: '📖', label: st.bag1 },
        { step: 2, icon: '🧴', label: st.bag2 },
        { step: 3, icon: '🎒', label: st.bag3 }
      ]
    ];
    const chosen = routines[Math.floor(Math.random() * routines.length)];
    let expectedStep = 1;
    container.innerHTML = `
      ${renderPromptBar(st.routineTitle)}
      <div class="choice-grid">
        ${shuffle(chosen).map((item) => `
          <button type="button" class="choice-card routine-card" data-step="${item.step}">
            <span class="choice-visual"><span class="big-emoji">${item.icon}</span></span>
            <span class="choice-label">${item.label}</span>
          </button>
        `).join('')}
      </div>
    `;
    attachSpeak(st.routineTitle, ast?.routineTitle ?? null);
    container.querySelectorAll('.routine-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = Number(btn.dataset.step);
        if (s === expectedStep) {
          sound.playPop();
          btn.classList.add('is-correct');
          btn.disabled = true;
          expectedStep++;
          if (expectedStep > 3) {
            showFeedback(true, st.routineDone);
            nextRoundOrWin();
          }
        } else {
          sound.playOops();
          showFeedback(false);
        }
      });
    });
    return true;
  }

  if (engine === 'feelings-garden') {
    const emotionKey = Math.random() > 0.5 ? 'sad' : 'surprised';
    const promptText = st.feelingPrompt.replace('{e}', dict.emotions[emotionKey]);
    const speakText =
      ast?.feelingPrompt && adict?.emotions?.[emotionKey]
        ? ast.feelingPrompt.replace('{e}', adict.emotions[emotionKey])
        : null;
    const options = shuffle([
      { visual: '🤝', label: st.feelingHelp, ok: true },
      { visual: '🚶', label: st.feelingIgnore, ok: false },
      { visual: '😠', label: st.feelingGrab, ok: false }
    ]);
    renderChoiceGrid(
      promptText,
      `<span class="big-emoji">${emotionKey === 'sad' ? '😢' : '😮'}</span>`,
      options.map((o) => ({ visual: `<span class="big-emoji">${o.visual}</span>`, label: o.label, ok: o.ok })),
      (opt) => {
        if (opt.ok) { showFeedback(true); nextRoundOrWin(); }
        else { sound.playOops(); showFeedback(false); }
      },
      speakText
    );
    return true;
  }

  if (engine === 'nature-explorer') {
    const pairs = [
      { animal: dict.items.frog, audioAnimal: adict?.items?.frog ?? null, emoji: '🐸', habitat: st.pond, hEmoji: '🪷' },
      { animal: dict.items.bee, audioAnimal: adict?.items?.bee ?? null, emoji: '🐝', habitat: st.hive, hEmoji: '🌻' },
      { animal: content.words.fish, audioAnimal: acontent?.words?.fish ?? null, emoji: '🐟', habitat: st.ocean, hEmoji: '🌊' },
      { animal: content.words.owl, audioAnimal: acontent?.words?.owl ?? null, emoji: '🦉', habitat: st.forest, hEmoji: '🌲' }
    ];
    const target = pairs[Math.floor(Math.random() * pairs.length)];
    const promptText = st.natureHabitat.replace('{a}', target.animal);
    const speakText =
      ast?.natureHabitat && target.audioAnimal
        ? ast.natureHabitat.replace('{a}', target.audioAnimal)
        : null;
    renderChoiceGrid(
      promptText,
      `<span class="big-emoji">${target.emoji}</span>`,
      shuffle(pairs).map((p) => ({
        visual: `<span class="big-emoji">${p.hEmoji}</span>`,
        label: p.habitat,
        ok: p.habitat === target.habitat
      })),
      (opt) => {
        if (opt.ok) { showFeedback(true); nextRoundOrWin(); }
        else { sound.playOops(); showFeedback(false); }
      },
      speakText
    );
    return true;
  }

  return false;
}
