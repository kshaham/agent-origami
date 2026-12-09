import { Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ProgressTracker({ steps, onStepClick }) {
  return (
    <div className="w-full">
      <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 z-20">
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-3">
              <button
                onClick={() => onStepClick?.(step.id)}
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all hover-elevate ${
                  step.completed
                    ? 'bg-primary border-primary text-primary-foreground'
                    : step.current
                      ? 'border-primary bg-background animate-pulse-glow'
                      : 'border-border bg-background'
                }`}
                data-testid={`button-progress-${step.id}`}
              >
                {step.completed ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </button>

              <div className={`transition-opacity ${step.current ? 'opacity-100' : 'opacity-0'}`}>
                <Badge variant="outline" className="whitespace-nowrap">
                  {step.title}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:hidden sticky top-0 z-20 bg-background/95 backdrop-blur-lg border-b p-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {steps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => onStepClick?.(step.id)}
              className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                step.completed
                  ? 'bg-primary border-primary text-primary-foreground'
                  : step.current
                    ? 'border-primary bg-background'
                    : 'border-border bg-background'
              }`}
              data-testid={`button-progress-mobile-${step.id}`}
            >
              {step.completed ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="text-xs font-semibold">{index + 1}</span>
              )}
            </button>
          ))}
        </div>
        <div className="mt-2">
          <p className="text-sm font-medium">
            {steps.find((s) => s.current)?.title || 'Get Started'}
          </p>
        </div>
      </div>
    </div>
  );
}
