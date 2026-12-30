import { normalizeLang } from './i18n.js';

export const GAME_META = {
  1: { category: 'language', ageBand: 3, minLevel: 1, beyondId: 'beyond_letters', 'fr-FR': ['Bulles de lettres', 'Alphabet'], 'cs-CZ': ['Bublinková písmena', 'Abeceda'] },
  2: { category: 'sensorial', ageBand: 1, minLevel: 1, beyondId: 'beyond_colors', 'fr-FR': ['Méduse arc-en-ciel', 'Couleurs'], 'cs-CZ': ['Duhová medúza', 'Barvy'] },
  3: { category: 'practical', ageBand: 2, minLevel: 1, beyondId: 'beyond_sorting', 'fr-FR': ['Linge magique', 'Tri'], 'cs-CZ': ['Třídění prádla', 'Třídění'] },
  4: { category: 'sensorial', ageBand: 1, minLevel: 1, beyondId: 'beyond_shapes', 'fr-FR': ['Fusée des formes', 'Formes'], 'cs-CZ': ['Tvarová raketa', 'Tvary'] },
  5: { category: 'math', ageBand: 1, minLevel: 1, beyondId: 'beyond_numbers', 'fr-FR': ['Soupe aux nombres', 'Compter'], 'cs-CZ': ['Polévkové počítání', 'Počítání'] },
  6: { category: 'science', ageBand: 2, minLevel: 1, beyondId: 'beyond_nature', 'fr-FR': ['Fossiles de dino', 'Mémoire'], 'cs-CZ': ['Hledání fosilií', 'Paměť'] },
  7: { category: 'logic', ageBand: 3, minLevel: 1, beyondId: 'beyond_sorting', 'fr-FR': ['Chat de l’espace', 'Intrus'], 'cs-CZ': ['Vesmírná kočka', 'Co sem nepatří'] },
  8: { category: 'logic', ageBand: 2, minLevel: 2, beyondId: 'beyond_sorting', 'fr-FR': ['Motifs de la jungle', 'Motifs'], 'cs-CZ': ['Vzory v džungli', 'Vzory'] },
  9: { category: 'sensorial', ageBand: 1, minLevel: 1, beyondId: 'beyond_sorting', 'fr-FR': ['Sous-marin des tailles', 'Grand & Petit'], 'cs-CZ': ['Ponorka velikostí', 'Velké a malé'] },
  10: { category: 'logic', ageBand: 1, minLevel: 1, beyondId: 'beyond_numbers', 'fr-FR': ['Memory des gâteaux', 'Mémoire'], 'cs-CZ': ['Dortíkové pexeso', 'Paměť'] },
  11: { category: 'language', ageBand: 2, minLevel: 2, beyondId: 'beyond_emotions', 'fr-FR': ['Sablier des contraires', 'Contraires'], 'cs-CZ': ['Protiklady', 'Protiklady'] },
  12: { category: 'math', ageBand: 3, minLevel: 2, beyondId: 'beyond_numbers', 'fr-FR': ['Sentier du chiot', 'Ordre 1–5'], 'cs-CZ': ['Štěněcí cestička', 'Pořadí 1–5'] },
  13: { category: 'sensorial', ageBand: 2, minLevel: 1, beyondId: 'beyond_colors', 'fr-FR': ['Tour de glaces', 'Ordre des couleurs'], 'cs-CZ': ['Zmrzlinová věž', 'Pořadí barev'] },
  14: { category: 'math', ageBand: 1, minLevel: 1, beyondId: 'beyond_numbers', 'fr-FR': ['Œuf de dino', 'Compter'], 'cs-CZ': ['Vylíhnutí vajíčka', 'Počítání'] },
  15: { category: 'practical', ageBand: 2, minLevel: 2, beyondId: 'beyond_routine', 'fr-FR': ['Clinique du lapin', 'Soins'], 'cs-CZ': ['Zaječí veterina', 'Péče'] },
  16: { category: 'sensorial', ageBand: 1, minLevel: 1, beyondId: 'beyond_colors', 'fr-FR': ['Xylophone du pré', 'Musique'], 'cs-CZ': ['Luční xylofon', 'Hudba'] },
  17: { category: 'science', ageBand: 2, minLevel: 1, beyondId: 'beyond_nature', 'fr-FR': ['Ours de la météo', 'Météo'], 'cs-CZ': ['Počasí a oblečení', 'Počasí'] },
  18: { category: 'logic', ageBand: 2, minLevel: 2, beyondId: 'beyond_shapes', 'fr-FR': ['Safari des ombres', 'Ombres'], 'cs-CZ': ['Safari stínů', 'Stíny'] },
  19: { category: 'practical', ageBand: 2, minLevel: 1, beyondId: 'beyond_nature', 'fr-FR': ['Panier de récolte', 'Fruits & Légumes'], 'cs-CZ': ['Sklizeň na farmě', 'Ovoce a zelenina'] },
  20: { category: 'math', ageBand: 3, minLevel: 2, beyondId: 'beyond_numbers', 'fr-FR': ['Bocal à lucioles', 'Compter'], 'cs-CZ': ['Světlušky ve sklenici', 'Počítání'] },
  21: { category: 'practical', ageBand: 3, minLevel: 2, beyondId: 'beyond_routine', 'fr-FR': ['Feu de circulation', 'Sécurité'], 'cs-CZ': ['Semafor a autobus', 'Bezpečnost'] },
  22: { category: 'sel', ageBand: 1, minLevel: 1, beyondId: 'beyond_emotions', 'fr-FR': ['Monstres des émotions', 'Émotions'], 'cs-CZ': ['Příšerky a pocity', 'Emoce'] },
  23: { category: 'math', ageBand: 3, minLevel: 2, beyondId: 'beyond_numbers', 'fr-FR': ['Bulles de nombres', 'Nombres 1–9'], 'cs-CZ': ['Číselné bubliny', 'Čísla 1–9'] },
  24: { category: 'science', ageBand: 2, minLevel: 2, beyondId: 'beyond_nature', 'fr-FR': ['Maisons des insectes', 'Habitats'], 'cs-CZ': ['Domečky pro broučky', 'Příroda'] },
  25: { category: 'sensorial', ageBand: 2, minLevel: 2, beyondId: 'beyond_colors', 'fr-FR': ['Atelier des couleurs', 'Mélanger'], 'cs-CZ': ['Míchání barev', 'Míchání barev'] },
  26: { category: 'logic', ageBand: 3, minLevel: 3, beyondId: 'beyond_shapes', 'fr-FR': ['Constellations', 'Relier 1–5'], 'cs-CZ': ['Hvězdná souhvězdí', 'Spoj 1–5'] },
  27: { category: 'language', ageBand: 3, minLevel: 2, beyondId: 'beyond_letters', 'fr-FR': ['Train de l’alphabet', 'Ordre des lettres'], 'cs-CZ': ['Abecední vláček', 'Pořadí písmen'] },
  28: { category: 'practical', ageBand: 3, minLevel: 3, beyondId: 'beyond_sorting', 'fr-FR': ['Héros du recyclage', 'Écologie'], 'cs-CZ': ['Eko třídění', 'Ekologie'] },
  29: { category: 'logic', ageBand: 3, minLevel: 3, beyondId: 'beyond_shapes', 'fr-FR': ['Papillon miroir', 'Symétrie'], 'cs-CZ': ['Zrcadlový motýl', 'Symetrie'] },
  30: { category: 'practical', ageBand: 1, minLevel: 1, beyondId: 'beyond_routine', 'fr-FR': ['Routine du hibou', 'Coucher'], 'cs-CZ': ['Ospalá sovička', 'Večerní rituál'] }
};

export const SIGNATURE_GAMES = [
  {
    id: 31,
    free: true,
    signature: true,
    category: 'sensorial',
    ageBand: 2,
    minLevel: 1,
    beyondId: 'beyond_colors',
    bg: '#0EA5E9',
    ring: '#0369A1',
    engine: 'color-shape-detective',
    emoji: '🔍',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#0EA5E9"/><circle cx="42" cy="42" r="20" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="5"/><path d="M57 57 L76 76" stroke="#FACC15" stroke-width="9" stroke-linecap="round"/><polygon points="42,30 52,48 32,48" fill="#EF4444"/></svg>`,
    titles: {
      'en-US': 'Color & Shape Detective',
      'en-GB': 'Colour & Shape Detective',
      'fr-FR': 'Détective Couleurs & Formes',
      'sk-SK': 'Detektív farieb a tvarov',
      'cs-CZ': 'Detektiv barev a tvarů',
      'de-DE': 'Farb- & Formen-Detektiv',
      'hu-HU': 'Szín és forma nyomozó',
      ar: 'محقق الألوان والأشكال'
    },
    skills: {
      'en-US': 'Colors & Patterns',
      'en-GB': 'Colours & Patterns',
      'fr-FR': 'Couleurs & Motifs',
      'sk-SK': 'Farby a tvary',
      'cs-CZ': 'Barvy a tvary',
      'de-DE': 'Farben & Muster',
      'hu-HU': 'Színek és minták',
      ar: 'الألوان والأنماط'
    }
  },
  {
    id: 32,
    free: true,
    signature: true,
    category: 'math',
    ageBand: 3,
    minLevel: 1,
    beyondId: 'beyond_numbers',
    bg: '#22C55E',
    ring: '#15803D',
    engine: 'little-number-garden',
    emoji: '🌱',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#22C55E"/><rect x="22" y="62" width="56" height="16" rx="8" fill="#8B5E34"/><path d="M50 62 V36" stroke="#DCFCE7" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="40" r="10" fill="#BBF7D0"/><circle cx="62" cy="40" r="10" fill="#BBF7D0"/><text x="50" y="30" text-anchor="middle" font-size="18" font-weight="900" fill="#FFF">123</text></svg>`,
    titles: {
      'en-US': 'Little Number Garden',
      'en-GB': 'Little Number Garden',
      'fr-FR': 'Petit Jardin des Nombres',
      'sk-SK': 'Číselná záhradka',
      'cs-CZ': 'Číselná zahrádka',
      'de-DE': 'Kleiner Zahlengarten',
      'hu-HU': 'Kis számoskert',
      ar: 'حديقة الأرقام الصغيرة'
    },
    skills: {
      'en-US': 'Counting & Math',
      'en-GB': 'Counting & Maths',
      'fr-FR': 'Compter & Calcul',
      'sk-SK': 'Počítanie a matematika',
      'cs-CZ': 'Počítání a matematika',
      'de-DE': 'Zählen & Rechnen',
      'hu-HU': 'Számolás és matek',
      ar: 'العد والجمع'
    }
  },
  {
    id: 33,
    free: false,
    signature: true,
    category: 'language',
    ageBand: 3,
    minLevel: 1,
    beyondId: 'beyond_letters',
    bg: '#8B5CF6',
    ring: '#6D28D9',
    engine: 'sound-detective',
    emoji: '🎧',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#8B5CF6"/><path d="M28 54 A22 22 0 0 1 72 54" stroke="#FFF" stroke-width="6" fill="none"/><rect x="22" y="50" width="12" height="22" rx="6" fill="#FDE047"/><rect x="66" y="50" width="12" height="22" rx="6" fill="#FDE047"/></svg>`,
    titles: {
      'en-US': 'Sound Detective',
      'en-GB': 'Sound Detective',
      'fr-FR': 'Détective des Sons',
      'sk-SK': 'Zvukový detektív',
      'cs-CZ': 'Zvukový detektiv',
      'de-DE': 'Laut-Detektiv',
      'hu-HU': 'Hangnyomozó',
      ar: 'محقق الأصوات'
    },
    skills: {
      'en-US': 'Phonics & Listening',
      'en-GB': 'Phonics & Listening',
      'fr-FR': 'Phonétique & Écoute',
      'sk-SK': 'Hlásky a počúvanie',
      'cs-CZ': 'Hlásky a poslech',
      'de-DE': 'Laute & Zuhören',
      'hu-HU': 'Hangok és hallás',
      ar: 'الصوتيات والاستماع'
    }
  },
  {
    id: 34,
    free: true,
    signature: true,
    category: 'practical',
    ageBand: 1,
    minLevel: 1,
    beyondId: 'beyond_routine',
    bg: '#F59E0B',
    ring: '#B45309',
    engine: 'my-daily-routine',
    emoji: '🪥',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F59E0B"/><circle cx="50" cy="50" r="24" fill="#FFFBEB" stroke="#92400E" stroke-width="4"/><path d="M50 36 V50 L60 56" stroke="#D97706" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,
    titles: {
      'en-US': 'My Daily Routine',
      'en-GB': 'My Daily Routine',
      'fr-FR': 'Ma Routine Quotidienne',
      'sk-SK': 'Môj denný režim',
      'cs-CZ': 'Můj denní režim',
      'de-DE': 'Mein Tagesablauf',
      'hu-HU': 'Napi rutinom',
      ar: 'روتيني اليومي'
    },
    skills: {
      'en-US': 'Independence',
      'en-GB': 'Independence',
      'fr-FR': 'Autonomie',
      'sk-SK': 'Samostatnosť',
      'cs-CZ': 'Samostatnost',
      'de-DE': 'Selbstständigkeit',
      'hu-HU': 'Önállóság',
      ar: 'الاعتماد على النفس'
    }
  },
  {
    id: 35,
    free: false,
    signature: true,
    category: 'sel',
    ageBand: 2,
    minLevel: 1,
    beyondId: 'beyond_emotions',
    bg: '#EC4899',
    ring: '#BE185D',
    engine: 'feelings-garden',
    emoji: '💛',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#EC4899"/><path d="M50 74 C22 54 18 36 25 26 C32 16 44 18 50 28 C56 18 68 16 75 26 C82 36 78 54 50 74 Z" fill="#FDE047" stroke="#FFF" stroke-width="3"/></svg>`,
    titles: {
      'en-US': 'Feelings Garden',
      'en-GB': 'Feelings Garden',
      'fr-FR': 'Jardin des Émotions',
      'sk-SK': 'Záhrada pocitov',
      'cs-CZ': 'Zahrada pocitů',
      'de-DE': 'Gefühlsgarten',
      'hu-HU': 'Érzések kertje',
      ar: 'حديقة المشاعر'
    },
    skills: {
      'en-US': 'Emotions & Kindness',
      'en-GB': 'Emotions & Kindness',
      'fr-FR': 'Émotions & Bienveillance',
      'sk-SK': 'Emócie a láskavosť',
      'cs-CZ': 'Emoce a laskavost',
      'de-DE': 'Gefühle & Freundlichkeit',
      'hu-HU': 'Érzelmek és kedvesség',
      ar: 'المشاعر واللطف'
    }
  },
  {
    id: 36,
    free: false,
    signature: true,
    category: 'science',
    ageBand: 2,
    minLevel: 1,
    beyondId: 'beyond_nature',
    bg: '#10B981',
    ring: '#047857',
    engine: 'nature-explorer',
    emoji: '🌿',
    iconSvg: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#10B981"/><path d="M26 70 Q50 24 76 30 Q68 68 26 70 Z" fill="#D1FAE5" stroke="#065F46" stroke-width="3"/><path d="M26 70 Q48 52 68 36" stroke="#065F46" stroke-width="3" fill="none"/></svg>`,
    titles: {
      'en-US': 'Nature Explorer',
      'en-GB': 'Nature Explorer',
      'fr-FR': 'Explorateur de la Nature',
      'sk-SK': 'Prieskumník prírody',
      'cs-CZ': 'Průzkumník přírody',
      'de-DE': 'Natur-Entdecker',
      'hu-HU': 'Természetbúvár',
      ar: 'مستكشف الطبيعة'
    },
    skills: {
      'en-US': 'Nature & Seasons',
      'en-GB': 'Nature & Seasons',
      'fr-FR': 'Nature & Saisons',
      'sk-SK': 'Príroda a ročné obdobia',
      'cs-CZ': 'Příroda a roční období',
      'de-DE': 'Natur & Jahreszeiten',
      'hu-HU': 'Természet és évszakok',
      ar: 'الطبيعة والفصول'
    }
  }
];

export function resolveGameTitle(game, lang) {
  const norm = normalizeLang(lang);
  if (game.titles[norm]) return game.titles[norm];
  const short = norm.split('-')[0];
  if (game.titles[short]) return game.titles[short];
  return game.titles['en-US'] || game.titles.en || '';
}

export function resolveGameSkill(game, lang) {
  const norm = normalizeLang(lang);
  if (game.skills[norm]) return game.skills[norm];
  const short = norm.split('-')[0];
  if (game.skills[short]) return game.skills[short];
  return game.skills['en-US'] || game.skills.en || '';
}
