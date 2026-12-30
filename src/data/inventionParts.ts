import { SceneId } from '../types/game';

export interface InventionPartDef {
  id: string;
  name: string;
  sceneId: SceneId;
  locationName: string;
  x: number; // percentage 0..100 on the painted 16:9 anime background
  y: number;
  hint: string;
  description: string;
}

export const INVENTION_PARTS: InventionPartDef[] = [
  {
    id: 'part_propeller',
    name: 'Koperen Propeller',
    sceneId: 'plein',
    locationName: 'Plein van de Zachte Lantaarns',
    x: 14,
    y: 20,
    hint: 'Glinstert hoog bij de grote koperen windmolen linksboven!',
    description: 'Zorgt dat Seiphers Stoom-Speurballon soepel door de wolken vaart.',
  },
  {
    id: 'part_kompas',
    name: 'Gouden Koekjes-Kompas',
    sceneId: 'bakkerij',
    locationName: 'Bakkerij De Gouden Knoop',
    x: 35,
    y: 14,
    hint: 'Kijk bij de ronde drukmeter aan de koperen stoombuis bovenin!',
    description: 'Wijst altijd recht naar het dichtstbijzijnde koekje én naar Frijftie!',
  },
  {
    id: 'part_zeil',
    name: 'Zijde-Stippen Zeil',
    sceneId: 'park',
    locationName: 'Het Fluisterpark & De Oude Brug',
    x: 67,
    y: 21,
    hint: 'Hangt ver in de lucht bij de tandwieltoren achter het park!',
    description: 'Een vederlicht geel-oranje gestippeld ballonzeil dat de wind vangt.',
  },
  {
    id: 'part_tandwiel',
    name: 'Kristallen Tandwiel',
    sceneId: 'museum',
    locationName: 'Het Oude Speelgoedmuseum',
    x: 27,
    y: 49,
    hint: 'Ligt verstopt bij het miniatuur-luchtschip in de glazen vitrine links!',
    description: 'Het glinsterende hart van de hele stoom-aandrijving.',
  },
  {
    id: 'part_stoomketel',
    name: 'Mini-Stoomketeltje',
    sceneId: 'klokkentoren',
    locationName: 'De Klokkentoren van Pluchestad',
    x: 7,
    y: 64,
    hint: 'Staat helemaal links op de grote koperen ketel in de klokkentoren!',
    description: 'Puf-puf! Maakt precies genoeg warme stoom voor een vrolijke vlucht.',
  },
];

export const INVENTION_PART_VALUE = 10;
export const INVENTION_BUILD_BONUS = 25;
