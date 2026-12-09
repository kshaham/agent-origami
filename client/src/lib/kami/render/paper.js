import { clamp, easeInOutCubic } from '../math/scalars';
import { add2, mul2 } from '../math/vec2';
import { mul3, norm3, rotateAroundAxis, rotatePointAroundLine, v3 } from '../math/vec3';
import { localToScreen } from '../paper/space';
import { FoldSide } from '../paper/fold';

const PERSPECTIVE_FACTOR = 0.0022;
const SHADOW_INTENSITY = 0.28;
const HIGHLIGHT_INTENSITY = 0.1;
const FOLD_LINE_ALPHA = 0.4;
const FOLD_LINE_EXTENT = 5000;
const LIGHT_DIR = norm3({ x: -0.35, y: -0.25, z: 0.9 });

export function project3To2Local(p) {
  const persp = 1 / (1 + p.z * PERSPECTIVE_FACTOR);
  return { x: p.x * persp, y: p.y * persp };
}

export function drawFlatPaperFaces(ctx, paper) {
  const faces = [...paper.faces].sort((a, b) => a.layer - b.layer);

  for (const f of faces) {
    const screenVerts = f.verts.map((p) => localToScreen(paper, p));
    const color = f.up === 'front' ? paper.style.front : paper.style.back;
    shadeFace(ctx, screenVerts, color, { x: 0, y: 0, z: 1 });
  }
}

export function drawFoldingPaper(ctx, paper, anim) {
  const progress = easeInOutCubic(anim.progress);
  const angle = progress * Math.PI;
  const signedAngle = angle * (anim.foldSide === FoldSide.Front ? -1 : 1);

  const axisDirLocal3 = norm3({
    x: anim.lineLocal.dir.x,
    y: anim.lineLocal.dir.y,
    z: 0,
  });
  const axisPointLocal3 = {
    x: anim.lineLocal.p.x,
    y: anim.lineLocal.p.y,
    z: 0,
  };

  const baseNormal = v3(0, 0, 1);
  const normalRot = rotateAroundAxis(baseNormal, axisDirLocal3, signedAngle);
  const viewingBackOfStack = progress > 0.5;

  const maxKeepLayer = anim.keepFaces.reduce((m, f) => Math.max(m, f.layer), 0);
  const maxMovingLayer = anim.movingFaces.reduce((m, f) => Math.max(m, f.layer), 0);

  const movingGeometry = [];
  let stackZMax = 0;

  for (const f of anim.movingFaces) {
    const pts3 = f.verts.map((p) =>
      rotatePointAroundLine(
        { x: p.x, y: p.y, z: 0 },
        axisPointLocal3,
        axisDirLocal3,
        signedAngle,
      ),
    );
    const zAvg = pts3.reduce((s, p) => s + p.z, 0) / Math.max(1, pts3.length);
    stackZMax = Math.max(stackZMax, Math.abs(zAvg));
    movingGeometry.push({ face: f, pts3, zAvg });
  }

  const zSign = anim.foldSide === FoldSide.Front ? 1 : -1;
  const stackZSigned = zSign * Math.max(stackZMax, 0.01);

  const items = [];

  for (const f of anim.keepFaces) {
    const screenVerts = f.verts.map((p) => localToScreen(paper, p));
    const color = f.up === 'front' ? paper.style.front : paper.style.back;
    items.push({
      screenVerts,
      zAvg: 0,
      layer: f.layer,
      color,
      normal: { x: 0, y: 0, z: 1 },
    });
  }

  for (const { face: f, pts3 } of movingGeometry) {
    const projLocal = pts3.map(project3To2Local);
    const screenVerts = projLocal.map((pl) => localToScreen(paper, pl));

    const visibleSide = viewingBackOfStack
      ? f.up === 'front'
        ? 'back'
        : 'front'
      : f.up;

    const visibleNormal = viewingBackOfStack ? mul3(normalRot, -1) : normalRot;
    const color = visibleSide === 'front' ? paper.style.front : paper.style.back;

    const baseOffset = maxKeepLayer + 1;
    const effectiveLayer = viewingBackOfStack ? maxMovingLayer - f.layer : f.layer;
    const renderLayer = baseOffset + effectiveLayer;

    items.push({
      screenVerts,
      zAvg: stackZSigned,
      layer: renderLayer,
      color,
      normal: visibleNormal,
    });
  }

  const Z_EPSILON = 0.001;
  items.sort((a, b) => {
    const zDiff = a.zAvg - b.zAvg;
    if (Math.abs(zDiff) >= Z_EPSILON) {
      return zDiff;
    }
    return a.layer - b.layer;
  });

  for (const it of items) {
    shadeFace(ctx, it.screenVerts, it.color, it.normal);
  }

  // Draw fold line indicator
  ctx.save();
  ctx.globalAlpha = FOLD_LINE_ALPHA;
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1;

  const aLocal = add2(anim.lineLocal.p, mul2(anim.lineLocal.dir, -FOLD_LINE_EXTENT));
  const bLocal = add2(anim.lineLocal.p, mul2(anim.lineLocal.dir, FOLD_LINE_EXTENT));
  const aS = localToScreen(paper, aLocal);
  const bS = localToScreen(paper, bLocal);

  ctx.beginPath();
  ctx.moveTo(aS.x, aS.y);
  ctx.lineTo(bS.x, bS.y);
  ctx.stroke();
  ctx.restore();
}

let scratchCanvas;
let scratchCtx;

export function drawActiveOutline(ctx, paper) {
  const width = ctx.canvas.width;
  const height = ctx.canvas.height;

  if (
    !scratchCanvas ||
    scratchCanvas.width !== width ||
    scratchCanvas.height !== height
  ) {
    scratchCanvas = document.createElement('canvas');
    scratchCanvas.width = width;
    scratchCanvas.height = height;
    scratchCtx = scratchCanvas.getContext('2d');
  }

  if (!scratchCtx) return;

  scratchCtx.clearRect(0, 0, width, height);

  const isWhite = paper.style.edge.includes('255');
  scratchCtx.strokeStyle = isWhite ? '#ffffff' : '#000000';
  scratchCtx.lineWidth = 1;
  const targetAlpha = isWhite ? 0.2 : 0.16;

  for (const f of paper.faces) {
    const sv = f.verts.map((pt) => localToScreen(paper, pt));
    pathPoly(scratchCtx, sv);
    scratchCtx.stroke();
  }

  ctx.save();
  ctx.globalAlpha = targetAlpha;
  ctx.drawImage(scratchCanvas, 0, 0);
  ctx.restore();
}

function pathPoly(ctx, screenVerts) {
  if (screenVerts.length === 0) return;
  ctx.beginPath();
  ctx.moveTo(screenVerts[0].x, screenVerts[0].y);
  for (let i = 1; i < screenVerts.length; i++)
    ctx.lineTo(screenVerts[i].x, screenVerts[i].y);
  ctx.closePath();
}

function calculateLighting(normal) {
  const n = norm3(normal);
  const ndl = clamp(n.x * LIGHT_DIR.x + n.y * LIGHT_DIR.y + n.z * LIGHT_DIR.z, 0, 1);

  return {
    shadow: (1 - ndl) * SHADOW_INTENSITY,
    highlight: ndl * HIGHLIGHT_INTENSITY,
  };
}

function applyLightingOverlays(ctx, screenVerts, lighting) {
  const { shadow, highlight } = lighting;

  if (shadow > 0.001) {
    ctx.save();
    ctx.globalAlpha = shadow;
    ctx.fillStyle = '#000';
    pathPoly(ctx, screenVerts);
    ctx.fill();
    ctx.restore();
  }

  if (highlight > 0.001) {
    ctx.save();
    ctx.globalAlpha = highlight;
    ctx.fillStyle = '#fff';
    pathPoly(ctx, screenVerts);
    ctx.fill();
    ctx.restore();
  }
}

function shadeFace(ctx, screenVerts, baseColor, normal) {
  ctx.fillStyle = baseColor;
  pathPoly(ctx, screenVerts);
  ctx.fill();

  const lighting = calculateLighting(normal);
  applyLightingOverlays(ctx, screenVerts, lighting);
}

export function drawFlippingPaper(ctx, paper, anim) {
  const progress = easeInOutCubic(anim.progress);
  const angle = -progress * Math.PI;

  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (const f of anim.originalFaces) {
    for (const v of f.verts) {
      minX = Math.min(minX, v.x);
      maxX = Math.max(maxX, v.x);
      minY = Math.min(minY, v.y);
      maxY = Math.max(maxY, v.y);
    }
  }
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;

  const axisDirLocal = {
    x: Math.sin(paper.rot),
    y: Math.cos(paper.rot),
  };
  const axisDir = { x: axisDirLocal.x, y: axisDirLocal.y, z: 0 };
  const axisPoint = { x: centerX, y: centerY, z: 0 };

  const baseNormal = v3(0, 0, 1);
  const normalRot = rotateAroundAxis(baseNormal, axisDir, angle);
  const viewingBackSide = normalRot.z < 0;

  const items = [];
  const faces = [...anim.originalFaces].sort((a, b) => a.layer - b.layer);

  for (const f of faces) {
    const pts3 = f.verts.map((p) =>
      rotatePointAroundLine({ x: p.x, y: p.y, z: 0 }, axisPoint, axisDir, angle),
    );

    const projLocal = pts3.map(project3To2Local);
    const screenVerts = projLocal.map((pl) => localToScreen(paper, pl));

    const visibleSide = viewingBackSide
      ? f.up === 'front'
        ? 'back'
        : 'front'
      : f.up;

    const visibleNormal = viewingBackSide ? mul3(normalRot, -1) : normalRot;
    const color = visibleSide === 'front' ? paper.style.front : paper.style.back;

    const renderLayer = viewingBackSide ? anim.maxLayer - f.layer : f.layer;

    items.push({
      screenVerts,
      zAvg: 0,
      layer: renderLayer,
      color,
      normal: visibleNormal,
    });
  }

  items.sort((a, b) => a.layer - b.layer);

  for (const it of items) {
    shadeFace(ctx, it.screenVerts, it.color, it.normal);
  }
}
