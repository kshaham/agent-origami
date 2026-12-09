import { useState, useEffect } from 'react';
import { useRoute, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Trophy, RotateCcw } from 'lucide-react';
import FoldingStep from '@/components/FoldingStep';
import { useTheme } from '@/components/theme-provider';
import craneIcon from '@assets/generated_images/Origami_crane_illustration_5ea755e0.png';
import boxIcon from '@assets/generated_images/Origami_box_for_Memory_71c0bc06.png';
import robotIcon from '@assets/generated_images/Origami_robot_for_Execution_f28fc6ec.png';

const tutorialData = {
  crane: {
    name: 'Origami Crane',
    icon: craneIcon,
    steps: [
      {
        stepNumber: 1,
        title: 'Start with a Square',
        instruction:
          'Begin with a square piece of origami paper, colored side down. This is your initial state.',
        agentConcept: 'Initialization',
        agentLesson:
          'Just like starting with a square paper, agents begin with an initial state and configuration. Proper initialization ensures your agent has all the resources and context it needs to operate effectively.',
        codeExample: `class Agent {
  constructor(config) {
    this.state = config.initialState;
    this.tools = config.tools;
    this.memory = new Memory();
  }
}`,
      },
      {
        stepNumber: 2,
        title: 'Fold in Half Diagonally',
        instruction: 'Fold the paper in half diagonally to create a triangle. Make a sharp crease.',
        agentConcept: 'Planning - First Step',
        agentLesson:
          'The first fold represents breaking down your goal into the first actionable step. In agent planning, we decompose complex tasks into manageable actions, starting with the most fundamental move.',
        codeExample: `async function plan(goal) {
  const steps = [];
  const firstStep = identifyFirstAction(goal);
  steps.push(firstStep);
  return steps;
}`,
      },
      {
        stepNumber: 3,
        title: 'Fold in Half Again',
        instruction:
          'Fold the triangle in half again to create a smaller triangle. This creates a center crease.',
        agentConcept: 'Sequential Execution',
        agentLesson:
          'Each fold builds on the previous one, just like agent actions execute sequentially. The output of one step becomes the input for the next, creating a chain of transformations.',
        codeExample: `async function executeSequence(steps) {
  let state = initialState;
  for (const step of steps) {
    state = await execute(step, state);
  }
  return state;
}`,
      },
      {
        stepNumber: 4,
        title: 'Open and Squash Fold',
        instruction:
          'Open the top layer and squash it down to create a square base. This is a critical transformation.',
        agentConcept: 'State Transformation',
        agentLesson:
          "This complex fold demonstrates how agents transform their internal state through operations. Sometimes you need to 'open up' possibilities before committing to a specific path.",
        codeExample: `function transform(currentState, action) {
  const intermediate = open(currentState);
  const newState = apply(intermediate, action);
  return newState;
}`,
      },
      {
        stepNumber: 5,
        title: 'Repeat on Other Side',
        instruction: 'Flip over and repeat the squash fold on the other side. Symmetry is key.',
        agentConcept: 'Pattern Replication',
        agentLesson:
          'Agents often need to apply the same operation to different data or contexts. Recognizing patterns and reusing logic makes agents more efficient and maintainable.',
        codeExample: `function applyToAll(items, operation) {
  return items.map(item => operation(item));
}`,
      },
      {
        stepNumber: 1,
        title: 'Fold Edges to Center',
        instruction:
          'Fold the bottom edges to the center line on both sides to create a kite shape.',
        agentConcept: 'Precision & Constraints',
        agentLesson:
          'Aligning to the center line teaches us about constraints in agent systems. Agents must operate within boundaries and follow precise rules to achieve reliable results.',
        codeExample: `function validateAction(action, constraints) {
  if (!meetsConstraints(action, constraints)) {
    throw new Error('Action violates constraints');
  }
  return action;
}`,
      },
      {
        stepNumber: 2,
        title: 'Fold the Top Down',
        instruction:
          'Fold the top triangle down to create a crease, then unfold. This is a preparatory fold.',
        agentConcept: 'Lookahead & Planning',
        agentLesson:
          'Sometimes agents must perform exploratory actions (like this temporary fold) to gather information before making final decisions. This is lookahead in planning.',
        codeExample: `async function lookahead(state, action) {
  const result = await simulate(state, action);
  if (isGood(result)) {
    return execute(action);
  }
  return null;
}`,
      },
      {
        stepNumber: 3,
        title: 'Inside Reverse Fold',
        instruction:
          "Perform an inside reverse fold to bring the point upward, creating the crane's neck.",
        agentConcept: 'Complex Operations',
        agentLesson:
          'This advanced fold represents complex agent operations that combine multiple primitive actions into a single meaningful transformation.',
        codeExample: `async function complexOperation(state) {
  const temp1 = await primitive1(state);
  const temp2 = await primitive2(temp1);
  const result = await primitive3(temp2);
  return result;
}`,
      },
      {
        stepNumber: 4,
        title: 'Form the Head',
        instruction: "Make a small reverse fold at the tip to create the crane's head.",
        agentConcept: 'Fine-tuning',
        agentLesson:
          'Small adjustments at the end can make a big difference. Agents often need fine-tuning steps to optimize their final output or behavior.',
        codeExample: `function fineTune(output, criteria) {
  let result = output;
  while (!optimal(result, criteria)) {
    result = adjust(result);
  }
  return result;
}`,
      },
      {
        stepNumber: 5,
        title: 'Fold the Wings Down',
        instruction: 'Fold both wings down at a slight angle to make them look natural.',
        agentConcept: 'Parallel Actions',
        agentLesson:
          'Both wings fold simultaneously, teaching us about parallel execution in agents. Some actions can happen concurrently to improve efficiency.',
        codeExample: `async function parallel(actions) {
  const results = await Promise.all(
    actions.map(action => execute(action))
  );
  return results;
}`,
      },
      {
        stepNumber: 6,
        title: 'Shape the Body',
        instruction: 'Gently pull the wings apart and shape the body to give the crane dimension.',
        agentConcept: 'Final Adjustments',
        agentLesson:
          'The last touches involve shaping and refinement. Agents too need post-processing steps to format and present their results effectively.',
        codeExample: `function postProcess(rawResult) {
  const shaped = shape(rawResult);
  const formatted = format(shaped);
  return validate(formatted);
}`,
      },
      {
        stepNumber: 7,
        title: 'Complete',
        instruction:
          "Your origami crane is complete You've created a beautiful piece and learned the fundamentals of agent architecture.",
        agentConcept: 'Success & Reflection',
        agentLesson:
          'Completing the crane represents successful task completion. Agents should log their success, reflect on the process, and be ready for the next challenge.',
        codeExample: `async function complete(task, result) {
  await logSuccess(task, result);
  await updateMemory(task, result);
  console.log('Task completed successfully');
  return result;
}`,
      },
    ],
  },
  box: {
    name: 'Storage Box',
    icon: boxIcon,
    steps: [
      {
        stepNumber: 1,
        title: 'Start with Colored Side Up',
        instruction:
          'Place the square paper with the colored side facing up. This will be the outside of your box.',
        agentConcept: 'Data Structure Design',
        agentLesson:
          'Like choosing the right side of the paper, agents must carefully design their data structures. The foundation determines how information will be organized and accessed.',
        codeExample: `class MemoryStore {
  constructor() {
    this.shortTerm = new Map(); // Fast access
    this.longTerm = new Database(); // Persistent
  }
}`,
      },
      {
        stepNumber: 2,
        title: 'Fold Into Quarters',
        instruction:
          'Fold the paper in half both ways, creating four equal sections. Unfold to see the creases.',
        agentConcept: 'Memory Partitioning',
        agentLesson:
          'Dividing memory into sections allows agents to organize information efficiently. Different partitions can serve different purposes - working memory, long-term storage, cache.',
        codeExample: `class PartitionedMemory {
  constructor() {
    this.cache = new LRUCache(100);
    this.working = new Map();
    this.persistent = new VectorDB();
  }
}`,
      },
      {
        stepNumber: 3,
        title: 'Fold Corners to Center',
        instruction:
          'Fold all four corners to meet at the center point. This creates a smaller square.',
        agentConcept: 'Information Compression',
        agentLesson:
          "Just's footprint, agents compress information to save memory. Key details are retained while unnecessary data is reduced.",
        codeExample: `function compress(data) {
  return {
    summary: extractKeyPoints(data),
    embeddings: vectorize(data),
    timestamp: Date.now()
  };
}`,
      },
      {
        stepNumber: 4,
        title: 'Fold Edges to Center',
        instruction:
          'Fold the top and bottom edges to the center line, then the left and right edges.',
        agentConcept: 'Indexing',
        agentLesson:
          'Creating organized access paths to data is like these center folds. Indexes allow agents to retrieve information quickly without searching everything.',
        codeExample: `class IndexedMemory {
  constructor() {
    this.byTime = new Map();
    this.byTopic = new Map();
    this.byImportance = new PriorityQueue();
  }
  
  store(item) {
    this.byTime.set(item.time, item);
    this.byTopic.set(item.topic, item);
  }
}`,
      },
      {
        stepNumber: 5,
        title: 'Fold in Half',
        instruction: 'Fold the entire piece in half. Press firmly to create a strong crease.',
        agentConcept: 'Memory Consolidation',
        agentLesson:
          'Agents consolidate memories, strengthening important connections and pathways. This process moves information from working memory to long-term storage.',
        codeExample: `async function consolidate(shortTermMemory) {
  const important = filter(shortTermMemory, 
    item => item.importance > threshold);
  await longTermMemory.store(important);
  shortTermMemory.clear();
}`,
      },
      {
        stepNumber: 6,
        title: 'Open the Pockets',
        instruction: 'Carefully open the four pockets at the corners, creating the box walls.',
        agentConcept: 'Data Retrieval',
        agentLesson:
          'Opening the box represents retrieving stored information. Agents must efficiently access the right data at the right time, unfolding knowledge.',
        codeExample: `async function retrieve(query) {
  const embedding = vectorize(query);
  const similar = await vectorDB.search(embedding);
  return rankByRelevance(similar, query);
}`,
      },
      {
        stepNumber: 7,
        title: 'Shape the Corners',
        instruction: 'Push the corners outward to create sharp edges and a stable base.',
        agentConcept: 'Cache Optimization',
        agentLesson:
          'Shaping the box for stability is like optimizing cache access patterns. Well-organized memory structures improve agent performance significantly.',
        codeExample: `class OptimizedCache {
  constructor(size) {
    this.lru = new LRU(size);
    this.frequent = new LFU(size / 2);
  }
  
  get(key) {
    return this.lru.get(key) || 
           this.frequent.get(key);
  }
}`,
      },
      {
        stepNumber: 8,
        title: 'Box Complete',
        instruction:
          "Your storage box is ready It can hold items just like an agent's memory stores information.",
        agentConcept: 'Memory System Complete',
        agentLesson:
          'A complete memory system enables agents to learn from experience, maintain context across interactions, and improve over time. Your box is now ready to store knowledge',
        codeExample: `class AgentMemory {
  async remember(key, value, context) {
    await this.store(key, value);
    await this.index(key, context);
    this.consolidate();
  }
  
  async recall(query) {
    return await this.retrieve(query);
  }
}`,
      },
    ],
  },
  turtle: {
    name: 'Swimming Turtle',
    icon: robotIcon,
    steps: [
      {
        stepNumber: 1,
        title: 'Diamond Position',
        instruction: 'Start with your paper positioned.',
        agentConcept: 'Perspective Taking',
        agentLesson:
          'Viewing the same problem from different angles helps agents reason better. Sometimes changing perspective reveals new solution paths.',
        codeExample: `function analyzeFromMultipleViews(problem) {
  const views = [
    analyzeTopDown(problem),
    analyzeBottomUp(problem),
    analyzeLateral(problem)
  ];
  return synthesize(views);
}`,
      },
      {
        stepNumber: 2,
        title: 'Fold Bottom Corner Up',
        instruction:
          "Fold the bottom corner up to about 2/3 of the way to create the turtle's tail.",
        agentConcept: 'Hypothesis Formation',
        agentLesson:
          'Making an initial fold represents forming a hypothesis. Agents reason by proposing potential solutions and testing them.',
        codeExample: `function formHypothesis(observations) {
  const patterns = detectPatterns(observations);
  const hypotheses = generateCandidates(patterns);
  return hypotheses.map(h => ({
    hypothesis,
    confidence: calculateConfidence(h)
  }));
}`,
      },
      {
        stepNumber: 3,
        title: 'Fold Top Corner Down',
        instruction:
          "Fold the top corner down to create the turtle's head, leaving space between head and tail.",
        agentConcept: 'Constraint Satisfaction',
        agentLesson:
          'Leaving proper spacing shows reasoning under constraints. Agents must satisfy multiple requirements simultaneously - the head and tail must both exist without overlapping.',
        codeExample: `function satisfyConstraints(solution, constraints) {
  for (const constraint of constraints) {
    if (!constraint.isSatisfied(solution)) {
      solution = adjust(solution, constraint);
    }
  }
  return solution;
}`,
      },
      {
        stepNumber: 4,
        title: 'Fold in Half Vertically',
        instruction: 'Fold the entire shape in half lengthwise, bringing the sides together.',
        agentConcept: 'Abstract Reasoning',
        agentLesson:
          "Folding in half demonstrates abstraction - we're simplifying the problem space to focus on essential features while hiding internal complexity.",
        codeExample: `function abstract(complexProblem) {
  const essential = extractEssentialFeatures(complexProblem);
  const simplified = reduceComplexity(essential);
  return {
    abstraction,
    mapping: createMappingToOriginal(complexProblem)
  };
}`,
      },
      {
        stepNumber: 5,
        title: 'Fold Out the Legs',
        instruction:
          "Fold the bottom edges outward at an angle to create the turtle's legs on both sides.",
        agentConcept: 'Deductive Reasoning',
        agentLesson:
          'From the general shape, we deduce specific features (legs). Agents use deduction to derive specific conclusions from general principles.',
        codeExample: `function deduce(generalRule, situation) {
  if (generalRule.appliesTo(situation)) {
    const conclusion = generalRule.apply(situation);
    return {
      conclusion,
      certainty: generalRule.confidence
    };
  }
  return null;
}`,
      },
      {
        stepNumber: 6,
        title: 'Shape the Head',
        instruction:
          "Make a small fold at the front to create the turtle's snout and facial features.",
        agentConcept: 'Inductive Reasoning',
        agentLesson:
          'From specific folds we create a general pattern. Agents use induction to build general rules from specific examples.',
        codeExample: `function induce(examples) {
  const commonPatterns = findCommonalities(examples);
  const generalRule = formGeneralRule(commonPatterns);
  return {
    rule,
    confidence: validateAgainstExamples(generalRule, examples)
  };
}`,
      },
      {
        stepNumber: 7,
        title: 'Add Detail to Shell',
        instruction: 'Make small creases on the back to suggest the pattern of a turtle shell.',
        agentConcept: 'Reasoning by Analogy',
        agentLesson:
          'We recognize the shell pattern by analogy to real turtles. Agents use analogical reasoning to apply knowledge from one domain to another.',
        codeExample: `function reasonByAnalogy(newProblem, pastProblems) {
  const similar = findMostSimilar(newProblem, pastProblems);
  const solution = similar.solution;
  return adaptSolution(solution, newProblem);
}`,
      },
      {
        stepNumber: 8,
        title: 'Adjust Proportions',
        instruction: 'Fine-tune the angles of the legs and head to make the turtle balanced.',
        agentConcept: 'Iterative Refinement',
        agentLesson:
          "Reasoning isn't always a straight path. Agents iteratively refine their conclusions, adjusting based on feedback and validation.",
        codeExample: `async function iterativeRefinement(initialSolution) {
  let current = initialSolution;
  while (!isOptimal(current)) {
    const feedback = evaluate(current);
    current = refine(current, feedback);
  }
  return current;
}`,
      },
      {
        stepNumber: 9,
        title: 'Final Shaping',
        instruction: 'Gently curve the shell and adjust the legs for a natural swimming posture.',
        agentConcept: 'Meta-Reasoning',
        agentLesson:
          'Stepping back to evaluate our overall approach is meta-reasoning. Agents reason about their own reasoning process to improve it.',
        codeExample: `function metaReason(reasoningProcess, outcome) {
  const effectiveness = evaluateReasoning(reasoningProcess, outcome);
  if (effectiveness < threshold) {
    return {
      recommendation: 'Try different reasoning strategy',
      alternative: suggestAlternativeApproach(reasoningProcess)
    };
  }
  return { recommendation: 'Continue current approach' };
}`,
      },
      {
        stepNumber: 10,
        title: 'Turtle Complete',
        instruction:
          "Your turtle is ready to swim You've mastered reasoning techniques that power intelligent agents.",
        agentConcept: 'Reasoning Mastery',
        agentLesson:
          'Complete reasoning systems combine deduction, induction, analogy, and meta-reasoning. Agents that reason well can solve complex problems and adapt to new challenges.',
        codeExample: `class ReasoningEngine {
  async reason(problem) {
    const hypotheses = this.formHypotheses(problem);
    const deductions = this.deduce(hypotheses);
    const validated = await this.validate(deductions);
    const refined = this.refine(validated);
    return this.selectBest(refined);
  }
}`,
      },
    ],
  },
  boat: {
    name: 'Paper Boat',
    icon: robotIcon,
    steps: [
      {
        stepNumber: 1,
        title: 'Fold Rectangle in Half',
        instruction: 'Start with a rectangular piece of paper and fold it in half widthwise.',
        agentConcept: 'Tool Interface',
        agentLesson:
          'Just-defined interfaces to interact with tools. Clear interfaces make tools easy to use.',
        codeExample: ``,
      },
      {
        stepNumber: 2,
        title: 'Fold Top Corners Down',
        instruction:
          'Fold both top corners down to meet at the center line, forming a triangle top.',
        agentConcept: 'Function Calling',
        agentLesson:
          'Folding corners down is like calling specific functions with precise parameters. Each tool call must be accurate and purposeful.',
        codeExample: `async function callTool(toolName, parameters) {
  const tool = tools[toolName];
  if (!tool) {
    throw new Error(\`Tool \${toolName} not found\`);
  }
  return await tool.execute(parameters);
}`,
      },
      {
        stepNumber: 3,
        title: 'Fold Bottom Flaps Up',
        instruction: 'Fold the bottom rectangular flaps up, one on each side of the triangle.',
        agentConcept: 'Tool Chaining',
        agentLesson:
          'Folding both sides demonstrates using multiple tools in sequence. The output of one tool often becomes the input for another.',
        codeExample: `async function chainTools(input, toolSequence) {
  let result = input;
  for (const {tool, params} of toolSequence) {
    result = await callTool(tool, {...params, input: result});
  }
  return result;
}`,
      },
      {
        stepNumber: 4,
        title: 'Fold Corners Behind',
        instruction: 'Tuck the small corner triangles behind to lock the flaps in place.',
        agentConcept: 'Error Handling',
        agentLesson:
          "Securing corners is like error handling - we ensure stability even when things don't go perfectly. Agents must gracefully handle tool failures.",
        codeExample: `async function safeToolCall(tool, params) {
  try {
    return await callTool(tool, params);
  } catch (error) {
    console.error(\`Tool \${tool} failed:\`, error);
    return await fallbackStrategy(tool, params, error);
  }
}`,
      },
      {
        stepNumber: 5,
        title: 'Open Into Diamond',
        instruction: 'Open the model from the bottom and flatten it into a diamond shape.',
        agentConcept: 'API Integration',
        agentLesson:
          'Opening the shape represents integrating with external APIs. We transform our internal structure to work with external systems.',
        codeExample: `class APIClient {
  constructor(baseURL, apiKey) {
    this.baseURL = baseURL;
    this.headers = { 'Authorization': \`Bearer \${apiKey}\` };
  }
  
  async call(endpoint, data) {
    const response = await fetch(\`\${this.baseURL}\${endpoint}\`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify(data)
    });
    return response.json();
  }
}`,
      },
      {
        stepNumber: 6,
        title: 'Fold Bottom Corners Up',
        instruction: 'Fold the bottom corners up to the top point on both layers.',
        agentConcept: 'Tool Composition',
        agentLesson:
          'Combining simple tools creates powerful capabilities. Agents compose basic functions into sophisticated operations.',
        codeExample: `function compositeToolfunction(input) {
  const processed = tool1(input);
  const enhanced = tool2(processed);
  const validated = tool3(enhanced);
  return tool4(validated);
}

const pipeline = compose(tool1, tool2, tool3, tool4);`,
      },
      {
        stepNumber: 7,
        title: 'Pull Apart Gently',
        instruction: 'Carefully pull the boat open from the center, creating the hull.',
        agentConcept: 'Tool Selection',
        agentLesson:
          'Choosing the right tool for the task is crucial. Agents must decide which tools to use based on the current situation and goal.',
        codeExample: `function selectTool(task, availableTools) {
  const scored = availableTools.map(tool => ({
    tool,
    score: evaluateToolFit(task, tool)
  }));
  return scored.sort((a, b) => b.score - a.score)[0].tool;
}`,
      },
      {
        stepNumber: 8,
        title: 'Boat Complete',
        instruction:
          "Your boat is ready to sail You've learned how agents use tools to extend their capabilities.",
        agentConcept: 'Tool Use Mastery',
        agentLesson:
          'Effective tool use transforms agents from passive language models into active problem solvers. With tools, agents can search, calculate, send emails, and interact with the world.',
        codeExample: `class ToolAgent {
  constructor(tools) {
    this.tools = tools;
  }
  
  async solve(problem) {
    const plan = await this.planToolUse(problem);
    let result = problem;
    for (const step of plan) {
      result = await this.executeTool(step.tool, step.params);
    }
    return result;
  }
}`,
      },
    ],
  },
  flower: {
    name: 'Lotus Flower',
    icon: robotIcon,
    steps: [
      {
        stepNumber: 1,
        title: 'Create Base Folds',
        instruction:
          'Fold your square paper into quarters, creating horizontal and vertical center creases.',
        agentConcept: 'Workflow Foundation',
        agentLesson:
          'Like creating base creases, workflows start with foundational structure. We define the skeleton before adding complex logic.',
        codeExample: `const workflow = {
  name: 'dataProcessing',
  steps,
  onError,
  onComplete: notifyComplete
};`,
      },
      {
        stepNumber: 2,
        title: 'Fold All Corners to Center',
        instruction:
          'Bring all four corners to meet at the center point, creating a smaller square.',
        agentConcept: 'Task Gathering',
        agentLesson:
          'Gathering corners represents collecting all necessary tasks. Workflows orchestrate multiple operations that converge toward a goal.',
        codeExample: `async function gatherTasks(goal) {
  const tasks = [
    fetchData(),
    loadConfiguration(),
    initializeResources(),
    validateInput()
  ];
  const results = await Promise.all(tasks);
  return combineResults(results);
}`,
      },
      {
        stepNumber: 3,
        title: 'Repeat Corner Folds',
        instruction: 'Fold the new corners to the center again, making an even smaller square.',
        agentConcept: 'Nested Workflows',
        agentLesson:
          'Workflows can contain sub-workflows. Complex processes are built by nesting simpler operations within larger orchestrations.',
        codeExample: `async function parentWorkflow() {
  const step1 = await childWorkflow1();
  const step2 = await childWorkflow2(step1);
  const step3 = await Promise.all([
    childWorkflow3(step2),
    childWorkflow4(step2)
  ]);
  return finalizeWorkflow(step3);
}`,
      },
      {
        stepNumber: 4,
        title: 'Flip and Fold Again',
        instruction: 'Turn the paper over and fold all corners to the center once more.',
        agentConcept: 'Pipeline Stages',
        agentLesson:
          'Each fold represents a pipeline stage. Data flows through transformations, with each stage preparing for the next.',
        codeExample: `const pipeline = [
  {stage: 'extract', fn: extractData},
  {stage: 'transform', fn: transformData},
  {stage: 'validate', fn: validateData},
  {stage: 'load', fn: loadData}
];

async function executePipeline(input) {
  let data = input;
  for (const {stage, fn} of pipeline) {
    data = await fn(data);
  }
  return data;
}`,
      },
      {
        stepNumber: 5,
        title: 'Create the Base',
        instruction: 'Carefully pull up the four flaps from underneath to create petals.',
        agentConcept: 'Parallel Execution',
        agentLesson:
          "Pulling up four petals simultaneously shows parallel execution. Multiple tasks can run concurrently when they don't depend on each other.",
        codeExample: `async function parallelExecute(tasks) {
  const results = await Promise.allSettled(
    tasks.map(task => executeTask(task))
  );
  
  const succeeded = results.filter(r => r.status === 'fulfilled');
  const failed = results.filter(r => r.status === 'rejected');
  
  return { succeeded, failed };
}`,
      },
      {
        stepNumber: 6,
        title: 'Shape the Petals',
        instruction: 'Gently curl and shape each petal outward to give dimension.',
        agentConcept: 'Task Coordination',
        agentLesson:
          'Shaping individual petals while maintaining the whole represents task coordination. The orchestrator ensures each part works harmoniously.',
        codeExample: `class WorkflowCoordinator {
  async coordinate(tasks) {
    const taskStates = new Map();
    
    for (const task of tasks) {
      const dependencies = task.dependencies;
      await this.waitForDependencies(dependencies, taskStates);
      const result = await this.execute(task);
      taskStates.set(task.id, result);
    }
    
    return taskStates;
  }
}`,
      },
      {
        stepNumber: 7,
        title: 'Add Inner Petals',
        instruction: 'Pull up the next layer of folds to create smaller inner petals.',
        agentConcept: 'Layered Processing',
        agentLesson:
          'Multiple petal layers show how workflows can have multiple passes. Some operations require iterative or layered processing.',
        codeExample: `async function layeredProcessing(data) {
  let current = data;
  const layers = ['coarse', 'medium', 'fine'];
  
  for (const layer of layers) {
    current = await processLayer(current, layer);
  }
  
  return current;
}`,
      },
      {
        stepNumber: 8,
        title: 'Continue Unfolding',
        instruction: 'Keep pulling layers up, creating more petals and depth.',
        agentConcept: 'Progressive Enhancement',
        agentLesson:
          'Each layer adds sophistication. Workflows can progressively enhance results, adding detail and refinement at each stage.',
        codeExample: `async function progressiveEnhancement(baseResult) {
  let enhanced = baseResult;
  
  enhanced = await addBasicFeatures(enhanced);
  enhanced = await addAdvancedFeatures(enhanced);
  enhanced = await optimizePerformance(enhanced);
  enhanced = await addPolish(enhanced);
  
  return enhanced;
}`,
      },
      {
        stepNumber: 9,
        title: 'Final Petal Layer',
        instruction: 'Reveal the outermost petals for a full, blooming flower.',
        agentConcept: 'Workflow Completion',
        agentLesson:
          'The final petals represent workflow completion. All stages have executed successfully, and the result is ready.',
        codeExample: `async function completeWorkflow(workflowId) {
  const result = await finalizeAllStages();
  await saveResults(result);
  await notifyCompletion(workflowId);
  await cleanup();
  
  return {
    status: 'completed',
    result,
    duration: calculateDuration()
  };
}`,
      },
      {
        stepNumber: 10,
        title: 'Shape and Balance',
        instruction: 'Adjust all petals to create a balanced, symmetrical flower.',
        agentConcept: 'Load Balancing',
        agentLesson:
          'Balancing petals is like load balancing in distributed workflows. Resources should be distributed evenly for optimal performance.',
        codeExample: `class LoadBalancer {
  async distributeWork(tasks, workers) {
    const workload = new Map();
    workers.forEach(w => workload.set(w, []));
    
    tasks.forEach(task => {
      const leastBusy = this.findLeastBusy(workload);
      workload.get(leastBusy).push(task);
    });
    
    return workload;
  }
}`,
      },
      {
        stepNumber: 11,
        title: 'Add Depth',
        instruction: 'Gently press the center down while supporting the petals to create depth.',
        agentConcept: 'Error Recovery',
        agentLesson:
          'Creating depth while maintaining structure shows error recovery. Workflows must handle failures while preserving overall progress.',
        codeExample: `async function robustWorkflow(steps) {
  const completed = [];
  const checkpoints = [];
  
  for (const step of steps) {
    try {
      const result = await execute(step);
      completed.push(result);
      checkpoints.push(createCheckpoint(completed));
    } catch (error) {
      await recoverFrom(checkpoints.pop(), error);
    }
  }
}`,
      },
      {
        stepNumber: 12,
        title: 'Curl Petal Tips',
        instruction: 'Gently curl the tips of outer petals for a natural look.',
        agentConcept: 'Post-Processing',
        agentLesson:
          'Final touches represent post-processing. After the main workflow, we format and present results beautifully.',
        codeExample: `async function postProcess(rawOutput) {
  const formatted = await formatOutput(rawOutput);
  const validated = await validateFinal(formatted);
  const enhanced = await addMetadata(validated);
  const packaged = await packageResults(enhanced);
  
  return packaged;
}`,
      },
      {
        stepNumber: 13,
        title: 'Final Adjustments',
        instruction: 'Make any last tweaks to petal positions and overall shape.',
        agentConcept: 'Workflow Optimization',
        agentLesson:
          'Final adjustments teach us about workflow optimization. Monitor, measure, and refine your workflows for better performance.',
        codeExample: `class WorkflowOptimizer {
  async optimize(workflow) {
    const metrics = await measure(workflow);
    const bottlenecks = identifyBottlenecks(metrics);
    const optimized = await applyOptimizations(workflow, bottlenecks);
    return optimized;
  }
}`,
      },
      {
        stepNumber: 14,
        title: 'Lotus Flower Complete',
        instruction:
          "Your lotus has bloomed You've mastered workflow orchestration for complex agent systems.",
        agentConcept: 'Orchestration Mastery',
        agentLesson:
          'Complete workflow systems enable agents to coordinate complex, multi-step processes. Parallel execution, error handling, and progressive enhancement make agents powerful and reliable.',
        codeExample: `class WorkflowEngine {
  async execute(workflow) {
    const context = await this.initialize(workflow);
    const plan = await this.plan(workflow, context);
    const result = await this.orchestrate(plan);
    await this.finalize(result);
    return result;
  }
}`,
      },
    ],
  },
  dragon: {
    name: 'Dragon',
    icon: robotIcon,
    steps: [
      {
        stepNumber: 1,
        title: 'Preliminary Folds',
        instruction:
          'Create precise diagonal and perpendicular creases to establish your foundation.',
        agentConcept: 'System Architecture',
        agentLesson:
          'Complex agents require careful architectural planning. The foundation determines how scalable and maintainable your system will be.',
        codeExample: `class AgentArchitecture {
  constructor() {
    this.planner = new PlanningModule();
    this.memory = new MemorySystem();
    this.tools = new ToolRegistry();
    this.executor = new ExecutionEngine();
  }
}`,
      },
      {
        stepNumber: 2,
        title: 'Create the Base',
        instruction:
          'Form a bird base through a series of precise folds - this is the foundation of complex origami.',
        agentConcept: 'Modular Design',
        agentLesson:
          'Breaking systems into modules makes them manageable. Each module has clear responsibilities and interfaces.',
        codeExample: `class ModularAgent {
  constructor() {
    this.modules = {
      perception: new PerceptionModule(),
      reasoning: new ReasoningModule(),
      action: new ActionModule(),
      learning: new LearningModule()
    };
  }
}`,
      },
      {
        stepNumber: 3,
        title: 'Extend the Neck',
        instruction:
          "Perform a series of reverse folds to elongate one section for the dragon's neck.",
        agentConcept: 'Optimization',
        agentLesson:
          'Optimizing specific components improves overall performance. Focus on bottlenecks and frequently-used code paths.',
        codeExample: `function optimize(component) {
  const profiled = profile(component);
  const bottlenecks = identifyBottlenecks(profiled);
  
  for (const bottleneck of bottlenecks) {
    if (canCache(bottleneck)) {
      addCaching(bottleneck);
    } else if (canParallelize(bottleneck)) {
      parallelize(bottleneck);
    }
  }
}`,
      },
      {
        stepNumber: 4,
        title: 'Form the Head',
        instruction:
          "Use intricate folds to create the dragon's distinctive head shape with horns.",
        agentConcept: 'Complex State Management',
        agentLesson:
          'Advanced agents manage complex state across many components. State must be consistent, accessible, and efficiently updated.',
        codeExample: `class StateManager {
  constructor() {
    this.state = new Proxy({}, {
      set: (target, prop, value) => {
        this.validateStateChange(prop, value);
        this.notifyObservers(prop, value);
        target[prop] = value;
        return true;
      }
    });
  }
}`,
      },
      {
        stepNumber: 5,
        title: 'Create the Wings',
        instruction: 'Fold out and shape large wings, ensuring symmetry and balance.',
        agentConcept: 'Parallel Processing',
        agentLesson:
          'Complex tasks benefit from parallelization. Process independent operations simultaneously for better performance.',
        codeExample: `async function parallelProcess(tasks) {
  const workers = createWorkerPool(CPU_COUNT);
  const batches = chunkTasks(tasks, workers.length);
  
  const results = await Promise.all(
    batches.map((batch, i) => workers[i].process(batch))
  );
  
  return flatten(results);
}`,
      },
      {
        stepNumber: 6,
        title: 'Detail the Scales',
        instruction: 'Add small creases along the body to suggest scales and texture.',
        agentConcept: 'Fine-Grained Control',
        agentLesson:
          'Advanced agents need fine-grained control over behavior. Provide configuration options at multiple levels of granularity.',
        codeExample: `class ConfigurableAgent {
  constructor(config) {
    this.globalConfig = config.global;
    this.moduleConfigs = config.modules;
    this.taskConfigs = new Map();
  }
  
  setTaskConfig(taskId, config) {
    this.taskConfigs.set(taskId, {
      ...this.globalConfig,
      ...this.moduleConfigs,
      ...config
    });
  }
}`,
      },
      {
        stepNumber: 7,
        title: 'Shape the Tail',
        instruction: 'Create an elegant, curved tail with multiple segments.',
        agentConcept: 'Error Propagation',
        agentLesson:
          'In complex systems, errors can cascade. Implement proper error boundaries and propagation strategies.',
        codeExample: `class ErrorBoundary {
  async execute(operation) {
    try {
      return await operation();
    } catch (error) {
      if (this.canRecover(error)) {
        return await this.recover(error);
      }
      this.logError(error);
      throw new SystemError('Critical failure', error);
    }
  }
}`,
      },
      {
        stepNumber: 8,
        title: 'Add the Legs',
        instruction: 'Carefully fold out four legs with proper angles and support.',
        agentConcept: 'Resource Management',
        agentLesson:
          'Complex agents must manage resources carefully - memory, compute, API calls, and time all have limits.',
        codeExample: `class ResourceManager {
  constructor(limits) {
    this.memory = new MemoryPool(limits.memory);
    this.apiCalls = new RateLimiter(limits.apiRate);
    this.compute = new ComputeQuota(limits.compute);
  }
  
  async allocate(task) {
    await this.memory.reserve(task.memoryNeeds);
    await this.apiCalls.acquire();
    await this.compute.reserve(task.computeNeeds);
  }
}`,
      },
      {
        stepNumber: 9,
        title: 'Refine Proportions',
        instruction: 'Adjust the relative sizes of head, body, wings, and tail for balance.',
        agentConcept: 'System Tuning',
        agentLesson:
          'Balancing competing concerns requires careful tuning. Trade-offs between speed, accuracy, cost, and latency must be optimized.',
        codeExample: `class SystemTuner {
  tune(metrics, goals) {
    const params = {
      speed: this.optimizeSpeed(metrics, goals.speedTarget),
      accuracy: this.optimizeAccuracy(metrics, goals.accuracyTarget),
      cost: this.optimizeCost(metrics, goals.costTarget)
    };
    
    return this.findParethoOptimal(params, goals);
  }
}`,
      },
      {
        stepNumber: 10,
        title: 'Add Facial Features',
        instruction: 'Create eyes, nostrils, and mouth with precise micro-folds.',
        agentConcept: 'Observability',
        agentLesson:
          'Complex systems need observability. Instrument your agent with logging, metrics, and tracing to understand behavior.',
        codeExample: `class ObservableAgent {
  async executeTask(task) {
    const span = tracer.startSpan(task.name);
    const startTime = Date.now();
    
    try {
      logger.info('Task started', {taskId: task.id});
      const result = await this.execute(task);
      metrics.recordSuccess(task.name, Date.now() - startTime);
      return result;
    } catch (error) {
      logger.error('Task failed', {taskId: task.id, error});
      metrics.recordFailure(task.name);
      throw error;
    } finally {
      span.end();
    }
  }
}`,
      },
      {
        stepNumber: 11,
        title: 'Articulate Joints',
        instruction: 'Create subtle folds at joints so parts can move independently.',
        agentConcept: 'Loose Coupling',
        agentLesson:
          'Components should be loosely coupled and highly cohesive. Independence allows components to evolve separately.',
        codeExample: `class EventBus {
  constructor() {
    this.subscribers = new Map();
  }
  
  subscribe(event, handler) {
    if (!this.subscribers.has(event)) {
      this.subscribers.set(event, []);
    }
    this.subscribers.get(event).push(handler);
  }
  
  async publish(event, data) {
    const handlers = this.subscribers.get(event) || [];
    await Promise.all(handlers.map(h => h(data)));
  }
}`,
      },
      {
        stepNumber: 12,
        title: 'Final Detailing',
        instruction: 'Add finishing touches to claws, horns, and wing membranes.',
        agentConcept: 'Edge Case Handling',
        agentLesson:
          'Production systems must handle edge cases gracefully. Plan for unusual inputs, network failures, and unexpected states.',
        codeExample: `async function robustExecute(task) {
  if (!task || !task.action) {
    return handleInvalidInput(task);
  }
  
  const timeout = task.timeout || DEFAULT_TIMEOUT;
  const retries = task.retries || DEFAULT_RETRIES;
  
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      return await executeWithTimeout(task, timeout);
    } catch (error) {
      if (attempt === retries - 1) throw error;
      await backoff(attempt);
    }
  }
}`,
      },
      {
        stepNumber: 13,
        title: 'Strengthen Structure',
        instruction: 'Reinforce key folds to ensure the dragon maintains its shape.',
        agentConcept: 'System Resilience',
        agentLesson:
          'Resilient systems withstand failures and recover automatically. Build redundancy, retries, and fallbacks.',
        codeExample: `class ResilientSystem {
  constructor() {
    this.primaryService = new PrimaryAPI();
    this.fallbackService = new FallbackAPI();
    this.circuitBreaker = new CircuitBreaker();
  }
  
  async call(request) {
    if (this.circuitBreaker.isOpen()) {
      return this.fallbackService.call(request);
    }
    
    try {
      const result = await this.primaryService.call(request);
      this.circuitBreaker.recordSuccess();
      return result;
    } catch (error) {
      this.circuitBreaker.recordFailure();
      return this.fallbackService.call(request);
    }
  }
}`,
      },
      {
        stepNumber: 14,
        title: 'Shape for Flight',
        instruction: 'Curve the wings and body to give an impression of movement and power.',
        agentConcept: 'Performance Optimization',
        agentLesson:
          'Final optimization can make the difference between good and great. Profile, measure, and iteratively improve.',
        codeExample: `class PerformanceOptimizer {
  async optimize(agent) {
    const baseline = await this.benchmark(agent);
    
    const optimizations = [
      this.optimizeMemory,
      this.optimizeCompute,
      this.optimizeIO,
      this.optimizeAlgorithms
    ];
    
    for (const optimize of optimizations) {
      await optimize(agent);
      const newMetrics = await this.benchmark(agent);
      if (newMetrics.worse(baseline)) {
        this.rollback(agent);
      }
    }
  }
}`,
      },
      {
        stepNumber: 15,
        title: 'Dragon Complete',
        instruction:
          "Your dragon stands proud You've mastered advanced agent architecture and optimization.",
        agentConcept: 'Production-Ready Systems',
        agentLesson:
          "Production agents combine all these concepts, and resilience. You're ready to build sophisticated AI agents",
        codeExample: `class ProductionAgent {
  constructor(config) {
    this.architecture = new ModularArchitecture(config);
    this.resources = new ResourceManager(config.limits);
    this.monitoring = new ObservabilityLayer();
    this.resilience = new ResilienceLayer();
    this.optimizer = new PerformanceOptimizer();
  }
  
  async run() {
    await this.initialize();
    await this.optimizer.optimize(this);
    await this.monitoring.startMonitoring();
    return this.execute();
  }
}`,
      },
    ],
  },
};

export default function FoldingTutorial() {
  const [match, params] = useRoute('/tutorial/:shapeId');
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';
  const shapeId = params?.shapeId || 'crane';

  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const tutorial = tutorialData[shapeId] || tutorialData.crane;
  const progress = (completedSteps.size / tutorial.steps.length) * 100;
  const isComplete = completedSteps.size === tutorial.steps.length;

  useEffect(() => {
    setCurrentStep(0);
    setCompletedSteps(new Set());
  }, [shapeId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  const handleCompleteStep = () => {
    setCompletedSteps((prev) => {
      const newSet = new Set(prev);
      newSet.add(currentStep);
      return newSet;
    });
    if (currentStep < tutorial.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setCompletedSteps(new Set());
  };

  if (!match) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 glass-morphism border-b">
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setLocation('/select')}
              className="gap-2 -ml-2 border-2 transition-all"
              style={{
                color: 'var(--brand-green)',
                borderColor: 'var(--brand-green)',
              }}
              data-testid="button-back-selection"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <div className="flex items-center gap-3">
              <img src={tutorial.icon} alt={tutorial.name} className="w-8 h-8" />
              <span className="font-semibold hidden sm:inline">{tutorial.name}</span>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">
                Step {currentStep + 1} of {tutorial.steps.length}
              </span>
              <span className="text-muted-foreground">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 md:px-8 py-12">
        {isComplete ? (
          <div className="text-center py-12 animate-unfold">
            <div className="mb-8">
              <Trophy className="w-24 h-24 mx-auto text-primary mb-4" />
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Congratulations</h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                You've mastered the {tutorial.name} and learned key AI agent concepts along the way
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleReset}
                variant="outline"
                className="gap-2"
                data-testid="button-try-again"
              >
                <RotateCcw className="w-4 h-4" />
                Try Again
              </Button>
              <Button onClick={() => setLocation('/select')} data-testid="button-new-shape">
                Choose Another Shape
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {tutorial.steps.map((step, index) => (
              <FoldingStep
                key={index}
                step={step}
                isActive={index === currentStep}
                isCompleted={completedSteps.has(index)}
                onComplete={handleCompleteStep}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
