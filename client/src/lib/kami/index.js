// Math
export { EPS, clamp, lerp, easeInOutCubic } from './math/scalars';
export { add2, sub2, mul2, dot2, len2, norm2, perp2, rotate2 } from './math/vec2';
export { v3, add3, sub3, mul3, dot3, cross3, len3, norm3, rotateAroundAxis, rotatePointAroundLine } from './math/vec3';

// Geometry
export { makeLine, signedDistanceToLine, reflectPoint } from './geom/line2';
export { clipPolyHalfPlane, cleanupPoly, signedPolyArea, polyArea, pointInPoly } from './geom/polygon';

// Paper
export { createIdCounter } from './paper/ids';
export { toggleSide, cloneFace, snapshotPaper, restorePaper, makeRectFace, makePaper, resetPaper } from './paper/model';
export { FoldSide, buildFoldAnim, commitFold } from './paper/fold';
export { buildFlipAnim, commitFlip } from './paper/flip';
export { localToScreen, screenToLocal } from './paper/space';
export { hitTestPaper } from './paper/hitTest';

// Render
export { drawFlatPaperFaces, drawFoldingPaper, drawFlippingPaper, drawActiveOutline } from './render/paper';
