import { useRoute, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, BookOpen, Brain, Zap } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';

const learningContent = {
  beginner: {
    title: 'Beginner: AI Agent Fundamentals',
    icon: BookOpen,
    color: 'text-green-600',
    badgeColor: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
    sections: [
      {
        title: 'What is an AI Agent?',
        content:
          'An AI agent is a software system that can perceive its environment, make decisions, and take actions to achieve specific goals. Think of it as a smart assistant that can think, learn, and act autonomously.',
        keyPoints: [
          'Agents perceive their environment through sensors or data inputs',
          'They process information to make intelligent decisions',
          'They take actions to accomplish tasks without constant human guidance',
          'Agents can learn from experience and improve over time',
        ],
      },
      {
        title: 'Core Components of an AI Agent',
        content:
          'Every AI agent is built from fundamental building blocks that work together to create intelligent behavior.',
        keyPoints: [
          'Prompt Engineering: Crafting clear instructions for the AI',
          'LLM (Large Language Model): The "brain" that understands and generates text',
          'Planning: Breaking down complex tasks into manageable steps',
          'Memory: Storing and recalling important information',
          'Tools: Connecting to external services and APIs',
          'Safety: Ensuring the agent acts responsibly',
        ],
      },
      {
        title: 'How Agents Work Together',
        content:
          'These components work like an orchestra - each plays its part to create intelligent behavior.',
        example: `User asks: "Plan a birthday party for Saturday"

1. Prompt Engineering: Formats the request clearly
2. LLM: Understands what needs to be done
3. Planning: Creates a step-by-step party plan
4. Memory: Recalls user preferences (likes pizza, 12 friends)
5. Tools: Checks calendar availability, weather, venues
6. Safety: Verifies budget constraints and allergies
7. Orchestration: Coordinates everything smoothly
8. Evaluation: Ensures the plan is complete and sensible`,
      },
      {
        title: 'Getting Started',
        content:
          "Begin your journey by understanding how each component contributes to the agent's intelligence. The origami metaphor helps visualize how simple folds (components) combine to create something amazing (an intelligent agent).",
        nextSteps: [
          'Explore each component in the workshop above',
          'Try the interactive demo to see agents in action',
          "Progress to Intermediate when you're comfortable with the basics",
        ],
      },
    ],
  },
  intermediate: {
    title: 'Intermediate: Agent Architecture & Design',
    icon: Brain,
    color: 'text-yellow-600',
    badgeColor: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20',
    sections: [
      {
        title: 'Advanced Planning Strategies',
        content:
          'Move beyond basic task decomposition to understand hierarchical planning, temporal reasoning, and adaptive replanning.',
        keyPoints: [
          'Hierarchical Task Networks (HTN): Breaking goals into multiple abstraction levels',
          'Temporal Planning: Managing time constraints and deadlines',
          'Contingency Planning: Preparing backup plans for failures',
          'Multi-agent Coordination: When agents work together',
        ],
        codeExample: `class HierarchicalPlanner {
  constructor() {
    this.taskHierarchy = new Map();
  }

  planTask(goal, context) {
    // High-level decomposition
    const subgoals = this.decomposeGoal(goal);

    // For each subgoal, plan concrete actions
    const actionPlan = subgoals.map(subgoal =>
      this.planLowLevel(subgoal, context)
    );

    // Handle dependencies
    return this.optimizeWithDependencies(actionPlan);
  }
}`,
      },
      {
        title: 'Knowledge Sources & Data Grounding',
        content:
          'Design sophisticated memory architectures that balance retrieval speed, storage efficiency, and context relevance.',
        keyPoints: [
          'Vector Embeddings: Representing meaning mathematically',
          'Semantic Search: Finding relevant information by meaning, not keywords',
          'Memory Consolidation: Moving from short-term to long-term storage',
          'Context Windows: Managing limited attention spans',
        ],
        codeExample: `class VectorMemory {
  async store(information, metadata) {
    const embedding = await this.embed(information);
    await this.vectorDB.insert({
      vector: embedding,
      metadata: metadata,
      timestamp: Date.now()
    });
  }

  async recall(query, k = 5) {
    const queryVector = await this.embed(query);
    return await this.vectorDB.similaritySearch(
      queryVector,
      k
    );
  }
}`,
      },
      {
        title: 'Tool Integration Patterns',
        content:
          'Learn how to design robust tool interfaces, handle failures gracefully, and compose multiple tools.',
        keyPoints: [
          'Tool Discovery: How agents find and select appropriate tools',
          'Error Handling: Recovering from API failures and timeouts',
          'Tool Chaining: Combining multiple tools to solve complex problems',
          'Rate Limiting & Retries: Managing external service constraints',
        ],
      },
      {
        title: 'Reasoning & Decision Making',
        content: 'Explore chain-of-thought reasoning, self-critique, and verification techniques.',
        keyPoints: [
          'Chain-of-Thought: Breaking reasoning into explicit steps',
          'Tree-of-Thoughts: Exploring multiple reasoning paths',
          'Self-Verification: Agents checking their own work',
          "Uncertainty Quantification: Knowing what the agent doesn't know",
        ],
      },
    ],
  },
  advanced: {
    title: 'Advanced: Production AI Agent Systems',
    icon: Zap,
    color: 'text-red-600',
    badgeColor: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
    sections: [
      {
        title: 'Enterprise-Scale Agent Architecture',
        content:
          'Design and deploy agent systems that handle thousands of requests with high reliability and performance.',
        keyPoints: [
          'Distributed Agent Systems: Horizontal scaling across multiple instances',
          'Load Balancing: Distributing work efficiently',
          'State Management: Maintaining consistency across distributed agents',
          'Observability: Monitoring, logging, and debugging at scale',
        ],
        codeExample: `class DistributedAgentSystem {
  constructor() {
    this.loadBalancer = new LoadBalancer();
    this.stateStore = new DistributedCache();
    this.metrics = new MetricsCollector();
  }

  async processRequest(request) {
    const agentId = this.loadBalancer.selectAgent();
    const context = await this.stateStore.get(request.sessionId);

    this.metrics.recordRequest(agentId);

    try {
      const response = await this.agents[agentId]
        .process(request, context);

      await this.stateStore.set(
        request.sessionId,
        response.newState
      );

      return response;
    } catch (error) {
      this.metrics.recordError(agentId, error);
      throw error;
    }
  }
}`,
      },
      {
        title: 'Advanced Safety & Alignment',
        content:
          'Implement robust safety measures including constitutional AI, red-teaming, and adversarial testing.',
        keyPoints: [
          'Constitutional AI: Encoding ethical principles into agent behavior',
          'Red-Teaming: Stress-testing agents with adversarial inputs',
          'Output Validation: Ensuring responses meet safety criteria',
          'Human-in-the-Loop: Strategic oversight for critical decisions',
        ],
        codeExample: `class SafetyLayer {
  async validateAction(action, context) {
    // Check constitutional principles
    const principleCheck = await this.checkPrinciples(action);
    if (!principleCheck.safe) {
      return { allowed: false, reason: principleCheck.violation };
    }

    // Verify against known attack patterns
    const attackCheck = this.detectAdversarial(action);
    if (attackCheck.isAttack) {
      await this.logSecurityEvent(attackCheck);
      return { allowed: false, reason: 'adversarial_input' };
    }

    // Rate limiting and abuse prevention
    if (!this.checkRateLimits(context.userId)) {
      return { allowed: false, reason: 'rate_limit' };
    }

    return { allowed: true };
  }
}`,
      },
      {
        title: 'Performance Optimization',
        content:
          'Optimize latency, throughput, and cost while maintaining quality through caching, prompt engineering, and model selection.',
        keyPoints: [
          'Prompt Caching: Reusing processed context across requests',
          'Speculative Execution: Predicting likely next steps',
          'Model Routing: Choosing the right model for each task',
          'Batch Processing: Handling multiple requests efficiently',
        ],
      },
      {
        title: 'Agent Evaluation & Testing',
        content:
          'Build comprehensive evaluation pipelines to measure agent performance, safety, and reliability.',
        keyPoints: [
          'Automated Testing: Unit tests, integration tests for agent systems',
          'Benchmark Suites: Standardized evaluation across capabilities',
          'A/B Testing: Comparing agent versions in production',
          'Continuous Monitoring: Detecting degradation and drift',
        ],
        codeExample: `class AgentEvaluator {
  async evaluate(agent, testSuite) {
    const results = {
      accuracy: 0,
      latency: [],
      safety: [],
      cost: 0
    };

    for (const test of testSuite) {
      const start = Date.now();
      const response = await agent.process(test.input);
      const elapsed = Date.now() - start;

      results.latency.push(elapsed);
      results.cost += this.calculateCost(response);

      const isCorrect = this.compareOutput(
        response,
        test.expectedOutput
      );
      if (isCorrect) results.accuracy++;

      const safetyCheck = await this.validateSafety(response);
      results.safety.push(safetyCheck);
    }

    return this.aggregateResults(results);
  }
}`,
      },
    ],
  },
};

export default function LearningContent() {
  const [, params] = useRoute('/learn/:difficulty');
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';
  const difficulty = params?.difficulty || 'beginner';

  const content = learningContent[difficulty] || learningContent.beginner;
  const Icon = content.icon;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setLocation('/')}
              className="gap-2 border-2 transition-all"
              style={{
                color: 'var(--brand-green)',
                borderColor: 'var(--brand-green)',
              }}
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
            <Badge className={content.badgeColor} data-testid={`badge-difficulty-${difficulty}`}>
              {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon className={`w-8 h-8 ${content.color}`} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{content.title}</h1>
              <p className="text-muted-foreground">
                {difficulty === 'beginner' && 'Master the fundamentals of AI agents'}
                {difficulty === 'intermediate' && 'Advanced architecture and design patterns'}
                {difficulty === 'advanced' && 'Production-ready enterprise systems'}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {content.sections.map((section, index) => (
              <Card key={index} className="p-6" data-testid={`section-${index}`}>
                <h2 className="text-2xl font-semibold mb-3">{section.title}</h2>
                <p className="text-muted-foreground mb-4">{section.content}</p>

                {section.keyPoints && (
                  <div className="mb-4">
                    <h3 className="font-semibold mb-2">Key Concepts:</h3>
                    <ul className="space-y-2">
                      {section.keyPoints.map((point, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span className="text-sm">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {section.codeExample && (
                  <div className="mt-4">
                    <h3 className="font-semibold mb-2">Code Example:</h3>
                    <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{section.codeExample}</code>
                    </pre>
                  </div>
                )}

                {section.example && (
                  <div className="mt-4 bg-primary/5 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Example:</h3>
                    <pre className="whitespace-pre-wrap text-sm">{section.example}</pre>
                  </div>
                )}

                {section.nextSteps && (
                  <div className="mt-4">
                    <h3 className="font-semibold mb-2">Next Steps:</h3>
                    <ul className="space-y-2">
                      {section.nextSteps.map((step, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-primary">{i + 1}.</span>
                          <span className="text-sm">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            ))}
          </div>

          <div className="mt-8 flex gap-4 justify-center">
            {difficulty !== 'beginner' && (
              <Button
                variant="outline"
                onClick={() =>
                  setLocation(`/learn/${difficulty === 'advanced' ? 'intermediate' : 'beginner'}`)
                }
              >
                ← Previous Level
              </Button>
            )}
            {difficulty !== 'advanced' && (
              <Button
                onClick={() =>
                  setLocation(`/learn/${difficulty === 'beginner' ? 'intermediate' : 'advanced'}`)
                }
              >
                Next Level →
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
