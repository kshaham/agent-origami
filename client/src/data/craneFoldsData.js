// Each fold step defines the educational content and metadata for the crane assembly.
// 3D geometry, fold states, and camera positions are now in cranePieceGeometry.js.

export const craneFolds = [
  // Step 0: Flat crease pattern (intro)
  {
    step: 0,
    id: null,
    foldName: 'Fresh Paper',
    foldInstruction: 'Start with a square sheet of paper, colored side down. Every great agent begins as raw potential.',
    foldMetaphor: 'A blank sheet holds infinite possibilities — just like a new AI project before you choose your architecture.',
    isLearningStep: false,
    accentColor: '#94a3b8',
  },

  // Step 1: Body tilts up (LLM/Model)
  {
    step: 1,
    id: 'llm',
    foldName: 'The First Crease',
    foldInstruction: 'The body piece tilts upward — the foundation crease that everything builds upon.',
    foldMetaphor: 'Every crane begins with choosing the right paper — the model is the material your agent is made from.',
    isLearningStep: true,
    accentColor: '#3b82f6',
  },

  // Step 2: Bridge — slight wing lift
  {
    step: 2,
    id: null,
    foldName: 'Finding Center',
    foldInstruction: 'The wings begin to stir, hinting at the shape to come. Precision in the early folds determines everything.',
    foldMetaphor: 'Precision in the early folds determines the quality of everything that follows.',
    isLearningStep: false,
    accentColor: '#64748b',
  },

  // Step 3: Inner flaps fold (Instructions)
  {
    step: 3,
    id: 'instructions',
    foldName: 'Opening the Diamond',
    foldInstruction: 'The inner flaps fold inward, defining the structure. Instructions shape how the agent behaves.',
    foldMetaphor: 'Instructions open up the structure — like this fold, they define the shape and rules your agent follows.',
    isLearningStep: true,
    accentColor: '#8b5cf6',
  },

  // Step 4: Tail folds up (Knowledge)
  {
    step: 4,
    id: 'knowledge',
    foldName: 'Sharpening the Edges',
    foldInstruction: 'The tail folds upward, adding definition to the form. Knowledge brings precision.',
    foldMetaphor: 'Knowledge sharpens your agent — like these folds bring precision, knowledge brings grounded, accurate responses.',
    isLearningStep: true,
    accentColor: '#10b981',
  },

  // Step 5: Bridge — wings rising, neck starting
  {
    step: 5,
    id: null,
    foldName: 'The Petal Fold',
    foldInstruction: 'The wings rise further and the neck begins to emerge. The crane is taking shape.',
    foldMetaphor: 'The petal fold is the transformation moment — flat paper becomes a three-dimensional form.',
    isLearningStep: false,
    accentColor: '#64748b',
  },

  // Step 6: Wings sweep up and spread (Tools/Memory)
  {
    step: 6,
    id: 'memory',
    foldName: 'Spreading the Wings',
    foldInstruction: 'The wings sweep upward and spread wide. Tools give the agent the ability to act.',
    foldMetaphor: 'Tools are the metamorphosis — they turn a chatbot that can only talk into an agent that can act, just as wings let the crane fly.',
    isLearningStep: true,
    accentColor: '#f59e0b',
  },

  // Step 7: Neck folds steeply up (Safety)
  {
    step: 7,
    id: 'safety',
    foldName: 'Reinforcing the Structure',
    foldInstruction: 'The neck folds steeply upward, strengthening the form. Safety guardrails protect the agent.',
    foldMetaphor: 'Safety guardrails are the reinforced borders — like this fold strengthens the crane, guardrails keep your agent from unraveling.',
    isLearningStep: true,
    accentColor: '#ef4444',
  },

  // Step 8: Head bends down (Evaluation)
  {
    step: 8,
    id: 'evaluation',
    foldName: 'The Final Inspection',
    foldInstruction: 'The head bends down from the neck tip. The crane is complete — every fold purposeful.',
    foldMetaphor: 'Testing is the final inspection — every crease is checked before the crane takes flight, just as every scenario must be validated.',
    isLearningStep: true,
    accentColor: '#06b6d4',
  },

  // Step 9: Takes flight — GLB reveal
  {
    step: 9,
    id: null,
    foldName: 'Taking Flight',
    foldInstruction: 'Your crane is complete! Watch as it transforms from paper into a living creation.',
    foldMetaphor: 'Just as a completed crane takes flight from the folder\'s hands, a well-built agent launches into the world — every fold purposeful, every crease intentional.',
    isLearningStep: false,
    isRevealStep: true,
    accentColor: '#8b5cf6',
  },
];
