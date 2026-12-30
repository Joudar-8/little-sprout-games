import { GAME_META, SIGNATURE_GAMES, resolveGameTitle, resolveGameSkill } from './gameCatalogMeta.js';
export { resolveGameTitle, resolveGameSkill };

const BASE_GAMES = [
  // === PAGE 1: FIRST 5 FREE ===
  {
    id: 1,
    free: true,
    bg: '#68C456',
    ring: '#4FA83E',
    engine: 'bubble-letters',
    emoji: '🫧',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#68C456"/><path d="M50 20 L70 76 L58 76 L54 64 L46 64 L42 76 L30 76 Z M48 53 L52 53 L50 40 Z" fill="#fff" stroke="#2D6B22" stroke-width="4" stroke-linejoin="round"/><rect x="60" y="54" width="22" height="26" rx="7" transform="rotate(-15 71 67)" fill="#FFD55A" stroke="#C98A1A" stroke-width="3"/><circle cx="67" cy="63" r="2.2" fill="#C98A1A"/><circle cx="74" cy="71" r="2" fill="#C98A1A"/><circle cx="27" cy="30" r="6" fill="rgba(255,255,255,0.45)"/></svg>`,
    titles: {
      en: 'Bubble Letter Pop', sk: 'Bublinkové písmenká', hu: 'Buborék betűk',
      de: 'Buchstaben-Blasen', es: 'Burbujas de letras', it: 'Bolle delle lettere', ar: 'فقاعات الحروف'
    },
    skills: {
      en: 'Alphabet', sk: 'Abeceda', hu: 'Ábécé', de: 'Alphabet', es: 'Abecedario', it: 'Alfabeto', ar: 'الأبجدية'
    }
  },
  {
    id: 2,
    free: true,
    bg: '#9B51E0',
    ring: '#7B34BE',
    engine: 'jellyfish-colors',
    emoji: '🪼',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#9B51E0"/><path d="M30 46 C30 26 70 26 70 46 C70 52 30 52 30 46 Z" fill="#FFE047" stroke="#A67C00" stroke-width="3"/><path d="M36 50 Q33 66 38 78 M45 51 Q43 68 47 80 M55 51 Q57 68 53 80 M64 50 Q67 66 62 78" stroke="#FFE047" stroke-width="4.5" stroke-linecap="round" fill="none"/><circle cx="43" cy="40" r="3.5" fill="#2B1B3D"/><circle cx="57" cy="40" r="3.5" fill="#2B1B3D"/><path d="M46 45 Q50 49 54 45" stroke="#2B1B3D" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="24" cy="30" r="3" fill="#fff" opacity="0.6"/><circle cx="76" cy="35" r="2.5" fill="#fff" opacity="0.6"/></svg>`,
    titles: {
      en: 'Rainbow Jellyfish', sk: 'Dúhová medúza', hu: 'Szivárvány medúza',
      de: 'Regenbogen-Qualle', es: 'Medusa arcoíris', it: 'Medusa arcobaleno', ar: 'قنديل قوس قزح'
    },
    skills: {
      en: 'Colors', sk: 'Farby', hu: 'Színek', de: 'Farben', es: 'Colores', it: 'Colori', ar: 'الألوان'
    }
  },
  {
    id: 3,
    free: true,
    bg: '#56CCF2',
    ring: '#2F9EC4',
    engine: 'laundry-sort',
    emoji: '🧺',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#56CCF2"/><rect x="26" y="22" width="48" height="56" rx="8" fill="#FFFFFF" stroke="#5A8EA3" stroke-width="3"/><rect x="26" y="22" width="48" height="12" rx="6" fill="#FF8EC7" stroke="#5A8EA3" stroke-width="3"/><circle cx="50" cy="55" r="16" fill="#DDF5FF" stroke="#5A8EA3" stroke-width="3"/><path d="M38 55 A12 12 0 0 1 62 55" fill="#FF6B6B"/><path d="M38 55 A12 12 0 0 0 62 55" fill="#FFD93D"/></svg>`,
    titles: {
      en: 'Magic Laundry Sort', sk: 'Triedenie bielizne', hu: 'Varázs mosás',
      de: 'Zauber-Wäsche', es: 'Ropa mágica', it: 'Bucato magico', ar: 'فرز الغسيل'
    },
    skills: {
      en: 'Sorting', sk: 'Triedenie', hu: 'Válogatás', de: 'Sortieren', es: 'Clasificar', it: 'Ordinare', ar: 'الفرز'
    }
  },
  {
    id: 4,
    free: true,
    bg: '#C084FC',
    ring: '#9B5DE5',
    engine: 'shape-rocket',
    emoji: '🔺',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#C084FC"/><circle cx="56" cy="30" r="13" fill="#FFE047" stroke="#C59000" stroke-width="3"/><rect x="22" y="42" width="24" height="24" rx="5" transform="rotate(-12 34 54)" fill="#FF8A3D" stroke="#B5500A" stroke-width="3"/><polygon points="62,48 78,76 46,76" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3" stroke-linejoin="round"/></svg>`,
    titles: {
      en: 'Shape Rocket', sk: 'Tvarová raketa', hu: 'Forma rakéta',
      de: 'Formen-Rakete', es: 'Cohete de formas', it: 'Razzo delle forme', ar: 'صاروخ الأشكال'
    },
    skills: {
      en: 'Shapes', sk: 'Tvary', hu: 'Formák', de: 'Formen', es: 'Formas', it: 'Forme', ar: 'الأشكال'
    }
  },
  {
    id: 5,
    free: true,
    bg: '#5EDB75',
    ring: '#3BB552',
    engine: 'soup-count',
    emoji: '🍲',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#5EDB75"/><rect x="25" y="45" width="50" height="32" rx="10" fill="#E07A5F" stroke="#8C3B28" stroke-width="3"/><rect x="19" y="50" width="8" height="7" rx="3" fill="#8C3B28"/><rect x="73" y="50" width="8" height="7" rx="3" fill="#8C3B28"/><ellipse cx="50" cy="46" rx="25" ry="7" fill="#FFF3B0" stroke="#8C3B28" stroke-width="3"/><path d="M27 36 Q50 18 73 36 Z" transform="rotate(-12 50 32)" fill="#E07A5F" stroke="#8C3B28" stroke-width="3"/><circle cx="50" cy="23" r="4" fill="#E07A5F" stroke="#8C3B28" stroke-width="2.5"/></svg>`,
    titles: {
      en: 'Soup Pot Counting', sk: 'Polievkové počítanie', hu: 'Leves számoló',
      de: 'Suppentopf-Zählen', es: 'Sopa de números', it: 'Zuppa dei numeri', ar: 'عد حساء الخضار'
    },
    skills: {
      en: 'Counting', sk: 'Počítanie', hu: 'Számolás', de: 'Zählen', es: 'Contar', it: 'Contare', ar: 'العد'
    }
  },

  // === PAGE 1: PAID GAMES (6-15) ===
  {
    id: 6,
    free: false,
    bg: '#4E8C45',
    ring: '#376B30',
    engine: 'fossil-dig',
    emoji: '🦴',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#4E8C45"/><ellipse cx="50" cy="70" rx="30" ry="12" fill="#D4A373" stroke="#8B5E34" stroke-width="3"/><path d="M34 56 L66 36" stroke="#FFF" stroke-width="9" stroke-linecap="round"/><circle cx="32" cy="53" r="6" fill="#FFF"/><circle cx="36" cy="60" r="6" fill="#FFF"/><circle cx="64" cy="33" r="6" fill="#FFF"/><circle cx="68" cy="40" r="6" fill="#FFF"/></svg>`,
    titles: {
      en: 'Dino Fossil Dig', sk: 'Hľadanie fosílií', hu: 'Dínó ásatás',
      de: 'Dino-Ausgrabung', es: 'Fósiles de dino', it: 'Scavo dei dinosauri', ar: 'حفريات الديناصور'
    },
    skills: {
      en: 'Memory', sk: 'Pamäť', hu: 'Memória', de: 'Gedächtnis', es: 'Memoria', it: 'Memoria', ar: 'الذاكرة'
    }
  },
  {
    id: 7,
    free: false,
    bg: '#5B869E',
    ring: '#3F657A',
    engine: 'odd-one-out',
    emoji: '🐱',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#5B869E"/><circle cx="50" cy="55" r="22" fill="#8D99AE" stroke="#2B2D42" stroke-width="3"/><polygon points="32,42 36,24 46,36" fill="#8D99AE" stroke="#2B2D42" stroke-width="3"/><polygon points="68,42 64,24 54,36" fill="#8D99AE" stroke="#2B2D42" stroke-width="3"/><path d="M30 40 C30 22 70 22 70 40 Z" fill="#FFD166" stroke="#A67C00" stroke-width="3"/><circle cx="43" cy="54" r="3" fill="#2B2D42"/><circle cx="57" cy="54" r="3" fill="#2B2D42"/><polygon points="48,59 52,59 50,62" fill="#FF6B6B"/></svg>`,
    titles: {
      en: 'Space Cat Logic', sk: 'Vesmírna mačka', hu: 'Űrcica logika',
      de: 'Weltraum-Katze', es: 'Gato espacial', it: 'Gatto spaziale', ar: 'قطة الفضاء'
    },
    skills: {
      en: 'Odd One Out', sk: 'Čo sem nepatrí', hu: 'Kakukktojás', de: 'Was passt nicht', es: 'El diferente', it: 'L’intruso', ar: 'المختلف'
    }
  },
  {
    id: 8,
    free: false,
    bg: '#8F6A4A',
    ring: '#6E4E34',
    engine: 'jungle-pattern',
    emoji: '🧭',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#8F6A4A"/><circle cx="50" cy="56" r="18" fill="#F4A261" stroke="#5C3A21" stroke-width="3"/><ellipse cx="50" cy="37" rx="26" ry="7" fill="#A67C52" stroke="#5C3A21" stroke-width="3"/><path d="M37 35 C37 22 63 22 63 35 Z" fill="#C69C6D" stroke="#5C3A21" stroke-width="3"/><circle cx="44" cy="54" r="2.8" fill="#2B1B0E"/><circle cx="56" cy="54" r="2.8" fill="#2B1B0E"/><path d="M46 62 Q50 65 54 62" stroke="#2B1B0E" stroke-width="2.5" fill="none"/></svg>`,
    titles: {
      en: 'Jungle Patterns', sk: 'Džungľové vzory', hu: 'Dzsungel minták',
      de: 'Dschungel-Muster', es: 'Patrones en la selva', it: 'Sequenze nella giungla', ar: 'أنماط الغابة'
    },
    skills: {
      en: 'Patterns', sk: 'Vzory', hu: 'Minták', de: 'Muster', es: 'Patrones', it: 'Sequenze', ar: 'الأنماط'
    }
  },
  {
    id: 9,
    free: false,
    bg: '#1E708F',
    ring: '#145169',
    engine: 'submarine-size',
    emoji: '🤿',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#1E708F"/><ellipse cx="52" cy="56" rx="26" ry="15" fill="#F4A261" stroke="#7A4419" stroke-width="3"/><rect x="44" y="34" width="14" height="10" rx="3" fill="#F4A261" stroke="#7A4419" stroke-width="3"/><circle cx="52" cy="56" r="8" fill="#90E0EF" stroke="#7A4419" stroke-width="3"/><rect x="20" y="51" width="6" height="10" rx="2" fill="#E76F51"/><circle cx="28" cy="30" r="4" fill="#90E0EF" opacity="0.7"/><circle cx="72" cy="28" r="3" fill="#90E0EF" opacity="0.7"/></svg>`,
    titles: {
      en: 'Submarine Size Sort', sk: 'Ponorka a veľkosti', hu: 'Tengeralattjáró méretek',
      de: 'U-Boot Größen', es: 'Submarino de tamaños', it: 'Sottomarino misure', ar: 'غواصة الأحجام'
    },
    skills: {
      en: 'Big & Small', sk: 'Veľké a malé', hu: 'Kicsi és nagy', de: 'Groß & Klein', es: 'Grande y pequeño', it: 'Grande e piccolo', ar: 'كبير وصغير'
    }
  },
  {
    id: 10,
    free: false,
    bg: '#997A2E',
    ring: '#755C1D',
    engine: 'cupcake-memory',
    emoji: '🧁',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#997A2E"/><polygon points="32,54 68,54 62,78 38,78" fill="#C084FC" stroke="#5B21B6" stroke-width="3"/><path d="M28 54 C28 36 72 36 72 54 Z" fill="#FF8EC7" stroke="#9D174D" stroke-width="3"/><circle cx="50" cy="33" r="6" fill="#EF4444" stroke="#991B1B" stroke-width="2.5"/><rect x="58" y="25" width="6" height="18" rx="2" transform="rotate(20 61 34)" fill="#78350F"/></svg>`,
    titles: {
      en: 'Cupcake Match', sk: 'Koláčikové pexeso', hu: 'Süti memória',
      de: 'Cupcake-Memory', es: 'Memoria de pastelitos', it: 'Memory dei dolcetti', ar: 'مطابقة الكعك'
    },
    skills: {
      en: 'Memory', sk: 'Pamäť', hu: 'Memória', de: 'Gedächtnis', es: 'Memoria', it: 'Memoria', ar: 'الذاكرة'
    }
  },
  {
    id: 11,
    free: false,
    bg: '#2A5C99',
    ring: '#1B406E',
    engine: 'opposites-match',
    emoji: '⏳',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#2A5C99"/><path d="M34 26 H66 L52 50 L66 74 H34 L48 50 Z" fill="#BAE6FD" stroke="#0C4A6E" stroke-width="3" stroke-linejoin="round"/><polygon points="40,68 60,68 50,55" fill="#FBBF24"/><rect x="30" y="22" width="40" height="6" rx="3" fill="#FBBF24"/><rect x="30" y="72" width="40" height="6" rx="3" fill="#FBBF24"/></svg>`,
    titles: {
      en: 'Opposites Hourglass', sk: 'Protiklady', hu: 'Ellentétek',
      de: 'Gegensätze', es: 'Opuestos', it: 'Opposti', ar: 'الأضداد'
    },
    skills: {
      en: 'Opposites', sk: 'Protiklady', hu: 'Ellentétek', de: 'Gegensätze', es: 'Opuestos', it: 'Opposti', ar: 'الأضداد'
    }
  },
  {
    id: 12,
    free: false,
    bg: '#8C6D46',
    ring: '#694F30',
    engine: 'puppy-path',
    emoji: '🐶',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#8C6D46"/><circle cx="50" cy="54" r="22" fill="#A67C52" stroke="#4A2C11" stroke-width="3"/><ellipse cx="28" cy="50" rx="8" ry="15" fill="#5C3A21"/><ellipse cx="72" cy="50" rx="8" ry="15" fill="#5C3A21"/><circle cx="43" cy="50" r="3" fill="#2B1B0E"/><circle cx="57" cy="50" r="3" fill="#2B1B0E"/><ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#2B1B0E"/><rect x="36" y="72" width="28" height="6" rx="3" fill="#EC4899"/></svg>`,
    titles: {
      en: 'Puppy Paw Path', sk: 'Šteniatkova cestička', hu: 'Kutyus ösvény',
      de: 'Welpen-Pfad', es: 'Camino del cachorro', it: 'Sentiero del cucciolo', ar: 'مسار الجرو'
    },
    skills: {
      en: '1 to 5 Order', sk: 'Poradie 1–5', hu: '1–5 sorrend', de: 'Reihenfolge 1–5', es: 'Orden 1–5', it: 'Ordine 1–5', ar: 'الترتيب ١–٥'
    }
  },
  {
    id: 13,
    free: false,
    bg: '#4A7C9B',
    ring: '#335B75',
    engine: 'ice-cream-stack',
    emoji: '🍦',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#4A7C9B"/><polygon points="36,54 64,54 50,84" fill="#F59E0B" stroke="#92400E" stroke-width="3"/><circle cx="50" cy="48" r="14" fill="#FDE68A" stroke="#92400E" stroke-width="2.5"/><circle cx="50" cy="34" r="12" fill="#F472B6" stroke="#9D174D" stroke-width="2.5"/><circle cx="50" cy="22" r="4" fill="#EF4444"/></svg>`,
    titles: {
      en: 'Ice Cream Stack', sk: 'Zmrzlinová veža', hu: 'Fagyi torony',
      de: 'Eis-Turm', es: 'Torre de helado', it: 'Torre di gelato', ar: 'برج الآيس كريم'
    },
    skills: {
      en: 'Color Order', sk: 'Poradie farieb', hu: 'Színsorrend', de: 'Farbfolge', es: 'Orden de colores', it: 'Ordine colori', ar: 'ترتيب الألوان'
    }
  },
  {
    id: 14,
    free: false,
    bg: '#7A5C38',
    ring: '#594124',
    engine: 'egg-hatch',
    emoji: '🐣',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#7A5C38"/><path d="M32 54 C32 32 68 32 68 54 C68 72 32 72 32 54 Z" fill="#FBBF24" stroke="#92400E" stroke-width="3"/><path d="M30 56 L38 62 L46 54 L54 62 L62 54 L70 58 C70 75 30 75 30 56 Z" fill="#E5E7EB" stroke="#4B5563" stroke-width="3"/><circle cx="44" cy="46" r="2.8" fill="#1F2937"/><circle cx="56" cy="46" r="2.8" fill="#1F2937"/><polygon points="47,50 53,50 50,54" fill="#EF4444"/></svg>`,
    titles: {
      en: 'Hatching Dino Egg', sk: 'Liahnutie vajíčka', hu: 'Tojás keltetés',
      de: 'Schlüpf-Ei', es: 'Huevo sorpresa', it: 'Uovo sorpresa', ar: 'فقس البيضة'
    },
    skills: {
      en: 'Count & Tap', sk: 'Ťukaj a počítaj', hu: 'Számolj és koppints', de: 'Zählen & Tippen', es: 'Cuenta y toca', it: 'Conta e tocca', ar: 'عد واضغط'
    }
  },
  {
    id: 15,
    free: false,
    bg: '#4A8268',
    ring: '#335E4A',
    engine: 'bunny-vet',
    emoji: '🩺',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#4A8268"/><ellipse cx="40" cy="30" rx="6" ry="14" fill="#A67C52" stroke="#4A2C11" stroke-width="2.5"/><ellipse cx="60" cy="30" rx="6" ry="14" fill="#A67C52" stroke="#4A2C11" stroke-width="2.5"/><circle cx="50" cy="56" r="20" fill="#A67C52" stroke="#4A2C11" stroke-width="3"/><rect x="42" y="25" width="16" height="10" rx="2" fill="#FFF" stroke="#4A2C11" stroke-width="2"/><path d="M50 27 V33 M47 30 H53" stroke="#10B981" stroke-width="2.5"/><circle cx="44" cy="54" r="2.8" fill="#1F2937"/><circle cx="56" cy="54" r="2.8" fill="#1F2937"/></svg>`,
    titles: {
      en: 'Bunny Vet Clinic', sk: 'Zajačik veterinár', hu: 'Nyuszi doktor',
      de: 'Hasen-Tierarzt', es: 'Conejito doctor', it: 'Coniglietto dottore', ar: 'عيادة الأرنب'
    },
    skills: {
      en: 'Care & Tools', sk: 'Starostlivosť', hu: 'Gondoskodás', de: 'Fürsorge', es: 'Cuidados', it: 'Cura', ar: 'الرعاية'
    }
  },

  // === PAGE 2: PAID GAMES (16-30) ===
  {
    id: 16,
    free: false,
    bg: '#F59E0B',
    ring: '#D97706',
    engine: 'piano-meadow',
    emoji: '🎹',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F59E0B"/><rect x="22" y="36" width="12" height="36" rx="4" fill="#EF4444" stroke="#7F1D1D" stroke-width="2.5"/><rect x="37" y="32" width="12" height="40" rx="4" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2.5"/><rect x="52" y="36" width="12" height="36" rx="4" fill="#10B981" stroke="#064E3B" stroke-width="2.5"/><rect x="67" y="40" width="12" height="32" rx="4" fill="#A855F7" stroke="#581C87" stroke-width="2.5"/></svg>`,
    titles: {
      en: 'Meadow Xylophone', sk: 'Lúčny xylofón', hu: 'Réti xilofon',
      de: 'Wiesen-Xylophon', es: 'Xilófono del prado', it: 'Xilofono del prato', ar: 'إكسيليفون المرج'
    },
    skills: {
      en: 'Music & Ear', sk: 'Hudba', hu: 'Zene', de: 'Musik', es: 'Música', it: 'Musica', ar: 'الموسيقى'
    }
  },
  {
    id: 17,
    free: false,
    bg: '#38BDF8',
    ring: '#0284C7',
    engine: 'weather-bear',
    emoji: '🧸',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#38BDF8"/><circle cx="34" cy="36" r="10" fill="#B45309"/><circle cx="66" cy="36" r="10" fill="#B45309"/><circle cx="50" cy="52" r="22" fill="#D97706" stroke="#78350F" stroke-width="3"/><circle cx="43" cy="48" r="3" fill="#1F2937"/><circle cx="57" cy="48" r="3" fill="#1F2937"/><ellipse cx="50" cy="56" rx="7" ry="5" fill="#FDE68A"/></svg>`,
    titles: {
      en: 'Weather Dress-Up', sk: 'Počasie a oblečenie', hu: 'Időjárás öltöztető',
      de: 'Wetter-Bär', es: 'Oso del clima', it: 'Orsetto meteo', ar: 'ملابس الطقس'
    },
    skills: {
      en: 'Weather', sk: 'Počasie', hu: 'Időjárás', de: 'Wetter', es: 'Clima', it: 'Meteo', ar: 'الطقس'
    }
  },
  {
    id: 18,
    free: false,
    bg: '#F97316',
    ring: '#C2410C',
    engine: 'shadow-safari',
    emoji: '🦁',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F97316"/><circle cx="50" cy="52" r="26" fill="#B45309"/><circle cx="50" cy="52" r="18" fill="#FCD34D"/><circle cx="44" cy="49" r="2.8" fill="#1F2937"/><circle cx="56" cy="49" r="2.8" fill="#1F2937"/><polygon points="47,54 53,54 50,58" fill="#78350F"/></svg>`,
    titles: {
      en: 'Shadow Safari', sk: 'Safari tiene', hu: 'Árnyék szafari',
      de: 'Schatten-Safari', es: 'Safari de sombras', it: 'Safari delle ombre', ar: 'سفاري الظلال'
    },
    skills: {
      en: 'Shadows', sk: 'Tiene', hu: 'Árnyékok', de: 'Schatten', es: 'Sombras', it: 'Ombre', ar: 'الظلال'
    }
  },
  {
    id: 19,
    free: false,
    bg: '#84CC16',
    ring: '#4D7C0F',
    engine: 'harvest-sort',
    emoji: '🥕',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#84CC16"/><circle cx="38" cy="56" r="15" fill="#EF4444" stroke="#7F1D1D" stroke-width="2.5"/><path d="M38 41 Q44 33 50 38" stroke="#15803D" stroke-width="4" fill="none"/><polygon points="56,36 74,50 52,74" fill="#F97316" stroke="#9A3412" stroke-width="2.5"/></svg>`,
    titles: {
      en: 'Farm Harvest Basket', sk: 'Farma a úroda', hu: 'Tanyasi szüret',
      de: 'Bauernhof-Ernte', es: 'Cosecha de granja', it: 'Raccolto in fattoria', ar: 'حصاد المزرعة'
    },
    skills: {
      en: 'Fruits & Veggies', sk: 'Ovocie a zelenina', hu: 'Gyümölcs & Zöldség', de: 'Obst & Gemüse', es: 'Frutas y verduras', it: 'Frutta e verdura', ar: 'فواكه وخضار'
    }
  },
  {
    id: 20,
    free: false,
    bg: '#312E81',
    ring: '#1E1B4B',
    engine: 'firefly-count',
    emoji: '✨',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#312E81"/><rect x="34" y="34" width="32" height="42" rx="8" fill="rgba(255,255,255,0.2)" stroke="#A5B4FC" stroke-width="3"/><rect x="38" y="28" width="24" height="7" rx="3" fill="#CBD5E1"/><circle cx="46" cy="50" r="5" fill="#FDE047"/><circle cx="56" cy="60" r="4" fill="#FDE047"/><circle cx="44" cy="64" r="3.5" fill="#FDE047"/></svg>`,
    titles: {
      en: 'Firefly Night Jar', sk: 'Svätojánske mušky', hu: 'Szentjánosbogár',
      de: 'Glühwürmchen-Glas', es: 'Luciérnagas', it: 'Lucciole nella notte', ar: 'عد اليراعات'
    },
    skills: {
      en: 'Counting', sk: 'Počítanie', hu: 'Számolás', de: 'Zählen', es: 'Contar', it: 'Contare', ar: 'العد'
    }
  },
  {
    id: 21,
    free: false,
    bg: '#475569',
    ring: '#334155',
    engine: 'traffic-light',
    emoji: '🚦',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#475569"/><rect x="36" y="20" width="28" height="60" rx="8" fill="#1E293B" stroke="#0F172A" stroke-width="3"/><circle cx="50" cy="34" r="7" fill="#EF4444"/><circle cx="50" cy="50" r="7" fill="#FACC15"/><circle cx="50" cy="66" r="7" fill="#22C55E"/></svg>`,
    titles: {
      en: 'Traffic Light Bus', sk: 'Semafor a autobus', hu: 'Közlekedési lámpa',
      de: 'Ampel-Spiel', es: 'Semáforo seguro', it: 'Semaforo sicuro', ar: 'إشارة المرور'
    },
    skills: {
      en: 'Safety', sk: 'Bezpečnosť', hu: 'Biztonság', de: 'Sicherheit', es: 'Seguridad', it: 'Sicurezza', ar: 'السلامة'
    }
  },
  {
    id: 22,
    free: false,
    bg: '#EC4899',
    ring: '#BE185D',
    engine: 'emotion-monsters',
    emoji: '😊',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#EC4899"/><circle cx="50" cy="52" r="24" fill="#FDE047" stroke="#A16207" stroke-width="3"/><circle cx="42" cy="46" r="3.5" fill="#1F2937"/><circle cx="58" cy="46" r="3.5" fill="#1F2937"/><path d="M40 58 Q50 68 60 58" stroke="#1F2937" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`,
    titles: {
      en: 'Emotion Monsters', sk: 'Príšerky a pocity', hu: 'Érzelem szörnyek',
      de: 'Gefühls-Monster', es: 'Monstruos de emociones', it: 'Mostri delle emozioni', ar: 'وحوش المشاعر'
    },
    skills: {
      en: 'Emotions', sk: 'Emócie', hu: 'Érzelmek', de: 'Gefühle', es: 'Emociones', it: 'Emozioni', ar: 'المشاعر'
    }
  },
  {
    id: 23,
    free: false,
    bg: '#0EA5E9',
    ring: '#0369A1',
    engine: 'bubble-numbers',
    emoji: '🔟',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#0EA5E9"/><circle cx="38" cy="46" r="16" fill="rgba(255,255,255,0.3)" stroke="#FFF" stroke-width="3"/><text x="38" y="53" text-anchor="middle" font-size="20" font-weight="900" fill="#FFF">1</text><circle cx="64" cy="58" r="18" fill="rgba(255,255,255,0.35)" stroke="#FFF" stroke-width="3"/><text x="64" y="65" text-anchor="middle" font-size="22" font-weight="900" fill="#FFF">2</text></svg>`,
    titles: {
      en: 'Number Bubbles', sk: 'Číselné bubliny', hu: 'Számbuborékok',
      de: 'Zahlen-Blasen', es: 'Burbujas numéricas', it: 'Bolle dei numeri', ar: 'فقاعات الأرقام'
    },
    skills: {
      en: 'Numbers 1–9', sk: 'Čísla 1–9', hu: 'Számok 1–9', de: 'Zahlen 1–9', es: 'Números 1–9', it: 'Numeri 1–9', ar: 'الأرقام ١–٩'
    }
  },
  {
    id: 24,
    free: false,
    bg: '#22C55E',
    ring: '#15803D',
    engine: 'bug-habitat',
    emoji: '🐝',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#22C55E"/><ellipse cx="42" cy="38" rx="8" ry="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/><ellipse cx="58" cy="38" rx="8" ry="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/><ellipse cx="50" cy="56" rx="18" ry="14" fill="#FACC15" stroke="#1F2937" stroke-width="3"/><path d="M44 43 V69 M54 43 V69" stroke="#1F2937" stroke-width="4"/></svg>`,
    titles: {
      en: 'Garden Bug Homes', sk: 'Domčeky pre chrobáčiky', hu: 'Bogár otthonok',
      de: 'Käfer-Zuhause', es: 'Casas de insectos', it: 'Case degli insetti', ar: 'بيوت الحشرات'
    },
    skills: {
      en: 'Habitats', sk: 'Príroda', hu: 'Természet', de: 'Natur', es: 'Naturaleza', it: 'Natura', ar: 'الطبيعة'
    }
  },
  {
    id: 25,
    free: false,
    bg: '#A855F7',
    ring: '#7E22CE',
    engine: 'color-mix',
    emoji: '🎨',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#A855F7"/><circle cx="38" cy="48" r="14" fill="#EF4444" opacity="0.9"/><circle cx="62" cy="48" r="14" fill="#FACC15" opacity="0.9"/><circle cx="50" cy="60" r="12" fill="#F97316" stroke="#FFF" stroke-width="2.5"/></svg>`,
    titles: {
      en: 'Color Mixing Lab', sk: 'Miešanie farieb', hu: 'Színkeverő labor',
      de: 'Farben-Labor', es: 'Mezcla de colores', it: 'Laboratorio colori', ar: 'مختبر الألوان'
    },
    skills: {
      en: 'Color Mixing', sk: 'Miešanie farieb', hu: 'Színkeverés', de: 'Farbmischung', es: 'Mezclar colores', it: 'Mescolare colori', ar: 'مزج الألوان'
    }
  },
  {
    id: 26,
    free: false,
    bg: '#1E293B',
    ring: '#0F172A',
    engine: 'star-connect',
    emoji: '🌟',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#1E293B"/><path d="M28 62 L44 36 L68 44 L58 68 Z" stroke="#60A5FA" stroke-width="3" stroke-dasharray="4 4" fill="none"/><circle cx="28" cy="62" r="5" fill="#FDE047"/><circle cx="44" cy="36" r="5" fill="#FDE047"/><circle cx="68" cy="44" r="5" fill="#FDE047"/><circle cx="58" cy="68" r="5" fill="#FDE047"/></svg>`,
    titles: {
      en: 'Star Constellations', sk: 'Hviezdne súhvezdia', hu: 'Csillagképek',
      de: 'Sternbilder', es: 'Constelaciones', it: 'Costellazioni', ar: 'النجوم المتصلة'
    },
    skills: {
      en: 'Connect 1–5', sk: 'Spájaj 1–5', hu: 'Kösd össze 1–5', de: 'Verbinde 1–5', es: 'Une 1–5', it: 'Unisci 1–5', ar: 'وصّل ١–٥'
    }
  },
  {
    id: 27,
    free: false,
    bg: '#EF4444',
    ring: '#B91C1C',
    engine: 'train-letters',
    emoji: '🚂',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#EF4444"/><rect x="24" y="40" width="52" height="26" rx="6" fill="#3B82F6" stroke="#1E3A8A" stroke-width="3"/><rect x="52" y="28" width="22" height="14" rx="3" fill="#FACC15" stroke="#92400E" stroke-width="2.5"/><circle cx="34" cy="68" r="7" fill="#1F2937"/><circle cx="64" cy="68" r="7" fill="#1F2937"/></svg>`,
    titles: {
      en: 'Alphabet Train', sk: 'Abecedný vláčik', hu: 'Betű vonat',
      de: 'Buchstaben-Zug', es: 'Tren del abecedario', it: 'Treno dell’alfabeto', ar: 'قطار الحروف'
    },
    skills: {
      en: 'Letter Order', sk: 'Poradie písmen', hu: 'Betűrend', de: 'Buchstabenfolge', es: 'Orden de letras', it: 'Ordine lettere', ar: 'ترتيب الحروف'
    }
  },
  {
    id: 28,
    free: false,
    bg: '#14B8A6',
    ring: '#0F766E',
    engine: 'recycle-sort',
    emoji: '♻️',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#14B8A6"/><rect x="32" y="34" width="36" height="42" rx="6" fill="#22C55E" stroke="#14532D" stroke-width="3"/><rect x="28" y="28" width="44" height="8" rx="4" fill="#15803D"/><text x="50" y="62" text-anchor="middle" font-size="22" fill="#FFF">♻️</text></svg>`,
    titles: {
      en: 'Recycling Heroes', sk: 'Eko triedenie', hu: 'Újrahasznosító hős',
      de: 'Recycling-Helden', es: 'Héroes del reciclaje', it: 'Eroi del riciclo', ar: 'أبطال التدوير'
    },
    skills: {
      en: 'Eco Sorting', sk: 'Ekologia', hu: 'Környezet', de: 'Umwelt', es: 'Ecología', it: 'Ecologia', ar: 'البيئة'
    }
  },
  {
    id: 29,
    free: false,
    bg: '#F43F5E',
    ring: '#BE123C',
    engine: 'butterfly-mirror',
    emoji: '🦋',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F43F5E"/><ellipse cx="34" cy="44" rx="14" ry="18" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/><ellipse cx="66" cy="44" rx="14" ry="18" fill="#FDE047" stroke="#92400E" stroke-width="2.5"/><rect x="47" y="32" width="6" height="36" rx="3" fill="#1F2937"/></svg>`,
    titles: {
      en: 'Mirror Butterfly', sk: 'Zrkadlový motýľ', hu: 'Tükör pillangó',
      de: 'Spiegel-Schmetterling', es: 'Mariposa espejo', it: 'Farfalla specchio', ar: 'فراشة التناظر'
    },
    skills: {
      en: 'Symmetry', sk: 'Symetria', hu: 'Szimmetria', de: 'Symmetrie', es: 'Simetría', it: 'Simmetria', ar: 'التناظر'
    }
  },
  {
    id: 30,
    free: false,
    bg: '#6366F1',
    ring: '#4338CA',
    engine: 'bedtime-owl',
    emoji: '🦉',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#6366F1"/><path d="M56 24 A18 18 0 1 0 74 44 A14 14 0 1 1 56 24 Z" fill="#FDE047"/><circle cx="46" cy="58" r="18" fill="#8B5CF6" stroke="#312E81" stroke-width="3"/><circle cx="40" cy="55" r="5" fill="#FFF"/><circle cx="52" cy="55" r="5" fill="#FFF"/><circle cx="40" cy="55" r="2.2" fill="#1E1B4B"/><circle cx="52" cy="55" r="2.2" fill="#1E1B4B"/></svg>`,
    titles: {
      en: 'Sleepy Owl Bedtime', sk: 'Ospalá sovička', hu: 'Álmos bagoly',
      de: 'Schlaf-Eule', es: 'Búho dormilón', it: 'Gufetto assonnato', ar: 'البومة النعسانة'
    },
    skills: {
      en: 'Bedtime Routine', sk: 'Večerný rituál', hu: 'Esti rutin', de: 'Schlafenszeit', es: 'Rutina de noche', it: 'Nanna', ar: 'روتين النوم'
    }
  }
];

export const GAMES = [
  ...BASE_GAMES.map((g) => {
    const meta = GAME_META[g.id] || {};
    return {
      ...g,
      category: meta.category || 'logic',
      ageBand: meta.ageBand,
      minLevel: meta.minLevel || 1,
      beyondId: meta.beyondId || 'beyond_colors',
      titles: {
        ...g.titles,
        'en-US': g.titles.en,
        'en-GB': g.titles.en,
        'sk-SK': g.titles.sk,
        'de-DE': g.titles.de,
        'hu-HU': g.titles.hu,
        'fr-FR': meta['fr-FR']?.[0] || g.titles.en,
        'cs-CZ': meta['cs-CZ']?.[0] || g.titles.sk
      },
      skills: {
        ...g.skills,
        'en-US': g.skills.en,
        'en-GB': g.skills.en,
        'sk-SK': g.skills.sk,
        'de-DE': g.skills.de,
        'hu-HU': g.skills.hu,
        'fr-FR': meta['fr-FR']?.[1] || g.skills.en,
        'cs-CZ': meta['cs-CZ']?.[1] || g.skills.sk
      }
    };
  }),
  ...SIGNATURE_GAMES
];

export const AGE_BAND_LABELS = Object.freeze({
  1: '3–4',
  2: '4–5',
  3: '5–6'
});

export function getGamesForAgeBand(ageBand) {
  const band = Math.min(3, Math.max(1, Number(ageBand) || 1));
  return GAMES.filter((game) => game.ageBand === band);
}
