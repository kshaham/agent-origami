import { EPS } from './scalars';

export const add2 = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });

export const sub2 = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });

export const mul2 = (a, s) => ({ x: a.x * s, y: a.y * s });

export const dot2 = (a, b) => a.x * b.x + a.y * b.y;

export const len2 = (a) => Math.hypot(a.x, a.y);

export const norm2 = (a) => {
  const l = len2(a);
  return l < EPS ? { x: 1, y: 0 } : { x: a.x / l, y: a.y / l };
};

export const perp2 = (a) => ({ x: -a.y, y: a.x });

export const rotate2 = (p, ang) => {
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c };
};
