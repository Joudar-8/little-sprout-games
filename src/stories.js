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



  {
    id: 'story_ls_s07_new_baby',
    ageLevel: 1,
    icon: '👶',
    bg: '#FCE9E8',
    pages: [
      {
        emoji: '👶',
        image: '/assets/stories/LS-S07/1.png',
        imageAlt: {
          'en-US': 'A family welcomes a new little baby at home while Nora looks on.',
          ar: 'تستقبل الأسرة طفلاً صغيراً جديداً في البيت، بينما تنظر نورا إليه.'
        },
        text: {
          'en-US': 'There was a new little baby at home. The baby made tiny sounds. “Wah. Wah.” Everyone came to look. Nora looked too. The baby was very small.',
          ar: 'كان هناك طفل صغير جديد في البيت. كان يصدر أصواتاً خفيفة: «آه... آه...». وجاء أفراد الأسرة ليروه. وجاءت نورا أيضاً. كان الطفل صغيراً جداً.'
        }
      },
      {
        emoji: '💭',
        image: '/assets/stories/LS-S07/2.png',
        imageAlt: {
          'en-US': 'Nora wonders whether there will still be time for her after the baby arrives.',
          ar: 'تتساءل نورا إن كان سيبقى لها وقت مع أسرتها بعد قدوم الطفل.'
        },
        text: {
          'en-US': '“Will there still be time for me?” Nora wondered. Dad sat beside her. “There is time for you,” he said. “And there is love for you, too.” Nora leaned against Dad.',
          ar: 'تساءلت نورا: «هل سيبقى لديّ وقت مع أمي وأبي؟» جلس الأب بجانبها وقال: «بالطبع. سيبقى لدينا وقت لك، ولدينا دائماً حبّ لك». اقتربت نورا من أبيها.'
        }
      },
      {
        emoji: '🌦️',
        image: '/assets/stories/LS-S07/3.png',
        imageAlt: {
          'en-US': 'Nora experiences different feelings as she gets used to the new baby at home.',
          ar: 'تشعر نورا بمشاعر مختلفة وهي تعتاد وجود الطفل الجديد في البيت.'
        },
        text: {
          'en-US': 'Sometimes she felt curious about the baby. Sometimes she wanted the room to be quiet. And sometimes she wanted Mum all to herself.',
          ar: 'أحياناً كانت تشعر بالفضول تجاه الطفل. وأحياناً كانت تريد أن يكون البيت هادئاً. وأحياناً كانت تتمنى أن تجلس مع أمّها وحدهما.'
        }
      },
      {
        emoji: '📖',
        image: '/assets/stories/LS-S07/4.png',
        imageAlt: {
          'en-US': 'Nora brings her favourite picture book and asks Mum to read together.',
          ar: 'تحضر نورا كتاب الصور المفضّل لديها وتسأل أمها إن كانتا ستقرآن معاً.'
        },
        text: {
          'en-US': 'One afternoon, Mum was sitting with the baby. Nora brought her favourite picture book. “Can we read together?” she asked. Mum smiled. “Yes. Come and sit beside me.”',
          ar: 'في أحد الأيام، كانت الأم تجلس وتحمل الطفل. أحضرت نورا كتاب الصور المفضّل لديها. سألت: «هل نقرأ معاً؟» ابتسمت الأم وقالت: «بكل سرور. تعالي واجلسي بجانبي».'
        }
      },
      {
        emoji: '📚',
        image: '/assets/stories/LS-S07/5.png',
        imageAlt: {
          'en-US': 'Mum and Nora read the picture book together while the baby makes a tiny sound.',
          ar: 'تقرأ الأم ونورا كتاب الصور معاً بينما يصدر الطفل صوتاً صغيراً.'
        },
        text: {
          'en-US': 'They opened the book. The baby made a tiny squeak. Nora looked at the baby. “Did the baby like that page?” she asked. “Maybe,” said Mum. “The baby is listening with us.” Nora turned the page.',
          ar: 'فتحوا الكتاب. وأصدر الطفل صوتاً صغيراً. نظرت نورا إليه وسألت: «هل أعجبته هذه الصفحة؟» قالت الأم: «ربما. يبدو أنه يستمع إلينا». قلّبت نورا الصفحة.'
        }
      },
      {
        emoji: '🎵',
        image: '/assets/stories/LS-S07/6.png',
        imageAlt: {
          'en-US': 'Nora chooses a gentle family song while Dad sits beside her and Mum holds the baby.',
          ar: 'تختار نورا أغنية هادئة للأسرة، بينما يجلس الأب بجانبها وتحمل الأم الطفل.'
        },
        text: {
          'en-US': 'Later, Dad asked, “Would you like to choose a song for our family cuddle time?” Nora chose a gentle song. Mum held the baby. Dad sat beside Nora. They sang together.',
          ar: 'وفي وقت لاحق، سألها الأب: «هل تحبين أن تختاري أغنية لنجلس معاً؟» اختارت نورا أغنية هادئة. حملت الأم الطفل، وجلس الأب بجانب نورا، وغنّى الجميع معاً.'
        }
      },
      {
        emoji: '🤗',
        image: '/assets/stories/LS-S07/7.png',
        imageAlt: {
          'en-US': 'Nora receives a warm hug and reassurance that she can help in small ways or ask for time together.',
          ar: 'تحتضن الأم نورا وتطمئنها إلى أنها تستطيع المشاركة أو طلب بعض الوقت معها.'
        },
        text: {
          'en-US': 'Nora did not have to hold the baby or look after anything. She could help in small ways when she wanted, like choosing a book or singing a song. And she could also say, “I want some time with you.” Mum gave Nora a warm hug. “You are our Nora,” she said. “There is room in our family for every feeling.”',
          ar: 'لم يكن على نورا أن تحمل الطفل أو تعتني به. كان بإمكانها أن تشارك عندما ترغب، مثل اختيار كتاب أو أغنية. وكان بإمكانها أيضاً أن تقول: «أريد أن أقضي بعض الوقت معك». احتضنتها أمّها وقالت: «أنتِ نورا، ولك مكانك الخاص في أسرتنا. وكل مشاعرك مرحّب بها».'
        }
      },
      {
        emoji: '🌙',
        image: '/assets/stories/LS-S07/8.png',
        imageAlt: {
          'en-US': 'At bedtime, Dad reads Nora a book as before, and she feels secure in her special place in the family.',
          ar: 'في وقت النوم، يقرأ الأب لنورا كتاباً كما كان يفعل من قبل، وتشعر أن لها مكانها الخاص في الأسرة.'
        },
        text: {
          'en-US': 'That night, the baby slept. Nora chose a book for bedtime. Dad read it with her, just as he had before. The house had a new little sound. But Nora still had her own special place, and her family still had time for her.',
          ar: 'وفي تلك الليلة، نام الطفل الصغير. واختارت نورا كتاباً لوقت النوم. قرأه الأب معها، كما كان يفعل من قبل. أصبح للبيت صوت صغير جديد. لكن نورا ظلّ لها مكانها الخاص، وظلّت أسرتها تجد وقتاً لها.'
        }
      }
    ],
    titles: {
      'en-US': 'A New Little Baby at Home',
      ar: 'طفل صغير جديد في البيت'
    },
    endMatter: {
      learningObjective: {
        'en-US': 'Recognise that mixed feelings can be part of welcoming a new baby, and that the older child still matters.',
        ar: 'التعرّف إلى أن المشاعر المختلفة قد ترافق قدوم طفل جديد، وأن للطفل الأكبر مكانته واحتياجاته أيضاً.'
      },
      takeaway: {
        'en-US': 'You can have many feelings, and you can ask for time and closeness with someone you love.',
        ar: 'من الطبيعي أن تشعر بمشاعر مختلفة، ويمكنك أن تطلب وقتاً وقرباً ممن تحب.'
      },
      caregiverQuestion: {
        'en-US': 'How did Nora feel at different times? What could Nora choose to do with her family?',
        ar: 'كيف شعرت نورا في أوقات مختلفة؟ وما الأشياء التي اختارت نورا أن تفعلها مع أسرتها؟'
      }
    }
  },

  {
    id: 'story_ce_s07_garden_quiet',
    ageLevel: 2,
    icon: '🦔',
    bg: '#E8F3E2',
    pages: [
      {
        emoji: '🐦',
        image: '/assets/stories/CE-S07/1.png',
        imageAlt: {
          'en-US': 'Spike the hedgehog greets the morning garden, with a bird on a branch and bees visiting the flowers.',
          ar: 'يحيّي سبايك القنفذ الحديقة في الصباح، ويظهر عصفور على غصن ونحلتان قرب الأزهار.'
        },
        text: {
          'en-US': 'Spike the little hedgehog loved the garden. In the morning, he listened to the birds: “Tweet-tweet!” He heard leaves whisper: “Shhh-shhh!” And near the flowerpot, a bee went “Bzzzz” as it visited the flowers. “Good morning, garden,” Spike said.',
          ar: 'كان سبايك القنفذ الصغير يحب الحديقة. في الصباح، كان يسمع العصافير وهي تغرّد: «تغريد، تغريد!». وكان يسمع أوراق الشجر تهمس: «خش خش». وبالقرب من الأصيص، كانت نحلة تطير بين الأزهار وتصدر طنيناً خفيفاً. قال سبايك: «صباح الخير أيتها الحديقة!»'
        }
      },
      {
        emoji: '🤫',
        image: '/assets/stories/CE-S07/2.png',
        imageAlt: {
          'en-US': 'Spike pauses in the peaceful garden and tilts one ear because the familiar sounds are quiet.',
          ar: 'يتوقف سبايك في الحديقة الهادئة ويميل بإحدى أذنيه لأن الأصوات المعتادة خافتة.'
        },
        text: {
          'en-US': 'One morning, Spike stepped outside and stopped. The garden was quiet. No bird song. No leaf whisper. No bee buzz. Spike tilted one ear. Then the other.',
          ar: 'وفي صباح يومٍ آخر، خرج سبايك ثم توقّف. كانت الحديقة هادئة. لم يسمع تغريد العصافير، ولا حفيف الأوراق، ولا طنين النحلة. حرّك أذنه اليمنى، ثم اليسرى.'
        }
      },
      {
        emoji: '🚿',
        image: '/assets/stories/CE-S07/3.png',
        imageAlt: {
          'en-US': 'Spike looks closely at an ordinary watering can as if asking whether it heard anything.',
          ar: 'ينظر سبايك عن قرب إلى إبريق ماء عادي، وكأنه يسأله إن كان قد سمع شيئاً.'
        },
        text: {
          'en-US': '“Perhaps all the sounds have gone on holiday,” he said. He looked at the watering can. “Did you hear anything?” The watering can said nothing. It was very good at keeping secrets.',
          ar: 'قال: «ربما ذهبت الأصوات في إجازة!» ثم نظر إلى إبريق الماء وسأله: «هل سمعت شيئاً؟» لكن إبريق الماء لم يُجب. كان بارعاً جداً في الصمت!'
        }
      },
      {
        emoji: '👩‍🦰',
        image: '/assets/stories/CE-S07/4.png',
        imageAlt: {
          'en-US': 'Spike asks Aunt Sara for help beside the open doorway while she sets down a small folded towel.',
          ar: 'يطلب سبايك المساعدة من خالته سارة قرب الباب المفتوح، بينما تضع منشفة صغيرة مطوية.'
        },
        text: {
          'en-US': 'Spike hurried to Aunt Sara, who was putting a small towel beside the door. “Aunt Sara, the garden has lost its sounds!” “Has it?” she asked. “What did you hear?”',
          ar: 'ذهب سبايك مسرعاً إلى خالته سارة، وكانت تضع منشفة صغيرة قرب الباب. قال: «خالتي سارة، أظن أن الحديقة فقدت أصواتها!» سألته بلطف: «حقاً؟ ماذا سمعت يا سبايك؟»'
        }
      },
      {
        emoji: '💭',
        image: '/assets/stories/CE-S07/5.png',
        imageAlt: {
          'en-US': 'Aunt Sara crouches at Spike’s eye level and listens carefully as he explains what he heard and guessed.',
          ar: 'تجلس الخالة سارة في مستوى نظر سبايك وتصغي إليه وهو يشرح ما سمعه وما ظنّه.'
        },
        text: {
          'en-US': '“First, I heard almost nothing,” said Spike. “Then I thought the sounds had gone away.” Aunt Sara smiled. “Those are two different things. Shall we listen together?”',
          ar: 'قال سبايك: «في البداية، لم أسمع إلا القليل، ثم ظننت أن الأصوات اختفت». ابتسمت خالته وقالت: «ما سمعته شيء، وما ظننته شيء آخر. هل نستمع معاً؟»'
        }
      },
      {
        emoji: '👂',
        image: '/assets/stories/CE-S07/6.png',
        imageAlt: {
          'en-US': 'Spike and Aunt Sara stand quietly together by the open door and listen to the garden.',
          ar: 'يقف سبايك وخالته سارة بهدوء قرب الباب المفتوح ويستمعان إلى الحديقة.'
        },
        text: {
          'en-US': 'They stood by the open door. Aunt Sara did not hurry. Spike did not hurry either. They listened.',
          ar: 'وقفا قرب الباب المفتوح. لم تتعجّل خالته، ولم يتعجّل سبايك أيضاً. استمعا بهدوء.'
        }
      },
      {
        emoji: '💧',
        image: '/assets/stories/CE-S07/7.png',
        imageAlt: {
          'en-US': 'Spike watches a single raindrop fall from a leaf into a small puddle; the snail has not appeared yet.',
          ar: 'يراقب سبايك قطرة ماء تسقط من ورقة إلى بركة صغيرة، ولم يظهر الحلزون بعد.'
        },
        text: {
          'en-US': '“Drip.” Spike looked up. “Drip, drip.” “Water!” he whispered. A raindrop slid from a leaf and landed in a little puddle.',
          ar: '«قطرة!» رفع سبايك رأسه. «قطرة، قطرتان!» همس: «إنه الماء!» انزلقت قطرة من ورقة شجر وسقطت في بركة صغيرة.'
        }
      },
      {
        emoji: '🐌',
        image: '/assets/stories/CE-S07/8.png',
        imageAlt: {
          'en-US': 'A leaf rustles and reveals a small friendly snail beneath it, wearing a large leaf as a hat.',
          ar: 'تتحرك ورقة بحفيف خفيف، ويظهر تحتها حلزون صغير لطيف يضع ورقة كبيرة مثل القبعة.'
        },
        text: {
          'en-US': '“Did you hear anything else?” Aunt Sara asked. Spike listened again. “Rustle, rustle.” A leaf moved gently. Under it sat a snail wearing a leaf like a very large hat. “Good morning,” said Spike.',
          ar: 'سألته خالته: «هل سمعت صوتاً آخر؟» استمع سبايك من جديد. «حفيف، حفيف!» تحرّكت ورقة برفق، وظهر تحتها حلزون صغير يضع ورقة كبيرة مثل القبعة. قال سبايك: «صباح الخير!»'
        }
      },
      {
        emoji: '😄',
        image: '/assets/stories/CE-S07/9.png',
        imageAlt: {
          'en-US': 'Spike giggles beside the smiling snail after hearing the snail’s gentle tummy rumble.',
          ar: 'يضحك سبايك بجانب الحلزون المبتسم بعدما سمع قرقرة بطنه الخفيفة.'
        },
        text: {
          'en-US': 'The snail blinked slowly. “I am trying to be quiet,” it said. “But my tummy keeps making a rumbling sound.” Spike giggled. “I heard that!”',
          ar: 'رمش الحلزون ببطء وقال: «أحاول أن أكون هادئاً، لكن بطني يصدر صوتاً غريباً!» ضحك سبايك وقال: «لقد سمعت ذلك!»'
        }
      },
      {
        emoji: '🐝',
        image: '/assets/stories/CE-S07/10.png',
        imageAlt: {
          'en-US': 'A small bird tweets from a distant fence while a bee rests quietly beneath a broad leaf.',
          ar: 'يزقزق عصفور صغير من فوق سياج بعيد، بينما تستريح نحلة بهدوء تحت ورقة عريضة.'
        },
        text: {
          'en-US': 'They listened again. Farther away, a bird gave one small “Tweet!” The bee was not buzzing near the flowerpot; it was resting under a broad leaf.',
          ar: 'استمعا مرة أخرى. ومن بعيد، غرّد عصفور تغريدة صغيرة. أما النحلة فلم تكن تطنّ قرب الأصيص؛ بل كانت تستريح تحت ورقة عريضة.'
        }
      },
      {
        emoji: '🌿',
        image: '/assets/stories/CE-S07/11.png',
        imageAlt: {
          'en-US': 'Spike gestures toward the distant bird, the resting bee and the dripping water as Aunt Sara shares his discovery.',
          ar: 'يشير سبايك إلى العصفور البعيد والنحلة المستريحة وقطرات الماء، وتشاركه خالته سارة لحظة الاكتشاف.'
        },
        text: {
          'en-US': '“So the sounds did not all disappear,” Spike said. “Some were softer. Some were farther away. And some were resting.” “That’s what we noticed,” said Aunt Sara. “What we hear can change. Listening again can help us notice more.”',
          ar: 'قال سبايك: «إذن لم تختفِ الأصوات كلها. بعضها أصبح خافتاً، وبعضها كان بعيداً، وبعضها كان يستريح». قالت خالته: «هذا ما لاحظناه. أحياناً تتغيّر الأصوات، وعندما نستمع مرة أخرى نكتشف أشياء جديدة».'
        }
      },
      {
        emoji: '🌤️',
        image: '/assets/stories/CE-S07/12.png',
        imageAlt: {
          'en-US': 'In a warm closing garden scene, Spike waves beside Aunt Sara and the little snail.',
          ar: 'في مشهد ختامي دافئ في الحديقة، يلوّح سبايك بجانب خالته سارة والحلزون الصغير.'
        },
        text: {
          'en-US': 'Spike looked around the garden. He heard a drip, a rustle, a tiny bird song and one very loud snail tummy. “Good morning, quiet garden,” he said. The garden answered in its own way: “Drip. Rustle. Tweet.” And the snail’s tummy went: “Grrrrr.” Spike laughed. “That is the loudest quiet sound I know!”',
          ar: 'نظر سبايك حوله. سمع قطرة ماء، وحفيف ورقة، وتغريدة عصفور صغيرة، وقرقرة بطن الحلزون العالية جداً. قال: «صباح الخير أيتها الحديقة الهادئة!» وكأن الحديقة أجابته: «قطرة... حفيف... تغريد...» أما بطن الحلزون فقال: «قرقرة!» ضحك سبايك: «هذا أعلى صوت هادئ سمعته في حياتي!»'
        }
      }
    ],
    titles: {
      'en-US': 'The Day the Garden Went Quiet',
      ar: 'اليوم الذي هدأت فيه أصوات الحديقة'
    },
    endMatter: {
      learningObjective: {
        'en-US': 'Notice that sounds can be quiet, far away, or resting.',
        ar: 'ملاحظة أن الأصوات قد تكون خافتة أو بعيدة أو متوقفة مؤقتاً.'
      },
      takeaway: {
        'en-US': 'Listening again can help us notice things we missed the first time.',
        ar: 'قد يساعدنا الإصغاء مرة أخرى على ملاحظة أشياء لم ننتبه إليها في المرة الأولى.'
      },
      caregiverQuestion: {
        'en-US': 'What sounds did Spike notice when he listened again?',
        ar: 'ما الأصوات التي لاحظها سبايك عندما استمع مرة أخرى؟'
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
