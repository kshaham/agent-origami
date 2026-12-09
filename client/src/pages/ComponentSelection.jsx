import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Clock,
  ArrowRight,
  Database,
  Brain,
  Mail,
  Wrench,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
} from 'lucide-react';
import { agentComponents } from '@/data/agentComponents';
import AgentDemo from '@/components/AgentDemo';
import DifficultySelector from '@/components/DifficultySelector';

const iconMap = {
  Database,
  Brain,
  Mail,
  Wrench,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
};

export default function ComponentSelection() {
  const [, setLocation] = useLocation();

  const difficultyColors = {
    beginner: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
    intermediate: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20',
    advanced: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
  };

  const getImageUrl = (imagePath) => {
    // Images in public directory are served directly from root
    return imagePath;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto mb-12">
          <AgentDemo />
        </div>

        <div className="max-w-6xl mx-auto mb-12">
          <DifficultySelector />
        </div>

        <Card
          className="max-w-4xl mx-auto mb-8 p-6 bg-primary/10 border-primary/30"
          data-testid="card-selection-instructions"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-3">
              Learn by doing: Select an origami component to fold and present
            </h2>
            <p className="text-muted-foreground text-lg">
              Each team member chooses one component to master. Watch the tutorial, create your
              origami, and present how this component fits into AI agent architecture.
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto justify-items-center">
          {agentComponents.map((component) => (
            <div key={component.id} className="w-full max-w-sm">
              <Card
                className="hover-elevate active-elevate-2 transition-all cursor-pointer overflow-hidden group h-full flex flex-col"
                onClick={() => setLocation(`/component/${component.id}`)}
                data-testid={`card-component-${component.id}`}
              >
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10">
                  <img
                    src={getImageUrl(component.imagePath)}
                    alt={`${component.origamiType} origami`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    data-testid={`image-${component.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"
                        data-testid={`icon-${component.id}`}
                      >
                        {(() => {
                          const Icon = iconMap[component.iconName];
                          return Icon ? <Icon className="w-5 h-5 text-primary" /> : null;
                        })()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3
                          className="text-lg font-semibold leading-tight"
                          data-testid={`name-${component.id}`}
                        >
                          {component.name}
                        </h3>
                        <p
                          className="text-xs text-muted-foreground mt-0.5"
                          data-testid={`origami-type-${component.id}`}
                        >
                          {component.origamiType}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0 ml-2">
                      <Badge
                        className={`${difficultyColors[component.difficulty]} text-xs`}
                        data-testid={`badge-difficulty-${component.id}`}
                      >
                        {component.difficulty}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="gap-1 text-xs"
                        data-testid={`badge-duration-${component.id}`}
                      >
                        <Clock className="w-3 h-3" />
                        {component.duration}
                      </Badge>
                    </div>
                  </div>

                  <p
                    className="text-sm leading-relaxed mb-4 text-muted-foreground flex-grow"
                    data-testid={`description-${component.id}`}
                  >
                    {component.shortDescription}
                  </p>

                  <Button
                    variant="default"
                    className="w-full gap-2 group-hover:gap-3 transition-all mt-auto"
                    data-testid={`button-select-${component.id}`}
                  >
                    View tutorial & details
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <Card
          className="max-w-3xl mx-auto mt-12 p-6 bg-primary/5 border-primary/20"
          data-testid="card-instructions"
        >
          <h3 className="font-semibold text-lg mb-3">Workshop Instructions</h3>
          <ol className="space-y-2 text-sm">
            <li className="flex gap-3" data-testid="instruction-1">
              <span className="font-semibold text-primary shrink-0">1.</span>
              <span>Each team member selects one AI agent component from the options above</span>
            </li>
            <li className="flex gap-3" data-testid="instruction-2">
              <span className="font-semibold text-primary shrink-0">2.</span>
              <span>
                Watch the origami tutorial and create your physical model (bring square paper)
              </span>
            </li>
            <li className="flex gap-3" data-testid="instruction-3">
              <span className="font-semibold text-primary shrink-0">3.</span>
              <span>
                Study the technical concepts and presentation tips provided - focus on
                understanding, not coding
              </span>
            </li>
            <li className="flex gap-3" data-testid="instruction-4">
              <span className="font-semibold text-primary shrink-0">4.</span>
              <span>
                Present your component to the team, and demonstrate how it fits into the bigger
                picture
              </span>
            </li>
            <li className="flex gap-3" data-testid="instruction-5">
              <span className="font-semibold text-primary shrink-0">5.</span>
              <span>
                By the end, everyone will understand all 9 components and have built a complete
                origami agent
              </span>
            </li>
          </ol>
        </Card>
      </div>
    </div>
  );
}
