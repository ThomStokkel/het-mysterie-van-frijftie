import { DialogueScript } from '../types/game';

export const DIALOGUES: Record<string, DialogueScript> = {
  intro_plein: {
    id: 'intro_plein',
    lines: [
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Cookie! Gedroogde Cookie! Kom snel kijken! Frijftie is nergens meer te vinden in Pluchestad!',
        side: 'left',
      },
      {
        speaker: 'cookie',
        speakerName: 'Cookie (de Beer)',
        text: 'Snuf-snuf... O jee! Ik mis zijn lieve gestippelde doekje nu al. We moeten ons grote speurneusteam opstarten!',
        side: 'right',
      },
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'GRRR-hoera! Geen zorgen, Seipher! Met jouw winkel en onze omdraaikracht vinden we Frijftie gegarandeerd terug!',
        side: 'right',
      },
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Kijk rechtsonder: met het Omdraai-medaillon kun je ons op elk moment omdraaien tussen Cookie en Gedroogde Cookie. Zoek ook overal verstopte gouden muntjes voor upgrades in mijn winkel!',
        side: 'left',
      },
    ],
  },

  intro_p01: {
    id: 'intro_p01',
    lines: [
      {
        speaker: 'cookie',
        speakerName: 'Cookie (de Beer)',
        text: 'Wacht even... rond deze fontein ruikt het héél sterk naar Frijftie!',
        side: 'right',
      },
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Op de stenen staan vier symbolen. Kun jij als Cookie het geurspoor volgen en ze in de juiste volgorde aantikken?',
        side: 'left',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P01' },
  },

  intro_p02: {
    id: 'intro_p02',
    lines: [
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Mijn winkelkist zit muurvast achter twee zware blokken! En het slotje is superklein...',
        side: 'left',
      },
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'Laat die zware blokken maar aan mij over! En daarna mag Cookie het kleine slotje kietelen.',
        side: 'right',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P02' },
  },

  seipher_before_shop: {
    id: 'seipher_before_shop',
    lines: [
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Welkom in Seiphers Winkel! Verzamel munten in de puzzels en in elke kamer, dan maak ik jullie supersterk!',
        side: 'left',
      },
    ],
    afterAction: { type: 'shop' },
  },

  panda_cookie_talk: {
    id: 'panda_cookie_talk',
    lines: [
      {
        speaker: 'npc_panda',
        speakerName: 'Opa Pandabeer',
        text: 'Och, wat fijn dat jij er bent, lieve Cookie. Die leeuw met grote manen laat me altijd zo schrikken!',
        side: 'left',
      },
      {
        speaker: 'npc_panda',
        speakerName: 'Opa Pandabeer',
        text: 'Ik zag een schattig geel-oranje stipje voorbij dwarrelen... recht naar de Bakkerij! En psst: kijk eens hoog bij de lantaarn voor een blinkend muntje!',
        side: 'left',
      },
    ],
  },

  panda_lion_shy: {
    id: 'panda_lion_shy',
    lines: [
      {
        speaker: 'npc_panda',
        speakerName: 'Opa Pandabeer',
        text: 'Oei! Een echte leeuw met donkere manen! Ehm... ik ben een beetje verlegen. Kom misschien terug als je lieve zachte beer-vriend?',
        side: 'left',
      },
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'Hihi, ik bijt heus niet hoor! Maar ik draai me wel even om naar Cookie.',
        side: 'right',
      },
    ],
  },

  door_bakkerij_locked: {
    id: 'door_bakkerij_locked',
    lines: [
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Laten we eerst mijn winkelkist links openmaken! Dan pak ik de sleutel van de poort naar de Bakkerij.',
        side: 'left',
      },
    ],
  },

  intro_p03: {
    id: 'intro_p03',
    lines: [
      {
        speaker: 'npc_konijn',
        speakerName: 'Bakker Konijn',
        text: 'Hoi speurneuzen! Deze grote koekjespot weegt precies 18 gram. Help mij drie koekjes kiezen zodat de weegschaal mooi recht staat!',
        side: 'left',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P03' },
  },

  intro_p04: {
    id: 'intro_p04',
    lines: [
      {
        speaker: 'npc_konijn',
        speakerName: 'Bakker Konijn',
        text: 'Flapperdeflap! Mijn mooiste koekjesvorm viel op de grond. Passen de vier stukken samen weer in de bakplaat?',
        side: 'left',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P04' },
  },

  intro_p05: {
    id: 'intro_p05',
    lines: [
      {
        speaker: 'npc_konijn',
        speakerName: 'Bakker Konijn',
        text: 'Ik ben de sleutel van het Fluisterpark kwijt in deze kast! Maar achter de andere deurtjes staan wiebelpannen...',
        side: 'left',
      },
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'Slim idee! Ik geef één voorzichtige brul, dan horen we meteen waar het sleuteltje rinkelt!',
        side: 'right',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P05' },
  },

  konijn_talk: {
    id: 'konijn_talk',
    lines: [
      {
        speaker: 'npc_konijn',
        speakerName: 'Bakker Konijn',
        text: 'Ja hoor, dat lieve leeuwtje met zijn gele kraagje rende hier net voorbij! Er ligt zelfs nog een meelspoor van zijn staart richting het Fluisterpark.',
        side: 'left',
      },
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Top! Als we alle drie de puzzels hier oplossen, krijgen we het pad naar het park open!',
        side: 'right',
      },
    ],
  },

  door_park_locked: {
    id: 'door_park_locked',
    lines: [
      {
        speaker: 'npc_konijn',
        speakerName: 'Bakker Konijn',
        text: 'Het hekje naar het Fluisterpark gaat open zodra je alle drie mijn bakkerij-puzzels hebt opgelost! (Weegschaal, Koekjesvorm & Voorraadkast.)',
        side: 'left',
      },
    ],
  },

  intro_p06: {
    id: 'intro_p06',
    lines: [
      {
        speaker: 'cookie',
        speakerName: 'Cookie (de Beer)',
        text: 'Drie kleine knuffels willen over de wiebelige brug, maar het wordt al donker. Zullen we ze helpen met de lantaarn?',
        side: 'right',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P06' },
  },

  intro_p07: {
    id: 'intro_p07',
    lines: [
      {
        speaker: 'cookie',
        speakerName: 'Cookie (de Beer)',
        text: 'Snuf-snuf! Ik ruik een geel kraagje diep in de struiken! Maar er liggen dikke takken in de weg.',
        side: 'right',
      },
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'Teamwork! Jij ziet het geheime pad, en ik duw de takken voor ons aan de kant!',
        side: 'right',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P07' },
  },

  intro_p08: {
    id: 'intro_p08',
    lines: [
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Kijk die drie gekke kikkers! Ze weten welk pad Frijftie nam, maar precies één kikker spreekt de waarheid!',
        side: 'left',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P08' },
  },

  egel_cookie_talk: {
    id: 'egel_cookie_talk',
    lines: [
      {
        speaker: 'npc_egel',
        speakerName: 'Egeltje Prikkel',
        text: 'Hoi zachte Cookie! Ik durf alleen met jou te praten. Ik zag een geel ruche-kraagje voorbij fladderen richting het Speelgoedmuseum!',
        side: 'left',
      },
      {
        speaker: 'npc_egel',
        speakerName: 'Egeltje Prikkel',
        text: 'Oh, en vergeet niet om bij Professor Oehoe een sterke upgrade uit Seiphers Winkel mee te nemen!',
        side: 'left',
      },
    ],
  },

  egel_lion_shy: {
    id: 'egel_lion_shy',
    lines: [
      {
        speaker: 'npc_egel',
        speakerName: 'Egeltje Prikkel',
        text: 'Piek! Ik rol mezelf meteen op tot een stekelballetje! Draai alsjeblieft om naar de lieve beer!',
        side: 'left',
      },
    ],
  },

  door_museum_locked: {
    id: 'door_museum_locked',
    lines: [
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Los eerst alle drie de park-puzzels op (Brug, Geurspoor-Doolhof & De Drie Kikkers) om het Speelgoedmuseum te openen!',
        side: 'left',
      },
    ],
  },

  uil_talk: {
    id: 'uil_talk',
    lines: [
      {
        speaker: 'npc_uil',
        speakerName: 'Professor Oehoe',
        text: 'Oehoe-hoera! Welkom in mijn museum. Ik hoorde een zacht getik vanuit de Klokkentoren daarboven...',
        side: 'left',
      },
      {
        speaker: 'npc_uil',
        speakerName: 'Professor Oehoe',
        text: 'Maar de geheime torendeur zit dicht én is pikkedonker! Je hebt de Kelderkisten, de Muziekdoos én twee upgrades van Seipher nodig: Mega-Brul en Manen-Lantaarn!',
        side: 'left',
      },
    ],
  },

  intro_p09: {
    id: 'intro_p09',
    lines: [
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'Tijd voor spierballen! Deze twee kisten moeten precies op de gouden ster-tegels geschoven worden!',
        side: 'right',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P09' },
  },

  intro_p10: {
    id: 'intro_p10',
    lines: [
      {
        speaker: 'cookie',
        speakerName: 'Cookie (de Beer)',
        text: 'Wat een prachtige muziekdoos! De hoge klokjes zijn voor mijn zachte pootjes...',
        side: 'right',
      },
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'En de diepe koperen gongen zijn voor mij! Laten we het liedje samen naspelen!',
        side: 'right',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P10' },
  },

  tower_door_locked: {
    id: 'tower_door_locked',
    lines: [
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Deze deur naar de Klokkentoren is nog stevig dicht én pikkedonker! We hebben nodig: Puzzel 9 & 10 opgelost + in mijn winkel de Mega-Brul en de Manen-Lantaarn!',
        side: 'left',
      },
    ],
  },

  tower_door_open: {
    id: 'tower_door_open',
    lines: [
      {
        speaker: 'gedroogde_cookie',
        speakerName: 'Gedroogde Cookie (de Leeuw)',
        text: 'HOUD JE VAST! Mijn Manen-Lantaarn schijnt op het slot en daar komt mijn... MEGA-BRUL!! GRRRROAAAR!',
        side: 'right',
      },
      {
        speaker: 'cookie',
        speakerName: 'Cookie (de Beer)',
        text: 'Kijk daar in het stof! Een afdruk van Frijfties gele oorknoopje! Hij is hierboven in de Klokkentoren!',
        side: 'right',
      },
    ],
    afterAction: { type: 'unlock_scene', sceneId: 'klokkentoren' },
  },

  intro_p11: {
    id: 'intro_p11',
    lines: [
      {
        speaker: 'npc_muis',
        speakerName: 'Opwind-Muis TikTak',
        text: 'Piep! De grote stadsklok is gestopt en nu is het hier zo koud en stil... Kunnen jullie de 4 tandwielen op hun plek zetten?',
        side: 'left',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P11' },
  },

  tiktak_talk: {
    id: 'tiktak_talk',
    lines: [
      {
        speaker: 'npc_muis',
        speakerName: 'Opwind-Muis TikTak',
        text: 'O, is dat lieve gestippelde vriendje van jullie?! Het spijt me zó, piep! Mijn uurwerk klappertandde in de wind en ik dacht dat hij een warm dekentje was!',
        side: 'left',
      },
      {
        speaker: 'cookie',
        speakerName: 'Cookie (de Beer)',
        text: 'Geen probleem hoor, TikTak! Je bedoelde het heel lief. Kom, we helpen Frijftie samen weer vrij!',
        side: 'right',
      },
    ],
  },

  intro_p12: {
    id: 'intro_p12',
    lines: [
      {
        speaker: 'frijftie',
        speakerName: 'Frijftie',
        text: 'Knor-piep! Cookie! Gedroogde Cookie! Seipher! Ik hoorde jullie helemaal bovenin! Het luikje van het uurwerk zit alleen even klem!',
        side: 'left',
      },
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'We gaan je redden, Frijftie! Samen met onze sterkste omdraaikracht en mijn gouden sleutel!',
        side: 'right',
      },
    ],
    afterAction: { type: 'puzzle', puzzleId: 'P12' },
  },

  finale_celebration: {
    id: 'finale_celebration',
    lines: [
      {
        speaker: 'frijftie',
        speakerName: 'Frijftie',
        text: 'Jaaa!! Knuffels voor iedereen! Wat een geweldig speurteam zijn jullie!',
        side: 'left',
      },
      {
        speaker: 'npc_muis',
        speakerName: 'Opwind-Muis TikTak',
        text: 'Nu de klok weer draait, is het hier weer heerlijk warm. En ik krijg een eigen gebreid dekentje van Opa Pandabeer!',
        side: 'left',
      },
      {
        speaker: 'seipher',
        speakerName: 'Seipher',
        text: 'Kom allemaal terug naar het plein — ik trakteer op heel veel gouden honingkoekjes!',
        side: 'right',
      },
    ],
    afterAction: { type: 'finale' },
  },
};
