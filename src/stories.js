import { LANGUAGES, normalizeLang } from './i18n.js';

const LEGACY_STORY_LOCALES = new Set(['en', 'en-us', 'en-gb', 'fr', 'fr-fr', 'sk', 'sk-sk', 'cs', 'cs-cz', 'de', 'de-de', 'hu', 'hu-hu', 'ar', 'ar-sa']);

function resolveStoryLocale(lang) {
  if (typeof lang !== 'string' || !lang.trim()) return null;
  const raw = lang.trim().toLowerCase();
  const registered = LANGUAGES.some((locale) => locale.code.toLowerCase() === raw);
  if (!registered && !LEGACY_STORY_LOCALES.has(raw)) return null;
  return normalizeLang(lang);
}

export const STORIES = [
  {
    id: 'story_little_seed',
    ageLevel: 1,
    icon: '🌱',
    bg: '#DCFCE7',
    pages: [
      {
        emoji: '🌰',
        text: {
          'en-US': 'A tiny seed sleeps warmly under the soft brown soil.',
          'en-GB': 'A tiny seed sleeps warmly under the soft brown soil.',
          'fr-FR': 'Une toute petite graine dort bien au chaud sous la terre brune.',
          'sk-SK': 'Malé semienko teplučko spinká pod mäkkou hnedou hlinou.',
          'cs-CZ': 'Malé semínko teplounce spinká pod měkkou hnědou hlínou.',
          'de-DE': 'Ein winziger Samen schläft warm unter der weichen braunen Erde.',
          'hu-HU': 'Egy apró magocska melegen alszik a puha barna föld alatt.',
          ar: 'تنام بذرة صغيرة بدفء تحت التربة البنية الناعمة.'
        }
      },
      {
        emoji: '🌧️☀️',
        text: {
          'en-US': 'Gentle rain gives it a drink, and the warm sun wakes it up.',
          'en-GB': 'Gentle rain gives it a drink, and the warm sun wakes it up.',
          'fr-FR': 'Une douce pluie lui donne à boire, et le soleil chaud la réveille.',
          'sk-SK': 'Jemný dáždik mu dá napiť a teplé slniečko ho zobudí.',
          'cs-CZ': 'Jemný deštík mu dá napít a teplé sluníčko ho probudí.',
          'de-DE': 'Sanfter Regen gibt ihm zu trinken, und die warme Sonne weckt es auf.',
          'hu-HU': 'Szelíd eső megitatja, a meleg napocska pedig felébreszti.',
          ar: 'يسقيها المطر اللطيف، وتوقظها الشمس الدافئة.'
        }
      },
      {
        emoji: '🌻',
        text: {
          'en-US': 'Soon a green sprout stretches up and blooms into a bright flower!',
          'en-GB': 'Soon a green sprout stretches up and blooms into a bright flower!',
          'fr-FR': 'Bientôt une pousse verte s’étire et fleurit en une belle fleur !',
          'sk-SK': 'Čoskoro sa zelený klíček natiahne a rozkvitne na krásny kvet!',
          'cs-CZ': 'Brzy se zelený klíček natáhne a rozkvete v krásnou květinu!',
          'de-DE': 'Bald streckt sich ein grüner Spross empor und wird zu einer bunten Blume!',
          'hu-HU': 'Hamarosan zöld hajtás bújik elő, és szép virággá nyílik!',
          ar: 'وسرعان ما ينمو برعم أخضر ويتفتح إلى زهرة مشرقة!'
        }
      }
    ],
    titles: {
      'en-US': 'The Little Seed’s Morning',
      'en-GB': 'The Little Seed’s Morning',
      'fr-FR': 'Le Matin de la Petite Graine',
      'sk-SK': 'Ráno malého semienka',
      'cs-CZ': 'Ráno malého semínka',
      'de-DE': 'Der Morgen des kleinen Samens',
      'hu-HU': 'A kis magocska reggele',
      ar: 'صباح البذرة الصغيرة'
    }
  },
  {
    id: 'story_kind_fox',
    ageLevel: 2,
    icon: '🦊',
    bg: '#FEF3C7',
    pages: [
      {
        emoji: '🦊🧺',
        text: {
          'en-US': 'Little Fox carried a basket of sweet red berries through the forest.',
          'en-GB': 'Little Fox carried a basket of sweet red berries through the woodland.',
          'fr-FR': 'Petit Renard portait un panier de baies rouges sucrées dans la forêt.',
          'sk-SK': 'Malá líška niesla lesom košík sladkých červených jahôd.',
          'cs-CZ': 'Malá liška nesla lesem košík sladkých červených jahod.',
          'de-DE': 'Der kleine Fuchs trug einen Korb voll süßer roter Beeren durch den Wald.',
          'hu-HU': 'Kis Róka egy kosár édes piros bogyót vitt az erdőn át.',
          ar: 'حمل الثعلب الصغير سلة من التوت الأحمر الحلو عبر الغابة.'
        }
      },
      {
        emoji: '🦔💧',
        text: {
          'en-US': 'Hedgehog looked sad because he had dropped his acorn.',
          'en-GB': 'Hedgehog looked sad because he had dropped his acorn.',
          'fr-FR': 'Hérisson semblait triste car il avait laissé tomber son gland.',
          'sk-SK': 'Ježko bol smutný, lebo mu spadol jeho žaluď.',
          'cs-CZ': 'Ježek vypadal smutně, protože mu upadl jeho žalud.',
          'de-DE': 'Der Igel sah traurig aus, weil ihm seine Eichel heruntergefallen war.',
          'hu-HU': 'Süni szomorú volt, mert elejtette a makkját.',
          ar: 'بدا القنفذ حزيناً لأن ثمرة البلوط سقطت منه.'
        }
      },
      {
        emoji: '🤝🍓',
        text: {
          'en-US': 'Fox helped find the acorn and shared two berries. Both friends smiled!',
          'en-GB': 'Fox helped find the acorn and shared two berries. Both friends smiled!',
          'fr-FR': 'Renard aida à retrouver le gland et partagea deux baies. Tous deux sourirent !',
          'sk-SK': 'Líška pomohla nájsť žaluď a podelila sa o dve jahody. Obaja sa usmiali!',
          'cs-CZ': 'Liška pomohla najít žalud a rozdělila se o dvě jahody. Oba se usmáli!',
          'de-DE': 'Der Fuchs half beim Suchen und teilte zwei Beeren. Beide Freunde lächelten!',
          'hu-HU': 'Róka segített megkeresni a makkot, és megosztott két bogyót. Mindketten mosolyogtak!',
          ar: 'ساعده الثعلب في إيجاد البلوطة وشاركه حبتين من التوت، فابتسم الصديقان!'
        }
      }
    ],
    titles: {
      'en-US': 'Little Fox Shares',
      'en-GB': 'Little Fox Shares',
      'fr-FR': 'Petit Renard Partage',
      'sk-SK': 'Malá líška sa delí',
      'cs-CZ': 'Malá liška se dělí',
      'de-DE': 'Der kleine Fuchs teilt',
      'hu-HU': 'Kis Róka osztozik',
      ar: 'الثعلب الصغير يشارك أصدقاءه'
    }
  }
];

export function getStoryTitle(story, lang) {
  const norm = resolveStoryLocale(lang);
  return norm ? story.titles?.[norm] || null : null;
}

export function getStoryPageText(page, lang) {
  const norm = resolveStoryLocale(lang);
  return norm ? page.text?.[norm] || null : null;
}


// A story is listed only when its title and every page are available in the requested locale.
export function isStoryAvailable(story, lang) {
  if (!story || !Array.isArray(story.pages) || story.pages.length === 0) return false;
  if (!getStoryTitle(story, lang)) return false;
  return story.pages.every((page) => Boolean(getStoryPageText(page, lang)));
}
