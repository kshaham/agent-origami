// Workshop 1: The Origami Crane — Foundations of Information Retrieval
// Each step pairs a physical crane fold (left column) with an agent-building
// action (right column) so the learner builds both simultaneously.

export const craneWorkshopData = {
  title: 'Workshop 1: The Origami Crane',
  subtitle: 'Foundations of Information Retrieval',
  difficulty: 'beginner',
  duration: '25 min',

  overview: {
    metaphor:
      "Pair each fold with a decision about what a library assistant can answer and how a reader can verify it.",
    audience: [
      'General business users',
      'Administrative staff',
      'Project managers',
      'Anyone requiring rapid synthesis of daily information',
    ],
    objectives: [
      "Write a read-only retrieval task using two sample notes",
      "Distinguish an answer supported by evidence from a missing detail",
      "Test the same instructions after a source changes",
    ],
  },

  // 12 combined steps — each pairs a crane fold with an agent-building action
  steps: [
    {
      step: 1,
      accentColor: '#8b5cf6',
      metaphor: 'Every crane starts with a blank sheet of paper. Every agent starts with a question to answer.',
      origami: {
        title: 'Start with Square Paper',
        instruction: 'Place your square origami paper colored side down on a flat surface. Make sure the edges are aligned and the paper is smooth — a clean starting point is essential for every fold that follows.',
        imageUrl: '/attached_assets/images/crane-workshop/step-01.jpg',
      },
      agent: {
        title: "Choose a question",
        instruction: "Use a sheet of paper or a text editor to design a read-only assistant for a community library. Start with one question: when is the library open?",
        iconName: 'Sparkles',
      },
    },
    {
      step: 2,
      accentColor: '#7c3aed',
      metaphor: 'The first crease creates a guideline. A source note gives your assistant its first reference.',
      origami: {
        title: 'Fold in Half Horizontally',
        instruction: 'Fold the bottom edge up to meet the top edge, creating a horizontal crease across the center. Press firmly along the fold, then unfold completely. This crease is a guideline for later steps.',
        imageUrl: '/attached_assets/images/crane-workshop/step-02.jpg',
      },
      agent: {
        title: "Write a source note",
        instruction: "Label a note Hours. Write: The library opens at 9 am on weekdays and closes at 5 pm. Keep the title with the text so answers can cite it.",
        iconName: 'Sparkles',
      },
    },
    {
      step: 3,
      accentColor: '#6366f1',
      metaphor: 'Cross-creases form the structural grid of the crane. A second source lets you test which note answers a question.',
      origami: {
        title: 'Fold in Half Vertically',
        instruction: 'Fold the left edge over to meet the right edge, creating a vertical crease. Press firmly, then unfold. You should now see a cross pattern of two creases intersecting at the center of your paper.',
        imageUrl: '/attached_assets/images/crane-workshop/step-03.jpg',
      },
      agent: {
        title: "Add a second source",
        instruction: "Label another note Loans. Write: Books can be borrowed for 14 days. Neither note gives weekend hours.",
        iconName: 'Sparkles',
      },
    },
    {
      step: 4,
      accentColor: '#06b6d4',
      metaphor: 'Diagonal creases add depth to the structural grid. Planning your intent gives your agent dimensional purpose beyond a flat chatbot.',
      origami: {
        title: 'Create Diagonal Creases',
        instruction: 'Flip the paper over so the colored side faces up. Fold corner to corner diagonally both ways, pressing firmly each time and unfolding. You now have an X-pattern of diagonal creases overlaying the cross from before.',
        imageUrl: '/attached_assets/images/crane-workshop/step-04.jpg',
      },
      agent: {
        title: "Define the role",
        instruction: "Write a one-sentence instruction for a library assistant that answers questions using only those two notes.",
        iconName: 'Target',
      },
    },
    {
      step: 5,
      accentColor: '#0891b2',
      metaphor: 'The preliminary base collapses flat paper into structured form. Your prompt collapses a vague idea into a concrete agent.',
      origami: {
        title: 'Collapse into Square Base',
        instruction: 'Using all four crease lines, push the left and right sides inward while bringing the top point down to meet the bottom. The paper should collapse naturally into a smaller square (diamond shape) with an open end facing you. This is called the preliminary base.',
        imageUrl: '/attached_assets/images/crane-workshop/step-05.jpg',
      },
      agent: {
        title: "Choose an answer format",
        instruction: "Specify how to present the answer and its source. Apply the format by hand or try it in a chat tool with the two notes pasted above the question.",
        iconName: 'Target',
        examplePrompt: "Answer in one sentence. Include the title of the note that supports your answer.",
      },
    },
    {
      step: 6,
      accentColor: '#10b981',
      metaphor: 'The kite fold narrows the shape with precision. Reviewing a test answer lets you see where precision is needed.',
      origami: {
        title: 'Kite Fold — Edges to Center',
        instruction: 'With the open end pointing toward you, fold the bottom-right and bottom-left edges of the top layer inward so they meet at the center crease line. This creates a narrow kite shape. Press the new creases firmly.',
        imageUrl: '/attached_assets/images/crane-workshop/step-06.jpg',
      },
      agent: {
        title: "Try a known answer",
        instruction: "Ask how long a book can be borrowed. Check that the answer says 14 days and cites Loans.",
        iconName: 'Target',
      },
    },
    {
      step: 7,
      accentColor: '#059669',
      metaphor: 'Repeating the fold on the back ensures symmetry. Testing with a real question ensures your agent works from all angles.',
      origami: {
        title: 'Flip and Repeat Kite Fold',
        instruction: 'Flip the entire piece over and repeat the kite fold on the back side — fold the bottom edges to meet the center line. Both sides should now mirror each other perfectly. Symmetry at this stage is critical for the final crane.',
        imageUrl: '/attached_assets/images/crane-workshop/step-07.jpg',
      },
      agent: {
        title: "Check the boundary",
        instruction: "Ask when the library opens on Sunday. Record what an honest answer should say when neither source covers that day.",
        iconName: 'Wrench',
      },
    },
    {
      step: 8,
      accentColor: '#047857',
      metaphor: 'The petal fold transforms a flat kite into a three-dimensional structure. Refining the agent transforms a generic bot into a purpose-built assistant.',
      origami: {
        title: 'Petal Fold — Lift and Flatten',
        instruction: 'Unfold the kite folds you just made. Then lift the bottom point of the top layer all the way up, past the top corner, while pushing the left and right edges inward along the existing creases. Flatten everything down to create a long, narrow diamond shape. This is the petal fold.',
        imageUrl: '/attached_assets/images/crane-workshop/step-08.jpg',
      },
      agent: {
        title: "Handle missing evidence",
        instruction: "Add a rule for questions that the notes cannot answer. Try the Sunday question again.",
        iconName: 'Wrench',
        examplePrompt: "If the supplied notes do not answer the question, say which detail is missing.",
      },
    },
    {
      step: 9,
      accentColor: '#14b8a6',
      metaphor: 'Repeating the petal fold completes the bird base — the structural core. Adding scoping rules completes the behavioral core of your agent.',
      origami: {
        title: 'Flip and Repeat Petal Fold',
        instruction: 'Flip the model over and repeat the petal fold on the back side. When complete, you should have a long, narrow diamond shape — this is the bird base, the structural foundation that every origami crane is built upon.',
        imageUrl: '/attached_assets/images/crane-workshop/step-09.jpg',
      },
      agent: {
        title: "Limit the scope",
        instruction: "Ask the assistant to renew a book. Define what it should say about a request to change a record.",
        iconName: 'Wrench',
        examplePrompt: "Answer questions about the library notes. You cannot renew books or change records.",
      },
    },
    {
      step: 10,
      accentColor: '#f59e0b',
      metaphor: 'Folding the narrow diamond creates the body. Adding knowledge sources gives the agent its body of verified information.',
      origami: {
        title: 'Narrow Diamond — Edges to Center',
        instruction: 'Fold the top layer\'s bottom-right and bottom-left edges inward to meet the center line, creating an even narrower diamond. Flip and repeat on the back. This shapes the crane\'s body.',
        imageUrl: '/attached_assets/images/crane-workshop/step-10.jpg',
      },
      agent: {
        title: "Revise a source",
        instruction: "Change the closing time in Hours to 6 pm. Replace the old note and repeat the closing-time question. Check the citation and the revised time.",
        iconName: 'Database',
      },
    },
    {
      step: 11,
      accentColor: '#ec4899',
      metaphor: 'Inside reverse folds create the head and tail — the crane\'s identity. A test table records the behavior you expect.',
      origami: {
        title: 'Inside Reverse Folds — Neck and Tail',
        instruction: 'Slide your finger between the layers on the right side and fold the narrow point upward at approximately 45 degrees to form the tail. Repeat on the left side for the neck. Then fold the tip of the neck down to create the crane\'s distinctive head.',
        imageUrl: '/attached_assets/images/crane-workshop/step-11.jpg',
      },
      agent: {
        title: "Review the test cases",
        instruction: "Write a small table with the question, expected answer and expected source. Include the loan period, weekday hours, Sunday hours and a renewal request.",
        iconName: 'ClipboardCheck',
      },
    },
    {
      step: 12,
      accentColor: '#f43f5e',
      metaphor: 'The completed crane takes flight. Your completed agent is ready to serve — both masterpieces built one fold at a time.',
      origami: {
        title: 'Spread Wings — Crane Complete!',
        instruction: 'Gently pull the wings apart from the body. The body should puff out slightly as the wings spread. Congratulations — you have completed your origami crane! Display it proudly alongside your digital creation.',
        imageUrl: '/attached_assets/images/crane-workshop/step-12.jpg',
      },
      agent: {
        title: "Replay the exercise",
        instruction: "Use a fresh page or conversation. Supply just the revised notes and final instructions. Compare each response with the four expected results.",
        iconName: 'Sparkles',
      },
    },
  ],

  takeaways: [
    "A source collection with traceable answers",
    "Instructions for missing evidence and requests outside the assistant’s scope",
    "Four cases to replay whenever the instructions or notes change",
  ],

  pedagogicalFramework: {
    title: 'The Origami Integration Framework',
    slogan: 'Master AI Agents, One Fold at a Time',
    description:
      'In traditional origami, every individual fold builds structurally upon the previous one. A single misaligned base fold geometrically compromises the structural integrity of the final three-dimensional figure. Similarly, in AI agent development, each layer of configuration builds upon the last. By associating specific agent capabilities with the symbolism and physical characteristics of different origami animals, educators create powerful mnemonic devices that enhance technical knowledge retention among non-technical staff.',
    principles: [
      {
        fold: 'Base fold',
        agentConcept: 'System instructions',
        risk: 'Poorly defined instructions lead to systemic AI hallucinations',
      },
      {
        fold: 'Secondary creases',
        agentConcept: 'Knowledge grounding',
        risk: 'Inadequate grounding results in irrelevant or factually incorrect outputs',
      },
      {
        fold: 'Structural refinement',
        agentConcept: 'Behavioral constraints',
        risk: 'Missing constraints cause scope creep and unpredictable behavior',
      },
      {
        fold: 'Final shaping',
        agentConcept: 'Testing and validation',
        risk: 'Untested agents may fail in production scenarios',
      },
    ],
  },
};
