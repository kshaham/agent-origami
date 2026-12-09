/**
 * Swimming Turtle fold step definitions for the Paper Simulator.
 *
 * The turtle starts with the same preliminary base as the crane (steps 0-5),
 * then diverges into leg-shaping folds and a head fold.
 *
 * Schema matches paperSimulatorSteps.js.
 * The paper starts as a 300x300 square centered at the canvas midpoint.
 */

const FRONT = 1;
const BACK = -1;

export const turtleSimulatorSteps = [
  // Step 0: Display flat paper
  {
    step: 0,
    title: 'Start with a Square',
    instruction:
      'Begin with a perfectly square sheet of paper, colored side facing up. The colored side will become the shell of the turtle.',
    tip: 'Green paper is traditional for turtles, but any color works beautifully.',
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
    tip: 'This is the first guide crease. Press firmly along the fold line.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: -1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds diagonally, pauses, then unfolds.',
    accentColor: '#3b82f6',
  },

  // Step 2: Diagonal crease (\)
  {
    step: 2,
    title: 'Diagonal Crease (\\)',
    instruction:
      'Fold along the other diagonal, then unfold. You now have an X-shaped crease pattern.',
    tip: 'Two diagonal creases form an X through the center of the paper.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds the other diagonal, pauses, then unfolds.',
    accentColor: '#3b82f6',
  },

  // Step 3: Horizontal crease
  {
    step: 3,
    title: 'Horizontal Crease',
    instruction:
      'Fold the bottom edge up to the top edge, crease, then unfold. This adds a horizontal guide through the center.',
    tip: 'The crease pattern now has three lines through the center, like an asterisk.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper folds horizontally, pauses, then unfolds.',
    accentColor: '#8b5cf6',
  },

  // Step 4: Fold in half vertically (permanent)
  {
    step: 4,
    title: 'Fold in Half Vertically',
    instruction:
      'Fold the paper in half by bringing the right edge to meet the left edge. This fold stays -- it positions the paper for the collapse.',
    tip: 'All four guide creases are set. This vertical fold positions everything for the collapse.',
    type: 'fold',
    foldDef: { lineDir: { x: 0, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Fold',
    expectation: 'The paper folds in half vertically and stays folded.',
    accentColor: '#8b5cf6',
  },

  // Step 5: Collapse to preliminary base
  {
    step: 5,
    title: 'Collapse to Preliminary Base',
    instruction:
      'Push the top-right corner down and inward while bringing the left side over. The creases guide the paper into a smaller diamond shape (preliminary base).',
    tip: 'This is the same preliminary base used for the crane. Open edges point downward.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: -1 }, foldSide: FRONT, durationSeconds: 0.7 },
      { lineDir: { x: 0, y: 1 }, foldSide: BACK, durationSeconds: 0.7 },
    ],
    buttonLabel: 'Collapse',
    expectation: 'The paper collapses into a smaller diamond in two motions.',
    accentColor: '#f59e0b',
  },

  // Step 6: Kite fold right (for front legs)
  {
    step: 6,
    title: 'Fold Right Leg',
    instruction:
      'Fold the right edge of the top layer inward to the center line. This starts forming the front right leg of the turtle.',
    tip: 'Fold only the top layer. This kite fold creates the leg shape.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: -2 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The right edge folds inward to form a leg.',
    accentColor: '#10b981',
  },

  // Step 7: Kite fold left (for front legs)
  {
    step: 7,
    title: 'Fold Left Leg',
    instruction:
      'Fold the left edge of the top layer inward to match the right side. Both edges meet at the center, forming the kite shape for the front legs.',
    tip: 'The top layer now shows a narrow kite shape. The turtle body is taking form.',
    type: 'fold',
    foldDef: { lineDir: { x: -1, y: -2 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The left edge folds inward to match.',
    accentColor: '#10b981',
  },

  // Step 8: Fold top down (head shape)
  {
    step: 8,
    title: 'Fold Head Down',
    instruction:
      'Fold the top point of the kite shape downward. This creates the head of the turtle.',
    tip: 'The fold should be at the point where the kite folds end. This tucks the head down.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The top point folds down to form the head.',
    accentColor: '#06b6d4',
  },

  // Step 9: Petal fold (lift bottom point)
  {
    step: 9,
    title: 'Lift Shell Point',
    instruction:
      'Lift the single bottom point of the top layer upward. The sides fold inward as the point rises, creating the distinctive shell shape of the turtle.',
    tip: 'This is similar to the petal fold in crane folding. Let the creases guide you.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 1.0 },
      { lineDir: { x: 1, y: 2 }, foldSide: FRONT, durationSeconds: 1.0 },
    ],
    buttonLabel: 'Petal Fold',
    expectation: 'Two motions form the shell: fold down, then lift the point up.',
    accentColor: '#f59e0b',
  },

  // Step 10: Form tail
  {
    step: 10,
    title: 'Form the Tail',
    instruction:
      'Fold the narrow bottom point upward at an angle to create the small tail of the turtle.',
    tip: 'A small fold at about a 30-degree angle creates a natural-looking tail.',
    type: 'fold',
    foldDef: { lineDir: { x: 2, y: 1 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The bottom point folds up to form the tail.',
    accentColor: '#06b6d4',
  },

  // Step 11: Complete
  {
    step: 11,
    title: 'Your Turtle is Complete!',
    instruction:
      'Gently flatten the model and shape the legs outward. Your origami swimming turtle is ready to explore!',
    tip: 'You can bend the legs slightly outward to give the turtle a more natural swimming pose.',
    type: 'display',
    isComplete: true,
    buttonLabel: null,
    expectation: null,
    accentColor: '#8b5cf6',
  },
];
