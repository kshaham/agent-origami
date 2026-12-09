import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookOpen, Brain, Zap } from 'lucide-react';

export default function DifficultySelector() {
  const [, setLocation] = useLocation();

  const difficulties = [
    {
      level: 'beginner',
      title: 'Beginner',
      description: 'Learn the fundamentals of AI agents',
      icon: BookOpen,
      color: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
      hoverColor: 'hover:bg-green-500/20',
    },
    {
      level: 'intermediate',
      title: 'Intermediate',
      description: 'Dive deeper into agent architectures',
      icon: Brain,
      color: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20',
      hoverColor: 'hover:bg-yellow-500/20',
    },
    {
      level: 'advanced',
      title: 'Advanced',
      description: 'Master complex agent systems',
      icon: Zap,
      color: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
      hoverColor: 'hover:bg-red-500/20',
    },
  ];

  return (
    <Card className="p-6 mb-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Choose Your Learning Path</h2>
        <p className="text-muted-foreground">
          Select a difficulty level to access tailored content for your experience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {difficulties.map((difficulty) => {
          const Icon = difficulty.icon;
          return (
            <Button
              key={difficulty.level}
              variant="outline"
              className={`h-auto p-6 flex flex-col items-center gap-4 ${difficulty.color} ${difficulty.hoverColor} transition-all hover:scale-105`}
              onClick={() => setLocation(`/learn/${difficulty.level}`)}
              data-testid={`button-difficulty-${difficulty.level}`}
            >
              <div className="w-16 h-16 rounded-full bg-background/50 flex items-center justify-center">
                <Icon className="w-8 h-8" />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-1">{difficulty.title}</h3>
                <p className="text-sm opacity-80">{difficulty.description}</p>
              </div>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
