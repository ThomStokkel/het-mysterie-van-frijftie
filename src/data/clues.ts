import { ClueDefinition, ClueId } from '../types/game';

export const CLUES: Record<ClueId, ClueDefinition> = {
  stipje: {
    id: 'stipje',
    title: 'Een Geel-Oranje Stipje',
    locationName: 'Plein van de Zachte Lantaarns',
    summary: 'Een los piepklein geel-oranje stofstipje naast de fontein.',
    storyText:
      'Cookie rook meteen een vertrouwde geur bij de fontein! Dit stipje komt precies van Frijfties knuffeldoekje. Frijftie liep daarna richting Bakkerij De Gouden Knoop.',
    icon: '🟡',
  },
  meelspoor: {
    id: 'meelspoor',
    title: 'Meelsporen van een Staartje',
    locationName: 'Bakkerij De Gouden Knoop',
    summary: 'Een spoor van koekjesmeel en pootafdrukjes naar het park.',
    storyText:
      'Bakker Konijn zag Frijftie voorbij trippelen met een glimlach! In het meel staat een slingerend lijntje van Frijfties staartje, recht richting Het Fluisterpark.',
    icon: '🐾',
  },
  kraagje: {
    id: 'kraagje',
    title: 'Plukje Gele Ruche-Kraag',
    locationName: 'Het Fluisterpark & De Oude Brug',
    summary: 'Een zacht geel draadje uit Frijfties mooie halskraag.',
    storyText:
      'Dit draadje bleef haken aan een lage tak bij de brug! Op het bordje ernaast staan verse sporen die richting Het Oude Speelgoedmuseum wijzen.',
    icon: '🧣',
  },
  oorknoopje: {
    id: 'oorknoopje',
    title: 'Afdruk van een Oorknoopje',
    locationName: 'Het Oude Speelgoedmuseum',
    summary: 'Een rond afdrukje in het stof bij de trap naar de Klokkentoren.',
    storyText:
      'Dankzij Gedroogde Cookies Mega-Brul en Manen-Lantaarn ging de geheime deur open! In het stof staat precies de vorm van Frijfties beroemde gele oorknoopje.',
    icon: '🏷️',
  },
  frijftie_gevonden: {
    id: 'frijftie_gevonden',
    title: 'Frijftie is Terug!',
    locationName: 'De Klokkentoren van Pluchestad',
    summary: 'Opwind-Muis TikTak had Frijftie geleend als warm dekentje.',
    storyText:
      'Mysterie opgelost! De oude klok had het koud in de nachtwind, dus TikTak dacht dat Frijftie een heel mooi gestippeld dekentje was. Nu is iedereen weer samen op het plein!',
    icon: '💛',
  },
};

export const CLUE_ORDER: ClueId[] = [
  'stipje',
  'meelspoor',
  'kraagje',
  'oorknoopje',
  'frijftie_gevonden',
];
