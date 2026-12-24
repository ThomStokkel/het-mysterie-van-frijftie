import { useEffect, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { soundEngine } from '../audio/soundEngine';

interface PieceDef {
  id: string;
  name: string;
  color: string;
  cells: Array<[number, number]>;
}

const PIECES: PieceDef[] = [
  { id: 'L1', name: 'Honing-Hoek', color: '#e6a83c', cells: [[0, 0], [1, 0], [0, 1]] }, // 3
  { id: 'L2', name: 'Karamel-Hoek', color: '#c76b3c', cells: [[0, 0], [1, 0], [1, 1]] }, // 3
  { id: 'B2', name: 'Choco-Stokje', color: '#4d968a', cells: [[0, 0], [1, 0]] }, // 2
  { id: 'K1', name: 'Gouden Knoop', color: '#d95d54', cells: [[0, 0]] }, // 1
]; // Total = 9 cells -> exact 3x3!

function rotateCells(cells: Array<[number, number]>, times: number): Array<[number, number]> {
  let out = cells.map(([x, y]) => [x, y] as [number, number]);
  for (let i = 0; i < times % 4; i++) {
    out = out.map(([x, y]) => [-y, x]);
    const minX = Math.min(...out.map(([x]) => x));
    const minY = Math.min(...out.map(([, y]) => y));
    out = out.map(([x, y]) => [x - minX, y - minY]);
  }
  return out;
}

export function P04Koekjesvorm({ onSolve, onMistake, resetToken }: PuzzleComponentProps) {
  const [board, setBoard] = useState<(string | null)[][]>([
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ]);
  const [selectedId, setSelectedId] = useState<string>('L1');
  const [rotation, setRotation] = useState<number>(0);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: 'Kies een stuk, draai het eventueel, en tik op een vakje van de 3×3 bakplaat!',
  });

  useEffect(() => {
    setBoard([
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ]);
    setSelectedId('L1');
    setRotation(0);
    setFeedback({
      kind: 'info',
      text: 'Kies een stuk, draai het eventueel, en tik op een vakje van de 3×3 bakplaat!',
    });
  }, [resetToken]);

  const placedIds = new Set(board.flat().filter(Boolean) as string[]);

  const removePiece = (id: string) => {
    soundEngine.playClick();
    setBoard((prev) => prev.map((row) => row.map((cell) => (cell === id ? null : cell))));
    setSelectedId(id);
  };

  const handleCellClick = (cx: number, cy: number) => {
    const existing = board[cy][cx];
    if (existing) {
      removePiece(existing);
      return;
    }
    const piece = PIECES.find((p) => p.id === selectedId);
    if (!piece) return;

    const cells = rotateCells(piece.cells, rotation);
    const cleanedBoard = board.map((row) => row.map((c) => (c === piece.id ? null : c)));

    const fits = cells.every(([dx, dy]) => {
      const tx = cx + dx;
      const ty = cy + dy;
      return tx >= 0 && tx < 3 && ty >= 0 && ty < 3 && cleanedBoard[ty][tx] === null;
    });

    if (!fits) {
      soundEngine.playWrong();
      onMistake();
      setFeedback({
        kind: 'warn',
        text: 'Dat stuk past daar niet helemaal! Probeer te draaien of kies een ander hoekje.',
      });
      return;
    }

    soundEngine.playClick();
    const next = cleanedBoard.map((r) => [...r]);
    cells.forEach(([dx, dy]) => {
      next[cy + dy][cx + dx] = piece.id;
    });
    setBoard(next);

    const remaining = PIECES.find((p) => p.id !== piece.id && !next.flat().includes(p.id));
    if (remaining) {
      setSelectedId(remaining.id);
      setRotation(0);
      setFeedback({ kind: 'info', text: 'Mooi gelegd! Nu het volgende stuk.' });
    } else if (next.flat().every(Boolean)) {
      onSolve();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div style={{ display: 'flex', gap: 22, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        {/* 3x3 Baking Tray */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 72px)',
            gridTemplateRows: 'repeat(3, 72px)',
            gap: 6,
            padding: 12,
            background: '#6b472d',
            borderRadius: 18,
            border: '4px solid #3d2413',
          }}
        >
          {board.map((row, y) =>
            row.map((cell, x) => {
              const piece = PIECES.find((p) => p.id === cell);
              return (
                <button
                  key={`${x}-${y}`}
                  type="button"
                  onClick={() => handleCellClick(x, y)}
                  aria-label={`Bakplaat vak ${x + 1},${y + 1}`}
                  style={{
                    borderRadius: 12,
                    border: '3px solid rgba(48,28,12,0.45)',
                    background: piece ? piece.color : '#f5e8ce',
                    color: '#fff',
                    fontWeight: 900,
                    fontSize: '0.85rem',
                  }}
                >
                  {piece ? piece.id : ''}
                </button>
              );
            })
          )}
        </div>

        {/* Piece Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {PIECES.map((p) => {
            const active = selectedId === p.id;
            const placed = placedIds.has(p.id);
            const preview = rotateCells(p.cells, active ? rotation : 0);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedId(p.id);
                  setRotation(0);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 12px',
                  borderRadius: 14,
                  border: `3px solid ${active ? '#2f7d7a' : '#c99d57'}`,
                  background: active ? '#e2f5f3' : '#fff',
                  opacity: placed && !active ? 0.65 : 1,
                  fontWeight: 800,
                }}
              >
                <svg viewBox="0 0 42 42" width="36" height="36">
                  {preview.map(([px, py]) => (
                    <rect
                      key={`${px}-${py}`}
                      x={4 + px * 17}
                      y={4 + py * 17}
                      width="15"
                      height="15"
                      rx="3"
                      fill={p.color}
                      stroke="#3d2413"
                      strokeWidth="2"
                    />
                  ))}
                </svg>
                <span>
                  {p.name} {placed ? '✓' : ''}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '7px 12px', fontSize: '0.88rem' }}
            onClick={() => {
              soundEngine.playClick();
              setRotation((r) => (r + 1) % 4);
            }}
          >
            <RotateCw size={16} /> Draai stuk 90°
          </button>
        </div>
      </div>
    </div>
  );
}
