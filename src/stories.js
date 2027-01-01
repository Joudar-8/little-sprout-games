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
    },
    endMatter: {
        "learningObjective": {
          "en-US": "Notice how living things grow with care and time.",
          "en-GB": "Notice how living things grow with care and time.",
          "fr-FR": "Découvrir que les êtres vivants grandissent avec des soins et du temps.",
          "sk-SK": "Všimnúť si, že živé veci rastú vďaka starostlivosti a času.",
          "cs-CZ": "Všimnout si, že živé věci rostou díky péči a času.",
          "de-DE": "Entdecken, dass Lebewesen mit Pflege und Zeit wachsen.",
          "hu-HU": "Felfedezni, hogy az élőlények gondoskodással és idővel növekednek.",
          "ar": "ملاحظة أن الكائنات الحية تنمو بالرعاية والوقت."
        },
        "takeaway": {
          "en-US": "A little care and patience can help something wonderful grow.",
          "en-GB": "A little care and patience can help something wonderful grow.",
          "fr-FR": "Un peu de soin et de patience peuvent aider une belle chose à grandir.",
          "sk-SK": "Trocha starostlivosti a trpezlivosti pomáha niečomu krásnemu vyrásť.",
          "cs-CZ": "Trocha péče a trpělivosti pomáhá něčemu krásnému vyrůst.",
          "de-DE": "Mit etwas Fürsorge und Geduld kann etwas Wundervolles wachsen.",
          "hu-HU": "Egy kis gondoskodással és türelemmel valami csodálatos nőhet.",
          "ar": "يمكن للقليل من العناية والصبر أن يساعد شيئاً جميلاً على النمو."
        },
        "caregiverQuestion": {
          "en-US": "What do you think the little seed needed most?",
          "en-GB": "What do you think the little seed needed most?",
          "fr-FR": "De quoi la petite graine avait-elle le plus besoin, à ton avis ?",
          "sk-SK": "Čo podľa teba malé semienko najviac potrebovalo?",
          "cs-CZ": "Co podle tebe malé semínko nejvíc potřebovalo?",
          "de-DE": "Was brauchte das kleine Samenkorn deiner Meinung nach am meisten?",
          "hu-HU": "Szerinted mire volt a legnagyobb szüksége a kis magnak?",
          "ar": "ما الذي تعتقد أن البذرة الصغيرة كانت تحتاج إليه أكثر؟"
        }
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
    },
    endMatter: {
        "learningObjective": {
          "en-US": "Recognise a friend's feelings and practise helpful sharing.",
          "en-GB": "Recognise a friend's feelings and practise helpful sharing.",
          "fr-FR": "Reconnaître les émotions d’un ami et découvrir le plaisir du partage.",
          "sk-SK": "Rozpoznať pocity kamaráta a vyskúšať si láskavú pomoc a delenie sa.",
          "cs-CZ": "Rozpoznat pocity kamaráda a vyzkoušet si laskavou pomoc a dělení se.",
          "de-DE": "Die Gefühle eines Freundes erkennen und hilfsbereites Teilen üben.",
          "hu-HU": "Egy barát érzéseinek felismerése és a segítőkész osztozás gyakorlása.",
          "ar": "التعرف إلى مشاعر الصديق وممارسة المساعدة والمشاركة."
        },
        "takeaway": {
          "en-US": "A kind friend notices when someone needs help and shares what they can.",
          "en-GB": "A kind friend notices when someone needs help and shares what they can.",
          "fr-FR": "Un ami attentionné remarque quand quelqu’un a besoin d’aide et partage ce qu’il peut.",
          "sk-SK": "Dobrý kamarát si všimne, keď niekto potrebuje pomoc, a podelí sa o to, čo môže.",
          "cs-CZ": "Dobrý kamarád si všimne, když někdo potřebuje pomoc, a rozdělí se o to, co může.",
          "de-DE": "Ein freundlicher Mensch merkt, wenn jemand Hilfe braucht, und teilt, was er geben kann.",
          "hu-HU": "A kedves barát észreveszi, ha valakinek segítségre van szüksége, és megosztja, amije van.",
          "ar": "الصديق اللطيف يلاحظ من يحتاج إلى المساعدة ويشاركه ما يستطيع."
        },
        "caregiverQuestion": {
          "en-US": "How did Fox know that Hedgehog might need a little help?",
          "en-GB": "How did Fox know that Hedgehog might need a little help?",
          "fr-FR": "Comment Renard a-t-il compris que Hérisson avait peut-être besoin d’aide ?",
          "sk-SK": "Ako líška zistila, že ježko možno potrebuje pomoc?",
          "cs-CZ": "Jak liška poznala, že ježek možná potřebuje pomoc?",
          "de-DE": "Woran merkte der Fuchs, dass der Igel vielleicht Hilfe brauchte?",
          "hu-HU": "Honnan tudta Róka, hogy Süni talán segítségre szorul?",
          "ar": "كيف عرف الثعلب أن القنفذ ربما يحتاج إلى المساعدة؟"
        }
      }
  },
  {
    id: 'story_ls_s02_seed_found_spot',
    ageLevel: 1,
    icon: '🌱',
    bg: '#E8F4D8',
    pages: [
      {
        emoji: '🌻',
        image: '/assets/stories/LS-S02/1.jpg',
        imageAlt: {
          'en-US': 'A little seed stands in a sunny garden among a sunflower, a broad pumpkin leaf and a bean plant by the fence.',
          ar: 'بذرة صغيرة في حديقة مشمسة، تحيط بها زهرة دوّار الشمس وورقة يقطين عريضة ونبتة فاصولياء قرب السياج.'
        },
        text: {
          'en-US': 'In a sunny garden, a little seed had a small green shoot. “I would like a place to grow,” it whispered. But the garden looked busy. A tall sunflower stood in the sunshine. A wide pumpkin leaf spread across the soft soil. And a little bean plant was reaching up beside the fence. “Is there a spot for me?” asked the seed.',
          ar: 'في حديقة مشمسة، كانت هناك بذرة صغيرة لها برعم أخضر. همست البذرة: «أريد مكاناً أنمو فيه». لكن الحديقة بدت مزدحمة. كانت زهرة دوّار الشمس تقف تحت أشعة الشمس. وكانت ورقة يقطين كبيرة تمتد فوق التراب الناعم. وكانت نبتة فاصولياء صغيرة تتسلّق قرب السياج. سألت البذرة: «هل يوجد مكان لي؟»'
        }
      },
      {
        emoji: '🌱',
        image: '/assets/stories/LS-S02/2.jpg',
        imageAlt: {
          'en-US': 'The little seed looks small beside the established garden plants.',
          ar: 'تبدو البذرة الصغيرة ضئيلة بجانب النباتات التي تنمو في الحديقة.'
        },
        text: {
          'en-US': 'The sunflower turned its bright face. “I need sunshine,” it said. The pumpkin leaf rustled. “I need room for my big leaves.” The seed felt small. It did not want to push anyone.',
          ar: 'أدارت زهرة دوّار الشمس وجهها المشرق وقالت: «أنا أحتاج إلى الشمس». وتحركت ورقة اليقطين وقالت: «وأنا أحتاج إلى مساحة لأوراقي الكبيرة». شعرت البذرة بأنها صغيرة، ولم ترد أن تدفع أحداً.'
        }
      },
      {
        emoji: '🧑‍🌾',
        image: '/assets/stories/LS-S02/3.jpg',
        imageAlt: {
          'en-US': 'The kind gardener kneels beside the little seed and listens.',
          ar: 'تنحني البستانيّة اللطيفة قرب البذرة الصغيرة وتصغي إليها.'
        },
        text: {
          'en-US': 'A gardener came by with a little blue watering can. “What’s the matter, little seed?” she asked. “I want a place to grow,” said the seed.',
          ar: 'مرّت بستانيّة تحمل إبريق ماء أزرق صغيراً. سألتها: «ماذا بكِ يا بذرة صغيرة؟» قالت البذرة: «أريد مكاناً أنمو فيه».'
        }
      },
      {
        emoji: '🌻',
        image: '/assets/stories/LS-S02/4.jpg',
        imageAlt: {
          'en-US': 'The gardener looks around the sunflower, pumpkin leaf and bean plant to see what each one needs.',
          ar: 'تنظر البستانيّة إلى زهرة دوّار الشمس وورقة اليقطين ونبتة الفاصولياء لتعرف ما تحتاج إليه كل نبتة.'
        },
        text: {
          'en-US': 'The gardener looked around. “Let’s see what each plant needs.” The sunflower needed sunshine. The pumpkin needed room for its wide leaves. The bean plant was climbing beside the fence.',
          ar: 'نظرت البستانيّة حولها وقالت: «هيا نرى ماذا تحتاج كل نبتة». كانت زهرة دوّار الشمس تحتاج إلى الشمس. وكان اليقطين يحتاج إلى مساحة لأوراقه الكبيرة. أما الفاصولياء فكانت تتسلّق قرب السياج.'
        }
      },
      {
        emoji: '🪵',
        image: '/assets/stories/LS-S02/5.jpg',
        imageAlt: {
          'en-US': 'The gardener moves a small wooden stick beside the path and prepares a sunny patch of soil.',
          ar: 'تُبعد البستانيّة عوداً خشبياً صغيراً قرب الممر وتُظهر بقعة مشمسة من التراب.'
        },
        text: {
          'en-US': 'The gardener moved a little wooden stick and showed the seed a sunny spot beside the path.',
          ar: 'أبعدت البستانيّة عوداً خشبياً صغيراً، وأرت البذرة بقعة مشمسة قرب الممر.'
        }
      },
      {
        emoji: '☀️',
        image: '/assets/stories/LS-S02/6.jpg',
        imageAlt: {
          'en-US': 'The gardener gently shows the seed the sunny place and waits for its answer.',
          ar: 'تُري البستانيّة البذرة المكان المشمس بلطف وتنتظر إجابتها.'
        },
        text: {
          'en-US': '“Would this place be good for you?” she asked. The seed looked at the warm soil. “Yes, please!” it said.',
          ar: 'سألتها: «هل يناسبك هذا المكان؟» نظرت البذرة إلى التراب الدافئ وقالت: «نعم، من فضلك!»'
        }
      },
      {
        emoji: '💧',
        image: '/assets/stories/LS-S02/7.jpg',
        imageAlt: {
          'en-US': 'The little seed is in its new sunny patch as the gardener waters it gently.',
          ar: 'تستقر البذرة الصغيرة في بقعتها المشمسة الجديدة بينما تسقيها البستانيّة برفق.'
        },
        text: {
          'en-US': 'The gardener poured a little water. “Drip, drop! Drip, drop!” The seed lifted its little green shoot.',
          ar: 'سكبت البستانيّة قليلاً من الماء. «قطرة، قطرة! قطرة، قطرة!» ورفعت البذرة برعمها الأخضر الصغير.'
        }
      },
      {
        emoji: '🌱',
        image: '/assets/stories/LS-S02/8.jpg',
        imageAlt: {
          'en-US': 'The sunflower, pumpkin and bean plant keep their places while the little seed grows in its own sunny spot.',
          ar: 'تبقى زهرة دوّار الشمس واليقطين والفاصولياء في أماكنها، وتنمو البذرة الصغيرة في بقعتها المشمسة.'
        },
        text: {
          'en-US': 'The sunflower kept its sunny spot. The pumpkin stretched its leaves. The bean plant climbed beside the fence. And the little seed had a lovely place of its own. The garden was not bigger. It just had room for one more.',
          ar: 'بقيت زهرة دوّار الشمس في مكانها المشمس، ومدّ اليقطين أوراقه، وتسلّقت الفاصولياء قرب السياج. وأصبح للبذرة الصغيرة مكان جميل تنمو فيه. لم تصبح الحديقة أكبر، لكن بقي فيها مكان لبذرة صغيرة أخرى.'
        }
      }
    ],
    titles: {
      'en-US': 'The Little Seed That Found a Spot',
      ar: 'البذرة الصغيرة التي وجدت مكانها'
    },
    endMatter: {
      learningObjective: {
        'en-US': 'Notice that different plants need suitable space, light and care to grow.',
        ar: 'ملاحظة أن النباتات المختلفة تحتاج إلى مساحة مناسبة وضوء وعناية لكي تنمو.'
      },
      takeaway: {
        'en-US': 'There can be room for everyone when we notice what each one needs.',
        ar: 'يمكن أن يكون هناك مكان للجميع عندما ننتبه إلى ما يحتاج إليه كل واحد.'
      },
      caregiverQuestion: {
        'en-US': 'What did each plant need, and how did the gardener find a place for the little seed?',
        ar: 'ماذا احتاجت كل نبتة؟ وكيف وجدت البستانيّة مكاناً للبذرة الصغيرة؟'
      }
    }
  },

];

export function getStoryTitle(story, lang) {
  const norm = resolveStoryLocale(lang);
  return norm ? story.titles?.[norm] || null : null;
}

export function getStoryPageText(page, lang) {
  const norm = resolveStoryLocale(lang);
  return norm ? page.text?.[norm] || null : null;
}


export function getStoryPageImageAlt(page, lang) {
  const norm = resolveStoryLocale(lang);
  return norm ? page?.imageAlt?.[norm] || null : null;
}

export function getStoryEndMatter(story, lang) {
  const norm = resolveStoryLocale(lang);
  if (!norm) return null;
  const matter = story?.endMatter;
  const learningObjective = matter?.learningObjective?.[norm];
  const takeaway = matter?.takeaway?.[norm];
  const caregiverQuestion = matter?.caregiverQuestion?.[norm];
  if (!learningObjective || !takeaway || !caregiverQuestion) return null;
  return { learningObjective, takeaway, caregiverQuestion };
}

// A story is listed only when its title, every page, and end matter are available.
export function isStoryAvailable(story, lang) {
  if (!story || !Array.isArray(story.pages) || story.pages.length === 0) return false;
  if (!getStoryTitle(story, lang) || !getStoryEndMatter(story, lang)) return false;
  return story.pages.every((page) => Boolean(getStoryPageText(page, lang)));
}
