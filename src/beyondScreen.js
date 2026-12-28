import { normalizeLang } from './i18n.js';

export const BEYOND_SCREEN_ACTIVITIES = [
  {
    id: 'beyond_colors',
    category: 'sensorial',
    ageLevel: 1,
    durationMin: 10,
    icon: '🎨',
    content: {
      'en-US': {
        title: 'Color Hunt Around Home',
        objective: 'Practice visual color discrimination in the real world.',
        instructions: 'Walk together around one room and find five red objects (or your child’s favorite color).',
        materials: 'Everyday safe household items',
        safety: 'Parent supervision; avoid fragile or sharp objects.'
      },
      'en-GB': {
        title: 'Colour Hunt Around Home',
        objective: 'Practice visual colour discrimination in the real world.',
        instructions: 'Walk together around one room and find five red objects (or your child’s favourite colour).',
        materials: 'Everyday safe household items',
        safety: 'Parent supervision; avoid fragile or sharp objects.'
      },
      'fr-FR': {
        title: 'Chasse aux couleurs à la maison',
        objective: 'Exercer la discrimination visuelle des couleurs dans le réel.',
        instructions: 'Cherchez ensemble cinq objets rouges dans une pièce.',
        materials: 'Objets du quotidien sans danger',
        safety: 'Sous la surveillance d’un parent ; évitez les objets fragiles.'
      },
      'sk-SK': {
        title: 'Hľadanie farieb doma',
        objective: 'Precvičiť rozlišovanie farieb v reálnom prostredí.',
        instructions: 'Prejdite sa spolu po izbe a nájdite päť červených predmetov.',
        materials: 'Bežné bezpečné predmety v domácnosti',
        safety: 'Pod dohľadom rodiča; vyhnite sa krehkým veciam.'
      },
      'cs-CZ': {
        title: 'Hledání barev doma',
        objective: 'Procvičit rozlišování barev v reálném prostředí.',
        instructions: 'Projděte se spolu po pokoji a najděte pět červených předmětů.',
        materials: 'Běžné bezpečné předměty v domácnosti',
        safety: 'Pod dohledem rodiče; vyhněte se křehkým věcem.'
      },
      'de-DE': {
        title: 'Farbensuche zu Hause',
        objective: 'Visuelle Farbunterscheidung im Alltag üben.',
        instructions: 'Sucht gemeinsam in einem Zimmer fünf rote Gegenstände.',
        materials: 'Sichere Alltagsgegenstände',
        safety: 'Unter Aufsicht der Eltern; keine zerbrechlichen Dinge.'
      },
      'hu-HU': {
        title: 'Színvadászat otthon',
        objective: 'Színek felismerésének gyakorlása a valódi környezetben.',
        instructions: 'Sétáljatok körbe egy szobában, és keressetek öt piros tárgyat.',
        materials: 'Biztonságos háztartási tárgyak',
        safety: 'Szülői felügyelettel; kerüljétek a törékeny tárgyakat.'
      },
      ar: {
        title: 'البحث عن الألوان في المنزل',
        objective: 'تنمية التمييز البصري للألوان في البيئة الحقيقية.',
        instructions: 'تجولا معاً في الغرفة وابحثا عن خمسة أشياء حمراء.',
        materials: 'أدوات منزلية آمنة',
        safety: 'بإشراف الوالدين؛ تجنبوا الأشياء القابلة للكسر.'
      }
    }
  },
  {
    id: 'beyond_numbers',
    category: 'math',
    ageLevel: 1,
    durationMin: 10,
    icon: '🔢',
    content: {
      'en-US': {
        title: 'Count Five Household Objects',
        objective: 'Build 1-to-1 counting correspondence with tactile objects.',
        instructions: 'Place five spoons or blocks on a tray and count each one slowly by touching it.',
        materials: '5 wooden spoons, blocks, or cups',
        safety: 'Use large, non-choking items for younger children.'
      },
      'en-GB': {
        title: 'Count Five Household Objects',
        objective: 'Build 1-to-1 counting correspondence with tactile objects.',
        instructions: 'Place five spoons or bricks on a tray and count each one slowly by touching it.',
        materials: '5 wooden spoons, bricks, or cups',
        safety: 'Use large, safe items for younger children.'
      },
      'fr-FR': {
        title: 'Compter cinq objets du quotidien',
        objective: 'Renforcer la correspondance terme à terme par le toucher.',
        instructions: 'Posez cinq cuillères ou cubes sur un plateau et comptez-les en les touchant.',
        materials: '5 cuillères en bois ou cubes',
        safety: 'Utilisez des objets adaptés à l’âge.'
      },
      'sk-SK': {
        title: 'Spočítaj päť predmetov',
        objective: 'Rozvíjať počítanie 1:1 s hmatovými predmetmi.',
        instructions: 'Položte na podnos päť lyžíc alebo kociek a každú pri počítaní pohlaďte.',
        materials: '5 drevených lyžíc alebo kociek',
        safety: 'Používajte väčšie bezpečné predmety.'
      },
      'cs-CZ': {
        title: 'Spočítej pět předmětů',
        objective: 'Rozvíjet počítání 1:1 s hmatovými předměty.',
        instructions: 'Položte na tác pět lžic nebo kostek a každou při počítání pohlaďte.',
        materials: '5 dřevěných lžic nebo kostek',
        safety: 'Používejte větší bezpečné předměty.'
      },
      'de-DE': {
        title: 'Fünf Alltagsgegenstände zählen',
        objective: '1-zu-1-Zuordnung mit greifbaren Objekten üben.',
        instructions: 'Legt fünf Löffel oder Bauklötze auf ein Tablett und zählt jeden beim Antippen.',
        materials: '5 Holzlöffel oder Bauklötze',
        safety: 'Große, sichere Gegenstände verwenden.'
      },
      'hu-HU': {
        title: 'Öt tárgy megszámlálása',
        objective: 'Egy-az-egyhez számolás gyakorlása kézzelfogható tárgyakkal.',
        instructions: 'Tegyetek öt kanalat vagy kockát egy tálcára, és érintsétek meg egyesével számolás közben.',
        materials: '5 fakanál vagy építőkocka',
        safety: 'Nagyobb, biztonságos tárgyakat használjatok.'
      },
      ar: {
        title: 'عدّ خمسة أشياء في المنزل',
        objective: 'تعزيز الربط بين العدد والكمية بأدوات ملموسة.',
        instructions: 'ضع خمس ملاعق أو مكعبات على صينية وعدّ كل واحدة بلمسها ببطء.',
        materials: '٥ ملاعق خشبية أو مكعبات',
        safety: 'استخدموا أدوات كبيرة وآمنة للأطفال.'
      }
    }
  },
  {
    id: 'beyond_nature',
    category: 'science',
    ageLevel: 1,
    durationMin: 12,
    icon: '🪴',
    content: {
      'en-US': {
        title: 'Water a Plant Together',
        objective: 'Nurture care for living plants and observe moisture in soil.',
        instructions: 'Touch the soil gently first. Pour a small cup of water together and watch it soak in.',
        materials: 'A houseplant and a small watering cup',
        safety: 'Parent supervision with water; wipe any spills together.'
      },
      'en-GB': {
        title: 'Water a Plant Together',
        objective: 'Nurture care for living plants and observe moisture in soil.',
        instructions: 'Touch the soil gently first. Pour a small cup of water together and watch it soak in.',
        materials: 'A houseplant and a small watering cup',
        safety: 'Parent supervision with water; wipe any spills together.'
      },
      'fr-FR': {
        title: 'Arroser une plante ensemble',
        objective: 'Prendre soin du vivant et observer l’eau dans la terre.',
        instructions: 'Touchez doucement la terre, puis versez un petit verre d’eau ensemble.',
        materials: 'Une plante et un petit arrosoir',
        safety: 'Sous surveillance ; essuyez les gouttes ensemble.'
      },
      'sk-SK': {
        title: 'Spoločné polievanie rastlinky',
        objective: 'Rozvíjať starostlivosť o prírodu a pozorovať pôdu.',
        instructions: 'Najprv sa jemne dotknite hliny. Spolu zalejte rastlinku malým pohárikom vody.',
        materials: 'Izbová rastlina a malá krhlička',
        safety: 'Pod dohľadom rodiča.'
      },
      'cs-CZ': {
        title: 'Společné zalévání rostliny',
        objective: 'Rozvíjet péči o přírodu a pozorovat půdu.',
        instructions: 'Nejprve se jemně dotkněte hlíny. Společně zalijte rostlinu malým hrnečkem vody.',
        materials: 'Pokojová rostlina a malá konvička',
        safety: 'Pod dohledem rodiče.'
      },
      'de-DE': {
        title: 'Gemeinsam eine Pflanze gießen',
        objective: 'Verantwortung für Lebewesen und Naturbeobachtung fördern.',
        instructions: 'Fühlt vorsichtig die Erde und gießt gemeinsam ein kleines Glas Wasser.',
        materials: 'Zimmerpflanze und kleine Gießkanne',
        safety: 'Unter Aufsicht der Eltern.'
      },
      'hu-HU': {
        title: 'Növény locsolása együtt',
        objective: 'A természet gondozásának és megfigyelésének fejlesztése.',
        instructions: 'Érintsétek meg óvatosan a földet, majd öntözzétek meg egy kis pohár vízzel.',
        materials: 'Szobanövény és kis öntözőkanna',
        safety: 'Szülői felügyelettel.'
      },
      ar: {
        title: 'سقي نبتة معاً',
        objective: 'تنمية العناية بالكائنات الحية وملاحظة التربة.',
        instructions: 'المسا التربة بلطف أولاً، ثم اسكبا كوباً صغيراً من الماء معاً.',
        materials: 'نبتة منزلية وكوب ماء صغير',
        safety: 'بإشراف الوالدين.'
      }
    }
  },
  {
    id: 'beyond_shapes',
    category: 'sensorial',
    ageLevel: 2,
    durationMin: 10,
    icon: '⭕',
    content: {
      'en-US': {
        title: 'Find Circles & Squares at Home',
        objective: 'Recognize geometric shapes in everyday architecture and objects.',
        instructions: 'Look for plates, clocks, windows, and books. Name whether each is a circle or a square.',
        materials: 'No special materials needed',
        safety: 'Walk calmly indoors with an adult.'
      },
      'en-GB': {
        title: 'Find Circles & Squares at Home',
        objective: 'Recognise geometric shapes in everyday objects.',
        instructions: 'Look for plates, clocks, windows, and books. Name whether each is a circle or a square.',
        materials: 'No special materials needed',
        safety: 'Walk calmly indoors with an adult.'
      },
      'fr-FR': {
        title: 'Trouver des cercles et des carrés',
        objective: 'Reconnaître les formes géométriques dans la maison.',
        instructions: 'Observez les assiettes, horloges et livres pour identifier cercles et carrés.',
        materials: 'Aucun matériel spécial',
        safety: 'Marchez calmement avec un adulte.'
      },
      'sk-SK': {
        title: 'Hľadaj kruhy a štvorce doma',
        objective: 'Rozpoznávať geometrické tvary v bežných veciach.',
        instructions: 'Pozrite si taniere, hodiny, okná a knihy a pomenujte ich tvar.',
        materials: 'Bez pomôcok',
        safety: 'Pokojný pohyb s rodičom.'
      },
      'cs-CZ': {
        title: 'Hledej kruhy a čtverce doma',
        objective: 'Rozpoznávat geometrické tvary v běžných věcech.',
        instructions: 'Prohlédněte si talíře, hodiny, okna a knihy a pojmenujte jejich tvar.',
        materials: 'Bez pomůcek',
        safety: 'Klidný pohyb s rodičem.'
      },
      'de-DE': {
        title: 'Kreise & Quadrate entdecken',
        objective: 'Geometrische Formen im Alltag erkennen.',
        instructions: 'Sucht Teller, Uhren, Fenster und Bücher und benennt Kreis oder Quadrat.',
        materials: 'Keine besonderen Materialien',
        safety: 'Ruhig mit den Eltern durch den Raum gehen.'
      },
      'hu-HU': {
        title: 'Körök és négyzetek keresése',
        objective: 'Geometriai formák felismerése a lakásban.',
        instructions: 'Nézzétek meg a tányérokat, órákat, ablakokat és könyveket.',
        materials: 'Nincs szükség külön eszközre',
        safety: 'Nyugodt séta felnőttel.'
      },
      ar: {
        title: 'البحث عن الدوائر والمربعات',
        objective: 'تمييز الأشكال الهندسية في الأشياء اليومية.',
        instructions: 'ابحثا عن الأطباق والساعات والنوافذ والكتب وسمّيا شكل كل منها.',
        materials: 'لا حاجة لأدوات خاصة',
        safety: 'التجول بهدوء مع الأهل.'
      }
    }
  },
  {
    id: 'beyond_emotions',
    category: 'sel',
    ageLevel: 1,
    durationMin: 8,
    icon: '💛',
    content: {
      'en-US': {
        title: 'Share a Happy Moment',
        objective: 'Practice naming emotions and expressing gratitude.',
        instructions: 'Sit together calmly and share one thing that made your child feel happy today.',
        materials: 'Quiet cozy spot',
        safety: 'Keep the conversation warm and pressure-free.'
      },
      'en-GB': {
        title: 'Share a Happy Moment',
        objective: 'Practise naming emotions and expressing feelings.',
        instructions: 'Sit together calmly and share one thing that made your child feel happy today.',
        materials: 'Quiet cosy spot',
        safety: 'Keep the conversation warm and pressure-free.'
      },
      'fr-FR': {
        title: 'Partager un moment joyeux',
        objective: 'Nommer ses émotions et s’exprimer sereinement.',
        instructions: 'Asseyez-vous ensemble et racontez une chose qui a rendu votre enfant heureux aujourd’hui.',
        materials: 'Un coin calme',
        safety: 'Échange bienveillant sans pression.'
      },
      'sk-SK': {
        title: 'Rozhovor o radostnej chvíli',
        objective: 'Pomenovať emócie a zdieľať pocity.',
        instructions: 'Sadnite si spolu a povedzte si jednu vec, ktorá dnes dieťa potešila.',
        materials: 'Pokojné miesto',
        safety: 'Bez tlaku a s láskavým počúvaním.'
      },
      'cs-CZ': {
        title: 'Povídání o radostné chvíli',
        objective: 'Pojmenovat emoce a sdílet pocity.',
        instructions: 'Sedněte si spolu a řekněte si jednu věc, která dnes dítě potěšila.',
        materials: 'Klidné místo',
        safety: 'Bez tlaku a s laskavým nasloucháním.'
      },
      'de-DE': {
        title: 'Über einen schönen Moment sprechen',
        objective: 'Gefühle benennen und miteinander teilen.',
        instructions: 'Setzt euch gemütlich hin und erzählt, was heute Freude gemacht hat.',
        materials: 'Ruhiger Platz',
        safety: 'Warmherzig und ohne Druck.'
      },
      'hu-HU': {
        title: 'Örömteli pillanat megosztása',
        objective: 'Érzelmek megnevezése és megbeszélése.',
        instructions: 'Üljetek le együtt, és meséljetek egy dolgot, ami ma boldoggá tette a gyermeket.',
        materials: 'Nyugodt sarok',
        safety: 'Türelmes, támogató beszélgetés.'
      },
      ar: {
        title: 'مشاركة لحظة سعيدة',
        objective: 'التدرب على تسمية المشاعر والتعبير عنها.',
        instructions: 'اجلسا بهدوء وتحدثا عن شيء واحد أسعد الطفل اليوم.',
        materials: 'مكان هادئ ومريح',
        safety: 'حوار دافئ دون أي ضغط.'
      }
    }
  },
  {
    id: 'beyond_sorting',
    category: 'practical',
    ageLevel: 1,
    durationMin: 12,
    icon: '🧺',
    content: {
      'en-US': {
        title: 'Organize Toys by Type or Color',
        objective: 'Develop independence, order, and classification skills.',
        instructions: 'Choose two baskets and sort blocks and plush toys into their own homes.',
        materials: '2 baskets and toys',
        safety: 'Keep pathways clear while tidying.'
      },
      'en-GB': {
        title: 'Organise Toys by Type or Colour',
        objective: 'Develop independence, order, and classification skills.',
        instructions: 'Choose two baskets and sort bricks and soft toys into their own places.',
        materials: '2 baskets and toys',
        safety: 'Keep pathways clear while tidying.'
      },
      'fr-FR': {
        title: 'Ranger les jouets par type ou couleur',
        objective: 'Développer l’autonomie et le sens de l’ordre.',
        instructions: 'Prenez deux paniers pour trier les cubes et les peluches.',
        materials: '2 paniers et des jouets',
        safety: 'Gardez le passage dégagé.'
      },
      'sk-SK': {
        title: 'Usporiadanie hračiek podľa farby',
        objective: 'Rozvíjať samostatnosť a zmysel pre poriadok.',
        instructions: 'Vyberte dva košíky a roztrieďte kocky a plyšové hračky.',
        materials: '2 košíky a hračky',
        safety: 'Udržujte voľný priechod.'
      },
      'cs-CZ': {
        title: 'Uspořádání hraček podle barvy',
        objective: 'Rozvíjet samostatnost a smysl pro pořádek.',
        instructions: 'Vyberte dva košíky a roztřiďte kostky a plyšové hračky.',
        materials: '2 košíky a hračky',
        safety: 'Udržujte volný průchod.'
      },
      'de-DE': {
        title: 'Spielzeug nach Art oder Farbe ordnen',
        objective: 'Selbstständigkeit und Ordnungssinn stärken.',
        instructions: 'Nehmt zwei Körbe und sortiert Bauklötze und Kuscheltiere.',
        materials: '2 Körbe und Spielzeug',
        safety: 'Wege beim Aufräumen freihalten.'
      },
      'hu-HU': {
        title: 'Játékok rendszerezése szín szerint',
        objective: 'Önállóság és rendérzék fejlesztése.',
        instructions: 'Válasszatok két kosarat, és válogassátok szét a kockákat és plüssöket.',
        materials: '2 kosár és játékok',
        safety: 'Tartsátok szabadon az átjárót.'
      },
      ar: {
        title: 'ترتيب الألعاب حسب النوع أو اللون',
        objective: 'تنمية الاستقلالية وحس النظام والتصنيف.',
        instructions: 'اختارا سلتين وفرّقا المكعبات والدمى القطنية في مكانها.',
        materials: 'سلتان وألعاب',
        safety: 'حافظا على خلو الممر أثناء الترتيب.'
      }
    }
  }
];

export function getBeyondActivityText(activity, lang) {
  const norm = normalizeLang(lang);
  return activity.content[norm] || activity.content['en-US'];
}
