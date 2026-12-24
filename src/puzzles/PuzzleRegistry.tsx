import { PuzzleId } from '../types/game';
import { PuzzleShell } from '../components/PuzzleShell';
import { P01FonteinVolgorde } from './P01FonteinVolgorde';
import { P02Winkelkist } from './P02Winkelkist';
import { P03Koekjesweegschaal } from './P03Koekjesweegschaal';
import { P04Koekjesvorm } from './P04Koekjesvorm';
import { P05Voorraadkast } from './P05Voorraadkast';
import { P06WiebeligeBrug } from './P06WiebeligeBrug';
import { P07GeurspoorDoolhof } from './P07GeurspoorDoolhof';
import { P08DrieKikkers } from './P08DrieKikkers';
import { P09KelderSchuifkisten } from './P09KelderSchuifkisten';
import { P10Muziekdoos } from './P10Muziekdoos';
import { P11Tandwielen } from './P11Tandwielen';
import { P12FinaleSamenSterk } from './P12FinaleSamenSterk';

export function PuzzleRegistry({ puzzleId }: { puzzleId: PuzzleId }) {
  return (
    <PuzzleShell
      puzzleId={puzzleId}
      renderPuzzle={(props) => {
        switch (puzzleId) {
          case 'P01':
            return <P01FonteinVolgorde {...props} />;
          case 'P02':
            return <P02Winkelkist {...props} />;
          case 'P03':
            return <P03Koekjesweegschaal {...props} />;
          case 'P04':
            return <P04Koekjesvorm {...props} />;
          case 'P05':
            return <P05Voorraadkast {...props} />;
          case 'P06':
            return <P06WiebeligeBrug {...props} />;
          case 'P07':
            return <P07GeurspoorDoolhof {...props} />;
          case 'P08':
            return <P08DrieKikkers {...props} />;
          case 'P09':
            return <P09KelderSchuifkisten {...props} />;
          case 'P10':
            return <P10Muziekdoos {...props} />;
          case 'P11':
            return <P11Tandwielen {...props} />;
          case 'P12':
            return <P12FinaleSamenSterk {...props} />;
        }
      }}
    />
  );
}
