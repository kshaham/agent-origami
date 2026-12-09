import { useRef, useEffect, useCallback, useState, useImperativeHandle, forwardRef } from 'react';
import { useTheme } from '@/components/theme-provider';
import {
  createIdCounter,
  makePaper,
  snapshotPaper,
  restorePaper,
  resetPaper,
  buildFoldAnim,
  commitFold,
  FoldSide,
  buildFlipAnim,
  commitFlip,
  drawFlatPaperFaces,
  drawFoldingPaper,
  drawFlippingPaper,
  drawActiveOutline,
  localToScreen,
} from '@/lib/kami';

const PAPER_SIZE = 300;
const CREASE_LINE_EXTENT = 5000;

function drawCreaseLines(ctx, paper, lines, isLight) {
  if (lines.length === 0) return;

  ctx.save();

  // Clip to paper outline so lines don't bleed outside
  ctx.beginPath();
  for (const face of paper.faces) {
    const sv = face.verts.map((v) => localToScreen(paper, v));
    if (sv.length > 0) {
      ctx.moveTo(sv[0].x, sv[0].y);
      for (let i = 1; i < sv.length; i++) {
        ctx.lineTo(sv[i].x, sv[i].y);
      }
      ctx.closePath();
    }
  }
  ctx.clip();

  ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 5]);

  for (const line of lines) {
    const aLocal = {
      x: line.p.x - line.dir.x * CREASE_LINE_EXTENT,
      y: line.p.y - line.dir.y * CREASE_LINE_EXTENT,
    };
    const bLocal = {
      x: line.p.x + line.dir.x * CREASE_LINE_EXTENT,
      y: line.p.y + line.dir.y * CREASE_LINE_EXTENT,
    };
    const a = localToScreen(paper, aLocal);
    const b = localToScreen(paper, bLocal);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  ctx.restore();
}

const PAPER_STYLES = {
  light: { front: '#F5E6D3', back: '#E8D5C4', edge: 'rgba(0,0,0,0.16)' },
  dark: { front: '#3D3530', back: '#332D28', edge: 'rgba(255,255,255,0.2)' },
};

const PaperCanvas = forwardRef(function PaperCanvas({ onFoldComplete, onAnimatingChange, paperStyle }, ref) {
  const canvasRef = useRef(null);
  const paperRef = useRef(null);
  const foldAnimRef = useRef(null);
  const flipAnimRef = useRef(null);
  const undoStackRef = useRef([]);
  const factoryRef = useRef({
    nextFaceId: createIdCounter(1),
    nextPaperId: createIdCounter(1),
  });
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  // Crease animation refs
  const creaseModeRef = useRef(false);
  const creaseSnapshotRef = useRef(null);
  const foldDirectionRef = useRef(1); // 1 = forward, -1 = backward
  const creasePauseStartRef = useRef(0); // timestamp when pause began (0 = not pausing)
  const creaseLinesRef = useRef([]); // persistent crease lines [{p, dir}] in local coords
  const multiModeRef = useRef(false); // true during executeSubFolds to suppress per-fold callbacks

  const getStyle = useCallback(() => {
    if (paperStyle) {
      return isLightMode ? paperStyle.light : paperStyle.dark;
    }
    return isLightMode ? PAPER_STYLES.light : PAPER_STYLES.dark;
  }, [isLightMode, paperStyle]);

  // Initialize paper
  useEffect(() => {
    const style = getStyle();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width / (2 * (window.devicePixelRatio || 1));
    const cy = canvas.height / (2 * (window.devicePixelRatio || 1));
    paperRef.current = makePaper(factoryRef.current, style, cx, cy, PAPER_SIZE, PAPER_SIZE);
    undoStackRef.current = [];
  }, []);

  // Update paper style on theme change
  useEffect(() => {
    if (paperRef.current) {
      paperRef.current.style = getStyle();
    }
  }, [getStyle]);

  // Recenter paper when canvas resizes
  const recenterPaper = useCallback(() => {
    if (!paperRef.current || !canvasRef.current) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvasRef.current.width / dpr;
    const h = canvasRef.current.height / dpr;
    paperRef.current.pos = { x: w / 2, y: h / 2 };
  }, []);

  // Canvas sizing with ResizeObserver
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      recenterPaper();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    return () => observer.disconnect();
  }, [recenterPaper]);

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const loop = (timestamp) => {
      rafRef.current = requestAnimationFrame(loop);
      const dt = lastTimeRef.current ? (timestamp - lastTimeRef.current) / 1000 : 0.016;
      lastTimeRef.current = timestamp;

      const ctx = canvas.getContext('2d');
      if (!ctx || !paperRef.current) return;

      const dpr = window.devicePixelRatio || 1;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      // Advance fold animation
      if (foldAnimRef.current) {
        const anim = foldAnimRef.current;

        if (creaseModeRef.current) {
          // Crease animation: fold in, pause at peak, fold back out
          if (creasePauseStartRef.current > 0) {
            // During pause at peak — wait 250ms then reverse
            if (timestamp - creasePauseStartRef.current >= 250) {
              creasePauseStartRef.current = 0;
              foldDirectionRef.current = -1;
            }
          } else {
            anim.progress += (dt / anim.durationSeconds) * foldDirectionRef.current;

            if (foldDirectionRef.current === 1 && anim.progress >= 1) {
              // Reached peak — clamp and start pause
              anim.progress = 1;
              creasePauseStartRef.current = timestamp;
            } else if (foldDirectionRef.current === -1 && anim.progress <= 0) {
              // Fully reversed — save crease line, then restore paper from snapshot
              anim.progress = 0;
              creaseLinesRef.current.push({
                p: { x: anim.lineLocal.p.x, y: anim.lineLocal.p.y },
                dir: { x: anim.lineLocal.dir.x, y: anim.lineLocal.dir.y },
              });
              restorePaper(paperRef.current, creaseSnapshotRef.current);
              creaseSnapshotRef.current = null;
              creaseModeRef.current = false;
              foldAnimRef.current = null;
              setIsAnimating(false);
              onAnimatingChange?.(false);
              onFoldComplete?.();
            }
          }

          if (foldAnimRef.current) {
            drawFoldingPaper(ctx, paperRef.current, anim);
          } else {
            drawFlatPaperFaces(ctx, paperRef.current);
          }
        } else {
          // Normal fold animation
          anim.progress += dt / anim.durationSeconds;

          if (anim.progress >= 1) {
            anim.progress = 1;
            commitFold(paperRef.current, anim, factoryRef.current.nextFaceId);
            foldAnimRef.current = null;
            if (!multiModeRef.current) {
              setIsAnimating(false);
              onAnimatingChange?.(false);
              onFoldComplete?.();
            }
          }

          if (foldAnimRef.current) {
            drawFoldingPaper(ctx, paperRef.current, anim);
          } else {
            drawFlatPaperFaces(ctx, paperRef.current);
          }
        }
      } else if (flipAnimRef.current) {
        // Advance flip animation
        const anim = flipAnimRef.current;
        anim.progress += dt / anim.durationSeconds;

        if (anim.progress >= 1) {
          anim.progress = 1;
          commitFlip(paperRef.current, anim);
          flipAnimRef.current = null;
          setIsAnimating(false);
          onAnimatingChange?.(false);
        }

        if (flipAnimRef.current) {
          drawFlippingPaper(ctx, paperRef.current, anim);
        } else {
          drawFlatPaperFaces(ctx, paperRef.current);
        }
      } else {
        drawFlatPaperFaces(ctx, paperRef.current);
        // Draw persistent crease lines when paper is idle
        if (creaseLinesRef.current.length > 0) {
          drawCreaseLines(ctx, paperRef.current, creaseLinesRef.current, isLightMode);
        }
      }

      drawActiveOutline(ctx, paperRef.current);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [onFoldComplete, onAnimatingChange]);

  // Execute a fold given a line definition in local paper coords
  const executeFold = useCallback((foldDef) => {
    const paper = paperRef.current;
    if (!paper || foldAnimRef.current || flipAnimRef.current) return false;

    // Clear crease lines — paper geometry is changing
    creaseLinesRef.current = [];

    // Save snapshot for undo
    undoStackRef.current.push(snapshotPaper(paper));

    const result = buildFoldAnim(
      {
        paper,
        lineDirScreen: foldDef.lineDir,
        hingeScreen: paper.pos,
        foldSide: foldDef.foldSide ?? FoldSide.Front,
        durationSeconds: foldDef.durationSeconds,
      },
      { nextFaceId: factoryRef.current.nextFaceId },
    );

    if (result.kind === 'rejected') {
      undoStackRef.current.pop();
      return false;
    }

    foldAnimRef.current = result.anim;
    setIsAnimating(true);
    onAnimatingChange?.(true);
    return true;
  }, [onAnimatingChange]);

  // Execute a crease: fold in, pause, fold back out (visual only, no undo push)
  const executeCrease = useCallback((foldDef) => {
    const paper = paperRef.current;
    if (!paper || foldAnimRef.current || flipAnimRef.current) return false;

    // Save snapshot but NOT to undo stack — crease is visual-only
    creaseSnapshotRef.current = snapshotPaper(paper);

    const result = buildFoldAnim(
      {
        paper,
        lineDirScreen: foldDef.lineDir,
        hingeScreen: paper.pos,
        foldSide: foldDef.foldSide ?? FoldSide.Front,
        durationSeconds: foldDef.durationSeconds,
      },
      { nextFaceId: factoryRef.current.nextFaceId },
    );

    if (result.kind === 'rejected') {
      creaseSnapshotRef.current = null;
      return false;
    }

    creaseModeRef.current = true;
    foldDirectionRef.current = 1;
    creasePauseStartRef.current = 0;
    foldAnimRef.current = result.anim;
    setIsAnimating(true);
    onAnimatingChange?.(true);
    return true;
  }, [onAnimatingChange]);

  // Execute a sequence of sub-folds with delay between each
  const executeSubFolds = useCallback((subFolds, onAllComplete) => {
    // Clear crease lines — paper geometry is changing
    creaseLinesRef.current = [];
    multiModeRef.current = true;

    if (!subFolds || subFolds.length === 0) {
      multiModeRef.current = false;
      onAllComplete?.();
      return;
    }

    let index = 0;

    const doNext = () => {
      if (index >= subFolds.length) {
        multiModeRef.current = false;
        setIsAnimating(false);
        onAnimatingChange?.(false);
        onAllComplete?.();
        return;
      }

      const fold = subFolds[index];
      index++;

      const paper = paperRef.current;
      if (!paper) return;

      undoStackRef.current.push(snapshotPaper(paper));

      const result = buildFoldAnim(
        {
          paper,
          lineDirScreen: fold.lineDir,
          hingeScreen: paper.pos,
          foldSide: fold.foldSide ?? FoldSide.Front,
          durationSeconds: fold.durationSeconds,
        },
        { nextFaceId: factoryRef.current.nextFaceId },
      );

      if (result.kind === 'rejected') {
        undoStackRef.current.pop();
        doNext();
        return;
      }

      foldAnimRef.current = result.anim;
      setIsAnimating(true);
      onAnimatingChange?.(true);

      // Wait for this fold to complete, then do next
      const checkComplete = () => {
        if (!foldAnimRef.current) {
          setTimeout(doNext, 350);
        } else {
          requestAnimationFrame(checkComplete);
        }
      };
      requestAnimationFrame(checkComplete);
    };

    doNext();
  }, [onAnimatingChange]);

  const undo = useCallback(() => {
    if (foldAnimRef.current || flipAnimRef.current) return;
    const snap = undoStackRef.current.pop();
    if (snap && paperRef.current) {
      restorePaper(paperRef.current, snap);
    }
  }, []);

  const flip = useCallback(() => {
    if (foldAnimRef.current || flipAnimRef.current || !paperRef.current) return;
    undoStackRef.current.push(snapshotPaper(paperRef.current));
    flipAnimRef.current = buildFlipAnim(paperRef.current);
    setIsAnimating(true);
    onAnimatingChange?.(true);
  }, [onAnimatingChange]);

  const reset = useCallback(() => {
    if (foldAnimRef.current || flipAnimRef.current) return;
    if (!paperRef.current) return;
    multiModeRef.current = false;
    resetPaper(paperRef.current, factoryRef.current);
    undoStackRef.current = [];
    creaseLinesRef.current = [];
    // Reset ID counters
    factoryRef.current.nextFaceId = createIdCounter(1);
  }, []);

  // Expose methods to parent
  useImperativeHandle(ref, () => ({
    executeFold,
    executeCrease,
    executeSubFolds,
    undo,
    flip,
    reset,
    isAnimating: () => !!foldAnimRef.current || !!flipAnimRef.current,
    getUndoCount: () => undoStackRef.current.length,
  }), [executeFold, executeCrease, executeSubFolds, undo, flip, reset]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      style={{ touchAction: 'none' }}
    />
  );
});

export default PaperCanvas;
