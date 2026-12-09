import { dot2, mul2, norm2, perp2, sub2 } from '../math/vec2';

export function makeLine(p, dir) {
  const d = norm2(dir);
  return { p, dir: d, n: perp2(d) };
}

export function signedDistanceToLine(p, line) {
  return dot2(sub2(p, line.p), line.n);
}

export function reflectPoint(p, line) {
  const d = signedDistanceToLine(p, line);
  return sub2(p, mul2(line.n, 2 * d));
}
