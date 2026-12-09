/**
 * Paper Balloon (Water Bomb) fold step definitions for the Paper Simulator.
 *
 * The water bomb is a classic beginner origami model that uses a distinctive
 * "do on front, flip, repeat on back" pattern:
 *
 * 1. Crease pattern: 2 diagonals + 1 vertical
 * 2. Horizontal fold + collapse to waterbomb base (wide triangle)
 * 3. Kite folds on front (corners up to apex, making diamond)
 * 4. Flip + kite folds on back
 * 5. Side flaps to center
 * 6. Flip + tuck tabs
 * 7. Inflate
 *
 * Uses a HORIZONTAL fold + diagonal collapse to produce the waterbomb
 * base (wide triangle). This is fundamentally different from the crane's
 * VERTICAL fold + square collapse.
 *
 * Schema matches paperSimulatorSteps.js.
 * The paper starts as a 300x300 square centered at the canvas midpoint.
 */

const FRONT = 1;
const BACK = -1;

export const balloonSimulatorSteps = [
  // Step 0: Display flat paper
  {
    step: 0,
    title: 'Start with a Square',
    instruction:
      'Begin with a square sheet of paper, colored side facing up. This colored side will become the outside of the balloon.',
    tip: 'Any square paper works. Thin paper inflates more easily at the end.',
    type: 'display',
    buttonLabel: null,
    expectation: null,
    accentColor: '#94a3b8',
  },

  // Step 1: Diagonal crease (/)
  {
    step: 1,
    title: 'Diagonal Crease (/)',
    instruction:
      'Fold the paper diagonally from the bottom-left corner to the top-right corner, crease firmly, then unfold.',
    tip: 'This is the first of three guide creases. Sharp creases make the collapse much easier.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: -1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper will fold diagonally, pause, then unfold.',
    accentColor: '#3b82f6',
  },

  // Step 2: Diagonal crease (\)
  {
    step: 2,
    title: 'Diagonal Crease (\\)',
    instruction:
      'Fold along the other diagonal from the top-left to the bottom-right, then unfold. You now have an X crease pattern.',
    tip: 'Two diagonal creases form an X through the center.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper will fold the other diagonal, pause, then unfold.',
    accentColor: '#3b82f6',
  },

  // Step 3: Vertical crease
  {
    step: 3,
    title: 'Vertical Crease',
    instruction:
      'Fold the left edge over to the right edge, crease, then unfold. This adds a vertical guide through the center, completing the crease pattern.',
    tip: 'All three crease lines are now visible -- an X with a vertical line through the center.',
    type: 'crease',
    foldDef: { lineDir: { x: 0, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds vertically, pauses, then unfolds.',
    accentColor: '#8b5cf6',
  },

  // Step 4: Fold in half horizontally (stays folded) -- WATERBOMB SPECIFIC
  {
    step: 4,
    title: 'Fold in Half',
    instruction:
      'Fold the top edge down to meet the bottom edge. This fold stays -- you now have a wide rectangle with the guide creases inside.',
    tip: 'This horizontal fold is what makes the waterbomb base different from the crane base. The creases will guide the next collapse.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT },
    buttonLabel: 'Fold',
    expectation: 'The paper folds in half horizontally and stays folded.',
    accentColor: '#8b5cf6',
  },

  // Step 5: Collapse to waterbomb base (multi-fold) -- WATERBOMB SPECIFIC
  {
    step: 5,
    title: 'Collapse to Waterbomb Base',
    instruction:
      'Push the sides inward along the diagonal creases while flattening the paper down. The rectangle collapses into a layered triangle -- the waterbomb base.',
    tip: 'The diagonal creases guide this collapse. Let the paper fold naturally along the existing lines. The result is a wide triangle with the point at the center.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: 1 }, foldSide: FRONT, durationSeconds: 0.7 },
      { lineDir: { x: 1, y: -1 }, foldSide: FRONT, durationSeconds: 0.7 },
    ],
    buttonLabel: 'Collapse',
    expectation: 'The paper collapses into a layered triangle in two motions.',
    accentColor: '#f59e0b',
  },

  // Step 6: Kite fold 1 -- fold bottom corner up to top point (FRONT)
  {
    step: 6,
    title: 'Fold Corner Up',
    instruction:
      'Take the bottom corner of the front flap and fold it upward so the corner meets the top point of the triangle. This is the first kite fold.',
    tip: 'Only fold the top layer. The corner should land exactly on the apex of the triangle.',
    type: 'fold',
    foldDef: { lineDir: { x: -1, y: -2 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The bottom corner folds up to the top point.',
    accentColor: '#10b981',
  },

  // Step 7: Kite fold 2 -- fold the other corner up to form diamond (FRONT)
  {
    step: 7,
    title: 'Complete the Diamond',
    instruction:
      'Fold the opposite bottom corner up to match the first kite fold. Both flaps should now meet at the top, forming a diamond shape on the front.',
    tip: 'The front face is now a diamond. You will repeat these folds on the back next.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: 1 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The other corner folds up to complete the diamond.',
    accentColor: '#10b981',
  },

  // Step 8: Flip + repeat kite folds on back (BACK)
  {
    step: 8,
    title: 'Flip + Kite Folds (Back)',
    instruction:
      'Turn the model over and repeat the kite folds on the back side. Fold both bottom corners up to the top point, just like the front. Both sides should now look the same.',
    tip: 'The simulator handles the flip automatically. After this step, you have a diamond shape on both sides of the model.',
    type: 'fold',
    foldDef: { lineDir: { x: 0, y: 1 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Flip and Fold',
    expectation: 'The back side folds to mirror the front, completing the diamond on both sides.',
    accentColor: '#f59e0b',
  },

  // Step 9: Fold side flaps toward center (FRONT)
  {
    step: 9,
    title: 'Fold Side Flaps to Center',
    instruction:
      'Fold the side flaps of the diamond inward so they meet along the center crease. This narrows the shape into the balloon envelope.',
    tip: 'Fold each side edge to the center line. The paper should narrow noticeably.',
    type: 'fold',
    foldDef: { lineDir: { x: -1, y: -2 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold Flaps',
    expectation: 'The side flaps fold inward, narrowing the diamond.',
    accentColor: '#ef4444',
  },

  // Step 10: Flip + tuck tabs (BACK)
  {
    step: 10,
    title: 'Flip + Tuck Tabs',
    instruction:
      'Turn the model over. Fold the remaining side flaps to the center on the back, then fold the small triangular tabs and tuck them into the pockets created by the kite folds. This locks all the flaps in place and seals the balloon.',
    tip: 'In real origami, you would fold each tab down and slip it into the triangular pocket. Press firmly to lock everything in place.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: 1 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Flip and Tuck',
    expectation: 'The back side folds and tucks, sealing the balloon shape.',
    accentColor: '#f59e0b',
  },

  // Step 11: Inflate -- complete!
  {
    step: 11,
    title: 'Inflate the Balloon!',
    instruction:
      'Find the small hole at the bottom of the model. Gently blow air into it while cupping the shape with your hands. The paper will puff out into a 3D balloon!',
    tip: 'Blow gently and steadily. You can also use a straw for more control. Shape the sides with your fingers as it inflates.',
    type: 'display',
    isComplete: true,
    buttonLabel: null,
    expectation: null,
    accentColor: '#8b5cf6',
  },
];
