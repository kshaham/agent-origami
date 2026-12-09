/**
 * Programmatic SVG diagrams for each of the 12 balloon (water bomb) fold steps.
 *
 * Each diagram shows the paper's shape at that step with crease lines,
 * fold arrows, and annotations. Geometry is approximated from the fold
 * simulation output and tuned for visual clarity at ~200px.
 */

export default function BalloonStepDiagram({ step, accentColor = '#3b82f6', className }) {
  const fill = `${accentColor}30`;
  const fillLight = `${accentColor}18`;
  const crease = '#94a3b8';
  const arrowId = `bsd-${step}`;

  const content = STEPS[step] ?? STEPS[0];

  return (
    <svg
      viewBox="0 0 200 200"
      className={className ?? 'w-full max-w-[200px]'}
      role="img"
      aria-label={`Balloon fold step ${step}`}
    >
      <defs>
        <marker
          id={arrowId}
          markerWidth="8"
          markerHeight="6"
          refX="7"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 8 3, 0 6" fill={accentColor} />
        </marker>
      </defs>
      {content({ fill, fillLight, crease, color: accentColor, arrow: arrowId })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Step renderers                                                     */
/* ------------------------------------------------------------------ */

const SQ = '40,40 160,40 160,160 40,160';

const STEPS = [
  // 0 — Flat square
  ({ fill, color }) => (
    <polygon
      points={SQ}
      fill={fill}
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  ),

  // 1 — Square + diagonal crease (/)
  ({ fill, color, crease }) => (
    <>
      <polygon points={SQ} fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <line
        x1="40" y1="160" x2="160" y2="40"
        stroke={crease} strokeWidth="1.2" strokeDasharray="6 4"
      />
    </>
  ),

  // 2 — Square + X crease
  ({ fill, color, crease }) => (
    <>
      <polygon points={SQ} fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="40" y1="160" x2="160" y2="40" stroke={crease} strokeWidth="1.2" strokeDasharray="6 4" />
      <line x1="40" y1="40" x2="160" y2="160" stroke={crease} strokeWidth="1.2" strokeDasharray="6 4" />
    </>
  ),

  // 3 — Square + X + vertical crease
  ({ fill, color, crease }) => (
    <>
      <polygon points={SQ} fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="40" y1="160" x2="160" y2="40" stroke={crease} strokeWidth="1.2" strokeDasharray="6 4" />
      <line x1="40" y1="40" x2="160" y2="160" stroke={crease} strokeWidth="1.2" strokeDasharray="6 4" />
      <line x1="100" y1="40" x2="100" y2="160" stroke={crease} strokeWidth="1.2" strokeDasharray="6 4" />
    </>
  ),

  // 4 — Rectangle (folded in half) + fold arrow
  ({ fill, color, crease, arrow }) => (
    <>
      <polygon
        points="40,70 160,70 160,130 40,130"
        fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      <line x1="40" y1="70" x2="160" y2="70" stroke={crease} strokeWidth="1" strokeDasharray="4 3" />
      <path
        d="M 100,38 C 125,38 132,52 118,68"
        fill="none" stroke={color} strokeWidth="1.8"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
    </>
  ),

  // 5 — Triangle (waterbomb base) + collapse arrows
  //
  // The waterbomb base is a WIDE triangle with exactly 2:1 base-to-height ratio.
  // A square folded in half then collapsed along diagonals yields this shape.
  // T=(100,60), BL=(10,150), BR=(190,150) — base:180, height:90, ratio 2:1
  // This 2:1 ratio is critical: it makes the kite-fold diamond a perfect square.
  ({ fill, color, arrow }) => (
    <>
      <polygon
        points="100,60 10,150 190,150"
        fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* left collapse arrow */}
      <path
        d="M 4,102 C 10,120 22,128 36,118"
        fill="none" stroke={color} strokeWidth="1.8"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
      {/* right collapse arrow */}
      <path
        d="M 196,102 C 190,120 178,128 164,118"
        fill="none" stroke={color} strokeWidth="1.8"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
    </>
  ),

  // 6 — After one kite fold: left bottom corner folded up to apex
  //
  // Triangle: T=(100,60), BL=(10,150), BR=(190,150)
  // Left edge midpoint: ML=(55,105)   Right edge midpoint: MR=(145,105)
  // Bottom center: BC=(100,150)
  // Fold: BL folds up to T along crease ML-BC.
  // Visible outline (front layer): T, ML, BC, BR
  // Folded flap overlay: triangle ML, BL-reflected, BC
  // BL reflected across ML-BC crease lands at MR=(145,105)
  ({ fill, fillLight, color, crease, arrow }) => (
    <>
      {/* ghost: original triangle outline */}
      <polygon
        points="100,60 10,150 190,150"
        fill={fillLight} stroke={crease} strokeWidth="1" strokeDasharray="4 3"
        strokeLinejoin="round"
      />
      {/* visible front shape after fold: T, ML, BC, BR */}
      <polygon
        points="100,60 55,105 100,150 190,150"
        fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* fold crease: ML to BC */}
      <line x1="55" y1="105" x2="100" y2="150" stroke={crease} strokeWidth="1" strokeDasharray="4 3" />
      {/* folded flap overlay (BL reflected across ML-BC crease) */}
      <polygon
        points="55,105 145,105 100,150"
        fill={`${color}20`} stroke={color} strokeWidth="1"
        strokeLinejoin="round" strokeDasharray="3 2"
      />
      {/* arrow: BL corner folding up to apex */}
      <path
        d="M 15,153 C -5,112 5,72 90,63"
        fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
    </>
  ),

  // 7 — Diamond after both kite folds (front side only)
  //
  // Both bottom corners folded up to apex. With a 2:1 triangle the
  // kite folds produce a PERFECT SQUARE diamond (width = height = 90).
  // Diamond: T=(100,60), R=(145,105), B=(100,150), L=(55,105)
  ({ fill, fillLight, color, crease, arrow }) => (
    <>
      {/* ghost: original triangle */}
      <polygon
        points="100,60 10,150 190,150"
        fill={fillLight} stroke={crease} strokeWidth="1" strokeDasharray="4 3"
        strokeLinejoin="round"
      />
      {/* diamond shape — perfect square rotated 45 deg */}
      <polygon
        points="100,60 145,105 100,150 55,105"
        fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* center crease */}
      <line x1="100" y1="60" x2="100" y2="150" stroke={crease} strokeWidth="0.8" strokeDasharray="4 3" />
      {/* arrow: second corner (BR) folding up to apex */}
      <path
        d="M 185,153 C 205,112 195,72 110,63"
        fill="none" stroke={color} strokeWidth="1.8"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
    </>
  ),

  // 8 — Diamond after all 4 kite folds (front + back) + flip indicator
  //
  // All four corners folded up on both sides. Clean square diamond,
  // no ghost triangle. Shifted up for FLIP label.
  // Diamond: T=(100,50), R=(145,95), B=(100,140), L=(55,95)
  // Width=90, Height=90 — perfect square.
  ({ fill, color, crease, arrow }) => (
    <>
      <polygon
        points="100,50 145,95 100,140 55,95"
        fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* center crease */}
      <line x1="100" y1="50" x2="100" y2="140" stroke={crease} strokeWidth="0.8" strokeDasharray="4 3" />
      {/* curved flip arrow */}
      <path
        d="M 72,156 C 72,174 128,174 128,156"
        fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
      <text
        x="100" y="190" textAnchor="middle"
        fill={color} fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif"
      >
        FLIP
      </text>
    </>
  ),

  // 9 — Side flaps folded to center: tall narrow HEXAGON
  //
  // The left and right CORNERS of the diamond fold inward to the center line.
  // The fold crease bisects each diamond edge, creating straight vertical sides.
  // From diamond T=(100,50), R=(145,95), B=(100,140), L=(55,95):
  //   Mid of T-L: (78,73)    Mid of L-B: (78,118)
  //   Mid of T-R: (123,73)   Mid of R-B: (123,118)
  // Result: hexagon with pointed top/bottom and flat vertical sides.
  // Width = 45, Height = 90 — twice as tall as wide.
  ({ fill, color, crease, arrow }) => (
    <>
      <polygon
        points="100,50 78,73 78,118 100,140 123,118 123,73"
        fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* center crease */}
      <line x1="100" y1="50" x2="100" y2="140" stroke={crease} strokeWidth="0.8" strokeDasharray="4 3" />
      {/* ghost: original diamond outline showing where sides were */}
      <polygon
        points="100,50 145,95 100,140 55,95"
        fill="none" stroke={crease} strokeWidth="0.8" strokeDasharray="4 3"
        strokeLinejoin="round"
      />
      {/* inward arrows showing where L and R corners folded to center */}
      <path
        d="M 42,95 L 72,95"
        fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
      <path
        d="M 158,95 L 129,95"
        fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
    </>
  ),

  // 10 — Flip + tuck tabs into pockets to seal
  //
  // Same hexagonal shape. Small triangular tabs at top (the protruding
  // tips of the kite-fold flaps above the side fold lines) fold down
  // and tuck into the pockets created by the side folds in step 9.
  // Hexagon shifted up for FLIP+TUCK label:
  // (100,40), (78,63), (78,108), (100,130), (123,108), (123,63)
  ({ fill, color, crease, arrow }) => (
    <>
      {/* main body: hexagon below the tab fold line */}
      <polygon
        points="78,63 78,108 100,130 123,108 123,63"
        fill={fill} stroke={color} strokeWidth="1.5" strokeLinejoin="round"
      />
      {/* center crease on body */}
      <line x1="100" y1="63" x2="100" y2="130" stroke={crease} strokeWidth="0.8" strokeDasharray="4 3" />
      {/* left side flap folded inward (from step 9) — triangle pointing right */}
      <polygon
        points="78,73 100,95 78,118"
        fill={`${color}18`} stroke={color} strokeWidth="1"
        strokeLinejoin="round" strokeDasharray="3 2"
      />
      {/* right side flap folded inward (from step 9) — triangle pointing left */}
      <polygon
        points="123,73 100,95 123,118"
        fill={`${color}18`} stroke={color} strokeWidth="1"
        strokeLinejoin="round" strokeDasharray="3 2"
      />
      {/* left tab flap folded down over body, pointing inward */}
      <polygon
        points="78,63 100,63 100,86"
        fill={`${color}28`} stroke={color} strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* right tab flap folded down over body, pointing inward */}
      <polygon
        points="100,63 123,63 100,86"
        fill={`${color}28`} stroke={color} strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* tuck arrows: tabs sliding inward into pockets */}
      <path
        d="M 88,70 L 97,81"
        fill="none" stroke={color} strokeWidth="1.5"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
      <path
        d="M 112,70 L 103,81"
        fill="none" stroke={color} strokeWidth="1.5"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
      {/* flip + tuck label */}
      <path
        d="M 72,146 C 72,162 128,162 128,146"
        fill="none" stroke={color} strokeWidth="1.5"
        strokeLinecap="round" markerEnd={`url(#${arrow})`}
      />
      <text
        x="100" y="178" textAnchor="middle"
        fill={color} fontSize="9" fontWeight="600" fontFamily="system-ui, sans-serif"
      >
        FLIP + TUCK
      </text>
    </>
  ),

  // 11 — Inflate: puffy 3D cube balloon
  //
  // The sealed shape inflated into a cube. Shows the folded-in side flaps
  // and tab flaps visible on the front face of the cube.
  ({ fill, color, crease, arrow }) => (
    <>
      {/* puffy cube — nearly square with rounded corners */}
      <rect
        x="55" y="40" width="90" height="90" rx="18" ry="18"
        fill={fill} stroke={color} strokeWidth="1.5"
      />
      {/* left side flap folded inward — triangle pointing right */}
      <polygon
        points="64,55 100,85 64,115"
        fill={`${color}15`} stroke={color} strokeWidth="0.8"
        strokeLinejoin="round" strokeDasharray="3 2"
      />
      {/* right side flap folded inward — triangle pointing left */}
      <polygon
        points="136,55 100,85 136,115"
        fill={`${color}15`} stroke={color} strokeWidth="0.8"
        strokeLinejoin="round" strokeDasharray="3 2"
      />
      {/* left tab flap on top, pointing inward */}
      <polygon
        points="64,49 100,49 100,68"
        fill={`${color}20`} stroke={color} strokeWidth="0.8"
        strokeLinejoin="round" strokeDasharray="3 2"
      />
      {/* right tab flap on top, pointing inward */}
      <polygon
        points="100,49 136,49 100,68"
        fill={`${color}20`} stroke={color} strokeWidth="0.8"
        strokeLinejoin="round" strokeDasharray="3 2"
      />
      {/* inflate arrows radiating outward from center */}
      <path d="M 100,78 L 100,56" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" markerEnd={`url(#${arrow})`} opacity="0.7" />
      <path d="M 100,92 L 100,114" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" markerEnd={`url(#${arrow})`} opacity="0.7" />
      <path d="M 93,85 L 68,85" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" markerEnd={`url(#${arrow})`} opacity="0.7" />
      <path d="M 107,85 L 132,85" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" markerEnd={`url(#${arrow})`} opacity="0.7" />
      {/* blow hole at bottom */}
      <circle cx="100" cy="138" r="4" fill={color} opacity="0.35" />
      <text
        x="100" y="160" textAnchor="middle"
        fill={color} fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif"
      >
        INFLATE
      </text>
    </>
  ),
];
