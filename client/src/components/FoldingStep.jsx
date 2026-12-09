import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function FoldingStep({ step, isActive, isCompleted, onComplete }) {
  const [showCode, setShowCode] = useState(false);

  if (!isActive && !isCompleted) {
    return (
      <Card className="p-6 opacity-50 border-dashed">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-2 flex items-center justify-center text-muted-foreground">
            {step.stepNumber}
          </div>
          <div>
            <h3 className="font-semibold text-muted-foreground">{step.title}</h3>
            <p className="text-sm text-muted-foreground">Locked until previous step</p>
          </div>
        </div>
      </Card>
    );
  }

  if (isCompleted) {
    return (
      <Card className="p-6 bg-accent/20 border-accent">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
            <Check className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">{step.title}</h3>
            <Badge variant="outline" className="mt-1 text-xs">
              {step.agentConcept}
            </Badge>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 paper-texture animate-unfold border-primary">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center font-bold text-primary flex-shrink-0">
          {step.stepNumber}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
          <Badge variant="outline" className="mb-3">
            {step.agentConcept}
          </Badge>
        </div>
      </div>

      {step.diagram && (
        <div className="mb-6 bg-muted/30 rounded-md p-4 border">
          <img
            src={step.diagram}
            alt={`Step ${step.stepNumber} diagram`}
            className="w-full h-48 object-contain"
          />
        </div>
      )}

      <div className="mb-4">
        <h4 className="font-semibold mb-2 text-sm text-muted-foreground">Folding Instruction:</h4>
        <p className="text-foreground leading-relaxed">{step.instruction}</p>
      </div>

      <div className="mb-6 p-4 bg-accent/10 rounded-md border fold-crease">
        <h4 className="font-semibold mb-2 flex items-center gap-2">
          <span className="text-primary">AI Agent Lesson:</span>
        </h4>
        <p className="text-sm leading-relaxed">{step.agentLesson}</p>
      </div>

      {step.codeExample && (
        <div className="mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCode(!showCode)}
            className="mb-2"
            data-testid={`button-toggle-code-${step.stepNumber}`}
          >
            {showCode ? 'Hide' : 'Show'} Code Example
          </Button>

          {showCode && (
            <div className="bg-muted/50 rounded-md p-4 border animate-fold-reveal">
              <pre className="text-xs md:text-sm font-mono overflow-x-auto">
                <code className="text-muted-foreground">{step.codeExample}</code>
              </pre>
            </div>
          )}
        </div>
      )}

      <Button
        onClick={onComplete}
        className="w-full gap-2"
        data-testid={`button-complete-step-${step.stepNumber}`}
      >
        Complete This Fold
        <ChevronRight className="w-4 h-4" />
      </Button>
    </Card>
  );
}
