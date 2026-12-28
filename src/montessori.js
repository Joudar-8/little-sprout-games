export const MONTESSORI_AREAS = {
  language: {
    en: 'Language', sk: 'Jazyk', hu: 'Nyelv', de: 'Sprache', es: 'Lenguaje', it: 'Linguaggio', ar: 'اللغة'
  },
  sensorial: {
    en: 'Sensorial', sk: 'Zmyslová výchova', hu: 'Érzékelés', de: 'Sinnesmaterial', es: 'Sensorial', it: 'Sensoriale', ar: 'الحواس'
  },
  practical: {
    en: 'Practical Life', sk: 'Praktický život', hu: 'Mindennapi élet', de: 'Übungen des täglichen Lebens', es: 'Vida práctica', it: 'Vita pratica', ar: 'الحياة العملية'
  },
  math: {
    en: 'Mathematics', sk: 'Matematika', hu: 'Matematika', de: 'Mathematik', es: 'Matemáticas', it: 'Matematica', ar: 'الرياضيات'
  },
  culture: {
    en: 'Culture & Science', sk: 'Kultúra a príroda', hu: 'Kultúra és természet', de: 'Kosmische Erziehung', es: 'Cultura y ciencia', it: 'Cultura e scienza', ar: 'الثقافة والعلوم'
  }
};

export const GAME_MONTESSORI = {
  1: {
    area: 'language',
    aims: {
      en: 'Phonemic awareness & letter-sound association (Sandpaper Letters).',
      sk: 'Rozvoj hláskového vnímania a spájania písmena so slovom.',
      hu: 'Hang-betű kapcsolat felismerése (Montessori dörzsbetűk).',
      de: 'Laut-Buchstaben-Zuordnung nach Montessori (Sandpapierbuchstaben).',
      es: 'Asociación fonética letra-sonido (Letras de lija).',
      it: 'Associazione fonetica lettera-suono (Lettere smerigliate).',
      ar: 'الوعي الصوتي وربط الحرف بالكلمة (حروف الصنفرة).'
    }
  },
  2: {
    area: 'sensorial',
    aims: {
      en: 'Visual discrimination of primary and secondary colors (Color Tablets).',
      sk: 'Zmyslové rozlišovanie základných a doplnkových farieb.',
      hu: 'Színek megkülönböztetése (Montessori színtáblák).',
      de: 'Visuelle Farbunterscheidung (Farbtäfelchen).',
      es: 'Discriminación visual de colores (Tablillas de color).',
      it: 'Discriminazione visiva dei colori (Tavole dei colori).',
      ar: 'التمييز البصري للألوان الأساسية والثانوية (ألواح الألوان).'
    }
  },
  3: {
    area: 'practical',
    aims: {
      en: 'Order, classification, and daily care of clothing.',
      sk: 'Zmysel pre poriadok, triedenie a starostlivosť o oblečenie.',
      hu: 'Rendérzék, válogatás és a ruhák gondozása.',
      de: 'Ordnungssinn, Klassifizierung und Pflege der Kleidung.',
      es: 'Orden, clasificación y cuidado diario de la ropa.',
      it: 'Ordine, classificazione e cura quotidiana dei vestiti.',
      ar: 'النظام والتصنيف والعناية اليومية بالملابس.'
    }
  },
  4: {
    area: 'sensorial',
    aims: {
      en: 'Geometric shape recognition and spatial perception (Geometry Cabinet).',
      sk: 'Rozpoznávanie geometrických tvarov a priestorového vnímania.',
      hu: 'Geometriai formák felismerése (Montessori forma-szekrény).',
      de: 'Erkennen geometrischer Formen (Geometrische Kommode).',
      es: 'Reconocimiento de formas geométricas (Gabinete geométrico).',
      it: 'Riconoscimento delle forme geometriche (Cassettiera geometrica).',
      ar: 'تمييز الأشكال الهندسية والإدراك المكاني (خزانة الهندسة).'
    }
  },
  5: {
    area: 'math',
    aims: {
      en: '1-to-1 correspondence between quantity and numeral 1–5 (Number Rods).',
      sk: 'Priraďovanie množstva k číslici 1–5 (Číselné tyče).',
      hu: 'Mennyiség és számjegy összekapcsolása 1–5 (Számrudak).',
      de: '1-zu-1-Zuordnung von Menge und Ziffer 1–5 (Numerische Stangen).',
      es: 'Correspondencia 1 a 1 entre cantidad y número 1–5 (Barras numéricas).',
      it: 'Corrispondenza 1-a-1 tra quantità e numero 1–5 (Aste numeriche).',
      ar: 'المطابقة بين الكمية والرقم ١–٥ (العصي العددية).'
    }
  },
  6: {
    area: 'culture',
    aims: {
      en: 'Visual memory, concentration, and natural history curiosity.',
      sk: 'Rozvoj zrakovej pamäti, sústredenia a záujmu o prírodu.',
      hu: 'Vizuális memória, koncentráció és természettudományos kíváncsiság.',
      de: 'Visuelles Gedächtnis, Konzentration und Naturgeschichte.',
      es: 'Memoria visual, concentración y curiosidad por la historia natural.',
      it: 'Memoria visiva, concentrazione e curiosità naturalistica.',
      ar: 'الذاكرة البصرية والتركيز وشغف استكشاف الطبيعة.'
    }
  },
  7: {
    area: 'sensorial',
    aims: {
      en: 'Logical categorization and identifying attributes that do not belong.',
      sk: 'Logické triedenie a hľadanie prvku, ktorý do skupiny nepatrí.',
      hu: 'Logikai csoportosítás és kakukktojás felismerése.',
      de: 'Logische Kategorisierung und Erkennen von Unterschieden.',
      es: 'Categorización lógica e identificación de diferencias.',
      it: 'Categorizzazione logica e individuazione dell’intruso.',
      ar: 'التصنيف المنطقي واكتشاف العنصر المختلف.'
    }
  },
  8: {
    area: 'math',
    aims: {
      en: 'Recognizing repeating sequences to build early algebraic thinking.',
      sk: 'Rozpoznávanie opakujúcich sa vzorov ako základ logického myslenia.',
      hu: 'Ismétlődő minták felismerése a korai matematikai gondolkodáshoz.',
      de: 'Erkennen wiederkehrender Muster als Grundlage der Mathematik.',
      es: 'Reconocimiento de secuencias repetitivas para el pensamiento lógico.',
      it: 'Riconoscimento di sequenze ripetitive per il pensiero logico.',
      ar: 'إدراك الأنماط المتكررة لتنمية التفكير الرياضي المبكر.'
    }
  },
  9: {
    area: 'sensorial',
    aims: {
      en: 'Visual gradation of size: big vs. small (Pink Tower principle).',
      sk: 'Vizuálne porovnávanie veľkosti: veľké verzus malé (Ružová veža).',
      hu: 'Méretbeli különbségek felismerése: nagy és kicsi (Rózsaszín torony).',
      de: 'Größenunterscheidung: Groß und Klein (Rosa Turm).',
      es: 'Gradación visual de tamaño: grande y pequeño (Torre Rosa).',
      it: 'Gradazione visiva delle dimensioni: grande e piccolo (Torre Rosa).',
      ar: 'التمييز البصري للأحجام: كبير وصغير (البرج الوردي).'
    }
  },
  10: {
    area: 'sensorial',
    aims: {
      en: 'Pairing identical visual patterns to strengthen working memory.',
      sk: 'Párovanie rovnakých obrázkov na posilnenie pracovnej pamäti.',
      hu: 'Azonos képek párosítása a munkamemória erősítésére.',
      de: 'Paarbildung identischer Motive zur Stärkung des Gedächtnisses.',
      es: 'Emparejamiento visual para fortalecer la memoria de trabajo.',
      it: 'Abbinamento visivo per rafforzare la memoria di lavoro.',
      ar: 'مطابقة الأنماط المتشابهة لتقوية الذاكرة العاملة.'
    }
  },
  11: {
    area: 'language',
    aims: {
      en: 'Expanding expressive vocabulary through contrasting concepts (opposites).',
      sk: 'Rozširovanie slovnej zásoby cez protikladné pojmy.',
      hu: 'Szókincs bővítése ellentétpárok segítségével.',
      de: 'Erweiterung des Wortschatzes durch Gegensätze.',
      es: 'Ampliación del vocabulario mediante conceptos opuestos.',
      it: 'Arricchimento del lessico attraverso i concetti opposti.',
      ar: 'تنمية المفردات اللغوية عبر المفاهيم المتضادة.'
    }
  },
  12: {
    area: 'math',
    aims: {
      en: 'Sequential numeral ordering 1 to 5 (Spindle Box & Number Sequencing).',
      sk: 'Postupné radenie čísel od 1 do 5 v správnom poradí.',
      hu: 'Számok sorrendbe állítása 1-től 5-ig.',
      de: 'Zahlenfolge von 1 bis 5 in richtiger Reihenfolge.',
      es: 'Ordenación secuencial de los números del 1 al 5.',
      it: 'Ordinamento sequenziale dei numeri da 1 a 5.',
      ar: 'ترتيب الأرقام بالتسلسل من ١ إلى ٥.'
    }
  },
  13: {
    area: 'practical',
    aims: {
      en: 'Following multi-step visual instructions in exact sequence.',
      sk: 'Dodržiavanie viac-krokového postupu v presnom poradí.',
      hu: 'Többlépcsős vizuális utasítás követése pontos sorrendben.',
      de: 'Befolgen mehrstufiger Anleitungen in exakter Reihenfolge.',
      es: 'Seguimiento de instrucciones visuales paso a paso en orden.',
      it: 'Esecuzione di istruzioni visive in sequenza esatta.',
      ar: 'اتباع خطوات بصرية متسلسلة بالترتيب الصحيح.'
    }
  },
  14: {
    area: 'math',
    aims: {
      en: 'Controlled counting through rhythmic, purposeful movement.',
      sk: 'Kontrolované počítanie spojené s cieleným pohybom.',
      hu: 'Tudatos számolás ritmikus, célzott mozdulatokkal.',
      de: 'Kontrolliertes Zählen durch bewusste Bewegung.',
      es: 'Conteo controlado mediante movimiento intencionado.',
      it: 'Conteggio controllato attraverso il movimento intenzionale.',
      ar: 'العد المنضبط عبر الحركة المقصودة.'
    }
  },
  15: {
    area: 'practical',
    aims: {
      en: 'Empathy, gentle care for living beings, and matching practical tools.',
      sk: 'Rozvoj empatie, starostlivosti a priraďovania nástrojov.',
      hu: 'Empátia, gondoskodás és az eszközök rendeltetésének megismerése.',
      de: 'Empathie, Fürsorge und Zuordnung praktischer Werkzeuge.',
      es: 'Empatía, cuidado de los seres vivos y uso de herramientas.',
      it: 'Empatia, cura degli esseri viventi e uso degli strumenti.',
      ar: 'التعاطف والعناية بالكائنات الحية واختيار الأدوات المناسبة.'
    }
  },
  16: {
    area: 'sensorial',
    aims: {
      en: 'Auditory discrimination and pitch memory (Montessori Bells).',
      sk: 'Sluchové rozlišovanie a hudobná pamäť (Montessori zvončeky).',
      hu: 'Hallásfejlesztés és zenei memória (Montessori csengők).',
      de: 'Akustische Differenzierung und Tonhöhengedächtnis (Montessori-Glocken).',
      es: 'Discriminación auditiva y memoria melódica (Campanas Montessori).',
      it: 'Discriminazione uditiva e memoria musicale (Campanelli Montessori).',
      ar: 'التمييز السمعي والذاكرة الموسيقية (أجراس منتسوري).'
    }
  },
  17: {
    area: 'practical',
    aims: {
      en: 'Independence in dressing appropriately for weather conditions.',
      sk: 'Samostatnosť pri výbere oblečenia podľa počasia.',
      hu: 'Önállóság az időjárásnak megfelelő öltözködésben.',
      de: 'Selbstständigkeit bei der wettergerechten Kleidungswahl.',
      es: 'Autonomía para vestirse según el clima.',
      it: 'Autonomia nello scegliere i vestiti adatti al meteo.',
      ar: 'الاستقلالية في اختيار الملابس المناسبة للطقس.'
    }
  },
  18: {
    area: 'culture',
    aims: {
      en: 'Zoology recognition and figure-ground visual perception.',
      sk: 'Poznávanie zvierat a vnímanie tvaru na pozadí tieňa.',
      hu: 'Állatok felismerése és alak-háttér észlelés.',
      de: 'Zoologie-Kenntnis und Figur-Grund-Wahrnehmung.',
      es: 'Reconocimiento zoológico y percepción de figura y fondo.',
      it: 'Riconoscimento zoologico e percezione figura-sfondo.',
      ar: 'التعرف على الحيوانات والإدراك البصري للظلال.'
    }
  },
  19: {
    area: 'practical',
    aims: {
      en: 'Healthy nutrition awareness and sorting whole foods.',
      sk: 'Vnímanie zdravej výživy a triedenie ovocia a zeleniny.',
      hu: 'Egészséges táplálkozás és zöldség-gyümölcs válogatás.',
      de: 'Bewusstsein für gesunde Ernährung und Sortieren von Lebensmitteln.',
      es: 'Conciencia sobre alimentación saludable y clasificación de alimentos.',
      it: 'Educazione alimentare e classificazione di frutta e verdura.',
      ar: 'الوعي بالغذاء الصحي وتصنيف الفواكه والخضروات.'
    }
  },
  20: {
    area: 'math',
    aims: {
      en: 'Subitizing and calm visual counting in nature.',
      sk: 'Rýchle odhadovanie počtu a pokojné počítanie v prírode.',
      hu: 'Mennyiségbecslés és nyugodt számolás a természetben.',
      de: 'Simultane Mengenerfassung und ruhiges Zählen.',
      es: 'Subitización y conteo visual tranquilo en la naturaleza.',
      it: 'Subitizing e conteggio visivo calmo nella natura.',
      ar: 'الإدراك السريع للكمية والعد الهادئ في الطبيعة.'
    }
  },
  21: {
    area: 'practical',
    aims: {
      en: 'Community safety, self-regulation, and understanding road signals.',
      sk: 'Bezpečnosť v doprave, sebaovládanie a význam signálov.',
      hu: 'Közlekedésbiztonság, önszabályozás és jelzések megértése.',
      de: 'Verkehrssicherheit, Selbstregulation und Regelverständnis.',
      es: 'Seguridad vial, autorregulación y comprensión de señales.',
      it: 'Sicurezza stradale, autoregolazione e segnali.',
      ar: 'السلامة المرورية وضبط النفس وفهم الإشارات.'
    }
  },
  22: {
    area: 'culture',
    aims: {
      en: 'Emotional literacy and Peace Education: naming feelings.',
      sk: 'Emocionálna gramotnosť a pomenovanie vlastných pocitov.',
      hu: 'Érzelmi intelligencia: az érzések felismerése és megnevezése.',
      de: 'Emotionale Bildung und Friedenserziehung: Gefühle benennen.',
      es: 'Educación emocional y cultura de paz: nombrar sentimientos.',
      it: 'Educazione emotiva e alla pace: dare un nome alle emozioni.',
      ar: 'الذكاء العاطفي وتربية السلام: تسمية المشاعر.'
    }
  },
  23: {
    area: 'math',
    aims: {
      en: 'Rapid numeral symbol recognition from 1 to 9.',
      sk: 'Rýchle rozpoznávanie číselných symbolov od 1 do 9.',
      hu: 'Számjegyek gyors felismerése 1-től 9-ig.',
      de: 'Schnelles Erkennen der Ziffernsymbole von 1 bis 9.',
      es: 'Reconocimiento rápido de los símbolos numéricos del 1 al 9.',
      it: 'Riconoscimento rapido dei simboli numerici da 1 a 9.',
      ar: 'التمييز السريع لرموز الأرقام من ١ إلى ٩.'
    }
  },
  24: {
    area: 'culture',
    aims: {
      en: 'Botany & Zoology: understanding insects and their natural habitats.',
      sk: 'Prírodoveda: spoznávanie hmyzu a jeho prirodzeného domova.',
      hu: 'Természetismeret: rovarok és természetes élőhelyeik.',
      de: 'Biologie: Insekten und ihre natürlichen Lebensräume verstehen.',
      es: 'Botánica y zoología: insectos y sus hábitats naturales.',
      it: 'Botanica e zoologia: gli insetti e i loro habitat.',
      ar: 'علم النبات والحيوان: فهم الحشرات ومواطنها الطبيعية.'
    }
  },
  25: {
    area: 'sensorial',
    aims: {
      en: 'Discovering cause and effect by mixing primary colors into secondary.',
      sk: 'Objavovanie príčiny a následku miešaním základných farieb.',
      hu: 'Ok-okozat felfedezése az alapszínek keverésével.',
      de: 'Ursache und Wirkung beim Mischen der Grundfarben entdecken.',
      es: 'Descubrir causa y efecto al mezclar colores primarios.',
      it: 'Scoprire causa ed effetto mescolando i colori primari.',
      ar: 'اكتشاف السبب والنتيجة عبر مزج الألوان الأساسية.'
    }
  },
  26: {
    area: 'math',
    aims: {
      en: 'Fine-motor precision and sequential number connection 1–5.',
      sk: 'Jemná motorika a postupné spájanie čísel 1–5.',
      hu: 'Finommotorika és számok sorrendi összekötése 1–5.',
      de: 'Feinmotorik und Zahlenverbindung 1–5.',
      es: 'Motricidad fina y conexión secuencial del 1 al 5.',
      it: 'Motricità fine e collegamento sequenziale 1–5.',
      ar: 'المهارات الحركية الدقيقة وتوصيل الأرقام ١–٥.'
    }
  },
  27: {
    area: 'language',
    aims: {
      en: 'Alphabetical sequencing and predicting the next letter (Moveable Alphabet).',
      sk: 'Abecedné poradie a dopĺňanie chýbajúceho písmena.',
      hu: 'Ábécésorrend és a hiányzó betű felismerése.',
      de: 'Alphabetische Reihenfolge (Bewegliches Alphabet).',
      es: 'Secuencia alfabética (Alfabeto móvil).',
      it: 'Sequenza alfabetica (Alfabeto mobile).',
      ar: 'الترتيب الأبجدي وتوقع الحرف التالي (الأبجدية المتحركة).'
    }
  },
  28: {
    area: 'practical',
    aims: {
      en: 'Care of the Environment: sorting paper, glass, and compost.',
      sk: 'Starostlivosť o životné prostredie: triedenie odpadu.',
      hu: 'Környezettudatosság: szelektív hulladékgyűjtés.',
      de: 'Pflege der Umgebung: Mülltrennung und Recycling.',
      es: 'Cuidado del ambiente: separación de reciclaje y compost.',
      it: 'Cura dell’ambiente: raccolta differenziata.',
      ar: 'رعاية البيئة: فرز الورق والزجاج والسماد العضوي.'
    }
  },
  29: {
    area: 'sensorial',
    aims: {
      en: 'Visual symmetry and balanced artistic observation.',
      sk: 'Vnímanie symetrie a vyváženého vizuálneho vzoru.',
      hu: 'Vizuális szimmetria és esztétikai megfigyelés.',
      de: 'Visuelle Symmetrie und ästhetische Wahrnehmung.',
      es: 'Simetría visual y observación artística equilibrada.',
      it: 'Simmetria visiva e osservazione estetica.',
      ar: 'التناظر البصري والملاحظة الفنية المتوازنة.'
    }
  },
  30: {
    area: 'practical',
    aims: {
      en: 'Calm evening routine sequencing and emotional wind-down.',
      sk: 'Pokojný večerný rituál a príprava na spánok.',
      hu: 'Nyugodt esti rutin és elcsendesedés.',
      de: 'Ruhige Abendroutine und sanftes Zur-Ruhe-Kommen.',
      es: 'Rutina tranquila de noche y relajación.',
      it: 'Routine serale calma e rilassamento.',
      ar: 'الروتين المسائي الهادئ والاستعداد للنوم.'
    }
  }
};

export function getMontessoriInfo(gameId, lang) {
  const entry = GAME_MONTESSORI[gameId] || GAME_MONTESSORI[1];
  const areaLabel = MONTESSORI_AREAS[entry.area]?.[lang] || MONTESSORI_AREAS[entry.area]?.en || '';
  const aimText = entry.aims[lang] || entry.aims.en;
  return { area: entry.area, areaLabel, aimText };
}
