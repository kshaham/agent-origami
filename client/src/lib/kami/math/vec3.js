import { EPS } from './scalars';

export const v3 = (x = 0, y = 0, z = 0) => ({ x, y, z });

export const add3 = (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });

export const sub3 = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });

export const mul3 = (a, s) => ({ x: a.x * s, y: a.y * s, z: a.z * s });

export const dot3 = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;

export const cross3 = (a, b) => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
});

export const len3 = (a) => Math.hypot(a.x, a.y, a.z);

export const norm3 = (a) => {
  const l = len3(a);
  return l < EPS ? { x: 1, y: 0, z: 0 } : { x: a.x / l, y: a.y / l, z: a.z / l };
};

export function rotateAroundAxis(v, axisUnit, angle) {
  const k = axisUnit;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const term1 = mul3(v, cos);
  const term2 = mul3(cross3(k, v), sin);
  const term3 = mul3(k, dot3(k, v) * (1 - cos));
  return add3(add3(term1, term2), term3);
}

export function rotatePointAroundLine(p, linePoint, lineDirUnit, angle) {
  const v = sub3(p, linePoint);
  const vr = rotateAroundAxis(v, lineDirUnit, angle);
  return add3(linePoint, vr);
}
