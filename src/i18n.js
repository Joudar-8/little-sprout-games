export const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', dir: 'ltr', speech: 'en-US' },
  { code: 'sk', name: 'Slovak', native: 'Slovenčina', flag: '🇸🇰', dir: 'ltr', speech: 'sk-SK' },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', flag: '🇭🇺', dir: 'ltr', speech: 'hu-HU' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪', dir: 'ltr', speech: 'de-DE' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸', dir: 'ltr', speech: 'es-ES' },
  { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹', dir: 'ltr', speech: 'it-IT' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦', dir: 'rtl', speech: 'ar-SA' },
];

export const UI_STRINGS = {
  en: {
    appTitle: 'Learning Games',
    ageBadge: 'Ages 3–6',
    freeBadge: 'FREE',
    lockedBadge: 'PRO',
    pageLabel: 'Page',
    ofLabel: 'of',
    unlockAllBtn: 'Unlock All 25',
    allUnlockedBadge: 'All 30 Unlocked!',
    languageLabel: 'Language',
    soundOn: 'Sound On',
    soundOff: 'Sound Off',
    backHome: 'Back to Meadow',
    starsLabel: 'Stars',
    greatJob: 'Yay! Great job!',
    tryAgain: 'Oops! Try another one!',
    roundLabel: 'Round',
    playAgain: 'Play Again',
    nextGame: 'Next Game',
    // Paywall / Parent gate
    gateTitle: 'Grown-Up Check',
    gateDesc: 'Ask a parent or grown-up to solve this to unlock:',
    gatePlaceholder: 'Answer',
    gateWrong: 'Not quite — try again!',
    unlockThisTitle: 'Unlock "{game}"',
    unlockThisDesc: 'Get instant access to this creative learning game!',
    unlockSingleBtn: 'Unlock This Game ($0.99)',
    unlockAllBtnModal: 'Unlock All 25 Paid Games ($4.99)',
    unlockDemoNote: 'Demo mode: unlocks immediately in your browser!',
    cancel: 'Maybe Later',
    // Vocabulary
    colors: { red: 'Red', blue: 'Blue', yellow: 'Yellow', green: 'Green', purple: 'Purple', orange: 'Orange', pink: 'Pink' },
    shapes: { circle: 'Circle', triangle: 'Triangle', square: 'Square', star: 'Star', heart: 'Heart', diamond: 'Diamond' },
    opposites: { hot: 'Hot', cold: 'Cold', day: 'Day', night: 'Night', big: 'Big', small: 'Small', fast: 'Fast', slow: 'Slow', happy: 'Happy', sad: 'Sad' },
    emotions: { happy: 'Happy', sad: 'Sad', surprised: 'Surprised', sleepy: 'Sleepy' },
    weather: { rain: 'Rainy', snow: 'Snowy', sun: 'Sunny', wind: 'Windy' },
    items: {
      umbrella: 'Umbrella', scarf: 'Winter Hat', sunglasses: 'Sunglasses', jacket: 'Windbreaker',
      apple: 'Apple', carrot: 'Carrot', banana: 'Banana', broccoli: 'Broccoli', strawberry: 'Strawberry',
      paper: 'Paper', bottle: 'Glass Bottle', core: 'Apple Core',
      bee: 'Bee', flower: 'Flower', frog: 'Frog', lilypad: 'Lilypad', worm: 'Worm', soil: 'Soil', butterfly: 'Butterfly', leaf: 'Leaf',
      bandage: 'Bandage', thermometer: 'Thermometer', stethoscope: 'Stethoscope', medicine: 'Syrup'
    }
  },
  sk: {
    appTitle: 'Vzdelávacie hry',
    ageBadge: 'Vek 3–6',
    freeBadge: 'ZDARMA',
    lockedBadge: 'PRO',
    pageLabel: 'Strana',
    ofLabel: 'z',
    unlockAllBtn: 'Odomknúť všetkých 25',
    allUnlockedBadge: 'Všetkých 30 odomknutých!',
    languageLabel: 'Jazyk',
    soundOn: 'Zvuk zapnutý',
    soundOff: 'Zvuk vypnutý',
    backHome: 'Späť na lúku',
    starsLabel: 'Hviezdičky',
    greatJob: 'Hurá! Skvelá práca!',
    tryAgain: 'Ups! Skús inú možnosť!',
    roundLabel: 'Kolo',
    playAgain: 'Hrať znova',
    nextGame: 'Ďalšia hra',
    gateTitle: 'Kontrola pre dospelých',
    gateDesc: 'Popros rodiča o vyriešenie príkladu na odomknutie:',
    gatePlaceholder: 'Odpoveď',
    gateWrong: 'Skús ešte raz!',
    unlockThisTitle: 'Odomknúť „{game}“',
    unlockThisDesc: 'Získaj okamžitý prístup k tejto tvorivej hre!',
    unlockSingleBtn: 'Odomknúť túto hru (0,99 €)',
    unlockAllBtnModal: 'Odomknúť všetkých 25 hier (4,99 €)',
    unlockDemoNote: 'Demo režim: odomkne sa okamžite v prehliadači!',
    cancel: 'Neskôr',
    colors: { red: 'Červená', blue: 'Modrá', yellow: 'Žltá', green: 'Zelená', purple: 'Fialová', orange: 'Oranžová', pink: 'Ružová' },
    shapes: { circle: 'Kruh', triangle: 'Trojuholník', square: 'Štvorec', star: 'Hviezda', heart: 'Srdce', diamond: 'Kosoštvorec' },
    opposites: { hot: 'Horúce', cold: 'Studené', day: 'Deň', night: 'Noc', big: 'Veľké', small: 'Malé', fast: 'Rýchly', slow: 'Pomalý', happy: 'Veselý', sad: 'Smutný' },
    emotions: { happy: 'Veselý', sad: 'Smutný', surprised: 'Prekvapený', sleepy: 'Ospalý' },
    weather: { rain: 'Daždivo', snow: 'Sneží', sun: 'Slnečno', wind: 'Veterno' },
    items: {
      umbrella: 'Dáždnik', scarf: 'Zimná čiapka', sunglasses: 'Slnečné okuliare', jacket: 'Vetrovka',
      apple: 'Jablko', carrot: 'Mrkva', banana: 'Banán', broccoli: 'Brokolica', strawberry: 'Jahoda',
      paper: 'Papier', bottle: 'Sklenená fľaša', core: 'Ohryzok',
      bee: 'Včela', flower: 'Kvet', frog: 'Žaba', lilypad: 'Lekno', worm: 'Dážďovka', soil: 'Hlina', butterfly: 'Motýľ', leaf: 'List',
      bandage: 'Náplasť', thermometer: 'Teplomer', stethoscope: 'Stetoskop', medicine: 'Sirup'
    }
  },
  hu: {
    appTitle: 'Tanulós játékok',
    ageBadge: '3–6 éveseknek',
    freeBadge: 'INGYEN',
    lockedBadge: 'PRO',
    pageLabel: 'Oldal',
    ofLabel: '/',
    unlockAllBtn: 'Mind a 25 feloldása',
    allUnlockedBadge: 'Mind a 30 feloldva!',
    languageLabel: 'Nyelv',
    soundOn: 'Hang be',
    soundOff: 'Hang ki',
    backHome: 'Vissza a rétre',
    starsLabel: 'Csillagok',
    greatJob: 'Hurrá! Ügyes vagy!',
    tryAgain: 'Hoppá! Próbálj másikat!',
    roundLabel: 'Kör',
    playAgain: 'Újra játszom',
    nextGame: 'Következő játék',
    gateTitle: 'Felnőtt ellenőrzés',
    gateDesc: 'Kérd meg egy felnőtt segítségét a feloldáshoz:',
    gatePlaceholder: 'Válasz',
    gateWrong: 'Majdnem! Próbáld újra!',
    unlockThisTitle: '„{game}” feloldása',
    unlockThisDesc: 'Azonnali hozzáférés ehhez a kreatív tanulós játékhoz!',
    unlockSingleBtn: 'Játék feloldása (0,99 €)',
    unlockAllBtnModal: 'Mind a 25 játék feloldása (4,99 €)',
    unlockDemoNote: 'Demó mód: azonnal feloldódik a böngészőben!',
    cancel: 'Később',
    colors: { red: 'Piros', blue: 'Kék', yellow: 'Sárga', green: 'Zöld', purple: 'Lila', orange: 'Narancs', pink: 'Rózsaszín' },
    shapes: { circle: 'Kör', triangle: 'Háromszög', square: 'Négyzet', star: 'Csillag', heart: 'Szív', diamond: 'Rombusz' },
    opposites: { hot: 'Forró', cold: 'Hideg', day: 'Nappal', night: 'Éjszaka', big: 'Nagy', small: 'Kicsi', fast: 'Gyors', slow: 'Lassú', happy: 'Vidám', sad: 'Szomorú' },
    emotions: { happy: 'Vidám', sad: 'Szomorú', surprised: 'Meglepett', sleepy: 'Álmos' },
    weather: { rain: 'Esős', snow: 'Havas', sun: 'Napos', wind: 'Szeles' },
    items: {
      umbrella: 'Esernyő', scarf: 'Téli sapka', sunglasses: 'Napszemüveg', jacket: 'Széldzseki',
      apple: 'Alma', carrot: 'Répa', banana: 'Banán', broccoli: 'Brokkoli', strawberry: 'Eper',
      paper: 'Papír', bottle: 'Üvegpalack', core: 'Almacsutka',
      bee: 'Méhecske', flower: 'Virág', frog: 'Béka', lilypad: 'Tavirózsa', worm: 'Giliszta', soil: 'Föld', butterfly: 'Pillangó', leaf: 'Levél',
      bandage: 'Sebtapasz', thermometer: 'Hőmérő', stethoscope: 'Sztetoszkóp', medicine: 'Szirup'
    }
  },
  de: {
    appTitle: 'Lernspiele',
    ageBadge: '3–6 Jahre',
    freeBadge: 'GRATIS',
    lockedBadge: 'PRO',
    pageLabel: 'Seite',
    ofLabel: 'von',
    unlockAllBtn: 'Alle 25 freischalten',
    allUnlockedBadge: 'Alle 30 freigeschaltet!',
    languageLabel: 'Sprache',
    soundOn: 'Ton an',
    soundOff: 'Ton aus',
    backHome: 'Zurück zur Wiese',
    starsLabel: 'Sterne',
    greatJob: 'Super! Toll gemacht!',
    tryAgain: 'Ups! Versuch ein anderes!',
    roundLabel: 'Runde',
    playAgain: 'Nochmal spielen',
    nextGame: 'Nächstes Spiel',
    gateTitle: 'Eltern-Check',
    gateDesc: 'Bitte einen Erwachsenen, dies zum Freischalten zu lösen:',
    gatePlaceholder: 'Antwort',
    gateWrong: 'Nicht ganz — noch einmal!',
    unlockThisTitle: '„{game}“ freischalten',
    unlockThisDesc: 'Sofortiger Zugriff auf dieses kreative Lernspiel!',
    unlockSingleBtn: 'Dieses Spiel freischalten (0,99 €)',
    unlockAllBtnModal: 'Alle 25 Spiele freischalten (4,99 €)',
    unlockDemoNote: 'Demo-Modus: wird sofort im Browser freigeschaltet!',
    cancel: 'Später',
    colors: { red: 'Rot', blue: 'Blau', yellow: 'Gelb', green: 'Grün', purple: 'Lila', orange: 'Orange', pink: 'Rosa' },
    shapes: { circle: 'Kreis', triangle: 'Dreieck', square: 'Quadrat', star: 'Stern', heart: 'Herz', diamond: 'Raute' },
    opposites: { hot: 'Heiß', cold: 'Kalt', day: 'Tag', night: 'Nacht', big: 'Groß', small: 'Klein', fast: 'Schnell', slow: 'Langsam', happy: 'Froh', sad: 'Traurig' },
    emotions: { happy: 'Glücklich', sad: 'Traurig', surprised: 'Überrascht', sleepy: 'Müde' },
    weather: { rain: 'Regnerisch', snow: 'Schnee', sun: 'Sonnig', wind: 'Windig' },
    items: {
      umbrella: 'Regenschirm', scarf: 'Wintermütze', sunglasses: 'Sonnenbrille', jacket: 'Windjacke',
      apple: 'Apfel', carrot: 'Karotte', banana: 'Banane', broccoli: 'Brokkoli', strawberry: 'Erdbeere',
      paper: 'Papier', bottle: 'Glasflasche', core: 'Apfelrest',
      bee: 'Biene', flower: 'Blume', frog: 'Frosch', lilypad: 'Seerose', worm: 'Wurm', soil: 'Erde', butterfly: 'Schmetterling', leaf: 'Blatt',
      bandage: 'Pflaster', thermometer: 'Thermometer', stethoscope: 'Stethoskop', medicine: 'Saft'
    }
  },
  es: {
    appTitle: 'Juegos educativos',
    ageBadge: '3–6 años',
    freeBadge: 'GRATIS',
    lockedBadge: 'PRO',
    pageLabel: 'Página',
    ofLabel: 'de',
    unlockAllBtn: 'Desbloquear los 25',
    allUnlockedBadge: '¡Los 30 desbloqueados!',
    languageLabel: 'Idioma',
    soundOn: 'Sonido sí',
    soundOff: 'Sonido no',
    backHome: 'Volver al prado',
    starsLabel: 'Estrellas',
    greatJob: '¡Hurra! ¡Muy bien!',
    tryAgain: '¡Ups! ¡Prueba otro!',
    roundLabel: 'Ronda',
    playAgain: 'Jugar otra vez',
    nextGame: 'Siguiente juego',
    gateTitle: 'Control para adultos',
    gateDesc: 'Pide a un adulto que resuelva esto para desbloquear:',
    gatePlaceholder: 'Respuesta',
    gateWrong: '¡Casi! ¡Inténtalo otra vez!',
    unlockThisTitle: 'Desbloquear "{game}"',
    unlockThisDesc: '¡Consigue acceso inmediato a este juego creativo!',
    unlockSingleBtn: 'Desbloquear este juego ($0.99)',
    unlockAllBtnModal: 'Desbloquear los 25 juegos ($4.99)',
    unlockDemoNote: 'Modo demo: ¡se desbloquea al instante!',
    cancel: 'Más tarde',
    colors: { red: 'Rojo', blue: 'Azul', yellow: 'Amarillo', green: 'Verde', purple: 'Morado', orange: 'Naranja', pink: 'Rosa' },
    shapes: { circle: 'Círculo', triangle: 'Triángulo', square: 'Cuadrado', star: 'Estrella', heart: 'Corazón', diamond: 'Rombo' },
    opposites: { hot: 'Caliente', cold: 'Frío', day: 'Día', night: 'Noche', big: 'Grande', small: 'Pequeño', fast: 'Rápido', slow: 'Lento', happy: 'Feliz', sad: 'Triste' },
    emotions: { happy: 'Feliz', sad: 'Triste', surprised: 'Sorprendido', sleepy: 'Dormilón' },
    weather: { rain: 'Lluvioso', snow: 'Nevado', sun: 'Soleado', wind: 'Ventoso' },
    items: {
      umbrella: 'Paraguas', scarf: 'Gorro', sunglasses: 'Gafas de sol', jacket: 'Chaqueta',
      apple: 'Manzana', carrot: 'Zanahoria', banana: 'Plátano', broccoli: 'Brócoli', strawberry: 'Fresa',
      paper: 'Papel', bottle: 'Botella de vidrio', core: 'Restos de fruta',
      bee: 'Abeja', flower: 'Flor', frog: 'Rana', lilypad: 'Nenúfar', worm: 'Gusano', soil: 'Tierra', butterfly: 'Mariposa', leaf: 'Hoja',
      bandage: 'Tirita', thermometer: 'Termómetro', stethoscope: 'Estetoscopio', medicine: 'Jarabe'
    }
  },
  it: {
    appTitle: 'Giochi educativi',
    ageBadge: '3–6 anni',
    freeBadge: 'GRATIS',
    lockedBadge: 'PRO',
    pageLabel: 'Pagina',
    ofLabel: 'di',
    unlockAllBtn: 'Sblocca tutti i 25',
    allUnlockedBadge: 'Tutti i 30 sbloccati!',
    languageLabel: 'Lingua',
    soundOn: 'Audio sì',
    soundOff: 'Audio no',
    backHome: 'Torna al prato',
    starsLabel: 'Stelle',
    greatJob: 'Evviva! Bravissimo!',
    tryAgain: 'Ops! Prova un altro!',
    roundLabel: 'Turno',
    playAgain: 'Gioca ancora',
    nextGame: 'Prossimo gioco',
    gateTitle: 'Controllo adulti',
    gateDesc: 'Chiedi a un adulto di risolvere per sbloccare:',
    gatePlaceholder: 'Risposta',
    gateWrong: 'Quasi — riprova!',
    unlockThisTitle: 'Sblocca "{game}"',
    unlockThisDesc: 'Ottieni accesso immediato a questo gioco creativo!',
    unlockSingleBtn: 'Sblocca questo gioco (€0,99)',
    unlockAllBtnModal: 'Sblocca tutti i 25 giochi (€4,99)',
    unlockDemoNote: 'Modalità demo: si sblocca subito nel browser!',
    cancel: 'Più tardi',
    colors: { red: 'Rosso', blue: 'Blu', yellow: 'Giallo', green: 'Verde', purple: 'Viola', orange: 'Arancione', pink: 'Rosa' },
    shapes: { circle: 'Cerchio', triangle: 'Triangolo', square: 'Quadrato', star: 'Stella', heart: 'Cuore', diamond: 'Rombo' },
    opposites: { hot: 'Caldo', cold: 'Freddo', day: 'Giorno', night: 'Notte', big: 'Grande', small: 'Piccolo', fast: 'Veloce', slow: 'Lento', happy: 'Felice', sad: 'Triste' },
    emotions: { happy: 'Felice', sad: 'Triste', surprised: 'Sorpreso', sleepy: 'Assonnato' },
    weather: { rain: 'Piovoso', snow: 'Nevoso', sun: 'Soleggiato', wind: 'Ventoso' },
    items: {
      umbrella: 'Ombrello', scarf: 'Cappello', sunglasses: 'Occhiali da sole', jacket: 'Giacca',
      apple: 'Mela', carrot: 'Carota', banana: 'Banana', broccoli: 'Broccoli', strawberry: 'Fragola',
      paper: 'Carta', bottle: 'Bottiglia di vetro', core: 'Torsolo',
      bee: 'Ape', flower: 'Fiore', frog: 'Rana', lilypad: 'Ninfea', worm: 'Lombrico', soil: 'Terra', butterfly: 'Farfalla', leaf: 'Foglia',
      bandage: 'Cerotto', thermometer: 'Termometro', stethoscope: 'Stetoscopio', medicine: 'Sciroppo'
    }
  },
  ar: {
    appTitle: 'ألعاب تعليمية',
    ageBadge: 'منتسوري ٣–٦',
    freeBadge: 'مجاني',
    lockedBadge: 'مدفوع',
    pageLabel: 'صفحة',
    ofLabel: 'من',
    unlockAllBtn: 'افتح جميع الألعاب الـ ٢٥',
    allUnlockedBadge: 'تم فتح جميع الألعاب الـ ٣٠!',
    languageLabel: 'اللغة',
    soundOn: 'الصوت مفعل',
    soundOff: 'الصوت صامت',
    backHome: 'العودة إلى المرج',
    starsLabel: 'النجوم',
    greatJob: 'أحسنت! عملٌ رائع!',
    tryAgain: 'أوه! جرّب خياراً آخر!',
    roundLabel: 'جولة',
    playAgain: 'العب مجدداً',
    nextGame: 'اللعبة التالية',
    gateTitle: 'تحقّق الكبار',
    gateDesc: 'اطلب من أحد الوالدين حلّ هذه المسألة للفتح:',
    gatePlaceholder: 'الإجابة',
    gateWrong: 'ليس تماماً — حاول مرةً أخرى!',
    unlockThisTitle: 'فتح "{game}"',
    unlockThisDesc: 'احصل على وصولٍ فوري لهذه اللعبة التعليمية المبدعة!',
    unlockSingleBtn: 'فتح هذه اللعبة ($0.99)',
    unlockAllBtnModal: 'فتح جميع الألعاب الـ ٢٥ ($4.99)',
    unlockDemoNote: 'وضع التجربة: يتم الفتح فوراً في المتصفح!',
    cancel: 'لاحقاً',
    colors: { red: 'أحمر', blue: 'أزرق', yellow: 'أصفر', green: 'أخضر', purple: 'بنفسجي', orange: 'برتقالي', pink: 'وردي' },
    shapes: { circle: 'دائرة', triangle: 'مثلث', square: 'مربع', star: 'نجمة', heart: 'قلب', diamond: 'معين' },
    opposites: { hot: 'ساخن', cold: 'بارد', day: 'نهار', night: 'ليل', big: 'كبير', small: 'صغير', fast: 'سريع', slow: 'بطيء', happy: 'سعيد', sad: 'حزين' },
    emotions: { happy: 'سعيد', sad: 'حزين', surprised: 'متفاجئ', sleepy: 'نعسان' },
    weather: { rain: 'ممطر', snow: 'مثلج', sun: 'مشمس', wind: 'عاصف' },
    items: {
      umbrella: 'مظلة', scarf: 'قبعة شتوية', sunglasses: 'نظارة شمسية', jacket: 'معطف',
      apple: 'تفاحة', carrot: 'جزرة', banana: 'موزة', broccoli: 'بروكلي', strawberry: 'فراولة',
      paper: 'ورق', bottle: 'زجاجة', core: 'قلب التفاحة',
      bee: 'نحلة', flower: 'زهرة', frog: 'ضفدع', lilypad: 'ورقة زنبق', worm: 'دودة', soil: 'تربة', butterfly: 'فراشة', leaf: 'ورقة شجر',
      bandage: 'ضمادة', thermometer: 'ميزان حرارة', stethoscope: 'سماعة طبية', medicine: 'شراب'
    }
  }
};

export function t(lang, key) {
  const dict = UI_STRINGS[lang] || UI_STRINGS.en;
  return dict[key] ?? UI_STRINGS.en[key] ?? key;
}

export const GAME_CONTENT = {
  en: {
    numGlyphs: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    numWords: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'],
    alphabet: [
      { letter: 'A', word: 'Apple', emoji: '🍎' },
      { letter: 'B', word: 'Ball', emoji: '⚽' },
      { letter: 'C', word: 'Cat', emoji: '🐱' },
      { letter: 'D', word: 'Dog', emoji: '🐶' },
      { letter: 'E', word: 'Egg', emoji: '🥚' },
      { letter: 'F', word: 'Fish', emoji: '🐟' },
      { letter: 'G', word: 'Grapes', emoji: '🍇' },
      { letter: 'H', word: 'House', emoji: '🏠' },
      { letter: 'M', word: 'Moon', emoji: '🌙' },
      { letter: 'S', word: 'Sun', emoji: '☀️' }
    ],
    trainSeqs: [
      { seq: ['A', 'B', 'C'], ans: 'D', choices: ['D', 'F', 'Z'] },
      { seq: ['C', 'D', 'E'], ans: 'F', choices: ['F', 'A', 'K'] },
      { seq: ['M', 'N', 'O'], ans: 'P', choices: ['P', 'B', 'T'] }
    ],
    prompts: {
      popLetter: 'Pop the letter {l} ({w})!',
      popNumber: 'Pop number {n} ({w})!',
      findColor: 'Find {c}!',
      findShape: 'Find the {s}!',
      countItems: 'How many? Count them!',
      tapEgg: 'Tap the egg {n} times!',
      findBiggest: 'Tap the BIGGEST!',
      findSmallest: 'Tap the SMALLEST!',
      oddOneOut: 'Which one does not belong?',
      shadowOf: 'Find the shadow of {w}!',
      completePattern: 'What comes next?',
      trainMissing: 'Which letter comes next?',
      connectOrder: 'Tap in order: {seq}',
      matchMirror: 'Complete the butterfly wing!',
      listenXylo: 'Listen and play the notes!',
      bedtime1: 'Turn on the night moon!',
      bedtime2: 'Put Owl into bed!',
      bedtime3: 'Time to sleep!'
    },
    words: {
      apple: 'Apple', banana: 'Banana', grapes: 'Grapes', rocket: 'Rocket',
      dog: 'Dog', cat: 'Cat', bunny: 'Bunny', car: 'Car',
      star: 'Star', moon: 'Moon', sun: 'Sun', pizza: 'Pizza',
      lion: 'Lion', elephant: 'Elephant', giraffe: 'Giraffe', zebra: 'Zebra', monkey: 'Monkey',
      whale: 'Whale', octopus: 'Octopus', fish: 'Fish',
      palm: 'Palm', pineapple: 'Pineapple', parrot: 'Parrot', flower: 'Flower', coconut: 'Coconut',
      lamp: 'Lamp', owl: 'Owl', bed: 'Bed', sheep: 'Sheep', sleep: 'Sleep'
    }
  },
  sk: {
    numGlyphs: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    numWords: ['Nula', 'Jeden', 'Dva', 'Tri', 'Štyri', 'Päť', 'Šesť', 'Sedem', 'Osem', 'Deväť'],
    alphabet: [
      { letter: 'A', word: 'Auto', emoji: '🚗' },
      { letter: 'B', word: 'Bábika', emoji: '🧸' },
      { letter: 'Č', word: 'Čiapka', emoji: '🧢' },
      { letter: 'D', word: 'Dom', emoji: '🏠' },
      { letter: 'J', word: 'Jablko', emoji: '🍎' },
      { letter: 'K', word: 'Kvet', emoji: '🌸' },
      { letter: 'L', word: 'Lev', emoji: '🦁' },
      { letter: 'M', word: 'Macko', emoji: '🐻' },
      { letter: 'S', word: 'Slnko', emoji: '☀️' },
      { letter: 'Ž', word: 'Žaba', emoji: '🐸' }
    ],
    trainSeqs: [
      { seq: ['A', 'Á', 'B'], ans: 'C', choices: ['C', 'Ž', 'K'] },
      { seq: ['C', 'Č', 'D'], ans: 'Ď', choices: ['Ď', 'A', 'M'] },
      { seq: ['S', 'Š', 'T'], ans: 'Ť', choices: ['Ť', 'B', 'O'] }
    ],
    prompts: {
      popLetter: 'Praskni písmeno {l} ({w})!',
      popNumber: 'Praskni číslo {n} ({w})!',
      findColor: 'Nájdi farbu: {c}!',
      findShape: 'Nájdi tvar: {s}!',
      countItems: 'Koľko ich je? Spočítaj!',
      tapEgg: 'Ťukni na vajíčko {n}-krát!',
      findBiggest: 'Ťukni na NAJVÄČŠIE!',
      findSmallest: 'Ťukni na NAJMENŠIE!',
      oddOneOut: 'Čo sem nepatrí?',
      shadowOf: 'Nájdi tieň: {w}!',
      completePattern: 'Čo nasleduje?',
      trainMissing: 'Ktoré písmeno nasleduje?',
      connectOrder: 'Ťukaj po poradí: {seq}',
      matchMirror: 'Doplň krídlo motýľa!',
      listenXylo: 'Počúvaj a zahraj tóny!',
      bedtime1: 'Zapni nočný mesiac!',
      bedtime2: 'Ulož sovičku do postieľky!',
      bedtime3: 'Čas spinkať!'
    },
    words: {
      apple: 'Jablko', banana: 'Banán', grapes: 'Hrozno', rocket: 'Raketa',
      dog: 'Psík', cat: 'Mačka', bunny: 'Zajačik', car: 'Auto',
      star: 'Hviezda', moon: 'Mesiac', sun: 'Slnko', pizza: 'Pizza',
      lion: 'Lev', elephant: 'Slon', giraffe: 'Žirafa', zebra: 'Zebra', monkey: 'Opica',
      whale: 'Veľryba', octopus: 'Chobotnica', fish: 'Rybka',
      palm: 'Palma', pineapple: 'Ananás', parrot: 'Papagáj', flower: 'Kvet', coconut: 'Kokos',
      lamp: 'Lampa', owl: 'Sova', bed: 'Posteľ', sheep: 'Ovečka', sleep: 'Spánok'
    }
  },
  hu: {
    numGlyphs: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    numWords: ['Nulla', 'Egy', 'Kettő', 'Három', 'Négy', 'Öt', 'Hat', 'Hét', 'Nyolc', 'Kilenc'],
    alphabet: [
      { letter: 'A', word: 'Alma', emoji: '🍎' },
      { letter: 'B', word: 'Béka', emoji: '🐸' },
      { letter: 'CS', word: 'Csillag', emoji: '⭐' },
      { letter: 'E', word: 'Egér', emoji: '🐭' },
      { letter: 'H', word: 'Ház', emoji: '🏠' },
      { letter: 'K', word: 'Kutya', emoji: '🐶' },
      { letter: 'M', word: 'Maci', emoji: '🐻' },
      { letter: 'N', word: 'Nap', emoji: '☀️' },
      { letter: 'Ö', word: 'Ökör', emoji: '🐂' },
      { letter: 'SZ', word: 'Szív', emoji: '💖' }
    ],
    trainSeqs: [
      { seq: ['A', 'Á', 'B'], ans: 'C', choices: ['C', 'Ü', 'K'] },
      { seq: ['E', 'É', 'F'], ans: 'G', choices: ['G', 'A', 'M'] },
      { seq: ['O', 'Ó', 'Ö'], ans: 'Ő', choices: ['Ő', 'B', 'T'] }
    ],
    prompts: {
      popLetter: 'Pukkaszd ki: {l} ({w})!',
      popNumber: 'Pukkaszd ki: {n} ({w})!',
      findColor: 'Keresd meg: {c}!',
      findShape: 'Keresd a formát: {s}!',
      countItems: 'Hány darab van? Számold meg!',
      tapEgg: 'Koppints a tojásra {n} alkalommal!',
      findBiggest: 'Koppints a LEGNAGYOBBRA!',
      findSmallest: 'Koppints a LEGKISEBBRE!',
      oddOneOut: 'Melyik a kakukktojás?',
      shadowOf: 'Keresd az árnyékát: {w}!',
      completePattern: 'Mi jön ezután?',
      trainMissing: 'Melyik betű hiányzik?',
      connectOrder: 'Koppints sorrendben: {seq}',
      matchMirror: 'Egészítsd ki a pillangót!',
      listenXylo: 'Figyelj és játszd le!',
      bedtime1: 'Kapcsold fel a holdat!',
      bedtime2: 'Fektesd le a baglyot!',
      bedtime3: 'Alvásidő!'
    },
    words: {
      apple: 'Alma', banana: 'Banán', grapes: 'Szőlő', rocket: 'Rakéta',
      dog: 'Kutya', cat: 'Cica', bunny: 'Nyuszi', car: 'Autó',
      star: 'Csillag', moon: 'Hold', sun: 'Nap', pizza: 'Pizza',
      lion: 'Oroszlán', elephant: 'Elefánt', giraffe: 'Zsiráf', zebra: 'Zebra', monkey: 'Majom',
      whale: 'Bálna', octopus: 'Polip', fish: 'Hal',
      palm: 'Pálma', pineapple: 'Ananász', parrot: 'Papagáj', flower: 'Virág', coconut: 'Kókusz',
      lamp: 'Lámpa', owl: 'Bagoly', bed: 'Ágy', sheep: 'Bárány', sleep: 'Alvás'
    }
  },
  de: {
    numGlyphs: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    numWords: ['Null', 'Eins', 'Zwei', 'Drei', 'Vier', 'Fünf', 'Sechs', 'Sieben', 'Acht', 'Neun'],
    alphabet: [
      { letter: 'A', word: 'Apfel', emoji: '🍎' },
      { letter: 'Ä', word: 'Äffchen', emoji: '🐒' },
      { letter: 'B', word: 'Ball', emoji: '⚽' },
      { letter: 'E', word: 'Elefant', emoji: '🐘' },
      { letter: 'F', word: 'Fisch', emoji: '🐟' },
      { letter: 'H', word: 'Haus', emoji: '🏠' },
      { letter: 'K', word: 'Katze', emoji: '🐱' },
      { letter: 'M', word: 'Mond', emoji: '🌙' },
      { letter: 'S', word: 'Sonne', emoji: '☀️' },
      { letter: 'Ü', word: 'Überraschung', emoji: '🎁' }
    ],
    trainSeqs: [
      { seq: ['A', 'B', 'C'], ans: 'D', choices: ['D', 'Ä', 'Z'] },
      { seq: ['M', 'N', 'O'], ans: 'P', choices: ['P', 'Ö', 'K'] },
      { seq: ['U', 'Ü', 'V'], ans: 'W', choices: ['W', 'B', 'T'] }
    ],
    prompts: {
      popLetter: 'Lass den Buchstaben {l} ({w}) platzen!',
      popNumber: 'Lass die Zahl {n} ({w}) platzen!',
      findColor: 'Finde {c}!',
      findShape: 'Finde: {s}!',
      countItems: 'Wie viele sind es?',
      tapEgg: 'Tippe {n}-mal auf das Ei!',
      findBiggest: 'Tippe auf das GRÖSSTE!',
      findSmallest: 'Tippe auf das KLEINSTE!',
      oddOneOut: 'Was passt nicht dazu?',
      shadowOf: 'Finde den Schatten: {w}!',
      completePattern: 'Was kommt als Nächstes?',
      trainMissing: 'Welcher Buchstabe fehlt?',
      connectOrder: 'Tippe der Reihe nach: {seq}',
      matchMirror: 'Ergänze den Schmetterling!',
      listenXylo: 'Hör zu und spiel nach!',
      bedtime1: 'Mach den Mond an!',
      bedtime2: 'Bring die Eule ins Bett!',
      bedtime3: 'Zeit zum Schlafen!'
    },
    words: {
      apple: 'Apfel', banana: 'Banane', grapes: 'Trauben', rocket: 'Rakete',
      dog: 'Hund', cat: 'Katze', bunny: 'Hase', car: 'Auto',
      star: 'Stern', moon: 'Mond', sun: 'Sonne', pizza: 'Pizza',
      lion: 'Löwe', elephant: 'Elefant', giraffe: 'Giraffe', zebra: 'Zebra', monkey: 'Affe',
      whale: 'Wal', octopus: 'Krake', fish: 'Fisch',
      palm: 'Palme', pineapple: 'Ananas', parrot: 'Papagei', flower: 'Blume', coconut: 'Kokosnuss',
      lamp: 'Lampe', owl: 'Eule', bed: 'Bett', sheep: 'Schaf', sleep: 'Schlaf'
    }
  },
  es: {
    numGlyphs: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    numWords: ['Cero', 'Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve'],
    alphabet: [
      { letter: 'A', word: 'Árbol', emoji: '🌳' },
      { letter: 'B', word: 'Ballena', emoji: '🐳' },
      { letter: 'C', word: 'Casa', emoji: '🏠' },
      { letter: 'E', word: 'Estrella', emoji: '⭐' },
      { letter: 'F', word: 'Flor', emoji: '🌸' },
      { letter: 'G', word: 'Gato', emoji: '🐱' },
      { letter: 'L', word: 'Luna', emoji: '🌙' },
      { letter: 'M', word: 'Manzana', emoji: '🍎' },
      { letter: 'Ñ', word: 'Ñandú', emoji: '🐦' },
      { letter: 'S', word: 'Sol', emoji: '☀️' }
    ],
    trainSeqs: [
      { seq: ['A', 'B', 'C'], ans: 'D', choices: ['D', 'Ñ', 'Z'] },
      { seq: ['L', 'M', 'N'], ans: 'Ñ', choices: ['Ñ', 'A', 'K'] },
      { seq: ['P', 'Q', 'R'], ans: 'S', choices: ['S', 'B', 'T'] }
    ],
    prompts: {
      popLetter: '¡Explota la letra {l} ({w})!',
      popNumber: '¡Explota el número {n} ({w})!',
      findColor: '¡Busca el {c}!',
      findShape: '¡Busca: {s}!',
      countItems: '¿Cuántos hay? ¡Cuenta!',
      tapEgg: '¡Toca el huevo {n} veces!',
      findBiggest: '¡Toca el MÁS GRANDE!',
      findSmallest: '¡Toca el MÁS PEQUEÑO!',
      oddOneOut: '¿Cuál es diferente?',
      shadowOf: '¡Busca la sombra de {w}!',
      completePattern: '¿Qué sigue después?',
      trainMissing: '¿Qué letra sigue?',
      connectOrder: 'Toca en orden: {seq}',
      matchMirror: '¡Completa la mariposa!',
      listenXylo: '¡Escucha y toca las notas!',
      bedtime1: '¡Enciende la luna!',
      bedtime2: '¡Lleva al búho a la cama!',
      bedtime3: '¡Hora de dormir!'
    },
    words: {
      apple: 'Manzana', banana: 'Plátano', grapes: 'Uvas', rocket: 'Cohete',
      dog: 'Perro', cat: 'Gato', bunny: 'Conejo', car: 'Coche',
      star: 'Estrella', moon: 'Luna', sun: 'Sol', pizza: 'Pizza',
      lion: 'León', elephant: 'Elefante', giraffe: 'Jirafa', zebra: 'Cebra', monkey: 'Mono',
      whale: 'Ballena', octopus: 'Pulpo', fish: 'Pez',
      palm: 'Palmera', pineapple: 'Piña', parrot: 'Loro', flower: 'Flor', coconut: 'Coco',
      lamp: 'Lámpara', owl: 'Búho', bed: 'Cama', sheep: 'Oveja', sleep: 'Sueño'
    }
  },
  it: {
    numGlyphs: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
    numWords: ['Zero', 'Uno', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Otto', 'Nove'],
    alphabet: [
      { letter: 'A', word: 'Albero', emoji: '🌳' },
      { letter: 'B', word: 'Banana', emoji: '🍌' },
      { letter: 'C', word: 'Casa', emoji: '🏠' },
      { letter: 'E', word: 'Elefante', emoji: '🐘' },
      { letter: 'F', word: 'Fiore', emoji: '🌸' },
      { letter: 'G', word: 'Gatto', emoji: '🐱' },
      { letter: 'L', word: 'Luna', emoji: '🌙' },
      { letter: 'M', word: 'Mela', emoji: '🍎' },
      { letter: 'P', word: 'Pesce', emoji: '🐟' },
      { letter: 'S', word: 'Sole', emoji: '☀️' }
    ],
    trainSeqs: [
      { seq: ['A', 'B', 'C'], ans: 'D', choices: ['D', 'F', 'Z'] },
      { seq: ['L', 'M', 'N'], ans: 'O', choices: ['O', 'A', 'P'] },
      { seq: ['P', 'Q', 'R'], ans: 'S', choices: ['S', 'B', 'T'] }
    ],
    prompts: {
      popLetter: 'Scoppia la lettera {l} ({w})!',
      popNumber: 'Scoppia il numero {n} ({w})!',
      findColor: 'Trova il {c}!',
      findShape: 'Trova: {s}!',
      countItems: 'Quanti sono? Conta!',
      tapEgg: 'Tocca l’uovo {n} volte!',
      findBiggest: 'Tocca il PIÙ GRANDE!',
      findSmallest: 'Tocca il PIÙ PICCOLO!',
      oddOneOut: 'Qual è l’intruso?',
      shadowOf: 'Trova l’ombra di {w}!',
      completePattern: 'Cosa viene dopo?',
      trainMissing: 'Quale lettera manca?',
      connectOrder: 'Tocca in ordine: {seq}',
      matchMirror: 'Completa la farfalla!',
      listenXylo: 'Ascolta e suona le note!',
      bedtime1: 'Accendi la luna!',
      bedtime2: 'Metti a letto il gufetto!',
      bedtime3: 'Ora di dormire!'
    },
    words: {
      apple: 'Mela', banana: 'Banana', grapes: 'Uva', rocket: 'Razzo',
      dog: 'Cane', cat: 'Gatto', bunny: 'Coniglio', car: 'Auto',
      star: 'Stella', moon: 'Luna', sun: 'Sole', pizza: 'Pizza',
      lion: 'Leone', elephant: 'Elefante', giraffe: 'Giraffa', zebra: 'Zebra', monkey: 'Scimmia',
      whale: 'Balena', octopus: 'Polpo', fish: 'Pesce',
      palm: 'Palma', pineapple: 'Ananas', parrot: 'Pappagallo', flower: 'Fiore', coconut: 'Cocco',
      lamp: 'Lampada', owl: 'Gufo', bed: 'Letto', sheep: 'Pecora', sleep: 'Sonno'
    }
  },
  ar: {
    numGlyphs: ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'],
    numWords: ['صفر', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'],
    alphabet: [
      { letter: 'أ', word: 'أرنب', emoji: '🐰' },
      { letter: 'ب', word: 'بطة', emoji: '🦆' },
      { letter: 'ت', word: 'تفاحة', emoji: '🍎' },
      { letter: 'ج', word: 'جمل', emoji: '🐪' },
      { letter: 'ح', word: 'حصان', emoji: '🐴' },
      { letter: 'س', word: 'سمكة', emoji: '🐟' },
      { letter: 'ش', word: 'شمس', emoji: '☀️' },
      { letter: 'ق', word: 'قمر', emoji: '🌙' },
      { letter: 'ك', word: 'كرة', emoji: '⚽' },
      { letter: 'م', word: 'موزة', emoji: '🍌' }
    ],
    trainSeqs: [
      { seq: ['أ', 'ب', 'ت'], ans: 'ث', choices: ['ث', 'م', 'ك'] },
      { seq: ['ج', 'ح', 'خ'], ans: 'د', choices: ['د', 'أ', 'س'] },
      { seq: ['س', 'ش', 'ص'], ans: 'ض', choices: ['ض', 'ب', 'ق'] }
    ],
    prompts: {
      popLetter: 'فَرْقِعِ الحرف {l} ({w})!',
      popNumber: 'فَرْقِعِ الرقم {n} ({w})!',
      findColor: 'ابحث عن اللون: {c}!',
      findShape: 'ابحث عن: {s}!',
      countItems: 'كم عددها؟ عُدَّها!',
      tapEgg: 'اضغط على البيضة {n} مرّات!',
      findBiggest: 'اضغط على الأكبر!',
      findSmallest: 'اضغط على الأصغر!',
      oddOneOut: 'أيُّها المختلف؟',
      shadowOf: 'ابحث عن ظلّ: {w}!',
      completePattern: 'ماذا يأتي بعد ذلك؟',
      trainMissing: 'ما الحرف التالي؟',
      connectOrder: 'اضغط بالترتيب: {seq}',
      matchMirror: 'أكمِلْ جناحَ الفراشة!',
      listenXylo: 'استمِعْ واعزِفِ النغمات!',
      bedtime1: 'أضِئْ قمرَ الليل!',
      bedtime2: 'ضَعِ البومةَ في السرير!',
      bedtime3: 'حانَ وقتُ النوم!'
    },
    words: {
      apple: 'تفاحة', banana: 'موزة', grapes: 'عنب', rocket: 'صاروخ',
      dog: 'كلب', cat: 'قطة', bunny: 'أرنب', car: 'سيارة',
      star: 'نجمة', moon: 'قمر', sun: 'شمس', pizza: 'بيتزا',
      lion: 'أسد', elephant: 'فيل', giraffe: 'زرافة', zebra: 'حمار وحشي', monkey: 'قرد',
      whale: 'حوت', octopus: 'أخطبوط', fish: 'سمكة',
      palm: 'نخلة', pineapple: 'أناناس', parrot: 'ببغاء', flower: 'زهرة', coconut: 'جوز الهند',
      lamp: 'مصباح', owl: 'بومة', bed: 'سرير', sheep: 'خروف', sleep: 'نوم'
    }
  }
};

export function gc(lang) {
  return GAME_CONTENT[lang] || GAME_CONTENT.en;
}

export const PARENT_LEGAL = {
  en: {
    brandName: 'MontiSprout',
    tagline: 'Montessori 3–6',
    aimLabel: 'Montessori Aim',
    parentsBtn: 'Parents & Legal',
    legalTitle: 'Parents, Privacy & Voice Check',
    legalSummary: 'Designed for children ages 3–6 following Montessori principles and strict child-safety laws:',
    legalBullets: [
      '🇪🇺 EU GDPR (Art. 8) & DSA: Zero personal data collected, zero third-party tracking, no profiling or behavioral ads.',
      '🇬🇧 UK Children’s Code (ICO): Privacy-by-default — no geolocation, no camera/mic access, no manipulative nudges.',
      '🇺🇸 USA COPPA: 100% kid-safe, ad-free environment with a verifiable Grown-Up Math Gate before any unlock.',
      '💾 Local-Only Storage: Stars and unlocks stay strictly on your device.'
    ],
    voiceTitle: '7-Language Voice Check',
    voiceDesc: 'Test spoken audio in each language. If a device lacks a native OS voice, a gentle Montessori bell cue plays automatically.',
    voiceTest: 'Test',
    voiceSample: 'Hello! Let us learn together.',
    voiceReady: 'Native Voice',
    voiceFallback: 'Bell Cue Fallback',
    resetBtn: 'Reset Local Progress',
    resetConfirm: 'Local progress cleared!'
  },
  sk: {
    brandName: 'MontiSprout',
    tagline: 'Montessori 3–6',
    aimLabel: 'Montessori cieľ',
    parentsBtn: 'Rodičia a právo',
    legalTitle: 'Rodičia, súkromie a hlas',
    legalSummary: 'Navrhnuté pre deti vo veku 3–6 rokov podľa princípov Montessori a prísnych zákonov ochrany detí:',
    legalBullets: [
      '🇪🇺 EÚ GDPR (čl. 8) a DSA: Žiadne osobné údaje, žiadne sledovanie tretími stranami ani reklamy.',
      '🇬🇧 UK Children’s Code (ICO): Súkromie v predvolenom nastavení — bez polohy, kamery či manipulácie.',
      '🇺🇸 USA COPPA: 100% bezpečné prostredie bez reklám s bránou pre dospelých pred odomknutím.',
      '💾 Iba lokálne uloženie: Hviezdičky zostávajú iba vo vašom zariadení.'
    ],
    voiceTitle: 'Kontrola hlasu (7 jazykov)',
    voiceDesc: 'Otestujte hovorený hlas. Ak zariadeniu chýba systémový hlas, zaznie jemný Montessori zvonček.',
    voiceTest: 'Test',
    voiceSample: 'Ahoj! Poďme sa spolu učiť.',
    voiceReady: 'Systémový hlas',
    voiceFallback: 'Zvonček (náhrada)',
    resetBtn: 'Vymazať lokálne údaje',
    resetConfirm: 'Lokálne údaje boli vymazané!'
  },
  hu: {
    brandName: 'MontiSprout',
    tagline: 'Montessori 3–6',
    aimLabel: 'Montessori cél',
    parentsBtn: 'Szülők & Adatvédelem',
    legalTitle: 'Szülők, adatvédelem és hang',
    legalSummary: '3–6 éves gyermekeknek készült Montessori-elvek és szigorú gyermekvédelmi törvények alapján:',
    legalBullets: [
      '🇪🇺 EU GDPR (8. cikk) és DSA: Nincs adatgyűjtés, nincs követés, nincsenek reklámok.',
      '🇬🇧 UK Children’s Code (ICO): Alapértelmezett adatvédelem — nincs helymeghatározás vagy kamera.',
      '🇺🇸 USA COPPA: 100% reklámmentes, felnőtt ellenőrzéssel a feloldás előtt.',
      '💾 Helyi tárolás: A csillagok kizárólag ezen az eszközön maradnak.'
    ],
    voiceTitle: '7 nyelvű hangteszt',
    voiceDesc: 'Tesztelje a beszédhangot. Ha az eszközön nincs telepített hang, Montessori csengő szólal meg.',
    voiceTest: 'Teszt',
    voiceSample: 'Szia! Tanuljunk együtt!',
    voiceReady: 'Natív hang',
    voiceFallback: 'Csengő tartalék',
    resetBtn: 'Helyi adatok törlése',
    resetConfirm: 'A helyi adatok törölve!'
  },
  de: {
    brandName: 'MontiSprout',
    tagline: 'Montessori 3–6',
    aimLabel: 'Montessori-Ziel',
    parentsBtn: 'Eltern & Recht',
    legalTitle: 'Eltern, Datenschutz & Sprache',
    legalSummary: 'Entwickelt für Kinder von 3–6 Jahren nach Montessori-Prinzipien und strengen Kinderschutzgesetzen:',
    legalBullets: [
      '🇪🇺 EU DSGVO (Art. 8) & DSA: Keine Datenerhebung, kein Tracking, keine Werbung.',
      '🇬🇧 UK Children’s Code (ICO): Datenschutz ab Werk — kein Standort, keine Kamera, kein Druck.',
      '🇺🇸 USA COPPA: 100% werbefrei mit Eltern-Check vor jedem Kauf.',
      '💾 Nur lokal gespeichert: Sterne bleiben ausschließlich auf Ihrem Gerät.'
    ],
    voiceTitle: 'Sprachtest (7 Sprachen)',
    voiceDesc: 'Testen Sie die Sprachausgabe. Fehlt eine Systemstimme, erklingt ein sanfter Montessori-Klang.',
    voiceTest: 'Test',
    voiceSample: 'Hallo! Lass uns zusammen lernen.',
    voiceReady: 'Systemstimme',
    voiceFallback: 'Klang-Fallback',
    resetBtn: 'Lokale Daten löschen',
    resetConfirm: 'Lokale Daten gelöscht!'
  },
  es: {
    brandName: 'MontiSprout',
    tagline: 'Montessori 3–6',
    aimLabel: 'Objetivo Montessori',
    parentsBtn: 'Padres y Legal',
    legalTitle: 'Padres, Privacidad y Voz',
    legalSummary: 'Diseñado para niños de 3–6 años según el método Montessori y leyes de protección infantil:',
    legalBullets: [
      '🇪🇺 UE RGPD (Art. 8) y DSA: Cero datos personales, cero rastreo y cero anuncios.',
      '🇬🇧 Reino Unido Children’s Code (ICO): Privacidad por defecto — sin ubicación ni cámara.',
      '🇺🇸 EE. UU. COPPA: Entorno 100% seguro con control parental antes de desbloquear.',
      '💾 Solo almacenamiento local: Las estrellas permanecen en tu dispositivo.'
    ],
    voiceTitle: 'Prueba de voz (7 idiomas)',
    voiceDesc: 'Prueba el audio hablado. Si falta una voz del sistema, suena una suave campana Montessori.',
    voiceTest: 'Probar',
    voiceSample: '¡Hola! Vamos a aprender juntos.',
    voiceReady: 'Voz nativa',
    voiceFallback: 'Campana suave',
    resetBtn: 'Borrar datos locales',
    resetConfirm: '¡Datos locales borrados!'
  },
  it: {
    brandName: 'MontiSprout',
    tagline: 'Montessori 3–6',
    aimLabel: 'Obiettivo Montessori',
    parentsBtn: 'Genitori e Legale',
    legalTitle: 'Genitori, Privacy e Voce',
    legalSummary: 'Progettato per bambini 3–6 anni secondo il metodo Montessori e le leggi sulla tutela dei minori:',
    legalBullets: [
      '🇪🇺 UE GDPR (Art. 8) e DSA: Nessun dato personale raccolto, nessun tracciamento, zero pubblicità.',
      '🇬🇧 UK Children’s Code (ICO): Privacy predefinita — niente posizione, niente fotocamera.',
      '🇺🇸 USA COPPA: Ambiente sicuro al 100% con controllo adulti prima dello sblocco.',
      '💾 Solo memoria locale: Le stelle restano sul tuo dispositivo.'
    ],
    voiceTitle: 'Verifica voce (7 lingue)',
    voiceDesc: 'Prova la voce. Se manca una voce di sistema, suona una dolce campanella Montessori.',
    voiceTest: 'Prova',
    voiceSample: 'Ciao! Impariamo insieme.',
    voiceReady: 'Voce nativa',
    voiceFallback: 'Campanella',
    resetBtn: 'Cancella dati locali',
    resetConfirm: 'Dati locali cancellati!'
  },
  ar: {
    brandName: 'MontiSprout',
    tagline: 'منتسوري ٣–٦',
    aimLabel: 'هدف منتسوري',
    parentsBtn: 'الأهل والقانون',
    legalTitle: 'الأهل والخصوصية والصوت',
    legalSummary: 'مصمم للأطفال من عمر ٣ إلى ٦ سنوات وفق منهج منتسوري وقوانين حماية الطفل:',
    legalBullets: [
      '🇪🇺 القانون الأوروبي GDPR و DSA: لا جمع للبيانات الشخصية، لا تتبع، ولا إعلانات.',
      '🇬🇧 قانون الأطفال البريطاني ICO: الخصوصية افتراضياً — لا موقع ولا كاميرا.',
      '🇺🇸 قانون COPPA الأمريكي: بيئة آمنة ١٠٠٪ مع بوابة تحقق للكبار قبل الفتح.',
      '💾 حفظ محلي فقط: النجوم تبقى على جهازك فقط.'
    ],
    voiceTitle: 'فحص الصوت (٧ لغات)',
    voiceDesc: 'جرّب الصوت المنطوق. إذا لم يتوفر صوت نظام للغة، يعمل جرس منتسوري اللطيف تلقائياً.',
    voiceTest: 'تجربة',
    voiceSample: 'مرحباً! هيا نتعلم معاً.',
    voiceReady: 'صوت أصلي',
    voiceFallback: 'جرس منتسوري',
    resetBtn: 'مسح البيانات المحلية',
    resetConfirm: 'تم مسح البيانات المحلية!'
  }
};

export function pl(lang, key) {
  const dict = PARENT_LEGAL[lang] || PARENT_LEGAL.en;
  return dict[key] ?? PARENT_LEGAL.en[key] ?? key;
}

export const WELCOME_ROAD = {
  en: {
    welcomeTitle: 'Welcome, Parents!',
    welcomeSub: '30 Montessori learning games for ages 3–6. Choose your child’s language and solve the quick adult check to enter.',
    chooseLang: '1. Choose Language & Test Voice',
    adultCheck: '2. Adult Verification',
    enterBtn: 'Enter Learning Meadow →',
    roadTitle: 'Learning Road Target',
    roadGoal: 'Goal: 90 ⭐ Treehouse',
    milestones: ['Sprout', 'Explorer', 'Builder', 'Star', 'Treehouse']
  },
  sk: {
    welcomeTitle: 'Vitajte, rodičia!',
    welcomeSub: '30 Montessori vzdelávacích hier pre deti 3–6 rokov. Vyberte jazyk a vyriešte krátky príklad pre dospelých.',
    chooseLang: '1. Vyberte jazyk a otestujte hlas',
    adultCheck: '2. Overenie pre dospelého',
    enterBtn: 'Vstúpiť do hier →',
    roadTitle: 'Cesta učenia',
    roadGoal: 'Cieľ: 90 ⭐ Domček',
    milestones: ['Klíček', 'Prieskumník', 'Staviteľ', 'Hviezda', 'Domček']
  },
  hu: {
    welcomeTitle: 'Üdvözöljük, Szülők!',
    welcomeSub: '30 Montessori tanulós játék 3–6 éveseknek. Válasszon nyelvet, majd oldja meg a felnőtt ellenőrzést.',
    chooseLang: '1. Nyelv választása és hangteszt',
    adultCheck: '2. Felnőtt ellenőrzés',
    enterBtn: 'Belépés a játékokhoz →',
    roadTitle: 'Tanulási út',
    roadGoal: 'Cél: 90 ⭐ Lombház',
    milestones: ['Csíra', 'Felfedező', 'Építő', 'Csillag', 'Lombház']
  },
  de: {
    welcomeTitle: 'Willkommen, Eltern!',
    welcomeSub: '30 Montessori-Lernspiele für 3–6 Jahre. Wählen Sie die Sprache und lösen Sie die kurze Erwachsenen-Prüfung.',
    chooseLang: '1. Sprache wählen & testen',
    adultCheck: '2. Erwachsenen-Prüfung',
    enterBtn: 'Zu den Spielen →',
    roadTitle: 'Lernweg-Ziel',
    roadGoal: 'Ziel: 90 ⭐ Baumhaus',
    milestones: ['Spross', 'Entdecker', 'Baumeister', 'Stern', 'Baumhaus']
  },
  es: {
    welcomeTitle: '¡Bienvenidos, Padres!',
    welcomeSub: '30 juegos Montessori para niños de 3–6 años. Elige el idioma y resuelve la verificación para adultos.',
    chooseLang: '1. Elige idioma y prueba la voz',
    adultCheck: '2. Verificación de adulto',
    enterBtn: 'Entrar a los juegos →',
    roadTitle: 'Camino de aprendizaje',
    roadGoal: 'Meta: 90 ⭐ Casita',
    milestones: ['Brote', 'Explorador', 'Constructor', 'Estrella', 'Casita']
  },
  it: {
    welcomeTitle: 'Benvenuti, Genitori!',
    welcomeSub: '30 giochi Montessori per bambini 3–6 anni. Scegli la lingua e risolvi la verifica per adulti.',
    chooseLang: '1. Scegli lingua e prova la voce',
    adultCheck: '2. Verifica per adulti',
    enterBtn: 'Entra nei giochi →',
    roadTitle: 'Percorso di apprendimento',
    roadGoal: 'Obiettivo: 90 ⭐ Casa sull’albero',
    milestones: ['Germoglio', 'Esploratore', 'Costruttore', 'Stella', 'Casa']
  },
  ar: {
    welcomeTitle: 'أهلاً بكم أيها الأهل!',
    welcomeSub: '٣٠ لعبة منتسوري تعليمية للأعمار ٣–٦ سنوات. اختر اللغة وأجب عن سؤال التحقق للدخول.',
    chooseLang: '١. اختر اللغة وجرّب الصوت',
    adultCheck: '٢. تحقق الكبار',
    enterBtn: 'الدخول إلى الألعاب ←',
    roadTitle: 'طريق التعلم',
    roadGoal: 'الهدف: ٩٠ ⭐ بيت الشجرة',
    milestones: ['برعم', 'مستكشف', 'بنّاء', 'نجم', 'بيت الشجرة']
  }
};

export function wr(lang, key) {
  const dict = WELCOME_ROAD[lang] || WELCOME_ROAD.en;
  return dict[key] ?? WELCOME_ROAD.en[key] ?? key;
}



