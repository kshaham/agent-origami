import { pointInPoly } from '../geom/polygon';
import { screenToLocal } from './space';

export function hitTestPaper(p, screen) {
  const local = screenToLocal(p, screen);
  for (const f of p.faces) {
    if (pointInPoly(local, f.verts)) return true;
  }
  return false;
}
