import { ShopItem } from '../types/game';
import { HINT_COOKIE_COST } from './constants';

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'super_speurneus',
    name: 'Super-Speurneus',
    forWhom: 'cookie',
    description:
      'Laat Frijfties geursporen feller oplichten én geeft verstopte munten een zacht gouden glinstertje!',
    costs: [30, 60],
    icon: '👃',
    seipherComment:
      'Haha, met deze neus-glans ruikt Cookie zelfs een koekje op twee straten afstand!',
  },
  {
    id: 'zachte_pootjes',
    name: 'Zachte Pootjes Plus',
    forWhom: 'cookie',
    description:
      'Geeft +5 bonusmunten als je een puzzel in één keer foutloos oplost!',
    costs: [45],
    icon: '🐾',
    seipherComment:
      'Speciaal geborstelde pootjes-zalf! Zo los je elk slotje supernetjes op.',
  },
  {
    id: 'honing_koekje',
    name: 'Honing-Koekje Detector',
    forWhom: 'cookie',
    description:
      'Zorgt dat je altijd +5 extra gouden munten verdient bij elke nieuwe puzzel!',
    costs: [50],
    icon: '🍯',
    seipherComment:
      'Mijn lievelingsgadget! Overal waar een puzzel zit, ruikt Cookie nu extra muntjes.',
  },
  {
    id: 'mega_brul',
    name: 'Mega-Brul',
    forWhom: 'gedroogde_cookie',
    description:
      'Een dappere superbrul die stevige sloten los trilt. Nodig voor de geheime deur in het Museum!',
    costs: [35, 70],
    icon: '📣',
    seipherComment:
      'Woooah, Gedroogde Cookie! Zorg wel dat mijn winkelpotjes niet omvallen als je oefent!',
    requiredHint: 'Nodig voor de Klokkentoren!',
  },
  {
    id: 'krakende_spierballen',
    name: 'Krakende Spierballen',
    forWhom: 'gedroogde_cookie',
    description:
      'Maakt Gedroogde Cookie extra sterk voor zware blokken in het Park en de Klokkentoren!',
    costs: [45],
    icon: '💪',
    seipherComment:
      'Kijk die manen glimmen! Nu voelt elke kist net zo licht als een kussentje.',
  },
  {
    id: 'manen_lantaarn',
    name: 'Manen-Lantaarn',
    forWhom: 'gedroogde_cookie',
    description:
      'Een knusse koperen lantaarn die donkere hoekjes in het Museum & de Klokkentoren verlicht!',
    costs: [55],
    icon: '🏮',
    seipherComment:
      'Zonder lantaarn is de torendeur pikdonker. Met deze straal je als een echte leeuwenkoning!',
    requiredHint: 'Nodig voor de Klokkentoren!',
  },
  {
    id: 'hint_cookie',
    name: 'Seiphers Hint-Koekje',
    forWhom: 'beide',
    description:
      'Geeft je een slimme tip tijdens een puzzel (maximaal 3 oplopende hints per puzzel).',
    costs: [HINT_COOKIE_COST],
    icon: '🍪',
    isConsumable: true,
    seipherComment:
      'Altijd handig om een koekje op zak te hebben! Knabbel erop en ik denk met je mee.',
  },
  {
    id: 'detective_outfit',
    name: 'Detective-Hoedje & Sjaal',
    forWhom: 'beide',
    description:
      'Een échte speurneus-hoed en warme sjaal die zichtbaar worden op Cookie en Gedroogde Cookie!',
    costs: [80],
    icon: '🎩',
    seipherComment:
      'Staat jullie zó chic! Net Professor Layton zelf, maar dan veel knuffeliger!',
  },
];
