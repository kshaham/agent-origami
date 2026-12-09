import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function ModuleCard({
  title,
  description,
  icon,
  color,
  detailedContent,
  codeExample,
  index,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const colorClasses = {
    teal: 'from-chart-3 to-chart-5',
    purple: 'from-chart-1 to-chart-2',
    orange: 'from-chart-4 to-chart-2',
    green: 'from-chart-5 to-chart-3',
    blue: 'from-chart-3 to-chart-1',
  };

  return (
    <Card
      className={`paper-texture overflow-hidden transition-all duration-500 hover-elevate ${
        isExpanded ? 'min-h-96' : ''
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
      data-testid={`card-module-${title.toLowerCase()}`}
    >
      <div className={`h-2 bg-gradient-to-r ${colorClasses[color] || colorClasses.purple}`}></div>

      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0">
            <img src={icon} alt={title} className="w-16 h-16 md:w-20 md:h-20 object-contain" />
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="text-2xl font-semibold">{title}</h3>
              <Badge variant="secondary" className="text-xs">
                Module {index + 1}
              </Badge>
            </div>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-600 ${
            isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pt-4 border-t fold-crease space-y-4">
            <div className="prose prose-sm max-w-none">
              <p className="text-foreground leading-relaxed">{detailedContent}</p>
            </div>

            {codeExample && (
              <div className="bg-muted/50 rounded-md p-4 border fold-crease">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="font-mono text-xs">
                    Code Example
                  </Badge>
                </div>
                <pre className="text-xs md:text-sm font-mono overflow-x-auto">
                  <code className="text-muted-foreground">{codeExample}</code>
                </pre>
              </div>
            )}

            <Button
              variant="outline"
              size="sm"
              className="w-full"
              data-testid={`button-try-${title.toLowerCase()}`}
            >
              Try Interactive Demo
            </Button>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="w-full mt-4 gap-2"
          onClick={() => {
            setIsExpanded(!isExpanded);
          }}
          data-testid={`button-toggle-${title.toLowerCase()}`}
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Fold Back
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Unfold to Learn
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}
