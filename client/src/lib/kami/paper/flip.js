import { toggleSide } from './model';

const FLIP_DURATION_SECONDS = 0.5;

export function buildFlipAnim(paper) {
  let maxLayer = 0;
  for (const f of paper.faces) {
    maxLayer = Math.max(maxLayer, f.layer);
  }

  const originalFaces = paper.faces.map((f) => ({
    id: f.id,
    verts: f.verts.map((v) => ({ x: v.x, y: v.y })),
    up: f.up,
    layer: f.layer,
  }));

  return {
    paperId: paper.id,
    progress: 0,
    durationSeconds: FLIP_DURATION_SECONDS,
    originalFaces,
    maxLayer,
  };
}

export function commitFlip(paper, anim) {
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (const f of paper.faces) {
    for (const v of f.verts) {
      minX = Math.min(minX, v.x);
      maxX = Math.max(maxX, v.x);
      minY = Math.min(minY, v.y);
      maxY = Math.max(maxY, v.y);
    }
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const nx = -Math.cos(paper.rot);
  const ny = Math.sin(paper.rot);

  for (const f of paper.faces) {
    f.verts = f.verts.map((v) => {
      const dx = v.x - cx;
      const dy = v.y - cy;
      const dot = dx * nx + dy * ny;
      return {
        x: v.x - 2 * dot * nx,
        y: v.y - 2 * dot * ny,
      };
    });
    f.up = toggleSide(f.up);
    f.layer = anim.maxLayer - f.layer;
  }
}
