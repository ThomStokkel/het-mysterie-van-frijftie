import { FormType, SceneId } from '../types/game';
import { PleinScene } from './scenes/PleinScene';
import { BakkerijScene } from './scenes/BakkerijScene';
import { ParkScene } from './scenes/ParkScene';
import { MuseumScene } from './scenes/MuseumScene';
import { KlokkentorenScene } from './scenes/KlokkentorenScene';

interface SceneArtworkProps {
  sceneId: SceneId;
  form: FormType;
  hasLantern?: boolean;
  hasSuperNose?: boolean;
  clockRunning?: boolean;
  frijftieFound?: boolean;
}

export function SceneArtwork({
  sceneId,
  form,
  hasLantern = false,
  hasSuperNose = false,
  clockRunning = false,
  frijftieFound = false,
}: SceneArtworkProps) {
  return (
    <div className="scene-artwork-wrap" aria-hidden="true">
      {sceneId === 'plein' && <PleinScene form={form} hasSuperNose={hasSuperNose} />}
      {sceneId === 'bakkerij' && <BakkerijScene form={form} />}
      {sceneId === 'park' && <ParkScene form={form} hasSuperNose={hasSuperNose} />}
      {sceneId === 'museum' && <MuseumScene form={form} hasLantern={hasLantern} />}
      {sceneId === 'klokkentoren' && (
        <KlokkentorenScene clockRunning={clockRunning} frijftieFound={frijftieFound} />
      )}
      <div className="scene-vignette" />
    </div>
  );
}
