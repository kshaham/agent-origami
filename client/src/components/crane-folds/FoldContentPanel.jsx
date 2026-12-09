import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Brain,
  Sparkles,
  Database,
  History,
  Wrench,
  Shield,
  Activity,
  ClipboardCheck,
  BookOpen,
  Lightbulb,
  Scissors,
  Rocket,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { agentComponents } from '@/data/agentComponents';

const ICONS = {
  Brain,
  Sparkles,
  Database,
  History,
  Wrench,
  Shield,
  Activity,
  ClipboardCheck,
};

export default function FoldContentPanel({ activeFold, direction, isLightMode, totalSteps }) {
  const [isConceptsOpen, setIsConceptsOpen] = useState(false);
  const slideDirection = direction >= 0 ? 1 : -1;

  const component = activeFold.isLearningStep
    ? agentComponents.find((c) => c.id === activeFold.id)
    : null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeFold.step}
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
              style={{ backgroundColor: `${activeFold.accentColor}20` }}
            >
              {activeFold.isLearningStep && component ? (
                (() => {
                  const IconComponent = ICONS[component.iconName] || Brain;
                  return (
                    <IconComponent
                      className="w-5 h-5"
                      style={{ color: activeFold.accentColor }}
                    />
                  );
                })()
              ) : activeFold.isRevealStep ? (
                <Rocket className="w-5 h-5" style={{ color: activeFold.accentColor }} />
              ) : (
                <Scissors className="w-5 h-5" style={{ color: activeFold.accentColor }} />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `${activeFold.accentColor}20`,
                    color: activeFold.accentColor,
                  }}
                >
                  Step {activeFold.step + 1} of {totalSteps}
                </span>
                {activeFold.isLearningStep && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-foreground/5 text-foreground/60">
                    Agent Component
                  </span>
                )}
                {!activeFold.isLearningStep && !activeFold.isRevealStep && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-foreground/5 text-foreground/60">
                    Fold Step
                  </span>
                )}
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-foreground leading-tight">
                {component ? component.name : activeFold.foldName}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5 italic">
                {activeFold.foldName}
              </p>
            </div>
          </div>

          {/* Learning step: show full agent component content */}
          {activeFold.isLearningStep && component && (
            <>
              {/* What It Does */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                  <BookOpen className="w-4 h-4" style={{ color: activeFold.accentColor }} />
                  What It Does
                </h3>
                <ul className="space-y-2">
                  {component.whatItDoes.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: activeFold.accentColor }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why It Matters */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                  <Lightbulb className="w-4 h-4" style={{ color: activeFold.accentColor }} />
                  Why It Matters
                </h3>
                <ul className="space-y-2">
                  {component.whyItMatters.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: activeFold.accentColor }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Concepts (collapsible) */}
              <div className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setIsConceptsOpen(!isConceptsOpen)}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-foreground',
                    'hover:bg-foreground/5 transition-colors'
                  )}
                >
                  <span>{component.keyConceptsTitle || 'Key Concepts'}</span>
                  <motion.div
                    animate={{ rotate: isConceptsOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isConceptsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.2 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 space-y-2">
                        {component.keyConcepts.map((concept, i) => {
                          const parts = concept.split(' — ');
                          const title = parts[0];
                          const desc = parts.slice(1).join(' — ');
                          return (
                            <div key={i} className="text-sm">
                              <span className="font-medium text-foreground">{title}</span>
                              {desc && (
                                <span className="text-muted-foreground"> — {desc}</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

          {/* Bridge / non-learning step: show fold instruction and metaphor */}
          {!activeFold.isLearningStep && (
            <div className="space-y-4">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground mb-2">
                  <Scissors className="w-4 h-4" style={{ color: activeFold.accentColor }} />
                  Folding Instruction
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {activeFold.foldInstruction}
                </p>
              </div>

              {activeFold.isRevealStep && (
                <div
                  className="rounded-xl p-4 border text-center"
                  style={{
                    backgroundColor: `${activeFold.accentColor}08`,
                    borderColor: `${activeFold.accentColor}30`,
                  }}
                >
                  <p className="text-lg font-bold text-foreground mb-2">
                    Your crane is complete!
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Every fold had a purpose — just like every component of a well-built AI agent. From choosing the right model to the final test, each decision shapes what your agent becomes.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Origami Analogy Callout (all steps) */}
          <div
            className="rounded-xl p-4 border"
            style={{
              backgroundColor: `${activeFold.accentColor}08`,
              borderColor: `${activeFold.accentColor}30`,
            }}
          >
            <p className="text-xs font-semibold mb-1.5" style={{ color: activeFold.accentColor }}>
              The Origami Connection
            </p>
            <p className="text-sm text-muted-foreground italic">
              "{activeFold.foldMetaphor}"
            </p>
            {component?.animalFacts?.[0] && (
              <p
                className="text-xs text-muted-foreground mt-2 pt-2 border-t"
                style={{ borderColor: `${activeFold.accentColor}20` }}
              >
                {component.animalFacts[0].analogy}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
