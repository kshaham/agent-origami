/**
 * Dragon fold step definitions for the Paper Simulator.
 *
 * The dragon builds on the bird base (same as crane steps 0-10),
 * then adds wing shaping, neck, head, and tail formation.
 *
 * Schema matches paperSimulatorSteps.js.
 * The paper starts as a 300x300 square centered at the canvas midpoint.
 */

const FRONT = 1;
const BACK = -1;

export const dragonSimulatorSteps = [
  // ===== BIRD BASE (Steps 0-10) =====

  // Step 0: Display flat paper
  {
    step: 0,
    title: 'Start with a Square',
    instruction:
      'Begin with a perfectly square sheet of paper, colored side facing up. The dragon is an advanced model that builds on the bird base.',
    tip: 'This is the same starting point as the crane, but the dragon diverges after the bird base with more complex folds.',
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
    tip: 'Press firmly -- every crease must be sharp for the complex folds ahead.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: -1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds diagonally, pauses, then unfolds.',
    accentColor: '#7c3aed',
  },

  // Step 2: Diagonal crease (\)
  {
    step: 2,
    title: 'Diagonal Crease (\\)',
    instruction:
      'Fold along the other diagonal, then unfold. The X pattern is your first guide.',
    tip: 'Two diagonal creases form the X foundation.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds the other diagonal, pauses, then unfolds.',
    accentColor: '#7c3aed',
  },

  // Step 3: Horizontal crease
  {
    step: 3,
    title: 'Horizontal Crease',
    instruction:
      'Fold the bottom edge to the top, crease, then unfold.',
    tip: 'The asterisk pattern of creases is now almost complete.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds horizontally, pauses, then unfolds.',
    accentColor: '#6d28d9',
  },

  // Step 4: Fold in half vertically
  {
    step: 4,
    title: 'Fold in Half',
    instruction:
      'Fold the right edge to meet the left edge. This permanent fold positions the paper for the collapse.',
    tip: 'All guide creases are set. This positions the paper for the preliminary base.',
    type: 'fold',
    foldDef: { lineDir: { x: 0, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Fold',
    expectation: 'The paper folds in half vertically.',
    accentColor: '#6d28d9',
  },

  // Step 5: Collapse to preliminary base
  {
    step: 5,
    title: 'Collapse to Preliminary Base',
    instruction:
      'Push the top-right corner inward while bringing the left side over. The creases guide the collapse into a smaller diamond shape.',
    tip: 'Open edges point downward. This is the square base -- foundation for the bird base.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: -1 }, foldSide: FRONT, durationSeconds: 0.7 },
      { lineDir: { x: 0, y: 1 }, foldSide: BACK, durationSeconds: 0.7 },
    ],
    buttonLabel: 'Collapse',
    expectation: 'The paper collapses into a diamond in two motions.',
    accentColor: '#f59e0b',
  },

  // Step 6: Kite fold right
  {
    step: 6,
    title: 'Kite Fold (Right)',
    instruction:
      'Fold the right edge of the top layer inward to the center line.',
    tip: 'Only the top layer moves. This starts the bird base transformation.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: -2 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The right edge folds inward.',
    accentColor: '#10b981',
  },

  // Step 7: Kite fold left
  {
    step: 7,
    title: 'Kite Fold (Left)',
    instruction:
      'Fold the left edge inward to match the right side, completing the kite shape.',
    tip: 'Both edges meet at the center crease.',
    type: 'fold',
    foldDef: { lineDir: { x: -1, y: -2 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The left edge folds inward.',
    accentColor: '#10b981',
  },

  // Step 8: Crease top triangle
  {
    step: 8,
    title: 'Crease Top Triangle',
    instruction:
      'Fold the top triangle downward along the base of the kite folds, then unfold. This crease is the hinge for the petal fold.',
    tip: 'Press firmly on this crease -- it is essential for the petal fold.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 0.8 },
    buttonLabel: 'Make Crease',
    expectation: 'The triangle folds down, pauses, then unfolds.',
    accentColor: '#ef4444',
  },

  // Step 9: Petal fold (front)
  {
    step: 9,
    title: 'Petal Fold (Front)',
    instruction:
      'Open the kite folds, then lift the bottom point upward along the crease. The sides fold inward as the point rises into a long diamond.',
    tip: 'Let the established creases guide the paper. This is the trickiest fold.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 1.0 },
      { lineDir: { x: 1, y: 2 }, foldSide: FRONT, durationSeconds: 1.0 },
    ],
    buttonLabel: 'Petal Fold',
    expectation: 'Two motions: fold down, then lift the point up.',
    accentColor: '#f59e0b',
  },

  // Step 10: Flip + petal fold (back)
  {
    step: 10,
    title: 'Flip + Petal Fold (Back)',
    instruction:
      'Repeat the petal fold on the back side. Lift the bottom point while the sides reverse. Both sides should now match.',
    tip: 'You now have the bird base -- the starting point for both the crane and dragon.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: 0 }, foldSide: BACK, durationSeconds: 1.0 },
      { lineDir: { x: -1, y: 2 }, foldSide: BACK, durationSeconds: 1.0 },
    ],
    buttonLabel: 'Flip and Fold',
    expectation: 'The back mirrors the front, completing the bird base.',
    accentColor: '#f59e0b',
  },

  // ===== DRAGON-SPECIFIC FOLDS (Steps 11-15) =====

  // Step 11: Inside reverse fold (neck at wider angle)
  {
    step: 11,
    title: 'Form the Neck',
    instruction:
      'Take one of the narrow bottom points and fold it upward at a steep angle. This inside reverse fold creates the long neck of the dragon.',
    tip: 'The dragon neck is longer and steeper than a crane neck. Fold at roughly 60 degrees from horizontal.',
    type: 'fold',
    foldDef: { lineDir: { x: 2, y: 1 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'One narrow point folds up steeply to form the neck.',
    accentColor: '#7c3aed',
  },

  // Step 12: Form head
  {
    step: 12,
    title: 'Form the Head',
    instruction:
      'Fold the tip of the neck downward with a small inside reverse fold to create the dragon head. The head should be more angular than a crane beak.',
    tip: 'Make this fold about one-quarter from the tip. Push between layers so it points forward.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: -1 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The neck tip folds to form the angular head.',
    accentColor: '#7c3aed',
  },

  // Step 13: Form tail
  {
    step: 13,
    title: 'Form the Tail',
    instruction:
      'Take the other narrow bottom point and fold it upward at a slight angle. This creates the tail of the dragon.',
    tip: 'The tail should angle less steeply than the neck -- roughly 30 degrees. It creates balance.',
    type: 'fold',
    foldDef: { lineDir: { x: -2, y: 1 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The other point folds up to form the tail.',
    accentColor: '#06b6d4',
  },

  // Step 14: Shape wings
  {
    step: 14,
    title: 'Shape the Wings',
    instruction:
      'Fold the wing flaps outward on both sides. The wings should extend horizontally from the body, giving the dragon its distinctive silhouette.',
    tip: 'Dragon wings are broader than crane wings. Pull them outward and crease at the base for a dramatic wingspan.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The wings fold outward into position.',
    accentColor: '#06b6d4',
  },

  // Step 15: Complete
  {
    step: 15,
    title: 'Your Dragon is Complete!',
    instruction:
      'Shape the wings by bending them slightly, and adjust the head and tail angles. Your origami dragon is ready to take flight!',
    tip: 'For an extra touch, use your fingernail to curl the tail slightly and angle the wings upward for a soaring pose.',
    type: 'display',
    isComplete: true,
    buttonLabel: null,
    expectation: null,
    accentColor: '#8b5cf6',
  },
];
