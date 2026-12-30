import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GripHorizontal, RotateCw } from 'lucide-react';
import { PuzzleComponentProps } from '../components/PuzzleShell';
import { soundEngine } from '../audio/soundEngine';
import {
  canPlaceP04Piece,
  createEmptyP04Board,
  isP04BoardComplete,
  P04_PIECES,
  P04_SIZE,
  P04Board,
  P04PieceDef,
  placeP04Piece,
  removeP04Piece,
  rotateP04Cells,
} from './puzzleLogic';

const CELL_SIZE = 78;
const CELL_GAP = 6;
const CELL_STEP = CELL_SIZE + CELL_GAP;
const BOARD_PADDING = 14;
const BOARD_MARGIN_SLOP = 38;
const DRAG_THRESHOLD_PX = 6;

interface DragState {
  pieceId: string;
  clientX: number;
  clientY: number;
  startX: number;
  startY: number;
  moved: boolean;
  grabCellX: number;
  grabCellY: number;
  fromBoard: boolean;
}

function getPieceCenterOffset(cells: Array<[number, number]>): [number, number] {
  const maxX = Math.max(...cells.map(([x]) => x));
  const maxY = Math.max(...cells.map(([, y]) => y));
  return [maxX / 2, maxY / 2];
}

function CookieCellDeco({ pieceId }: { pieceId: string }) {
  if (pieceId === 'L1') {
    return (
      <>
        <span className="p04-crumb" style={{ top: '26%', left: '26%', background: '#8c5316' }} />
        <span className="p04-crumb" style={{ top: '62%', left: '60%', background: '#8c5316' }} />
        <span className="p04-crumb" style={{ top: '34%', left: '68%', background: '#fff3c4', width: 6, height: 6 }} />
      </>
    );
  }
  if (pieceId === 'L2') {
    return (
      <>
        <span className="p04-crumb" style={{ top: '30%', left: '58%', background: '#5e240d' }} />
        <span className="p04-crumb" style={{ top: '64%', left: '30%', background: '#5e240d' }} />
        <span className="p04-crumb" style={{ top: '54%', left: '68%', background: '#ffd9b8', width: 6, height: 6 }} />
      </>
    );
  }
  if (pieceId === 'B2') {
    return (
      <>
        <span className="p04-crumb" style={{ top: '32%', left: '34%', background: '#184039', width: 9, height: 9 }} />
        <span className="p04-crumb" style={{ top: '62%', left: '64%', background: '#184039', width: 8, height: 8 }} />
      </>
    );
  }
  return (
    <span className="p04-button-ring" aria-hidden="true">
      <span className="p04-button-hole" />
      <span className="p04-button-hole" />
      <span className="p04-button-hole" />
      <span className="p04-button-hole" />
    </span>
  );
}

function CookieMiniPreview({
  piece,
  cells,
  cellPx = 17,
  gapPx = 3,
}: {
  piece: P04PieceDef;
  cells: Array<[number, number]>;
  cellPx?: number;
  gapPx?: number;
}) {
  const maxX = Math.max(...cells.map(([x]) => x));
  const maxY = Math.max(...cells.map(([, y]) => y));
  const cols = maxX + 1;
  const rows = maxY + 1;
  const step = cellPx + gapPx;
  const width = cols * cellPx + maxX * gapPx;
  const height = rows * cellPx + maxY * gapPx;

  return (
    <div style={{ position: 'relative', width, height, flexShrink: 0 }}>
      {cells.map(([cx, cy]) => (
        <div
          key={`${cx}-${cy}`}
          className="p04-cookie-block is-mini"
          style={{
            position: 'absolute',
            left: cx * step,
            top: cy * step,
            width: cellPx,
            height: cellPx,
            background: `linear-gradient(145deg, ${piece.glaze} 0%, ${piece.color} 68%)`,
            borderColor: piece.edge,
          }}
        />
      ))}
    </div>
  );
}

export function P04Koekjesvorm({ onSolve, resetToken }: PuzzleComponentProps) {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [board, setBoard] = useState<P04Board>(() => createEmptyP04Board());
  const [rotations, setRotations] = useState<Record<string, number>>({
    L1: 0,
    L2: 0,
    B2: 0,
    K1: 0,
  });
  const [drag, setDrag] = useState<DragState | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'info' | 'warn'; text: string }>({
    kind: 'info',
    text: 'Sleep de 4 koekjesstukken op de koperen bakplaat! Klik op "Draai" (of toets R) om te draaien.',
  });

  useEffect(() => {
    setBoard(createEmptyP04Board());
    setRotations({ L1: 0, L2: 0, B2: 0, K1: 0 });
    setDrag(null);
    setFeedback({
      kind: 'info',
      text: 'Sleep de 4 koekjesstukken op de koperen bakplaat! Klik op "Draai" (of toets R) om te draaien.',
    });
  }, [resetToken]);

  const placedIds = useMemo(() => {
    const s = new Set<string>();
    board.forEach((row) =>
      row.forEach((cell) => {
        if (cell) s.add(cell);
      })
    );
    return s;
  }, [board]);

  const getActiveCells = useCallback(
    (pieceId: string, customRotations?: Record<string, number>) => {
      const piece = P04_PIECES.find((p) => p.id === pieceId)!;
      const rot = (customRotations ?? rotations)[pieceId] ?? 0;
      return rotateP04Cells(piece.cells, rot);
    },
    [rotations]
  );

  const boardWithoutDragged = useMemo(() => {
    if (!drag) return board;
    return removeP04Piece(board, drag.pieceId);
  }, [board, drag]);

  const computeDropTarget = useCallback(
    (d: DragState, customRotations?: Record<string, number>) => {
      const el = boardRef.current;
      if (!el) return { overBoard: false, anchorX: 0, anchorY: 0, valid: false, previewCells: [] as Array<[number, number]> };
      const rect = el.getBoundingClientRect();
      const overBoard =
        d.clientX >= rect.left - BOARD_MARGIN_SLOP &&
        d.clientX <= rect.right + BOARD_MARGIN_SLOP &&
        d.clientY >= rect.top - BOARD_MARGIN_SLOP &&
        d.clientY <= rect.bottom + BOARD_MARGIN_SLOP;

      if (!overBoard) {
        return { overBoard: false, anchorX: 0, anchorY: 0, valid: false, previewCells: [] as Array<[number, number]> };
      }

      const cells = getActiveCells(d.pieceId, customRotations);
      const scaleX = rect.width / (el.offsetWidth || rect.width);
      const scaleY = rect.height / (el.offsetHeight || rect.height);
      const originX = rect.left + (el.clientLeft + BOARD_PADDING) * scaleX;
      const originY = rect.top + (el.clientTop + BOARD_PADDING) * scaleY;
      const stepX = CELL_STEP * scaleX;
      const stepY = CELL_STEP * scaleY;
      const halfCellX = (CELL_SIZE / 2) * scaleX;
      const halfCellY = (CELL_SIZE / 2) * scaleY;

      const relX = d.clientX - originX - halfCellX;
      const relY = d.clientY - originY - halfCellY;
      const anchorX = Math.round(relX / stepX - d.grabCellX);
      const anchorY = Math.round(relY / stepY - d.grabCellY);

      const cleaned = removeP04Piece(board, d.pieceId);
      const valid = canPlaceP04Piece(cleaned, d.pieceId, cells, anchorX, anchorY);
      const previewCells = cells
        .map(([dx, dy]) => [anchorX + dx, anchorY + dy] as [number, number])
        .filter(([tx, ty]) => tx >= 0 && tx < P04_SIZE && ty >= 0 && ty < P04_SIZE);

      return { overBoard: true, anchorX, anchorY, valid, previewCells };
    },
    [board, getActiveCells]
  );

  const dragPreview = useMemo(() => {
    if (!drag || !drag.moved) return null;
    return computeDropTarget(drag);
  }, [drag, computeDropTarget]);

  // Keep refs for window event listeners so dragging never drops frames or reads stale state
  const dragRef = useRef<DragState | null>(null);
  dragRef.current = drag;
  const boardStateRef = useRef<P04Board>(board);
  boardStateRef.current = board;
  const rotationsRef = useRef<Record<string, number>>(rotations);
  rotationsRef.current = rotations;

  const rotatePiece = useCallback((pieceId: string) => {
    soundEngine.playClick();
    setRotations((prev) => {
      const nextRot = ((prev[pieceId] ?? 0) + 1) % 4;
      const updated = { ...prev, [pieceId]: nextRot };
      if (dragRef.current?.pieceId === pieceId) {
        const piece = P04_PIECES.find((p) => p.id === pieceId)!;
        const newCells = rotateP04Cells(piece.cells, nextRot);
        const [cx, cy] = getPieceCenterOffset(newCells);
        setDrag((cur) => (cur ? { ...cur, grabCellX: cx, grabCellY: cy } : cur));
      }
      return updated;
    });
  }, []);

  useEffect(() => {
    if (!drag) return;

    const handleMove = (e: PointerEvent) => {
      setDrag((cur) => {
        if (!cur) return null;
        const dist = Math.hypot(e.clientX - cur.startX, e.clientY - cur.startY);
        return {
          ...cur,
          clientX: e.clientX,
          clientY: e.clientY,
          moved: cur.moved || dist >= DRAG_THRESHOLD_PX,
        };
      });
    };

    const handleUp = (e: PointerEvent) => {
      const cur = dragRef.current;
      if (!cur) return;
      const finalDrag: DragState = {
        ...cur,
        clientX: e.clientX,
        clientY: e.clientY,
        moved: cur.moved || Math.hypot(e.clientX - cur.startX, e.clientY - cur.startY) >= DRAG_THRESHOLD_PX,
      };
      setDrag(null);

      // Quick tap / click without dragging
      if (!finalDrag.moved) {
        if (finalDrag.fromBoard) {
          soundEngine.playClick();
          setBoard((prev) => removeP04Piece(prev, finalDrag.pieceId));
          setFeedback({
            kind: 'info',
            text: 'Stuk teruggelegd op de werkbank. Sleep het naar een ander hoekje!',
          });
        } else {
          rotatePiece(finalDrag.pieceId);
          setFeedback({
            kind: 'info',
            text: 'Stuk 90° gedraaid! Sleep het nu op de koperen bakplaat.',
          });
        }
        return;
      }

      const target = computeDropTarget(finalDrag, rotationsRef.current);
      const piece = P04_PIECES.find((p) => p.id === finalDrag.pieceId)!;
      const cells = rotateP04Cells(piece.cells, rotationsRef.current[finalDrag.pieceId] ?? 0);

      if (target.overBoard && target.valid) {
        const next = placeP04Piece(
          boardStateRef.current,
          finalDrag.pieceId,
          cells,
          target.anchorX,
          target.anchorY
        );
        if (next) {
          soundEngine.playClick();
          setBoard(next);
          if (isP04BoardComplete(next)) {
            onSolve();
          } else {
            const left = P04_PIECES.filter((p) => !next.flat().includes(p.id)).length;
            setFeedback({
              kind: 'info',
              text:
                left === 1
                  ? 'Top! Nog maar 1 koekjesstuk over voor een volle bakplaat!'
                  : `Mooi gelegd! Nog ${left} stukken te gaan.`,
            });
          }
          return;
        }
      }

      if (target.overBoard && !target.valid) {
        soundEngine.playWrong();
        if (finalDrag.fromBoard) {
          setBoard((prev) => removeP04Piece(prev, finalDrag.pieceId));
        }
        setFeedback({
          kind: 'warn',
          text: 'Dat stuk past daar net niet! Draai het stuk met de draaiknop of toets R.',
        });
        return;
      }

      // Dropped outside the board -> cleanly return piece to tray
      if (finalDrag.fromBoard) {
        soundEngine.playClick();
        setBoard((prev) => removeP04Piece(prev, finalDrag.pieceId));
        setFeedback({
          kind: 'info',
          text: 'Stuk terug op de werkbank gezet.',
        });
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        if (dragRef.current) rotatePiece(dragRef.current.pieceId);
      }
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
      window.removeEventListener('keydown', handleKey);
    };
  }, [Boolean(drag), computeDropTarget, onSolve, rotatePiece]);

  const startTrayDrag = (piece: P04PieceDef, e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    const cells = getActiveCells(piece.id);
    const [cx, cy] = getPieceCenterOffset(cells);
    setDrag({
      pieceId: piece.id,
      clientX: e.clientX,
      clientY: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      grabCellX: cx,
      grabCellY: cy,
      fromBoard: false,
    });
  };

  const startBoardDrag = (pieceId: string, cellX: number, cellY: number, e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    // Find piece's top-left cell currently on board so the grabbed cell stays right under the pointer
    let minX = P04_SIZE;
    let minY = P04_SIZE;
    board.forEach((row, y) =>
      row.forEach((id, x) => {
        if (id === pieceId) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
        }
      })
    );
    setDrag({
      pieceId,
      clientX: e.clientX,
      clientY: e.clientY,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      grabCellX: cellX - minX,
      grabCellY: cellY - minY,
      fromBoard: true,
    });
  };

  const activeDragPiece = drag ? P04_PIECES.find((p) => p.id === drag.pieceId) ?? null : null;
  const activeDragCells = drag ? getActiveCells(drag.pieceId) : [];

  const getPreviewSet = () => {
    const map = new Map<string, boolean>();
    if (!dragPreview || !dragPreview.overBoard) return map;
    dragPreview.previewCells.forEach(([x, y]) => {
      map.set(`${x},${y}`, dragPreview.valid);
    });
    return map;
  };
  const previewMap = getPreviewSet();

  return (
    <div className="p04-layout">
      <div className={`puzzle-feedback ${feedback.kind}`}>{feedback.text}</div>

      <div className="p04-stage">
        {/* Brushed Copper 3x3 Baking Tray */}
        <div className="p04-tray-frame">
          <div className="p04-tray-label">3×3 Bakplaat</div>
          <div
            ref={boardRef}
            className="p04-copper-tray"
            style={{
              gridTemplateColumns: `repeat(${P04_SIZE}, ${CELL_SIZE}px)`,
              gridTemplateRows: `repeat(${P04_SIZE}, ${CELL_SIZE}px)`,
              gap: CELL_GAP,
              padding: BOARD_PADDING,
            }}
          >
            {/* Corner copper rivets */}
            <span className="p04-rivet tl" aria-hidden="true" />
            <span className="p04-rivet tr" aria-hidden="true" />
            <span className="p04-rivet bl" aria-hidden="true" />
            <span className="p04-rivet br" aria-hidden="true" />

            {boardWithoutDragged.map((row, y) =>
              row.map((cell, x) => {
                const piece = cell ? P04_PIECES.find((p) => p.id === cell) : null;
                const previewState = previewMap.get(`${x},${y}`);
                const hasRight = piece && boardWithoutDragged[y]?.[x + 1] === piece.id;
                const hasDown = piece && boardWithoutDragged[y + 1]?.[x] === piece.id;
                const hasLeft = piece && boardWithoutDragged[y]?.[x - 1] === piece.id;
                const hasUp = piece && boardWithoutDragged[y - 1]?.[x] === piece.id;

                return (
                  <div
                    key={`${x}-${y}`}
                    data-testid={`p04-cell-${x}-${y}`}
                    data-piece={cell ?? ''}
                    className={`p04-well ${
                      previewState === true
                        ? 'is-preview-ok'
                        : previewState === false
                          ? 'is-preview-bad'
                          : ''
                    }`}
                  >
                    {piece && (
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label={`${piece.name} op vak ${x + 1},${y + 1}`}
                        onPointerDown={(e) => startBoardDrag(piece.id, x, y, e)}
                        className="p04-cookie-block is-placed"
                        style={{
                          background: `linear-gradient(145deg, ${piece.glaze} 0%, ${piece.color} 68%)`,
                          borderColor: piece.edge,
                          borderTopLeftRadius: hasUp || hasLeft ? 6 : 16,
                          borderTopRightRadius: hasUp || hasRight ? 6 : 16,
                          borderBottomLeftRadius: hasDown || hasLeft ? 6 : 16,
                          borderBottomRightRadius: hasDown || hasRight ? 6 : 16,
                        }}
                      >
                        <CookieCellDeco pieceId={piece.id} />
                      </div>
                    )}
                    {previewState !== undefined && !piece && (
                      <div className={`p04-snap-indicator ${previewState ? 'ok' : 'bad'}`} />
                    )}
                  </div>
                );
              })
            )}
          </div>
          <div className="p04-count-pill">
            {placedIds.size} / {P04_PIECES.length} stukken geplaatst
          </div>
        </div>

        {/* Baker's Workbench Piece Tray */}
        <div className="p04-workbench">
          <div className="p04-workbench-title">
            <GripHorizontal size={16} /> Koekjesstukken (sleep ze!)
          </div>
          <div className="p04-pieces-list">
            {P04_PIECES.map((piece) => {
              const isPlaced = placedIds.has(piece.id);
              const isDraggingThis = drag?.pieceId === piece.id && drag.moved;
              const previewCells = getActiveCells(piece.id);
              return (
                <div
                  key={piece.id}
                  className={`p04-piece-card ${isPlaced ? 'is-placed' : ''} ${isDraggingThis ? 'is-dragging' : ''}`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    data-testid={`p04-tray-${piece.id}`}
                    aria-label={`Sleep ${piece.name} naar de bakplaat`}
                    className="p04-piece-grab"
                    onPointerDown={(e) => startTrayDrag(piece, e)}
                  >
                    <div className="p04-mini-stage">
                      <CookieMiniPreview piece={piece} cells={previewCells} cellPx={19} gapPx={3} />
                    </div>
                    <div className="p04-piece-meta">
                      <span className="p04-piece-name">{piece.name}</span>
                      <span className="p04-piece-sub">
                        {isPlaced ? 'Op plaat ✓' : `${piece.cells.length} vakjes`}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid={`p04-rotate-${piece.id}`}
                    className="p04-rotate-btn"
                    aria-label={`Draai ${piece.name} 90 graden`}
                    title="Draai 90° (of toets R)"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => rotatePiece(piece.id)}
                  >
                    <RotateCw size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live 1:1 Pointer Drag Ghost */}
      {drag && drag.moved && activeDragPiece && (
        <div
          className="p04-drag-ghost"
          aria-hidden="true"
          style={{
            left: drag.clientX - drag.grabCellX * CELL_STEP - CELL_SIZE / 2,
            top: drag.clientY - drag.grabCellY * CELL_STEP - CELL_SIZE / 2,
            width: CELL_STEP * 3,
            height: CELL_STEP * 3,
          }}
        >
          {activeDragCells.map(([cx, cy]) => (
            <div
              key={`${cx}-${cy}`}
              className="p04-cookie-block is-ghost"
              style={{
                position: 'absolute',
                left: cx * CELL_STEP,
                top: cy * CELL_STEP,
                width: CELL_SIZE,
                height: CELL_SIZE,
                background: `linear-gradient(145deg, ${activeDragPiece.glaze} 0%, ${activeDragPiece.color} 68%)`,
                borderColor: activeDragPiece.edge,
              }}
            >
              <CookieCellDeco pieceId={activeDragPiece.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
