import { useState, useRef } from 'react';
import { useLocation } from 'wouter';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ModulesSection from '@/components/ModulesSection';
import ProgressTracker from '@/components/ProgressTracker';
import Footer from '@/components/Footer';
import planningIcon from '@assets/generated_images/Origami_map_for_Planning_053954e4.png';
import memoryIcon from '@assets/generated_images/Origami_box_for_Memory_71c0bc06.png';
import toolsIcon from '@assets/generated_images/Origami_crane_with_tools_ed441f43.png';
import reasoningIcon from '@assets/generated_images/Origami_puzzle_for_Reasoning_8b8a255a.png';
import executionIcon from '@assets/generated_images/Origami_robot_for_Execution_f28fc6ec.png';

export default function Home() {
  const modulesRef = useRef(null);

  const [progressSteps, setProgressSteps] = useState([
    { id: 'planning', title: 'Planning', completed: false, current: false },
    { id: 'memory', title: 'Knowledge', completed: false, current: false },
    { id: 'tools', title: 'Tools', completed: false, current: false },
    { id: 'reasoning', title: 'Reasoning', completed: false, current: false },
    { id: 'execution', title: 'Execution', completed: false, current: false },
  ]);

  const modules = [
    {
      title: 'Planning',
      description:
        'Learn how agents break down complex goals into actionable steps, just like folding paper requires a sequence of precise movements.',
      icon: planningIcon,
      color: 'teal',
      detailedContent:
        'Planning is the foundation of intelligent agent behavior. Agents must decompose high-level goals into executable sub-tasks, manage dependencies between actions, and adapt their plans when unexpected situations arise. This module covers task decomposition strategies, goal hierarchies, temporal planning, and replanning techniques that enable agents to navigate complex, dynamic environments.',
      codeExample: `function createPlan(goal, context) {
  // Decompose the high-level goal
  const subgoals = decomposeGoal(goal);

  // Analyze dependencies
  const dependencies = analyzeDependencies(subgoals);

  // Create optimized sequence
  const plan = optimizeSequence(subgoals, dependencies);

  return plan;
}`,
    },
    {
      title: 'Knowledge',
      description:
        'Connect your agent to real data sources so every answer is grounded, accurate, and backed by citations.',
      icon: memoryIcon,
      color: 'purple',
      detailedContent:
        'Connect a collection of documents and look up a relevant passage before answering. Cite the document so the reader can check the answer.',
      codeExample: `const passages = await index.search(question);
return answerWithCitations(question, passages);`,
    },
    {
      title: 'Tools',
      description:
        'Master how agents leverage external capabilities and APIs, extending their reach like an origami crane spreads its wings.',
      icon: toolsIcon,
      color: 'orange',
      detailedContent:
        'Tool use is what transforms language models into capable agents. Learn how agents select appropriate tools, compose multiple tools to solve complex problems, handle tool errors gracefully, and even create new tools when needed. This module covers function calling, API integration, tool chaining, and the design patterns that make tool use reliable and effective.',
      codeExample: `const tools = {
  search: async (query) => await searchAPI(query),
  calculate: (expr) => evaluate(expr),
  sendEmail: async (to, msg) => await emailAPI(to, msg)
};

async function useTool(toolName, params) {
  if (!tools[toolName]) {
    throw new Error(\`Unknown tool: \${toolName}\`);
  }
  return await tools[toolName](params);
}`,
    },
    {
      title: 'Reasoning',
      description:
        'Understand how agents think through problems logically, connecting ideas like the interconnected folds of origami.',
      icon: reasoningIcon,
      color: 'green',
      detailedContent:
        'Reasoning enables agents to draw inferences, solve problems, and make decisions based on available information. Explore chain-of-thought reasoning, multi-step logical deduction, analogical reasoning, and how agents can verify their own reasoning for correctness. Learn techniques like tree-of-thoughts, reflection, and self-critique that make agent reasoning more robust and reliable.',
      codeExample: `async function reasonAbout(problem) {
  // Break down the reasoning process
  const thoughts = [];

  // Chain of thought
  thoughts.push(await analyzeQuestion(problem));
  thoughts.push(await identifyRelevantInfo(problem));
  thoughts.push(await applyLogic(thoughts));

  // Self-verification
  const conclusion = await synthesize(thoughts);
  const verified = await verifySolution(conclusion);

  return verified;
}`,
    },
    {
      title: 'Execution',
      description:
        'See how agents take action in the world, bringing plans to life like folding transforms flat paper into 3D forms.',
      icon: executionIcon,
      color: 'blue',
      detailedContent:
        'Execution is where plans become reality. Learn how agents interact with their environment, handle real-time constraints, recover from failures, and monitor their own performance. This module covers action execution strategies, error handling, parallel execution, rate limiting, and how to build robust agents that can operate reliably in production environments.',
      codeExample: `async function executeAction(action, context) {
  try {
    // Pre-execution validation
    await validateAction(action, context);

    // Execute with timeout
    const result = await Promise.race([
      performAction(action),
      timeout(5000)
    ]);

    // Log and return
    await logExecution(action, result);
    return result;
  } catch (error) {
    return await handleError(error, action);
  }
}`,
    },
  ];

  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    setLocation('/select');
  };

  const handleNavigate = (section) => {
    if (section === 'modules') {
      modulesRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStepClick = (stepId) => {
    const moduleElement = document.querySelector(`[data-testid="card-module-${stepId}"]`);
    if (moduleElement) {
      moduleElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setProgressSteps((steps) => steps.map((s) => ({ ...s, current: s.id === stepId })));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onNavigate={handleNavigate} />
      <ProgressTracker steps={progressSteps} onStepClick={handleStepClick} />

      <main>
        <HeroSection onGetStarted={handleGetStarted} />

        <div ref={modulesRef}>
          <ModulesSection modules={modules} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
