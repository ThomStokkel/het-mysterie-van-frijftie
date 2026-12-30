import { PuzzleId, PuzzleMeta } from '../types/game';

export const PUZZLES_META: Record<PuzzleId, PuzzleMeta> = {
  P01: {
    id: 'P01',
    number: 1,
    title: 'Fontein-Volgorde',
    sceneId: 'plein',
    rewardCoins: 25,
    recommendedForm: 'beide',
    shortPrompt: 'Duw de mossteen weg als leeuw en los het geur-raadsel op als beer!',
    storyIntro:
      'Rond de oude dorpsfontein zitten 4 stenen knoppen en een geheim koperen bordje. Eén steen zit vast onder een zware mossteen!',
    solvedText:
      'Pling-plong! Het water kolkt open en onder de vierde steen ligt een geel-oranje stipje van Frijfties doekje verstopt!',
    hints: [
      'Draai eerst om naar Gedroogde Cookie (de leeuw) en tik op de zware mossteen bovenop de fontein om hem weg te duwen.',
      'Draai daarna om naar Cookie (de beer): zijn speurneus laat de 3 aanwijzingen op het koperen bordje oplichten!',
      'Pootafdruk is #1, Maan is #4, en het Koekje komt vóór de Ster. Dus: Pootafdruk → Koekje → Ster → Maan!',
    ],
    usesFlip: true,
  },
  P02: {
    id: 'P02',
    number: 2,
    title: 'De Vastzittende Winkelkist',
    sceneId: 'plein',
    rewardCoins: 30,
    recommendedForm: 'beide',
    shortPrompt: 'Duw de zware blokken weg als leeuw en open het slotje als beer!',
    storyIntro:
      'Seiphers winkelkist is dichtgeklapt achter twee loeizware blokken én heeft een heel fijn kietelslotje. Hier heb je beide kanten nodig!',
    solvedText:
      'Wauw! De winkelkist springt open! Seiphers Winkel én het pad naar Bakkerij De Gouden Knoop zijn nu open!',
    hints: [
      'Zware blokken kun je alleen wegschuiven als Gedroogde Cookie (de leeuw).',
      'Zodra beide blokken weg zijn, draai je weer om naar Cookie (de beer) voor de 3 kleine slotpinnetjes.',
      'Tik op alle 3 de glimmende kietelpinnetjes als Cookie om de kist open te klikken.',
    ],
    usesFlip: true,
  },
  P03: {
    id: 'P03',
    number: 3,
    title: 'De Koekjesweegschaal',
    sceneId: 'bakkerij',
    rewardCoins: 30,
    recommendedForm: 'cookie',
    shortPrompt: 'Kies precies 3 koekjes die samen exact 18 gram wegen.',
    storyIntro:
      'Bakker Konijns koekjespot weegt 18 gram. Help de koperen weegschaal precies in evenwicht brengen met 3 lekkere koekjes!',
    solvedText:
      'Ding-ding! De weegschaal staat kaarsrecht op 18 gram. Bakker Konijn geeft jullie een dikke duim!',
    hints: [
      'Kijk hoeveel gram je al op de rechterschaal hebt liggen en tel op tot 18.',
      'Probeer eerst het grote koekje van 9 gram: hoeveel moeten de andere twee samen zijn? (9!)',
      'Bijvoorbeeld 4 + 5 + 9 = 18, óf 5 + 6 + 7 = 18, óf 3 + 6 + 9 = 18!',
    ],
  },
  P04: {
    id: 'P04',
    number: 4,
    title: 'De Gebroken Koekjesvorm',
    sceneId: 'bakkerij',
    rewardCoins: 30,
    recommendedForm: 'cookie',
    shortPrompt: 'Vul alle 9 vakjes van de bakplaat met de 4 koekjesstukken.',
    storyIntro:
      'Oeps! De mooie vierkante bakvorm van 3×3 vakjes is in 4 puzzelstukken gevallen. Leg ze allemaal netjes terug!',
    solvedText:
      'Alle 9 vakjes passen tot op de millimeter! De geur van versgebakken koekjes vult de bakkerij.',
    hints: [
      'Sleep een koekjesstuk vanaf de werkbank op de koperen 3×3 bakplaat. Klik op de draaiknop (of druk op R) om het stuk een kwartslag te draaien!',
      'Begin met het grootste stuk (het L-stuk van 3 vakjes) in een hoek, bijvoorbeeld linksboven.',
      'Zet de balk van 2 vakjes langs de rand, het andere L-stuk in de tegenovergestelde hoek en vul het laatste vrije vakje met het 1×1 knoopje.',
    ],
  },
  P05: {
    id: 'P05',
    number: 5,
    title: 'De Rammelende Voorraadkast',
    sceneId: 'bakkerij',
    rewardCoins: 35,
    recommendedForm: 'beide',
    shortPrompt: 'Brul als leeuw om te horen waar het sleuteltje ligt, pak het als beer!',
    storyIntro:
      'Achter één deurtje ligt een sleuteltje en achter de andere staan wankele pannen! Brul eerst om te luisteren zonder iets om te stoten.',
    solvedText:
      'Rinkel-de-kinkel! Cookie pakte zachtjes het sleuteltje zonder één pan om te gooien!',
    hints: [
      'Draai om naar Gedroogde Cookie (de leeuw) en klik op de knop "Brul tegen de kast!".',
      'Kijk en luister welk deurtje met een vrolijk muzieknootje en gouden glans rinkelt (geen bonk!).',
      'Draai daarna om naar Cookie (de beer) en tik heel voorzichtig op dat rinkelende deurtje.',
    ],
    usesFlip: true,
  },
  P06: {
    id: 'P06',
    number: 6,
    title: 'De Wiebelige Brug',
    sceneId: 'park',
    rewardCoins: 35,
    recommendedForm: 'beide',
    shortPrompt: 'Breng alle 3 de knuffels over de brug in maximaal 7 minuten!',
    storyIntro:
      'Haasje (1 min), Beertje (2 min) en Schildpad (4 min) willen naar de overkant. Er kunnen maximaal 2 knuffels tegelijk mee én de lantaarn moet steeds mee!',
    solvedText:
      'Hoera! Alle drie veilig aan de overkant in precies de juiste tijd — geen minuut te laat!',
    hints: [
      'Als twee knuffels samen lopen, duurt het zo lang als de langzaamste van de twee.',
      'Laat het snelle Haasje (1 min) heen en weer lopen met de lantaarn!',
      'Stuur Haasje + Beertje (2 min) → Haasje terug (1 min) → Haasje + Schildpad (4 min) = precies 7 minuten!',
    ],
  },
  P07: {
    id: 'P07',
    number: 7,
    title: 'Het Geurspoor-Doolhof',
    sceneId: 'park',
    rewardCoins: 40,
    recommendedForm: 'beide',
    shortPrompt: 'Volg het gele geurspoor als beer en duw takken weg als leeuw!',
    storyIntro:
      'Tussen de struiken in het Fluisterpark liggen doornbosjes én omgevallen takken. Alleen door slim om te draaien kom je bij Frijfties kraagje!',
    solvedText:
      'Gevonden! Het gele ruche-draadje van Frijftie lag precies aan het einde van het geheime pad!',
    hints: [
      'Als Cookie (de beer) zie je welke tegels veilig geel oplichten (blijf van de doornstruiken af!).',
      'Kom je een dikke omgevallen tak tegen? Draai om naar Gedroogde Cookie (de leeuw) en tik op de tak om hem weg te duwen!',
      'Loop eerst naar rechts en beneden via de gloeiende tegels, duw de tak weg als leeuw en stap op het gele stipje rechtsonder.',
    ],
    usesFlip: true,
  },
  P08: {
    id: 'P08',
    number: 8,
    title: 'De Drie Kikkers',
    sceneId: 'park',
    rewardCoins: 35,
    recommendedForm: 'cookie',
    shortPrompt: 'Precies ÉÉN kikker spreekt de waarheid. Welk pad nam Frijftie?',
    storyIntro:
      'De drie vrolijke vijverkikkers weten waar Frijftie heen liep, maar twee maken een grapje! Kun jij uitzoeken wie de waarheid spreekt?',
    solvedText:
      'Scherp detectivewerk! Alleen Blauwe Plons sprak de waarheid: Frijftie ging echt naar RECHTS!',
    hints: [
      'Test elk pad één voor één en tel hoeveel kikkers dan gelijk hebben. Je zoekt precies 1 keer WAAR.',
      'Als Frijftie naar LINKS of MIDDEN ging, zou Gele Spring ("niet naar rechts") gelijk hebben én een andere kikker ook. Dat zijn er 2!',
      'Als Frijftie naar RECHTS ging: Rode Kwak (fout), Blauwe Plons (WAAR!), Gele Spring (fout). Dus: RECHTS!',
    ],
  },
  P09: {
    id: 'P09',
    number: 9,
    title: 'De Kelder-Schuifkisten',
    sceneId: 'museum',
    rewardCoins: 45,
    recommendedForm: 'gedroogde_cookie',
    shortPrompt: 'Duw de 2 houten kisten op de 2 gouden ster-tegels!',
    storyIntro:
      'In de hoek van het Speelgoedmuseum staan twee zware opwind-kisten voor het geheime luik. Gedroogde Cookie kan ze verplaatsen!',
    solvedText:
      'BUM-BA-DUM! Beide kisten staan precies op de gouden sterren en het kelderluik rammelt open!',
    hints: [
      'Zorg dat Gedroogde Cookie (de leeuw) actief is! Je kunt kisten alleen vooruit duwen, niet trekken.',
      'Duw een kist niet vast in een hoek waar geen ster ligt — en gebruik gerust "Terug" of "Reset" als je iets anders wilt proberen.',
      'Loop eerst bovenlangs of onderlangs achter de bovenste kist om hem naar de rechter ster te duwen, daarna de onderste kist naar zijn ster!',
    ],
    usesFlip: true,
  },
  P10: {
    id: 'P10',
    number: 10,
    title: 'Het Muziekdoos-Geheim',
    sceneId: 'museum',
    rewardCoins: 45,
    recommendedForm: 'beide',
    shortPrompt: 'Speel het licht- en klankpatroon na met klokjes (beer) en gongen (leeuw)!',
    storyIntro:
      'De antieke muziekdoos opent het slot van de toren alleen als je zijn melodie naspeelt: de zachte klokjes met Cookie, de diepe gongen met Gedroogde Cookie!',
    solvedText:
      'Prachtig gespeeld! De muziekdoos klingelt zijn blijde eindakkoord en de torendeur glanst zacht!',
    hints: [
      'Druk op "Speel melodie" en let goed op de volgorde van de knoppen én of er een Beer- of Leeuw-icoontje op staat.',
      'Blauwe/gouden klokjes aan de linkerkant = Cookie (beer). Bruine/koperen gongen rechts = Gedroogde Cookie (leeuw).',
      'Draai tussendoor rustig om met het Omdraai-medaillon — er zit geen tijdslimiet op!',
    ],
    usesFlip: true,
  },
  P11: {
    id: 'P11',
    number: 11,
    title: 'De Tandwielen van de Tijd',
    sceneId: 'klokkentoren',
    rewardCoins: 50,
    recommendedForm: 'gedroogde_cookie',
    shortPrompt: 'Zet de 4 tandwielen op de goede assen zodat de hele klok draait!',
    storyIntro:
      'Tussen de linker aandrijf-as en de rechter klokwijzer missen 4 tandwielen. Alleen op de juiste plek passen hun tanden precies in elkaar!',
    solvedText:
      'KRAK-TIK-TAK! De reusachtige stadsklok komt weer tot leven en maanlicht straalt op het nestje!',
    hints: [
      'Let op de kleuren en getallen op de lege assen: elke as heeft een klein ringetje dat bij de juiste maat past.',
      'Probeer een tandwiel op as A en klik op "Test klok" om te zien hoe ver de kracht komt.',
      'De volgorde van links naar rechts is: Klein (6) → Middel (8) → Groot (10) → Gouden (12)!',
    ],
  },
  P12: {
    id: 'P12',
    number: 12,
    title: 'Samen Sterk! (Finale)',
    sceneId: 'klokkentoren',
    rewardCoins: 75,
    recommendedForm: 'beide',
    shortPrompt: 'Gebruik Cookie, Gedroogde Cookie én Seiphers gouden sleutel om Frijftie te bevrijden!',
    storyIntro:
      'Frijftie zit lekker warm achter een vastgelopen uurwerk-hekje! Werk in 3 spannende stappen samen om hem veilig terug te halen!',
    solvedText:
      'FRIJFTIE IS GEVONDEN!! Cookie, Gedroogde Cookie en Seipher hebben het grote mysterie opgelost!',
    hints: [
      'Stap 1 (Cookie): Vind de 3 gloeiende gele stipjes door op de knipperende plekjes tussen de tandwielen te tikken en onthoud de 3 symbolen!',
      'Stap 2 (Gedroogde Cookie): Draai om naar de leeuw, trek de 2 klem-hendels om en druk op "Mega-Brul!".',
      'Stap 3 (Cookie): Voer de 3 symbolen in die je in Stap 1 vond (Ster → Maan → Knoop) en draai Seiphers gouden sleutel!',
    ],
    usesFlip: true,
  },
};

export const PUZZLE_ORDER: PuzzleId[] = [
  'P01',
  'P02',
  'P03',
  'P04',
  'P05',
  'P06',
  'P07',
  'P08',
  'P09',
  'P10',
  'P11',
  'P12',
];
