import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Layers, Code2, BookOpen, CheckCircle2, Lock } from 'lucide-react';
import DataFlowReactor from '@/components/DataFlowReactor';

const expertConcepts = [
  {
    title: 'Traffic Spike Handling',
    icon: Layers,
    description:
      'Watch how components process rapid bursts of data. Red particles show increased load as the system scales to handle demand.',
    color: 'text-red-400',
  },
  {
    title: 'Outage Recovery',
    icon: Code2,
    description:
      'See how the system responds during failures. Gray particles show reduced flow as components gracefully degrade and recover.',
    color: 'text-gray-400',
  },
  {
    title: 'Prompt Injection Defense',
    icon: BookOpen,
    description:
      'Observe how security components detect and handle malicious inputs. Purple particles represent attack patterns being processed.',
    color: 'text-purple-400',
  },
];

const expertChallenges = [
  {
    id: 1,
    title: 'Simulate Traffic Spike',
    description:
      'Click "Traffic Spike" to see how components handle rapid data bursts with red particles',
    completed: false,
  },
  {
    id: 2,
    title: 'Test Outage Response',
    description:
      'Click "Outage" to observe how the system degrades gracefully with reduced gray particle flow',
    completed: false,
  },
  {
    id: 3,
    title: 'Detect Prompt Injection',
    description:
      'Click "Prompt Injection" to watch how security components process attack patterns with purple particles',
    completed: false,
  },
];

// Safe btoa for SSR compatibility
const safeBtoa = (input) => {
  if (typeof window !== 'undefined' && window.btoa) {
    return window.btoa(input);
  }
  return Buffer.from(input).toString('base64');
};

export default function ExpertLevel() {
  const [, setLocation] = useLocation();
  const [challenges] = useState(expertChallenges);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);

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
            <h2 className="text-2xl font-bold mb-2">Expert Level</h2>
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

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <Card className="p-3 sm:p-4 mb-3 sm:mb-4 lg:mb-6 bg-card border-border">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
              <h1 className="text-lg sm:text-2xl font-bold text-card-foreground">
                AI Component Scenario Simulator
              </h1>
              <Badge className="bg-primary/20 text-primary border-primary/30 hidden sm:inline-flex">
                Expert: System Resilience
              </Badge>
            </div>
          </Card>

          {/* Introduction */}
          <Card className="p-4 sm:p-6 mb-4 sm:mb-6 bg-primary/10 border-primary/30">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex-1">
                <h2 className="text-base sm:text-xl font-bold text-card-foreground mb-2">
                  See How AI Components Handle Real-World Scenarios
                </h2>
                <p className="text-muted-foreground mb-4">
                  The Data Flow Reactor visualizes how AI agent components respond to traffic
                  spikes, outages, and security threats. Watch as colored particles flow through
                  nine specialized processing components. Each scenario shows how the system adapts:
                  red particles during traffic spikes, gray during outages, and purple during prompt
                  injection attacks.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {expertConcepts.map((concept) => {
                    const Icon = concept.icon;
                    return (
                      <div
                        key={concept.title}
                        className="bg-card p-3 rounded-lg border border-border"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className={`w-4 h-4 ${concept.color}`} />
                          <h3 className="text-sm font-semibold text-card-foreground">
                            {concept.title}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground">{concept.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>

          {/* Data Flow Reactor Visualization */}
          <Card className="p-3 sm:p-6 mb-4 sm:mb-6 bg-card border-border">
            <DataFlowReactor />
          </Card>

          {/* Expert Challenges */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <Card className="p-4 sm:p-6 bg-card border-border">
              <h3 className="text-lg font-semibold mb-4 text-card-foreground flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                Master Challenges
              </h3>
              <div className="space-y-3">
                {challenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className="p-4 rounded-lg border border-border bg-muted/50 hover:border-border/70 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">
                        {challenge.id}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-card-foreground mb-1">
                          {challenge.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">{challenge.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 sm:p-6 bg-primary/10 border-primary/30">
              <h3 className="text-lg font-semibold mb-4 text-card-foreground">
                Why Scenario-Based Learning Matters
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-card-foreground">
                    Traffic Spike Resilience
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Learn how AI components scale to handle sudden traffic bursts. Watch red
                    particles flow rapidly as the system processes increased load while maintaining
                    stability.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-card-foreground">
                    Graceful Degradation
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    See how systems respond to outages and failures. Gray particles show reduced
                    flow as components gracefully degrade, maintaining core functionality during
                    issues.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-card-foreground">
                    Security Defense
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Observe how AI components detect and handle prompt injection attacks. Purple
                    particles represent malicious inputs being identified and processed by security
                    layers.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-2 text-card-foreground">
                    Real-World Testing
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    Experiment with different scenarios to understand how production AI systems
                    behave under stress, failure, and attack conditions before deploying to users.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Next Steps */}
          <Card className="mt-6 p-6 bg-card border-border">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-3 text-card-foreground">
                Ready to Build Your Own?
              </h3>
              <p className="text-muted-foreground mb-6">
                You've explored all the components from beginner paper folding to expert 3D
                architecture. Now it's time to apply your knowledge!
              </p>
              <div className="flex items-center justify-center gap-4">
                <Button
                  onClick={() => setLocation('/learn/beginner')}
                  variant="outline"
                  className="border-border text-card-foreground hover:bg-muted"
                >
                  Review Components
                </Button>
                <Button
                  onClick={() => setLocation('/learn/intermediate')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Practice Building
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
