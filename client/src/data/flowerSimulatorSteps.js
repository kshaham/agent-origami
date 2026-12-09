/**
 * Lotus Flower fold step definitions for the Paper Simulator.
 *
 * The lotus flower uses a crease grid, collapses into a preliminary base,
 * then uses repeated symmetrical petal folds to create layered petals.
 *
 * Schema matches paperSimulatorSteps.js.
 * The paper starts as a 300x300 square centered at the canvas midpoint.
 */

const FRONT = 1;
const BACK = -1;

export const flowerSimulatorSteps = [
  // Step 0: Display flat paper
  {
    step: 0,
    title: 'Start with a Square',
    instruction:
      'Begin with a perfectly square sheet of paper, colored side facing up. The color will become the outer petals of the lotus flower.',
    tip: 'Pink or white paper is traditional for lotus flowers. Light colors show the fold lines beautifully.',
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
      'Fold the paper diagonally from the bottom-left to the top-right corner, crease firmly, then unfold.',
    tip: 'Sharp creases are essential for the flower -- each petal relies on precise fold lines.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: -1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds diagonally, pauses, then unfolds.',
    accentColor: '#ec4899',
  },

  // Step 2: Diagonal crease (\)
  {
    step: 2,
    title: 'Diagonal Crease (\\)',
    instruction:
      'Fold along the other diagonal, then unfold. The X pattern guides the petal formation.',
    tip: 'Two diagonal creases form the foundation for symmetrical petals.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds the other diagonal, pauses, then unfolds.',
    accentColor: '#ec4899',
  },

  // Step 3: Horizontal crease
  {
    step: 3,
    title: 'Horizontal Crease',
    instruction:
      'Fold the bottom edge to the top edge, crease, then unfold. This completes the crease pattern for collapsing.',
    tip: 'Three lines through the center prepare the paper for the preliminary base.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds horizontally, pauses, then unfolds.',
    accentColor: '#a855f7',
  },

  // Step 4: Fold in half vertically (permanent)
  {
    step: 4,
    title: 'Fold in Half',
    instruction:
      'Fold the right edge to the left edge. This permanent fold positions the paper for collapse.',
    tip: 'The crease grid is ready. This fold sets up the next step.',
    type: 'fold',
    foldDef: { lineDir: { x: 0, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Fold',
    expectation: 'The paper folds in half vertically.',
    accentColor: '#a855f7',
  },

  // Step 5: Collapse to preliminary base
  {
    step: 5,
    title: 'Collapse to Base',
    instruction:
      'Push the top-right corner inward while bringing the left side over. The creases guide the paper into a small diamond -- the preliminary base.',
    tip: 'Open edges should point downward. This is the same base used for many origami models.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: -1 }, foldSide: FRONT, durationSeconds: 0.7 },
      { lineDir: { x: 0, y: 1 }, foldSide: BACK, durationSeconds: 0.7 },
    ],
    buttonLabel: 'Collapse',
    expectation: 'The paper collapses into a diamond shape in two motions.',
    accentColor: '#f59e0b',
  },

  // Step 6: Kite fold right petal
  {
    step: 6,
    title: 'First Petal Fold (Right)',
    instruction:
      'Fold the right edge of the top layer inward to the center line. This is the beginning of the first petal shape.',
    tip: 'Each petal fold brings an edge to the center. Symmetry is key for a beautiful flower.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: -2 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The right edge folds inward to the center.',
    accentColor: '#ec4899',
  },

  // Step 7: Kite fold left petal
  {
    step: 7,
    title: 'First Petal Fold (Left)',
    instruction:
      'Fold the left edge of the top layer inward to meet the right side at the center. Together these form the first petal.',
    tip: 'Both edges should meet precisely at the center crease line.',
    type: 'fold',
    foldDef: { lineDir: { x: -1, y: -2 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The left edge folds inward to complete the first petal.',
    accentColor: '#ec4899',
  },

  // Step 8: Open and squash fold (petal fold)
  {
    step: 8,
    title: 'Open the Petals',
    instruction:
      'Lift the bottom point of the top layer upward while the kite folds open and re-fold into a long diamond shape. This petal fold creates the open petal form.',
    tip: 'This is the same petal fold technique used in crane folding. Let the creases guide the paper.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 1.0 },
      { lineDir: { x: 1, y: 2 }, foldSide: FRONT, durationSeconds: 1.0 },
    ],
    buttonLabel: 'Petal Fold',
    expectation: 'Two motions: fold down, then lift the point up into a petal.',
    accentColor: '#f59e0b',
  },

  // Step 9: Complete
  {
    step: 9,
    title: 'Your Lotus Flower',
    instruction:
      'Gently open and curl the petals outward, layer by layer. Your origami lotus flower is complete! Each layer of petals can be shaped to create depth.',
    tip: 'Use a pencil or your finger to curl each petal outward for a more natural look. The inner petals should curl less than the outer ones.',
    type: 'display',
    isComplete: true,
    buttonLabel: null,
    expectation: null,
    accentColor: '#8b5cf6',
  },
];
