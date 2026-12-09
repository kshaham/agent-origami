export function toggleSide(s) {
  return s === 'front' ? 'back' : 'front';
}

export function cloneFace(f) {
  return {
    id: f.id,
    verts: f.verts.map((v) => ({ x: v.x, y: v.y })),
    up: f.up,
    layer: f.layer,
  };
}

export function snapshotPaper(p) {
  return {
    pos: { x: p.pos.x, y: p.pos.y },
    rot: p.rot,
    scale: p.scale,
    faces: p.faces.map(cloneFace),
  };
}

export function restorePaper(p, snap) {
  p.pos = { x: snap.pos.x, y: snap.pos.y };
  p.rot = snap.rot;
  p.scale = snap.scale;
  p.faces = snap.faces.map(cloneFace);
}

export function makeRectFace(factory, w, h, up, layer) {
  const hw = w / 2;
  const hh = h / 2;
  const verts = [
    { x: -hw, y: -hh },
    { x: hw, y: -hh },
    { x: hw, y: hh },
    { x: -hw, y: hh },
  ];
  return { id: factory.nextFaceId(), verts, up, layer };
}

export function makePaper(factory, style, x, y, w, h) {
  return {
    id: factory.nextPaperId(),
    style,
    pos: { x, y },
    rot: 0,
    scale: 1,
    faces: [makeRectFace(factory, w, h, 'front', 0)],
    baseW: w,
    baseH: h,
  };
}

export function resetPaper(p, factory) {
  p.faces = [makeRectFace(factory, p.baseW, p.baseH, 'front', 0)];
  p.rot = 0;
  p.scale = 1;
}
