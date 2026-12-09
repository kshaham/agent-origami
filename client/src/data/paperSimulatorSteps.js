/**
 * Crane fold step definitions for the Paper Simulator.
 *
 * Each step has:
 * - title: display name
 * - instruction: what the user should know
 * - tip: optional helpful note
 * - type: 'display' | 'fold' | 'crease' | 'multi'
 * - foldDef: for 'fold'/'crease' types — { lineDir: {x,y}, foldSide, durationSeconds? }
 * - subFolds: for 'multi' type — array of foldDefs executed sequentially
 * - buttonLabel: text for the action button (null = no button)
 * - expectation: short "what will happen" note shown under instructions
 * - accentColor: theme accent for this step
 *
 * 'crease' type: fold-in animation, brief pause, auto-unfold back.
 * The paper returns to its original state — visual only, no undo stack push.
 *
 * The paper starts as a 300x300 square centered at the canvas midpoint.
 * lineDir is in screen-space direction (the fold line passes through paper center).
 * foldSide: 1 = Front (positive-normal side moves), -1 = Back (negative side moves).
 * durationSeconds: optional override for fold animation speed (default 0.46s).
 */

const FRONT = 1;
const BACK = -1;

export const paperSimulatorSteps = [
  // Step 0: Display flat paper
  {
    step: 0,
    title: 'Start with a Square',
    instruction:
      'Begin with a perfectly square sheet of paper, colored side facing up. This is the starting point for every origami crane.',
    tip: 'Traditional origami paper (kami) is 15cm x 15cm. The colored side will become the outside of the finished crane.',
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
      'Fold the paper in half diagonally by bringing the bottom-left corner up to the top-right corner, crease firmly, then unfold. This creates the first guide line.',
    tip: 'Press down firmly along the fold to make a sharp crease. Watch for the dashed line that remains on the paper.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: -1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper will fold diagonally, pause, then unfold back to flat.',
    accentColor: '#3b82f6',
  },

  // Step 2: Diagonal crease (\)
  {
    step: 2,
    title: 'Diagonal Crease (\\)',
    instruction:
      'Fold the paper along the other diagonal, bringing the top-left corner down to the bottom-right corner, then unfold. You now have an X-shaped crease pattern through the center.',
    tip: 'Your paper should now show two diagonal crease lines forming an X. These guide the collapse later.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper will fold the other diagonal, pause, then unfold.',
    accentColor: '#3b82f6',
  },

  // Step 3: Horizontal crease
  {
    step: 3,
    title: 'Horizontal Crease',
    instruction:
      'Fold the bottom edge up to meet the top edge, crease firmly, then unfold. This adds a horizontal guide crease through the center.',
    tip: 'The crease pattern now looks like an asterisk (*) with three lines through the center.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT },
    buttonLabel: 'Make Crease',
    expectation: 'The paper will fold horizontally, pause, then unfold.',
    accentColor: '#8b5cf6',
  },

  // Step 4: Vertical fold (permanent — the paper stays folded in half)
  {
    step: 4,
    title: 'Fold in Half Vertically',
    instruction:
      'Fold the paper in half by bringing the right edge over to meet the left edge. Unlike the creases before, this fold stays. You are now holding a rectangle with all the guide creases inside.',
    tip: 'All four guide creases are now set. This vertical fold positions the paper for the collapse in the next step.',
    type: 'fold',
    foldDef: { lineDir: { x: 0, y: 1 }, foldSide: FRONT },
    buttonLabel: 'Fold',
    expectation: 'The paper will fold in half vertically and stay folded.',
    accentColor: '#8b5cf6',
  },

  // Step 5: Collapse to square base (preliminary base)
  {
    step: 5,
    title: 'Collapse to Preliminary Base',
    instruction:
      'Push the top-right corner down and inward while bringing the left side over. The pre-creased lines guide the paper into a smaller square shape called the preliminary base. The open edges should point downward.',
    tip: 'This is sometimes called the "square base." It looks like a small diamond with loose flaps and a closed point at the top.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: -1 }, foldSide: FRONT, durationSeconds: 0.7 },
      { lineDir: { x: 0, y: 1 }, foldSide: BACK, durationSeconds: 0.7 },
    ],
    buttonLabel: 'Collapse',
    expectation: 'The paper will collapse into a smaller diamond shape in two motions.',
    accentColor: '#f59e0b',
  },

  // Step 6: Kite fold right side
  {
    step: 6,
    title: 'Kite Fold (Right)',
    instruction:
      'Take the right edge of the top layer only and fold it inward so it aligns with the vertical center line. This starts forming the kite shape.',
    tip: 'Be careful to fold only the top layer. The layers beneath should stay flat and untouched.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: -2 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The right edge of the top layer will fold inward to the center.',
    accentColor: '#10b981',
  },

  // Step 7: Kite fold left side
  {
    step: 7,
    title: 'Kite Fold (Left)',
    instruction:
      'Now fold the left edge of the top layer inward to match the right side, completing the kite shape. Both edges should meet precisely at the center crease.',
    tip: 'The top layer now forms a narrow kite or diamond shape, with the other layers visible behind it.',
    type: 'fold',
    foldDef: { lineDir: { x: -1, y: -2 }, foldSide: BACK, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The left edge will fold inward to match the right side.',
    accentColor: '#10b981',
  },

  // Step 8: Crease top triangle
  {
    step: 8,
    title: 'Crease Top Triangle',
    instruction:
      'Fold the small triangle at the top of the kite downward along the horizontal line where the kite folds end, then unfold. This crease defines the hinge for the petal fold in the next step.',
    tip: 'Press firmly on this crease line. It is essential for the petal fold to work correctly.',
    type: 'crease',
    foldDef: { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 0.8 },
    buttonLabel: 'Make Crease',
    expectation: 'The top triangle will fold down, pause, then unfold back.',
    accentColor: '#ef4444',
  },

  // Step 9: Petal fold (front)
  {
    step: 9,
    title: 'Petal Fold (Front)',
    instruction:
      'Open the kite folds back out, then lift the single bottom point of the top layer upward along the crease you just made. The sides will fold inward as the point rises, creating a long, narrow diamond. This is called a petal fold.',
    tip: 'The creases from the previous steps guide this fold. Let the paper follow the established lines. This is the trickiest fold -- go slowly.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: 0 }, foldSide: FRONT, durationSeconds: 1.0 },
      { lineDir: { x: 1, y: 2 }, foldSide: FRONT, durationSeconds: 1.0 },
    ],
    buttonLabel: 'Petal Fold',
    expectation: 'Two motions: the top folds down, then the bottom point lifts up into a long diamond.',
    accentColor: '#f59e0b',
  },

  // Step 10: Flip + petal fold (back)
  {
    step: 10,
    title: 'Flip + Petal Fold (Back)',
    instruction:
      'Turn the model over and repeat the petal fold on the back side. Lift the bottom point upward while the side folds reverse open, just like the front. Both sides should now look the same.',
    tip: 'The simulator handles the flip automatically. After this step, you have the bird base -- a long diamond with two narrow "legs" at the bottom.',
    type: 'multi',
    subFolds: [
      { lineDir: { x: 1, y: 0 }, foldSide: BACK, durationSeconds: 1.0 },
      { lineDir: { x: -1, y: 2 }, foldSide: BACK, durationSeconds: 1.0 },
    ],
    buttonLabel: 'Flip and Fold',
    expectation: 'Two motions: the back side folds to mirror the front, completing the bird base.',
    accentColor: '#f59e0b',
  },

  // Step 11: Inside reverse fold (neck)
  {
    step: 11,
    title: 'Form the Neck',
    instruction:
      'Take one of the two narrow bottom points and fold it upward at an angle, tucking it between the outer layers. This inside reverse fold creates the neck of the crane.',
    tip: 'An inside reverse fold pushes the flap inside the layers rather than folding it on top. The neck should angle upward at roughly 45 degrees.',
    type: 'fold',
    foldDef: { lineDir: { x: 2, y: 1 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'One narrow point will fold up at an angle to form the neck.',
    accentColor: '#06b6d4',
  },

  // Step 12: Inside reverse fold (head)
  {
    step: 12,
    title: 'Form the Head',
    instruction:
      'Take the tip of the neck and fold it downward with a small inside reverse fold to form the head and beak of the crane.',
    tip: 'Make this fold about one-fifth of the way from the tip of the neck. Push the tip between the layers so it points downward.',
    type: 'fold',
    foldDef: { lineDir: { x: 1, y: -1 }, foldSide: FRONT, durationSeconds: 1.0 },
    buttonLabel: 'Fold',
    expectation: 'The tip of the neck will fold down to form the head and beak.',
    accentColor: '#06b6d4',
  },

  // Step 13: Complete — spread wings
  {
    step: 13,
    title: 'Spread the Wings',
    instruction:
      'Gently pull the two wings apart from each other while holding the body at the base. The body should puff out slightly. Your origami crane is complete!',
    tip: 'Hold the body at the base with one hand and carefully pull each wing outward. You can also gently pull the tail to make the wings flap.',
    type: 'display',
    isComplete: true,
    buttonLabel: null,
    expectation: null,
    accentColor: '#8b5cf6',
  },
];
