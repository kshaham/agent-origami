import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SimulatorNavigationBar({
  steps,
  activeStepIndex,
  visitedSteps,
  onNavigate,
  isLightMode,
}) {
  const canGoPrev = activeStepIndex > 0;
  const canGoNext = activeStepIndex < steps.length - 1;

  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-3">
      {/* Previous button */}
      <button
        onClick={() => canGoPrev && onNavigate(activeStepIndex - 1)}
        disabled={!canGoPrev}
        className={cn(
          'flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 flex-shrink-0',
          canGoPrev
            ? 'hover:bg-foreground/10 text-foreground cursor-pointer'
            : 'text-muted-foreground/30 cursor-not-allowed',
        )}
        aria-label="Previous step"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Step indicators */}
      <div className="flex items-center gap-0 overflow-x-auto">
        {steps.map((step, index) => {
          const isActive = index === activeStepIndex;
          const isVisited = visitedSteps.has(index);

          const size = 'w-6 h-6 md:w-7 md:h-7 text-[10px]';

          return (
            <div key={step.step} className="flex items-center">
              {/* Connecting line */}
              {index > 0 && (
                <div
                  className="w-2 sm:w-3 md:w-4 h-[2px] transition-colors duration-300 flex-shrink-0"
                  style={{
                    backgroundColor:
                      isVisited || index <= activeStepIndex
                        ? step.accentColor
                        : isLightMode
                          ? 'rgba(0,0,0,0.1)'
                          : 'rgba(255,255,255,0.1)',
                  }}
                />
              )}

              {/* Circle/dot */}
              <button
                onClick={() => onNavigate(index)}
                className="relative flex items-center justify-center flex-shrink-0"
                aria-label={`Step ${step.step + 1}: ${step.title}`}
              >
                <motion.div
                  className={cn(
                    'rounded-full flex items-center justify-center font-bold',
                    'transition-all duration-300 cursor-pointer',
                    'border-2',
                    size,
                  )}
                  style={{
                    borderColor:
                      isActive || isVisited
                        ? step.accentColor
                        : isLightMode
                          ? 'rgba(0,0,0,0.12)'
                          : 'rgba(255,255,255,0.12)',
                    backgroundColor:
                      isVisited && !isActive
                        ? step.accentColor
                        : isActive
                          ? `${step.accentColor}20`
                          : 'transparent',
                    color:
                      isVisited && !isActive
                        ? '#fff'
                        : isActive
                          ? step.accentColor
                          : isLightMode
                            ? 'rgba(0,0,0,0.35)'
                            : 'rgba(255,255,255,0.35)',
                  }}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isVisited && !isActive ? (
                    <Check className="w-2.5 h-2.5" />
                  ) : (
                    <span>{step.step + 1}</span>
                  )}
                </motion.div>

                {/* Active pulse ring */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    initial={{ scale: 1, opacity: 0.5 }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <div
                      className="w-full h-full rounded-full border-2"
                      style={{ borderColor: step.accentColor }}
                    />
                  </motion.div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Next button */}
      <button
        onClick={() => canGoNext && onNavigate(activeStepIndex + 1)}
        disabled={!canGoNext}
        className={cn(
          'flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 flex-shrink-0',
          canGoNext
            ? 'hover:bg-foreground/10 text-foreground cursor-pointer'
            : 'text-muted-foreground/30 cursor-not-allowed',
        )}
        aria-label="Next step"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
