import { norm2, rotate2 } from '../math/vec2';
import { reflectPoint, makeLine } from '../geom/line2';
import { clipPolyHalfPlane, polyArea, signedPolyArea } from '../geom/polygon';
import { toggleSide } from './model';
import { screenToLocal } from './space';

export const FoldSide = {
  Front: 1,
  Back: -1,
};

const MIN_FACE_AREA = 4;
const FOLD_DURATION_SECONDS = 0.46;
const FACE_KEY_PRECISION = 100;

export function determineFoldSide(_lineDirScreen, _hingeScreen) {
  return FoldSide.Front;
}

export function buildFoldAnim(input, deps) {
  const { paper, lineDirScreen, hingeScreen } = input;

  const hingeLocal = screenToLocal(paper, hingeScreen);
  const lineDirLocal = norm2(rotate2(lineDirScreen, -paper.rot));
  const lineLocal = makeLine(hingeLocal, lineDirLocal);

  const foldSide = input.foldSide ?? determineFoldSide(lineDirScreen, hingeScreen);

  const keepFaces = [];
  const movingFaces = [];

  let maxLayer = 0;
  for (const f of paper.faces) maxLayer = Math.max(maxLayer, f.layer);
  const foldedLayer = maxLayer + 1;

  for (const f of paper.faces) {
    const pos = clipPolyHalfPlane(f.verts, lineLocal, 1);
    const neg = clipPolyHalfPlane(f.verts, lineLocal, -1);

    const posOk = polyArea(pos) > MIN_FACE_AREA;
    const negOk = polyArea(neg) > MIN_FACE_AREA;

    if (posOk) {
      const piece = {
        id: deps.nextFaceId(),
        verts: pos,
        up: f.up,
        layer: f.layer,
      };
      (foldSide === FoldSide.Front ? movingFaces : keepFaces).push(piece);
    }
    if (negOk) {
      const piece = {
        id: deps.nextFaceId(),
        verts: neg,
        up: f.up,
        layer: f.layer,
      };
      (foldSide === FoldSide.Back ? movingFaces : keepFaces).push(piece);
    }
  }

  if (movingFaces.length === 0 && keepFaces.length === 0) {
    return { kind: 'rejected', reason: 'noIntersection' };
  }
  if (movingFaces.length === 0) {
    return { kind: 'rejected', reason: 'emptyMovingSide' };
  }
  if (keepFaces.length === 0) {
    return { kind: 'rejected', reason: 'emptyStationarySide' };
  }

  return {
    kind: 'built',
    anim: {
      paperId: paper.id,
      progress: 0,
      durationSeconds: input.durationSeconds ?? FOLD_DURATION_SECONDS,
      lineLocal,
      foldSide,
      keepFaces,
      movingFaces,
      foldedLayer,
    },
  };
}

export function commitFold(paper, anim, nextFaceId) {
  const newFaces = [];

  for (const f of anim.keepFaces) newFaces.push(f);

  let maxMovingLayer = 0;
  for (const f of anim.movingFaces) {
    maxMovingLayer = Math.max(maxMovingLayer, f.layer);
  }

  for (const f of anim.movingFaces) {
    const reflected = f.verts.map((p) => reflectPoint(p, anim.lineLocal));
    const newUp = toggleSide(f.up);
    const invertedLayer = maxMovingLayer - f.layer;
    const newLayer = anim.foldedLayer + invertedLayer;

    const nf = {
      id: nextFaceId(),
      verts: reflected,
      up: newUp,
      layer: newLayer,
    };
    newFaces.push(nf);
  }

  paper.faces = dedupeFaces(newFaces);
}

function dedupeFaces(faces) {
  const seen = new Set();
  const out = [];
  for (const f of faces) {
    const key = faceKey(f);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(f);
  }
  return out;
}

function faceKey(face) {
  if (face.verts.length === 0) return `${face.up}:${face.layer}:empty`;
  const verts = normalizeVerts(face.verts);
  const parts = verts.map((v) => `${round2(v.x)},${round2(v.y)}`);
  return `${face.up}:${face.layer}:${parts.join('|')}`;
}

function ensureCCW(verts) {
  const area = signedPolyArea(verts);
  return area < 0 ? [...verts].reverse() : [...verts];
}

function findLexicographicMinIndex(verts) {
  let minIdx = 0;
  for (let i = 1; i < verts.length; i++) {
    const curr = verts[i];
    const min = verts[minIdx];
    if (curr.y < min.y || (curr.y === min.y && curr.x < min.x)) {
      minIdx = i;
    }
  }
  return minIdx;
}

function rotateArray(arr, startIdx) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    out.push(arr[(startIdx + i) % arr.length]);
  }
  return out;
}

function normalizeVerts(verts) {
  if (verts.length < 2) return verts;
  const ccw = ensureCCW(verts);
  const startIdx = findLexicographicMinIndex(ccw);
  return rotateArray(ccw, startIdx);
}

function round2(v) {
  return Math.round(v * FACE_KEY_PRECISION) / FACE_KEY_PRECISION;
}
