import { lerp, EPS } from '../math/scalars';
import { signedDistanceToLine } from './line2';

const VERTEX_COLLAPSE_THRESHOLD = 0.25;
const COLLINEARITY_THRESHOLD = 0.05;

export function clipPolyHalfPlane(poly, line, keepSide) {
  if (poly.length < 3) return [];

  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];

    const da = signedDistanceToLine(a, line) * keepSide;
    const db = signedDistanceToLine(b, line) * keepSide;

    const aIn = da >= -EPS;
    const bIn = db >= -EPS;

    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = da / (da - db);
      out.push({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
    } else if (!aIn && bIn) {
      const t = da / (da - db);
      out.push({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
      out.push(b);
    }
  }

  return cleanupPoly(out);
}

function collapseNearbyVertices(poly) {
  if (poly.length < 2) return poly;

  const out = [];
  for (const p of poly) {
    const prev = out[out.length - 1];
    const dist = prev ? Math.hypot(p.x - prev.x, p.y - prev.y) : Infinity;
    if (dist > VERTEX_COLLAPSE_THRESHOLD) {
      out.push(p);
    }
  }

  if (out.length >= 2) {
    const first = out[0];
    const last = out[out.length - 1];
    if (Math.hypot(first.x - last.x, first.y - last.y) < VERTEX_COLLAPSE_THRESHOLD) {
      out.pop();
    }
  }

  return out;
}

function removeCollinearVertices(poly) {
  if (poly.length < 3) return poly;

  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const prev = poly[(i - 1 + poly.length) % poly.length];
    const curr = poly[i];
    const next = poly[(i + 1) % poly.length];

    const v1 = { x: curr.x - prev.x, y: curr.y - prev.y };
    const v2 = { x: next.x - curr.x, y: next.y - curr.y };

    const cross = v1.x * v2.y - v1.y * v2.x;
    if (Math.abs(cross) > COLLINEARITY_THRESHOLD) {
      out.push(curr);
    }
  }

  return out;
}

export function cleanupPoly(poly) {
  if (poly.length < 3) return [];

  const collapsed = collapseNearbyVertices(poly);
  if (collapsed.length < 3) return [];

  const cleaned = removeCollinearVertices(collapsed);
  if (cleaned.length < 3) return [];

  return cleaned;
}

export function signedPolyArea(poly) {
  if (poly.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    sum += p.x * q.y - q.x * p.y;
  }
  return sum * 0.5;
}

export function polyArea(poly) {
  return Math.abs(signedPolyArea(poly));
}

export function pointInPoly(pt, poly) {
  if (poly.length < 3) return false;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    const intersect =
      a.y > pt.y !== b.y > pt.y &&
      pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y + EPS) + a.x;
    if (intersect) inside = !inside;
  }
  return inside;
}
