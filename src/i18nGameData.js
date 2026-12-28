export const GAME_CONTENT = {
  'en-US': {
    numGlyphs: ['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    numWords: ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'],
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
  'en-GB': {
    numGlyphs: ['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    numWords: ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'],
    alphabet: [
      { letter: 'A', word: 'Apple', emoji: '🍎' },
      { letter: 'B', word: 'Biscuit', emoji: '🍪' },
      { letter: 'C', word: 'Cat', emoji: '🐱' },
      { letter: 'D', word: 'Dog', emoji: '🐶' },
      { letter: 'E', word: 'Egg', emoji: '🥚' },
      { letter: 'F', word: 'Fish', emoji: '🐟' },
      { letter: 'G', word: 'Garden', emoji: '🌻' },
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
      bedtime2: 'Tuck Owl into bed!',
      bedtime3: 'Time for bed!'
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
  'fr-FR': {
    numGlyphs: ['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    numWords: ['Zéro','Un','Deux','Trois','Quatre','Cinq','Six','Sept','Huit','Neuf','Dix','Onze','Douze','Treize','Quatorze','Quinze','Seize','Dix-sept','Dix-huit','Dix-neuf','Vingt'],
    alphabet: [
      { letter: 'A', word: 'Arbre', emoji: '🌳' },
      { letter: 'B', word: 'Ballon', emoji: '⚽' },
      { letter: 'C', word: 'Chat', emoji: '🐱' },
      { letter: 'D', word: 'Dauphin', emoji: '🐬' },
      { letter: 'E', word: 'Étoile', emoji: '⭐' },
      { letter: 'F', word: 'Fleur', emoji: '🌸' },
      { letter: 'L', word: 'Lune', emoji: '🌙' },
      { letter: 'M', word: 'Maison', emoji: '🏠' },
      { letter: 'P', word: 'Pomme', emoji: '🍎' },
      { letter: 'S', word: 'Soleil', emoji: '☀️' }
    ],
    trainSeqs: [
      { seq: ['A', 'B', 'C'], ans: 'D', choices: ['D', 'F', 'Z'] },
      { seq: ['E', 'F', 'G'], ans: 'H', choices: ['H', 'A', 'K'] },
      { seq: ['M', 'N', 'O'], ans: 'P', choices: ['P', 'B', 'T'] }
    ],
    prompts: {
      popLetter: 'Éclate la lettre {l} ({w}) !',
      popNumber: 'Éclate le chiffre {n} ({w}) !',
      findColor: 'Trouve le {c} !',
      findShape: 'Trouve la forme : {s} !',
      countItems: 'Combien y en a-t-il ? Compte !',
      tapEgg: 'Touche l’œuf {n} fois !',
      findBiggest: 'Touche le PLUS GRAND !',
      findSmallest: 'Touche le PLUS PETIT !',
      oddOneOut: 'Lequel ne va pas avec les autres ?',
      shadowOf: 'Trouve l’ombre de : {w} !',
      completePattern: 'Qu’est-ce qui vient ensuite ?',
      trainMissing: 'Quelle lettre vient ensuite ?',
      connectOrder: 'Touche dans l’ordre : {seq}',
      matchMirror: 'Complète l’aile du papillon !',
      listenXylo: 'Écoute et joue les notes !',
      bedtime1: 'Allume la lune de la nuit !',
      bedtime2: 'Mets le hibou au lit !',
      bedtime3: 'C’est l’heure de dormir !'
    },
    words: {
      apple: 'Pomme', banana: 'Banane', grapes: 'Raisin', rocket: 'Fusée',
      dog: 'Chien', cat: 'Chat', bunny: 'Lapin', car: 'Voiture',
      star: 'Étoile', moon: 'Lune', sun: 'Soleil', pizza: 'Pizza',
      lion: 'Lion', elephant: 'Éléphant', giraffe: 'Girafe', zebra: 'Zèbre', monkey: 'Singe',
      whale: 'Baleine', octopus: 'Poulpe', fish: 'Poisson',
      palm: 'Palmier', pineapple: 'Ananas', parrot: 'Perroquet', flower: 'Fleur', coconut: 'Noix de coco',
      lamp: 'Lampe', owl: 'Hibou', bed: 'Lit', sheep: 'Mouton', sleep: 'Sommeil'
    }
  },
  'sk-SK': {
    numGlyphs: ['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    numWords: ['Nula','Jeden','Dva','Tri','Štyri','Päť','Šesť','Sedem','Osem','Deväť','Desať','Jedenásť','Dvanásť','Trinásť','Štrnásť','Pätnásť','Šestnásť','Sedemnásť','Osemnásť','Devätnásť','Dvadsať'],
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
  'cs-CZ': {
    numGlyphs: ['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    numWords: ['Nula','Jedna','Dva','Tři','Čtyři','Pět','Šest','Sedm','Osm','Devět','Deset','Jedenáct','Dvanáct','Třináct','Čtrnáct','Patnáct','Šestnáct','Sedmnáct','Osmnáct','Devatenáct','Dvacet'],
    alphabet: [
      { letter: 'A', word: 'Auto', emoji: '🚗' },
      { letter: 'B', word: 'Balón', emoji: '⚽' },
      { letter: 'Č', word: 'Čepice', emoji: '🧢' },
      { letter: 'D', word: 'Dům', emoji: '🏠' },
      { letter: 'J', word: 'Jablko', emoji: '🍎' },
      { letter: 'K', word: 'Květina', emoji: '🌸' },
      { letter: 'L', word: 'Lev', emoji: '🦁' },
      { letter: 'M', word: 'Medvěd', emoji: '🐻' },
      { letter: 'S', word: 'Slunce', emoji: '☀️' },
      { letter: 'Ž', word: 'Žába', emoji: '🐸' }
    ],
    trainSeqs: [
      { seq: ['A', 'B', 'C'], ans: 'Č', choices: ['Č', 'Ž', 'K'] },
      { seq: ['C', 'Č', 'D'], ans: 'Ď', choices: ['Ď', 'A', 'M'] },
      { seq: ['S', 'Š', 'T'], ans: 'Ť', choices: ['Ť', 'B', 'O'] }
    ],
    prompts: {
      popLetter: 'Praskni písmeno {l} ({w})!',
      popNumber: 'Praskni číslo {n} ({w})!',
      findColor: 'Najdi barvu: {c}!',
      findShape: 'Najdi tvar: {s}!',
      countItems: 'Kolik jich je? Spočítej je!',
      tapEgg: 'Ťukni na vajíčko {n}krát!',
      findBiggest: 'Ťukni na NEJVĚTŠÍ!',
      findSmallest: 'Ťukni na NEJMENŠÍ!',
      oddOneOut: 'Co sem nepatří?',
      shadowOf: 'Najdi stín: {w}!',
      completePattern: 'Co následuje?',
      trainMissing: 'Které písmeno následuje?',
      connectOrder: 'Ťukej postupně: {seq}',
      matchMirror: 'Doplň křídlo motýla!',
      listenXylo: 'Poslouchej a zahraj tóny!',
      bedtime1: 'Rozsviť noční měsíc!',
      bedtime2: 'Ulož sovičku do postýlky!',
      bedtime3: 'Čas spát!'
    },
    words: {
      apple: 'Jablko', banana: 'Banán', grapes: 'Hrozny', rocket: 'Raketa',
      dog: 'Pejsek', cat: 'Kočka', bunny: 'Králíček', car: 'Auto',
      star: 'Hvězda', moon: 'Měsíc', sun: 'Slunce', pizza: 'Pizza',
      lion: 'Lev', elephant: 'Slon', giraffe: 'Žirafa', zebra: 'Zebra', monkey: 'Opice',
      whale: 'Velryba', octopus: 'Chobotnice', fish: 'Rybička',
      palm: 'Palma', pineapple: 'Ananas', parrot: 'Papoušek', flower: 'Květina', coconut: 'Kokos',
      lamp: 'Lampa', owl: 'Sova', bed: 'Postel', sheep: 'Ovečka', sleep: 'Spánek'
    }
  },
  'de-DE': {
    numGlyphs: ['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    numWords: ['Null','Eins','Zwei','Drei','Vier','Fünf','Sechs','Sieben','Acht','Neun','Zehn','Elf','Zwölf','Dreizehn','Vierzehn','Fünfzehn','Sechzehn','Siebzehn','Achtzehn','Neunzehn','Zwanzig'],
    alphabet: [
      { letter: 'A', word: 'Apfel', emoji: '🍎' },
      { letter: 'B', word: 'Ball', emoji: '⚽' },
      { letter: 'E', word: 'Elefant', emoji: '🐘' },
      { letter: 'F', word: 'Fisch', emoji: '🐟' },
      { letter: 'H', word: 'Haus', emoji: '🏠' },
      { letter: 'K', word: 'Katze', emoji: '🐱' },
      { letter: 'L', word: 'Löwe', emoji: '🦁' },
      { letter: 'M', word: 'Mond', emoji: '🌙' },
      { letter: 'S', word: 'Sonne', emoji: '☀️' },
      { letter: 'T', word: 'Traube', emoji: '🍇' }
    ],
    trainSeqs: [
      { seq: ['A', 'B', 'C'], ans: 'D', choices: ['D', 'F', 'Z'] },
      { seq: ['G', 'H', 'I'], ans: 'J', choices: ['J', 'A', 'K'] },
      { seq: ['M', 'N', 'O'], ans: 'P', choices: ['P', 'B', 'T'] }
    ],
    prompts: {
      popLetter: 'Zerplatze den Buchstaben {l} ({w})!',
      popNumber: 'Zerplatze die Zahl {n} ({w})!',
      findColor: 'Finde {c}!',
      findShape: 'Finde: {s}!',
      countItems: 'Wie viele sind es? Zähle!',
      tapEgg: 'Tippe {n}-mal auf das Ei!',
      findBiggest: 'Tippe auf das GRÖSSTE!',
      findSmallest: 'Tippe auf das KLEINSTE!',
      oddOneOut: 'Was passt nicht dazu?',
      shadowOf: 'Finde den Schatten von {w}!',
      completePattern: 'Was kommt als Nächstes?',
      trainMissing: 'Welcher Buchstabe kommt als Nächstes?',
      connectOrder: 'Tippe der Reihe nach: {seq}',
      matchMirror: 'Ergänze den Schmetterlingsflügel!',
      listenXylo: 'Hör zu und spiel die Töne!',
      bedtime1: 'Mach den Nachtmond an!',
      bedtime2: 'Leg die Eule ins Bett!',
      bedtime3: 'Zeit zum Schlafen!'
    },
    words: {
      apple: 'Apfel', banana: 'Banane', grapes: 'Traube', rocket: 'Rakete',
      dog: 'Hund', cat: 'Katze', bunny: 'Hase', car: 'Auto',
      star: 'Stern', moon: 'Mond', sun: 'Sonne', pizza: 'Pizza',
      lion: 'Löwe', elephant: 'Elefant', giraffe: 'Giraffe', zebra: 'Zebra', monkey: 'Affe',
      whale: 'Wal', octopus: 'Krake', fish: 'Fisch',
      palm: 'Palme', pineapple: 'Ananas', parrot: 'Papagei', flower: 'Blume', coconut: 'Kokosnuss',
      lamp: 'Lampe', owl: 'Eule', bed: 'Bett', sheep: 'Schaf', sleep: 'Schlaf'
    }
  },
  'hu-HU': {
    numGlyphs: ['0','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16','17','18','19','20'],
    numWords: ['Nulla','Egy','Kettő','Három','Négy','Öt','Hat','Hét','Nyolc','Kilenc','Tíz','Tizenegy','Tizenkettő','Tizenhárom','Tizennégy','Tizenöt','Tizenhat','Tizenhét','Tizennyolc','Tizenkilenc','Húsz'],
    alphabet: [
      { letter: 'A', word: 'Alma', emoji: '🍎' },
      { letter: 'B', word: 'Béka', emoji: '🐸' },
      { letter: 'C', word: 'Cica', emoji: '🐱' },
      { letter: 'E', word: 'Egér', emoji: '🐭' },
      { letter: 'H', word: 'Ház', emoji: '🏠' },
      { letter: 'K', word: 'Kutya', emoji: '🐶' },
      { letter: 'L', word: 'Labda', emoji: '⚽' },
      { letter: 'M', word: 'Hold', emoji: '🌙' },
      { letter: 'N', word: 'Nap', emoji: '☀️' },
      { letter: 'V', word: 'Virág', emoji: '🌸' }
    ],
    trainSeqs: [
      { seq: ['A', 'Á', 'B'], ans: 'C', choices: ['C', 'Z', 'K'] },
      { seq: ['D', 'E', 'É'], ans: 'F', choices: ['F', 'A', 'M'] },
      { seq: ['M', 'N', 'O'], ans: 'Ó', choices: ['Ó', 'B', 'T'] }
    ],
    prompts: {
      popLetter: 'Pukkaszd ki a(z) {l} betűt ({w})!',
      popNumber: 'Pukkaszd ki a(z) {n} számot ({w})!',
      findColor: 'Keresd meg: {c}!',
      findShape: 'Keresd a formát: {s}!',
      countItems: 'Hány van belőle? Számold meg!',
      tapEgg: 'Koppints a tojásra {n}-szer!',
      findBiggest: 'Koppints a LEGNAGYOBBRA!',
      findSmallest: 'Koppints a LEGKISEBBRE!',
      oddOneOut: 'Melyik nem illik ide?',
      shadowOf: 'Keresd az árnyékát: {w}!',
      completePattern: 'Mi következik?',
      trainMissing: 'Melyik betű következik?',
      connectOrder: 'Koppints sorrendben: {seq}',
      matchMirror: 'Egészítsd ki a pillangó szárnyát!',
      listenXylo: 'Hallgasd meg és játszd le!',
      bedtime1: 'Kapcsold be az éjszakai holdat!',
      bedtime2: 'Fektesd le a baglyot!',
      bedtime3: 'Ideje aludni!'
    },
    words: {
      apple: 'Alma', banana: 'Banán', grapes: 'Szőlő', rocket: 'Rakéta',
      dog: 'Kutya', cat: 'Cica', bunny: 'Nyuszi', car: 'Autó',
      star: 'Csillag', moon: 'Hold', sun: 'Nap', pizza: 'Pizza',
      lion: 'Oroszlán', elephant: 'Elefánt', giraffe: 'Zsiráf', zebra: 'Zebra', monkey: 'Majom',
      whale: 'Bálna', octopus: 'Polip', fish: 'Hal',
      palm: 'Pálmafa', pineapple: 'Ananász', parrot: 'Papagáj', flower: 'Virág', coconut: 'Kókusz',
      lamp: 'Lámpa', owl: 'Bagoly', bed: 'Ágy', sheep: 'Bárány', sleep: 'Alvás'
    }
  },
  ar: {
    numGlyphs: ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩','١٠','١١','١٢','١٣','١٤','١٥','١٦','١٧','١٨','١٩','٢٠'],
    numWords: ['صفر','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة','أحد عشر','اثنا عشر','ثلاثة عشر','أربعة عشر','خمسة عشر','ستة عشر','سبعة عشر','ثمانية عشر','تسعة عشر','عشرون'],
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
      { letter: 'ن', word: 'نجمة', emoji: '⭐' }
    ],
    trainSeqs: [
      { seq: ['أ', 'ب', 'ت'], ans: 'ث', choices: ['ث', 'م', 'ك'] },
      { seq: ['ج', 'ح', 'خ'], ans: 'د', choices: ['د', 'أ', 'و'] },
      { seq: ['س', 'ش', 'ص'], ans: 'ض', choices: ['ض', 'ب', 'ل'] }
    ],
    prompts: {
      popLetter: 'اضغط على حرف {l} ({w})!',
      popNumber: 'اضغط على الرقم {n} ({w})!',
      findColor: 'ابحث عن اللون {c}!',
      findShape: 'ابحث عن شكل {s}!',
      countItems: 'كم عددها؟ لنعد معاً!',
      tapEgg: 'اضغط على البيضة {n} مرات!',
      findBiggest: 'اضغط على الأكبر!',
      findSmallest: 'اضغط على الأصغر!',
      oddOneOut: 'أيهما لا ينتمي للمجموعة؟',
      shadowOf: 'ابحث عن ظل {w}!',
      completePattern: 'ماذا يأتي بعد ذلك؟',
      trainMissing: 'أي حرف يأتي تالياً؟',
      connectOrder: 'اضغط بالترتيب: {seq}',
      matchMirror: 'أكمل جناح الفراشة!',
      listenXylo: 'استمع واعزف النغمات!',
      bedtime1: 'أشعل قمر الليل!',
      bedtime2: 'ضع البومة في السرير!',
      bedtime3: 'حان وقت النوم!'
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
