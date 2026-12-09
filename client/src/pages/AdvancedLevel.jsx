import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Building2,
  Users,
  Database,
  Shield,
  Network,
  Activity,
  Cpu,
  Rocket,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import CitySimulation from '@/components/CitySimulation';

const cityDistricts = [
  {
    id: 'customer-service',
    name: 'Customer Service District',
    icon: Users,
    color: 'bg-blue-500',
    agents: ['Support Bot', 'Ticket Router', 'Escalation Manager'],
    description: 'Handles customer interactions, ticket management, and support escalation',
    metrics: ['Response Time', 'Resolution Rate', 'Customer Satisfaction'],
  },
  {
    id: 'data-processing',
    name: 'Data Processing Center',
    icon: Database,
    color: 'bg-purple-500',
    agents: ['ETL Pipeline', 'Analytics Engine', 'Report Generator'],
    description: 'Processes, analyzes, and generates insights from large datasets',
    metrics: ['Throughput', 'Accuracy', 'Latency'],
  },
  {
    id: 'security-hub',
    name: 'Security & Compliance Hub',
    icon: Shield,
    color: 'bg-red-500',
    agents: ['Threat Detector', 'Access Controller', 'Audit Logger'],
    description: 'Monitors security, enforces policies, and maintains compliance',
    metrics: ['Threats Blocked', 'Policy Violations', 'Audit Coverage'],
  },
  {
    id: 'orchestration',
    name: 'Orchestration Center',
    icon: Network,
    color: 'bg-cyan-500',
    agents: ['Task Coordinator', 'Resource Manager', 'Load Balancer'],
    description: 'Coordinates agent activities, manages resources, and balances load',
    metrics: ['Task Queue Length', 'Resource Utilization', 'Coordination Overhead'],
  },
  {
    id: 'monitoring',
    name: 'Monitoring Station',
    icon: Activity,
    color: 'bg-green-500',
    agents: ['Health Checker', 'Performance Monitor', 'Alert Manager'],
    description: 'Tracks system health, performance, and generates alerts',
    metrics: ['System Uptime', 'Error Rate', 'Alert Response Time'],
  },
  {
    id: 'ml-factory',
    name: 'ML Training Factory',
    icon: Cpu,
    color: 'bg-orange-500',
    agents: ['Model Trainer', 'Evaluation Engine', 'Deployment Manager'],
    description: 'Trains, evaluates, and deploys machine learning models',
    metrics: ['Model Accuracy', 'Training Time', 'Deployment Success Rate'],
  },
];

const scenarios = [
  {
    id: 1,
    title: 'Basic City Operations',
    difficulty: 'Beginner',
    description: 'Watch how districts communicate in normal operation',
    objective: 'Observe data flowing between districts for 10 seconds',
    learningPoint: 'Understanding basic inter-service communication patterns',
  },
  {
    id: 2,
    title: 'Handle Traffic Spike',
    difficulty: 'Intermediate',
    description: 'A sudden surge in customer requests hits your system',
    objective: 'Trigger traffic spike scenario and observe system behavior',
    learningPoint: 'Learn how load balancing and autoscaling work in practice',
  },
  {
    id: 3,
    title: 'Survive District Failure',
    difficulty: 'Advanced',
    description: 'Critical district goes down - prevent cascading failures',
    objective: 'Trigger failure scenario and watch circuit breakers activate',
    learningPoint: 'Fault tolerance through circuit breakers and graceful degradation',
  },
  {
    id: 4,
    title: 'Scale Production System',
    difficulty: 'Expert',
    description: 'Scale from 100 to 10,000 requests per second',
    objective: 'Trigger scale scenario and analyze performance metrics',
    learningPoint: 'Horizontal scaling, sharding, and distributed system design',
  },
];

const integrationPatterns = [
  {
    name: 'Event-Driven Architecture',
    description: 'Districts communicate through events and message queues',
    example: 'Customer request → Event → Multiple handlers respond',
  },
  {
    name: 'Service Mesh',
    description: 'Each district exposes APIs that others can call',
    example: 'Security Hub validates all cross-district communications',
  },
  {
    name: 'Pub/Sub Pattern',
    description: 'Districts publish to topics, others subscribe to relevant updates',
    example: 'ML Factory publishes new models → Services auto-update',
  },
  {
    name: 'Circuit Breaker',
    description: 'Prevents cascading failures when districts go down',
    example: 'If Data Center fails, fallback to cached responses',
  },
];

// Safe btoa for SSR compatibility
const safeBtoa = (input) => {
  if (typeof window !== 'undefined' && window.btoa) {
    return window.btoa(input);
  }
  return Buffer.from(input).toString('base64');
};

export default function AdvancedLevel() {
  const [, setLocation] = useLocation();
  const [activePattern, setActivePattern] = useState(0);
  const [currentScenario, setCurrentScenario] = useState(0);
  const [completedScenarios, setCompletedScenarios] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [key, setKey] = useState(0);

  // Encoded password check (Base64 encoded: c3Rld2xlb25hcmRz)
  const checkPassword = (input) => {
    try {
      return safeBtoa(input) === 'c3Rld2xlb25hcmRz';
    } catch {
      return false;
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (checkPassword(password)) {
      setIsUnlocked(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Advanced Level</h2>
            <p className="text-muted-foreground">This level is password protected</p>
          </div>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <Input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError(false);
                }}
                className={`text-base ${passwordError ? 'border-red-500' : ''}`}
              />
              {passwordError && (
                <p className="text-sm text-red-500 mt-2">Incorrect password. Please try again.</p>
              )}
            </div>
            <Button type="submit" className="w-full">
              Unlock Level
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  const scenario = scenarios[currentScenario];
  const isScenarioUnlocked =
    currentScenario === 0 || completedScenarios.includes(scenarios[currentScenario - 1].id);

  const handleComplete = (success) => {
    if (success && !completedScenarios.includes(scenario.id)) {
      setCompletedScenarios([...completedScenarios, scenario.id]);
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setShowResult(false);
    setKey((prev) => prev + 1);
  };

  const nextScenario = () => {
    if (currentScenario < scenarios.length - 1) {
      setCurrentScenario(currentScenario + 1);
      handleReset();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="max-w-7xl mx-auto">
          {/* Compact Header with Scenario Selection */}
          <Card className="p-3 sm:p-4 mb-4 sm:mb-6 bg-card border-border">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                <Rocket className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
                <h1 className="text-lg sm:text-2xl font-bold text-card-foreground">
                  Multi-Agent City Simulator
                </h1>
                <Badge className="bg-primary/20 text-primary border-primary/30 hidden sm:inline-flex">
                  Advanced: Smart City Architect
                </Badge>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                {scenarios.map((s, idx) => {
                  const unlocked = idx === 0 || completedScenarios.includes(scenarios[idx - 1].id);
                  const completed = completedScenarios.includes(s.id);

                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        if (unlocked) {
                          setCurrentScenario(idx);
                          handleReset();
                        }
                      }}
                      disabled={!unlocked}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        idx === currentScenario
                          ? 'bg-primary text-primary-foreground ring-2 ring-primary/50'
                          : completed
                            ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                            : unlocked
                              ? 'bg-muted text-card-foreground hover:bg-muted/70'
                              : 'bg-muted/50 text-muted-foreground cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {completed && <CheckCircle2 className="w-3 h-3" />}
                        {!unlocked && <Lock className="w-3 h-3" />}
                        <span>Scenario {s.id}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Card>

          {isScenarioUnlocked ? (
            <div className="space-y-6">
              {/* City Simulation with Integrated Scenario Info */}
              <Card className="p-6 bg-card border-border">
                {/* Compact Scenario Info Header */}
                <div className="mb-4 pb-4 border-b border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Rocket className="w-5 h-5 text-primary" />
                        <h2 className="text-xl font-bold text-card-foreground">{scenario.title}</h2>
                        <Badge variant="outline" className="text-primary border-primary text-xs">
                          {scenario.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{scenario.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                    <div className="bg-blue-500/10 p-2.5 rounded border border-blue-500/20">
                      <h3 className="font-semibold mb-1 text-xs text-blue-400">Objective:</h3>
                      <p className="text-xs text-muted-foreground">{scenario.objective}</p>
                    </div>

                    <div className="bg-green-500/10 p-2.5 rounded border border-green-500/20">
                      <h3 className="font-semibold mb-1 text-xs text-green-400">Learn:</h3>
                      <p className="text-xs text-muted-foreground">{scenario.learningPoint}</p>
                    </div>

                    <div className="bg-purple-500/10 p-2.5 rounded border border-purple-500/20">
                      <h3 className="font-semibold mb-1 text-xs text-purple-400">Tip:</h3>
                      <p className="text-xs text-muted-foreground">
                        Click districts to inspect • Use controls to trigger scenarios
                      </p>
                    </div>
                  </div>
                </div>

                {/* Simulation Header */}
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-card-foreground flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-primary" />
                    Live Smart City Simulation
                  </h3>
                </div>

                <CitySimulation key={key} districts={cityDistricts} onComplete={handleComplete} />
              </Card>

              {/* Result */}
              {showResult && (
                <Card className="p-6 bg-green-500/20 border-green-500/50 shadow-lg shadow-green-500/20">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-400" />
                      <h3 className="font-bold text-2xl text-card-foreground">
                        Scenario Completed! 🎉
                      </h3>
                    </div>
                    <p className="text-muted-foreground mb-6">
                      You've successfully observed how a distributed multi-agent system operates
                      under this scenario. Watch how agent particles flow through the city showing
                      real-time data movement!
                    </p>
                    {currentScenario < scenarios.length - 1 && (
                      <Button
                        onClick={nextScenario}
                        className="w-full text-lg py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        Next Scenario →
                      </Button>
                    )}
                    {currentScenario === scenarios.length - 1 && (
                      <div className="text-center">
                        <p className="font-semibold text-xl mb-3 text-green-400">
                          🏆 All Scenarios Completed!
                        </p>
                        <p className="text-muted-foreground mb-6">
                          You're now ready to architect production-grade multi-agent systems!
                        </p>
                        <Button
                          onClick={() => setLocation('/')}
                          className="text-lg py-6 px-8 bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                          Return to Home
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              )}
            </div>
          ) : (
            <Card className="p-6 sm:p-12 text-center bg-card border-border">
              <Lock className="w-12 h-12 sm:w-20 sm:h-20 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl sm:text-3xl font-bold mb-3 text-card-foreground">Scenario Locked</h2>
              <p className="text-muted-foreground text-sm sm:text-lg">
                Complete the previous scenario to unlock this one!
              </p>
            </Card>
          )}

          {/* Integration Patterns & Enterprise Challenges - Compact Reference */}
          <Card className="p-4 bg-card border-border mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Integration Patterns */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-card-foreground flex items-center gap-2">
                  <Network className="w-5 h-5 text-primary" />
                  Integration Patterns
                </h3>
                <div className="space-y-2">
                  {integrationPatterns.map((pattern, idx) => (
                    <div
                      key={idx}
                      className={`p-3 cursor-pointer transition-all rounded-lg border ${
                        activePattern === idx
                          ? 'border-primary bg-primary/10'
                          : 'border-border bg-muted/50 hover:border-border/70'
                      }`}
                      onClick={() => setActivePattern(idx)}
                    >
                      <h4 className="font-semibold text-sm text-card-foreground">{pattern.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{pattern.description}</p>
                      {activePattern === idx && (
                        <div className="mt-2 pt-2 border-t border-border">
                          <p className="text-xs font-mono bg-background p-2 rounded text-muted-foreground">
                            {pattern.example}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Enterprise Challenges */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-card-foreground flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-primary" />
                  Enterprise Challenges
                </h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-xs mb-1 text-card-foreground">Scalability</h4>
                    <p className="text-xs text-muted-foreground">
                      Scale from 10 to 10,000 requests/sec: horizontal scaling, load balancing,
                      caching.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs mb-1 text-card-foreground">Reliability</h4>
                    <p className="text-xs text-muted-foreground">
                      Handle district failures: circuit breakers, fallbacks, graceful degradation.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs mb-1 text-card-foreground">
                      Observability
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Debug distributed systems: distributed tracing, centralized logging, metrics.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-xs mb-1 text-card-foreground">Security</h4>
                    <p className="text-xs text-muted-foreground">
                      Secure inter-district communication: mTLS, API tokens, rate limiting, audit
                      logs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
