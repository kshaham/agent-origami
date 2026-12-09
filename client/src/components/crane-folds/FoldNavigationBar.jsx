import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FoldNavigationBar({
  folds,
  activeFoldIndex,
  visitedFolds,
  onNavigate,
  isLightMode,
}) {
  const canGoPrev = activeFoldIndex > 0;
  const canGoNext = activeFoldIndex < folds.length - 1;

  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-3">
      {/* Previous button */}
      <button
        onClick={() => canGoPrev && onNavigate(activeFoldIndex - 1)}
        disabled={!canGoPrev}
        className={cn(
          'flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 flex-shrink-0',
          canGoPrev
            ? 'hover:bg-foreground/10 text-foreground cursor-pointer'
            : 'text-muted-foreground/30 cursor-not-allowed'
        )}
        aria-label="Previous step"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Step indicators */}
      <div className="flex items-center gap-0">
        {folds.map((fold, index) => {
          const isActive = index === activeFoldIndex;
          const isVisited = visitedFolds.has(index);
          const isLearning = fold.isLearningStep;

          // Learning steps get larger circles, bridge steps get smaller dots
          const size = isLearning
            ? 'w-7 h-7 md:w-8 md:h-8 text-xs'
            : 'w-5 h-5 md:w-6 md:h-6 text-[10px]';

          return (
            <div key={fold.step} className="flex items-center">
              {/* Connecting line */}
              {index > 0 && (
                <div
                  className="w-3 sm:w-4 md:w-5 h-[2px] transition-colors duration-300"
                  style={{
                    backgroundColor:
                      isVisited || index <= activeFoldIndex
                        ? fold.accentColor
                        : isLightMode
                          ? 'rgba(0,0,0,0.1)'
                          : 'rgba(255,255,255,0.1)',
                  }}
                />
              )}

              {/* Circle/dot */}
              <button
                onClick={() => onNavigate(index)}
                className="relative flex items-center justify-center"
                aria-label={`Step ${fold.step + 1}: ${fold.foldName}`}
              >
                <motion.div
                  className={cn(
                    'rounded-full flex items-center justify-center font-bold',
                    'transition-all duration-300 cursor-pointer',
                    'border-2',
                    size
                  )}
                  style={{
                    borderColor:
                      isActive || isVisited
                        ? fold.accentColor
                        : isLightMode
                          ? 'rgba(0,0,0,0.12)'
                          : 'rgba(255,255,255,0.12)',
                    backgroundColor:
                      isVisited && !isActive
                        ? fold.accentColor
                        : isActive
                          ? `${fold.accentColor}20`
                          : 'transparent',
                    color:
                      isVisited && !isActive
                        ? '#fff'
                        : isActive
                          ? fold.accentColor
                          : isLightMode
                            ? 'rgba(0,0,0,0.35)'
                            : 'rgba(255,255,255,0.35)',
                  }}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isVisited && !isActive ? (
                    <Check className={isLearning ? 'w-3 h-3' : 'w-2.5 h-2.5'} />
                  ) : isLearning ? (
                    fold.step + 1
                  ) : (
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: isActive
                          ? fold.accentColor
                          : isLightMode
                            ? 'rgba(0,0,0,0.25)'
                            : 'rgba(255,255,255,0.25)',
                      }}
                    />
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
                      style={{ borderColor: fold.accentColor }}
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
        onClick={() => canGoNext && onNavigate(activeFoldIndex + 1)}
        disabled={!canGoNext}
        className={cn(
          'flex items-center justify-center w-7 h-7 rounded-full transition-all duration-200 flex-shrink-0',
          canGoNext
            ? 'hover:bg-foreground/10 text-foreground cursor-pointer'
            : 'text-muted-foreground/30 cursor-not-allowed'
        )}
        aria-label="Next step"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
