import { motion, AnimatePresence } from 'framer-motion';
import { Scissors, Lightbulb, Play, Sparkles, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SimulatorContentPanel({
  step,
  totalSteps,
  direction,
  isAnimating,
  onExecuteFold,
  onNextStep,
  onSeeItFly,
  isComplete,
  completionTitle = 'Your crane is complete!',
  completionDescription = 'You folded a flat sheet of paper into an origami crane using real polygon-clipping simulation and 3D perspective rendering.',
  revealButtonLabel = 'See it fly!',
}) {
  const slideDirection = direction >= 0 ? 1 : -1;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step.step}
        initial={{ opacity: 0, x: slideDirection * 60, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        exit={{ opacity: 0, x: -slideDirection * 60, y: -10 }}
        transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
        className="h-full overflow-y-auto px-4 py-6 md:px-6 lg:px-8"
      >
        <div className="glass-card rounded-2xl p-5 md:p-6 lg:p-8 space-y-5">
          {/* Header */}
          <div className="flex items-start gap-3">
            <div
              className="flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0"
              style={{ backgroundColor: `${step.accentColor}20` }}
            >
              {step.isComplete ? (
                <Sparkles className="w-5 h-5" style={{ color: step.accentColor }} />
              ) : (
                <Scissors className="w-5 h-5" style={{ color: step.accentColor }} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded-full inline-block mb-1"
                style={{
                  backgroundColor: `${step.accentColor}20`,
                  color: step.accentColor,
                }}
              >
                Step {step.step + 1} of {totalSteps}
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-foreground leading-tight">
                {step.title}
              </h2>
            </div>
          </div>

          {/* Instruction */}
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
              <Scissors className="w-4 h-4" style={{ color: step.accentColor }} />
              Instructions
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {step.instruction}
            </p>
          </div>

          {/* Expectation note */}
          {step.expectation && (
            <p className="text-xs text-muted-foreground/70 italic">
              What to expect: {step.expectation}
            </p>
          )}

          {/* Execute button */}
          {step.buttonLabel && !step.isComplete && (
            <motion.button
              onClick={onExecuteFold}
              disabled={isAnimating}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl',
                'font-semibold text-sm transition-all duration-200',
                'text-white shadow-lg',
                isAnimating && 'opacity-50 cursor-not-allowed',
              )}
              style={{
                backgroundColor: step.accentColor,
                boxShadow: `0 4px 14px ${step.accentColor}40`,
              }}
            >
              <Play className="w-4 h-4" />
              {step.buttonLabel}
            </motion.button>
          )}

          {/* Next Step button — shown on display and crease steps */}
          {onNextStep && !step.isComplete && (
            <div className="flex justify-start">
              <button
                onClick={onNextStep}
                disabled={isAnimating}
                className={cn(
                  'flex items-center gap-1.5 px-5 py-2.5 rounded-xl',
                  'text-sm font-medium transition-all duration-200',
                  'bg-emerald-100 text-emerald-700 hover:bg-emerald-200',
                  'dark:bg-emerald-900/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60',
                  isAnimating && 'opacity-50 cursor-not-allowed',
                )}
              >
                Next Step
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Completion + See it fly */}
          {step.isComplete && (
            <div
              className="rounded-xl p-4 border text-center"
              style={{
                backgroundColor: `${step.accentColor}08`,
                borderColor: `${step.accentColor}30`,
              }}
            >
              <p className="text-lg font-bold text-foreground mb-2">
                {completionTitle}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                {completionDescription}
              </p>
              {onSeeItFly && (
                <motion.button
                  onClick={onSeeItFly}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className={cn(
                    'inline-flex items-center gap-2 px-6 py-3 rounded-xl',
                    'font-semibold text-sm text-white',
                    'bg-gradient-to-r from-violet-500 to-purple-600',
                    'shadow-lg hover:shadow-xl transition-shadow',
                  )}
                >
                  <Sparkles className="w-4 h-4" />
                  {revealButtonLabel}
                </motion.button>
              )}
            </div>
          )}

          {/* Tip */}
          {step.tip && (
            <div
              className="rounded-xl p-4 border"
              style={{
                backgroundColor: `${step.accentColor}08`,
                borderColor: `${step.accentColor}30`,
              }}
            >
              <p className="text-xs font-semibold mb-1.5" style={{ color: step.accentColor }}>
                <Lightbulb className="w-3.5 h-3.5 inline-block mr-1 -mt-0.5" />
                Tip
              </p>
              <p className="text-sm text-muted-foreground italic">
                {step.tip}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
