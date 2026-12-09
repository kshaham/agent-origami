import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import OrigamiShapeCard from '@/components/OrigamiShapeCard';
import { useTheme } from '@/components/theme-provider';
import craneIcon from '@assets/generated_images/Origami_crane_illustration_5ea755e0.png';
import balloonIcon from '@assets/generated_images/origami-balloon-transparent.png';

export default function OrigamiSelection() {
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  const origamiShapes = [
    {
      id: 'crane',
      name: 'Origami Crane',
      difficulty: 'beginner',
      duration: '15 min',
      icon: craneIcon,
      description:
        'The classic origami crane - perfect for learning the fundamentals of agent planning and execution.',
      agentConcepts: ['Planning', 'Sequential Execution', 'State Management'],
    },
    {
      id: 'balloon',
      name: 'Paper Balloon',
      difficulty: 'beginner',
      duration: '12 min',
      icon: balloonIcon,
      description:
        'Fold the classic water bomb -- a paper balloon that inflates into a 3D cube with a puff of air.',
      agentConcepts: ['3D Transformation', 'Spatial Reasoning', 'Inflation Dynamics'],
    },
    {
      id: 'turtle',
      name: 'Swimming Turtle',
      difficulty: 'intermediate',
      duration: '20 min',
      description:
        'Fold a charming turtle and explore advanced agent reasoning and decision-making processes.',
      agentConcepts: ['Reasoning', 'Decision Trees', 'Adaptive Behavior'],
    },
    {
      id: 'boat',
      name: 'Paper Boat',
      difficulty: 'beginner',
      duration: '8 min',
      description: 'A simple boat that teaches tool usage and API integration in agent systems.',
      agentConcepts: ['Tool Use', 'External APIs', 'Function Calling'],
    },
    {
      id: 'flower',
      name: 'Lotus Flower',
      difficulty: 'intermediate',
      duration: '18 min',
      description:
        'Unfold a beautiful lotus while learning about multi-step agent workflows and orchestration.',
      agentConcepts: ['Workflow Orchestration', 'Parallel Processing', 'Task Coordination'],
    },
    {
      id: 'dragon',
      name: 'Dragon',
      difficulty: 'advanced',
      duration: '35 min',
      description:
        'Master the complex dragon fold and tackle advanced agent architectures and optimization.',
      agentConcepts: ['Complex Planning', 'Error Handling', 'Performance Optimization'],
    },
  ];

  const handleSelectShape = (shapeId) => {
    setLocation(`/tutorial/${shapeId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 glass-morphism border-b">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4">
          <Button
            variant="outline"
            onClick={() => setLocation('/')}
            className="gap-2 -ml-2 border-2 transition-all"
            style={{
              color: 'var(--brand-green)',
              borderColor: 'var(--brand-green)',
            }}
            data-testid="button-back-home"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="gradient-text-primary">Origami Journey</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Each origami shape teaches different AI agent concepts. Select one to begin your
            hands-on learning experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {origamiShapes.map((shape) => (
            <OrigamiShapeCard
              key={shape.id}
              shape={shape}
              onSelect={() => handleSelectShape(shape.id)}
            />
          ))}
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>Can't decide? Start with the Origami Crane - it's perfect for beginners</p>
        </div>
      </main>
    </div>
  );
}
