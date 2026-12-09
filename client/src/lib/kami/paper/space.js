import { add2, mul2, rotate2, sub2 } from '../math/vec2';

export function localToScreen(paper, p) {
  const scaled = mul2(p, paper.scale);
  const r = rotate2(scaled, paper.rot);
  return add2(r, paper.pos);
}

export function screenToLocal(paper, p) {
  const d = sub2(p, paper.pos);
  const unscaled = mul2(d, 1 / paper.scale);
  return rotate2(unscaled, -paper.rot);
}
