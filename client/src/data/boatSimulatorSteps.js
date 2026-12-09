/**
 * Paper Boat fold step definitions for the Paper Simulator.
 *
 * The paper boat is one of the simplest origami models:
 * rectangle fold → center crease → fold corners → fold strips → display complete.
 *
 * Schema matches paperSimulatorSteps.js.
 * The paper starts as a 300x300 square centered at the canvas midpoint.
 */

const FRONT = 1;
const BACK = -1;

export const boatSimulatorSteps = [
  // Step 0: Display flat paper
  {
    step: 0,
    title: 'Start with a Square',
    instruction:
      'Begin with a perfectly square sheet of paper, colored side facing up. We will fold it into a classic paper boat.',
    tip: 'Any square paper will work. Lighter paper folds more crisply for boats.',
    type: 'display',
    buttonLabel: null,
    expectation: null,
    accentColor: '#94a3b8',
  },

  // Step 1: Fold in half horizontally (top to bottom)
  {
    step: 1,
    title: 'Fold in Half',
    instruction:
      'Fold the paper in half by bringing the top edge down to meet the bottom edge. You now have a rectangle with the fold at the top.',
    tip: 'Make sure the edges align precisely. This is the foundation of the boat shape.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT },
    buttonLabel: 'Fold',
    expectation: 'The paper will fold in half horizontally.',
    accentColor: '#3b82f6',
  },

  // Step 2: Crease center vertical line
  {
    step: 2,
    title: 'Crease Center Line',
    instruction:
      'Fold the rectangle in half vertically by bringing the right edge to the left edge, crease firmly, then unfold. This marks the center guide line.',
    tip: 'This crease line helps you position the corner folds symmetrically in the next step.',
    type: 'crease',
    foldDef: { lineDir: { x: 0, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The rectangle will fold vertically, pause, then unfold.',
    accentColor: '#3b82f6',
  },

  // Step 3: Fold top-right corner down (diagonal fold)
  {
    step: 3,
    title: 'Fold Right Corner Down',
    instruction:
      'Fold the top-right corner of the rectangle down to the center crease line. The folded edge should align with the vertical center.',
    tip: 'Only fold the top layer. The corner should point straight down to the center bottom of the rectangle.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: -2 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The right corner will fold down to the center.',
    accentColor: '#10b981',
  },

  // Step 4: Fold top-left corner down (diagonal fold)
  {
    step: 4,
    title: 'Fold Left Corner Down',
    instruction:
      'Fold the top-left corner down to match the right side. Both corners should now meet at the center, forming a triangle shape at the top with a strip of paper at the bottom.',
    tip: 'The paper should look like a house shape -- triangle on top, rectangle strip on the bottom.',
    type: 'fold',
    foldDef: { lineDir: { x: -1, y: -2 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The left corner will fold down to match the right side.',
    accentColor: '#10b981',
  },

  // Step 5: Fold bottom strip up (front)
  {
    step: 5,
    title: 'Fold Bottom Strip Up',
    instruction:
      'Fold the bottom rectangular strip upward along the base of the triangle. This tucks the strip up against the triangle edge.',
    tip: 'Crease this fold firmly -- it helps hold the boat shape together.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The bottom strip will fold upward against the triangle.',
    accentColor: '#f59e0b',
  },

  // Step 6: Complete
  {
    step: 6,
    title: 'Your Paper Boat',
    instruction:
      'Open the bottom of the model and push the sides together to form the boat shape. Your paper boat is complete!',
    tip: 'Gently push the bottom open and flatten the base. You can place it on water -- it will float briefly!',
    type: 'display',
    isComplete: true,
    buttonLabel: null,
    expectation: null,
    accentColor: '#8b5cf6',
  },
];
