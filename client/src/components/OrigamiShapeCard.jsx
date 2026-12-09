import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, BookOpen } from 'lucide-react';

export default function OrigamiShapeCard({ shape, onSelect }) {
  const difficultyColors = {
    beginner: 'bg-chart-5/10 text-chart-5 border-chart-5/20',
    intermediate: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
    advanced: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 paper-texture">
      <div className="aspect-square bg-gradient-to-br from-muted to-background p-8 flex items-center justify-center">
        <img
          src={shape.icon}
          alt={shape.name}
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-xl font-semibold">{shape.name}</h3>
          <Badge variant="outline" className={difficultyColors[shape.difficulty]}>
            {shape.difficulty}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{shape.description}</p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{shape.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>{shape.steps} steps</span>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs font-medium text-muted-foreground mb-2">You'll Learn:</p>
          <div className="flex flex-wrap gap-1">
            {shape.agentConcepts.slice(0, 3).map((concept) => (
              <Badge key={concept} variant="secondary" className="text-xs">
                {concept}
              </Badge>
            ))}
          </div>
        </div>

        <Button onClick={onSelect} className="w-full" data-testid={`button-select-${shape.id}`}>
          Start Folding
        </Button>
      </div>
    </Card>
  );
}
