// Crane piece geometry definitions for 3D assembly visualization.
// Each piece defines vertices (on Y=0 plane), fold axis, fold origin, and target fold angle.
// Per-step states control how much each piece has folded at each step.

export const PIECE_IDS = {
  BODY: 'body',
  WING_LEFT: 'wing-left',
  WING_RIGHT: 'wing-right',
  FLAP_LEFT: 'flap-left',
  FLAP_RIGHT: 'flap-right',
  TAIL: 'tail',
  NECK: 'neck',
  HEAD: 'head',
};

// Paper material colors matching the existing PaperPanel scheme
export const PAPER_COLORS = {
  light: { front: '#F5E6D3', back: '#E8D5C4' },
  dark: { front: '#3D3530', back: '#332D28' },
};

// Accent color per piece, mapping to agent components
export const PIECE_ACCENT_COLORS = {
  [PIECE_IDS.BODY]: '#3b82f6',       // blue - LLM/Model
  [PIECE_IDS.WING_LEFT]: '#f59e0b',  // amber - Tools
  [PIECE_IDS.WING_RIGHT]: '#f59e0b', // amber - Tools
  [PIECE_IDS.FLAP_LEFT]: '#8b5cf6',  // violet - Instructions
  [PIECE_IDS.FLAP_RIGHT]: '#8b5cf6', // violet - Instructions
  [PIECE_IDS.TAIL]: '#10b981',       // emerald - Knowledge
  [PIECE_IDS.NECK]: '#ef4444',       // red - Safety
  [PIECE_IDS.HEAD]: '#06b6d4',       // cyan - Evaluation
};

// Geometry definitions: vertices on Y=0 plane, fold parameters
export const PIECE_DEFINITIONS = {
  [PIECE_IDS.BODY]: {
    vertices: [
      [0, 0, -1],
      [0.55, 0, -0.35],
      [0.55, 0, 0.45],
      [0, 0, 0.9],
      [-0.55, 0, 0.45],
      [-0.55, 0, -0.35],
    ],
    foldAxis: [1, 0, 0],
    foldOrigin: [0, 0, 0.45],
    foldAngle: -15,
  },

  [PIECE_IDS.WING_LEFT]: {
    vertices: [
      [-0.55, 0, -0.35],
      [-0.55, 0, 0.45],
      [-1.9, 0, 0.05],
    ],
    foldAxis: [0, 0, 1],
    foldOrigin: [-0.55, 0, 0.05],
    foldAngle: -55,
  },

  [PIECE_IDS.WING_RIGHT]: {
    vertices: [
      [0.55, 0, -0.35],
      [0.55, 0, 0.45],
      [1.9, 0, 0.05],
    ],
    foldAxis: [0, 0, -1],
    foldOrigin: [0.55, 0, 0.05],
    foldAngle: -55,
  },

  [PIECE_IDS.FLAP_LEFT]: {
    vertices: [
      [-0.55, 0, -0.35],
      [-1.9, 0, 0.05],
      [-1.2, 0, -0.6],
    ],
    foldAxis: [-0.7, 0, -0.7],
    foldOrigin: [-1.22, 0, -0.15],
    foldAngle: -70,
  },

  [PIECE_IDS.FLAP_RIGHT]: {
    vertices: [
      [0.55, 0, -0.35],
      [1.9, 0, 0.05],
      [1.2, 0, -0.6],
    ],
    foldAxis: [0.7, 0, -0.7],
    foldOrigin: [1.22, 0, -0.15],
    foldAngle: -70,
  },

  [PIECE_IDS.TAIL]: {
    vertices: [
      [0, 0, 0.9],
      [0.3, 0, 0.45],
      [0, 0, 1.8],
      [-0.3, 0, 0.45],
    ],
    foldAxis: [1, 0, 0],
    foldOrigin: [0, 0, 0.9],
    foldAngle: -50,
  },

  [PIECE_IDS.NECK]: {
    vertices: [
      [0, 0, -1],
      [0.25, 0, -0.35],
      [0, 0, -2.0],
      [-0.25, 0, -0.35],
    ],
    foldAxis: [1, 0, 0],
    foldOrigin: [0, 0, -1],
    foldAngle: -75,
  },

  [PIECE_IDS.HEAD]: {
    vertices: [
      [0, 0, -2.0],
      [0.15, 0, -1.65],
      [0, 0, -2.5],
      [-0.15, 0, -1.65],
    ],
    foldAxis: [-1, 0, 0],
    foldOrigin: [0, 0, -2.0],
    foldAngle: -60,
  },
};

// Per-step fold progress for each piece (0 = flat, 1 = fully folded)
// Array index = step number (0-9)
export const STEP_FOLD_STATES = [
  // Step 0: All flat
  {
    [PIECE_IDS.BODY]: 0,
    [PIECE_IDS.WING_LEFT]: 0,
    [PIECE_IDS.WING_RIGHT]: 0,
    [PIECE_IDS.FLAP_LEFT]: 0,
    [PIECE_IDS.FLAP_RIGHT]: 0,
    [PIECE_IDS.TAIL]: 0,
    [PIECE_IDS.NECK]: 0,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 1: Body tilts up (LLM)
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 0,
    [PIECE_IDS.WING_RIGHT]: 0,
    [PIECE_IDS.FLAP_LEFT]: 0,
    [PIECE_IDS.FLAP_RIGHT]: 0,
    [PIECE_IDS.TAIL]: 0,
    [PIECE_IDS.NECK]: 0,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 2: Bridge - slight wing lift hints
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 0.1,
    [PIECE_IDS.WING_RIGHT]: 0.1,
    [PIECE_IDS.FLAP_LEFT]: 0,
    [PIECE_IDS.FLAP_RIGHT]: 0,
    [PIECE_IDS.TAIL]: 0,
    [PIECE_IDS.NECK]: 0,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 3: Inner flaps fold (Instructions)
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 0.1,
    [PIECE_IDS.WING_RIGHT]: 0.1,
    [PIECE_IDS.FLAP_LEFT]: 1,
    [PIECE_IDS.FLAP_RIGHT]: 1,
    [PIECE_IDS.TAIL]: 0,
    [PIECE_IDS.NECK]: 0,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 4: Tail folds up (Knowledge)
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 0.1,
    [PIECE_IDS.WING_RIGHT]: 0.1,
    [PIECE_IDS.FLAP_LEFT]: 1,
    [PIECE_IDS.FLAP_RIGHT]: 1,
    [PIECE_IDS.TAIL]: 1,
    [PIECE_IDS.NECK]: 0,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 5: Bridge - wings rising, neck starting
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 0.4,
    [PIECE_IDS.WING_RIGHT]: 0.4,
    [PIECE_IDS.FLAP_LEFT]: 1,
    [PIECE_IDS.FLAP_RIGHT]: 1,
    [PIECE_IDS.TAIL]: 1,
    [PIECE_IDS.NECK]: 0.2,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 6: Wings sweep up and spread (Tools)
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 1,
    [PIECE_IDS.WING_RIGHT]: 1,
    [PIECE_IDS.FLAP_LEFT]: 1,
    [PIECE_IDS.FLAP_RIGHT]: 1,
    [PIECE_IDS.TAIL]: 1,
    [PIECE_IDS.NECK]: 0.2,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 7: Neck folds steeply up (Safety)
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 1,
    [PIECE_IDS.WING_RIGHT]: 1,
    [PIECE_IDS.FLAP_LEFT]: 1,
    [PIECE_IDS.FLAP_RIGHT]: 1,
    [PIECE_IDS.TAIL]: 1,
    [PIECE_IDS.NECK]: 1,
    [PIECE_IDS.HEAD]: 0,
  },
  // Step 8: Head bends down, crane complete (Evaluation)
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 1,
    [PIECE_IDS.WING_RIGHT]: 1,
    [PIECE_IDS.FLAP_LEFT]: 1,
    [PIECE_IDS.FLAP_RIGHT]: 1,
    [PIECE_IDS.TAIL]: 1,
    [PIECE_IDS.NECK]: 1,
    [PIECE_IDS.HEAD]: 1,
  },
  // Step 9: Reveal - same as 8 (geometric crane crossfades to GLB)
  {
    [PIECE_IDS.BODY]: 1,
    [PIECE_IDS.WING_LEFT]: 1,
    [PIECE_IDS.WING_RIGHT]: 1,
    [PIECE_IDS.FLAP_LEFT]: 1,
    [PIECE_IDS.FLAP_RIGHT]: 1,
    [PIECE_IDS.TAIL]: 1,
    [PIECE_IDS.NECK]: 1,
    [PIECE_IDS.HEAD]: 1,
  },
];

// Which pieces are actively folding at each step (for emissive glow + particles)
export const STEP_ACTIVE_PIECES = [
  [],                                                          // 0: none
  [PIECE_IDS.BODY],                                           // 1: body
  [PIECE_IDS.WING_LEFT, PIECE_IDS.WING_RIGHT],               // 2: wings hint
  [PIECE_IDS.FLAP_LEFT, PIECE_IDS.FLAP_RIGHT],               // 3: flaps
  [PIECE_IDS.TAIL],                                           // 4: tail
  [PIECE_IDS.WING_LEFT, PIECE_IDS.WING_RIGHT, PIECE_IDS.NECK], // 5: wings + neck
  [PIECE_IDS.WING_LEFT, PIECE_IDS.WING_RIGHT],               // 6: wings
  [PIECE_IDS.NECK],                                           // 7: neck
  [PIECE_IDS.HEAD],                                           // 8: head
  [],                                                          // 9: reveal
];

// Camera positions and lookAt targets per step
export const STEP_CAMERA = [
  { position: [0, 5, 0.1],    lookAt: [0, 0, 0] },     // 0: top-down
  { position: [2.5, 3, 2.5],  lookAt: [0, 0, 0] },     // 1: angled for body
  { position: [-2, 2.5, 3],   lookAt: [0, 0, 0] },     // 2: rotated
  { position: [1.5, 2, 2],    lookAt: [0, 0, -0.2] },   // 3: closer for crease detail
  { position: [-1, 2.5, -2.5], lookAt: [0, 0, 0.5] },   // 4: see tail fold
  { position: [3, 3, 1],      lookAt: [0, 0, 0] },     // 5: wide view
  { position: [0, 2, 4],      lookAt: [0, 0, 0] },     // 6: frontal for wing spread
  { position: [2, 2.5, -1.5], lookAt: [0, 0, -0.8] },   // 7: angled for neck
  { position: [1, 2, -2],     lookAt: [0, 0, -1.2] },   // 8: close-up head
  { position: [3, 2, 3],      lookAt: [0, 0, 0] },     // 9: cinematic wide
];

// Step accent color for lighting
export const STEP_ACCENT_COLORS = [
  '#94a3b8', // 0: slate
  '#3b82f6', // 1: blue (LLM)
  '#64748b', // 2: gray (bridge)
  '#8b5cf6', // 3: violet (Instructions)
  '#10b981', // 4: emerald (Knowledge)
  '#64748b', // 5: gray (bridge)
  '#f59e0b', // 6: amber (Tools)
  '#ef4444', // 7: red (Safety)
  '#06b6d4', // 8: cyan (Evaluation)
  '#8b5cf6', // 9: violet (reveal)
];
