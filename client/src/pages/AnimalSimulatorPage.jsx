import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRoute, useLocation } from 'wouter';
import { useTheme } from '@/components/theme-provider';
import { animalRegistry } from '@/data/animalRegistry';
import PaperCanvas from '@/components/paper-simulator/PaperCanvas';
import SimulatorToolbar from '@/components/paper-simulator/SimulatorToolbar';
import SimulatorContentPanel from '@/components/paper-simulator/SimulatorContentPanel';
import SimulatorNavigationBar from '@/components/paper-simulator/SimulatorNavigationBar';
import CompletionCelebration from '@/components/paper-simulator/CompletionCelebration';
import { ArrowLeft } from 'lucide-react';

const CraneReveal3D = lazy(() => import('@/components/paper-simulator/CraneReveal3D'));
const AnimalReveal3D = lazy(() => import('@/components/paper-simulator/AnimalReveal3D'));

function storageKey(animalId) {
  return `animal-simulator-${animalId}-visited`;
}

function loadVisitedSteps(animalId) {
  try {
    const stored = localStorage.getItem(storageKey(animalId));
    if (stored) return new Set(JSON.parse(stored));
  } catch {
    // ignore
  }
  return new Set([0]);
}

function saveVisitedSteps(animalId, visited) {
  try {
    localStorage.setItem(storageKey(animalId), JSON.stringify([...visited]));
  } catch {
    // ignore
  }
}

export default function AnimalSimulatorPage() {
  const [, params] = useRoute('/learn/animals/:animalId');
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  const animalId = params?.animalId;
  const config = animalId ? animalRegistry[animalId] : null;

  const [steps, setSteps] = useState(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [visitedSteps, setVisitedSteps] = useState(() => loadVisitedSteps(animalId));
  const [direction, setDirection] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showReveal, setShowReveal] = useState(false);
  const [canUndo, setCanUndo] = useState(false);

  const canvasRef = useRef(null);
  const stateRef = useRef({ activeStepIndex: 0, isAnimating: false });
  stateRef.current.activeStepIndex = activeStepIndex;
  stateRef.current.isAnimating = isAnimating;

  // Lazy-load step data
  useEffect(() => {
    if (!config) return;
    let cancelled = false;
    config.stepsModule().then((data) => {
      if (!cancelled) setSteps(data);
    });
    return () => { cancelled = true; };
  }, [config]);

  // Reset state when animal changes
  useEffect(() => {
    if (!animalId) return;
    setActiveStepIndex(0);
    setVisitedSteps(loadVisitedSteps(animalId));
    setShowReveal(false);
    setCanUndo(false);
    canvasRef.current?.reset();
  }, [animalId]);

  const activeStep = steps ? steps[activeStepIndex] : null;
  const totalSteps = steps ? steps.length : 0;
  const progress = totalSteps > 0 ? (visitedSteps.size / totalSteps) * 100 : 0;

  const navigateToStep = useCallback(
    (index) => {
      if (!steps) return;
      const { activeStepIndex: currentStep, isAnimating: currentlyAnimating } = stateRef.current;
      if (index < 0 || index >= steps.length || index === currentStep) return;
      if (currentlyAnimating) return;
      setDirection(index > currentStep ? 1 : -1);
      setActiveStepIndex(index);
      setVisitedSteps((prev) => {
        const next = new Set(prev);
        next.add(index);
        saveVisitedSteps(animalId, next);
        return next;
      });
    },
    [steps, animalId],
  );

  const handleAnimatingChange = useCallback((animating) => {
    setIsAnimating(animating);
  }, []);

  const handleFoldComplete = useCallback(() => {
    setCanUndo(canvasRef.current?.getUndoCount() > 0);
    setTimeout(() => {
      navigateToStep(stateRef.current.activeStepIndex + 1);
    }, 400);
  }, [navigateToStep]);

  const handleExecuteFold = useCallback(() => {
    if (!steps) return;
    const currentStep = stateRef.current.activeStepIndex;
    const step = steps[currentStep];
    if (!canvasRef.current || stateRef.current.isAnimating) return;

    if (step.type === 'crease' && step.foldDef) {
      const success = canvasRef.current.executeCrease(step.foldDef);
      if (!success) navigateToStep(currentStep + 1);
      return;
    }

    if (step.type === 'multi' && step.subFolds) {
      setIsAnimating(true);
      canvasRef.current.executeSubFolds(step.subFolds, () => {
        setCanUndo(canvasRef.current?.getUndoCount() > 0);
        setTimeout(() => {
          navigateToStep(stateRef.current.activeStepIndex + 1);
        }, 400);
      });
      return;
    }

    if (step.type === 'fold' && step.foldDef) {
      const success = canvasRef.current.executeFold(step.foldDef);
      if (!success) navigateToStep(currentStep + 1);
    }
  }, [steps, navigateToStep]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        navigateToStep(stateRef.current.activeStepIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        navigateToStep(stateRef.current.activeStepIndex - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleExecuteFold();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateToStep, handleExecuteFold]);

  const handleReveal = useCallback(() => {
    setShowReveal(true);
  }, []);

  if (!config) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-muted-foreground">Animal not found.</p>
      </div>
    );
  }

  if (!steps || !activeStep) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading {config.name}...</div>
      </div>
    );
  }

  const showDiagram = !!(
    config.diagramComponent &&
    config.diagramFromStep != null &&
    activeStepIndex >= config.diagramFromStep
  );

  const renderRevealComponent = () => {
    if (config.reveal.type === 'crane3d') {
      return (
        <Suspense fallback={null}>
          <CraneReveal3D isLightMode={isLightMode} />
        </Suspense>
      );
    }
    if (config.reveal.type === 'animal3d' && config.reveal.modelPath) {
      return (
        <Suspense fallback={null}>
          <AnimalReveal3D
            isLightMode={isLightMode}
            modelPath={config.reveal.modelPath}
            accentColor={activeStep.accentColor}
          />
        </Suspense>
      );
    }
    return (
      <CompletionCelebration
        iconSrc={config.icon}
        animalName={config.name}
        accentColor={activeStep.accentColor}
      />
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="w-full h-full flex flex-col bg-background overflow-hidden"
    >
      {/* Back button */}
      <div className="absolute top-3 left-3 z-20">
        <button
          onClick={() => setLocation('/learn/animals')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Animals
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full bg-border/30 flex-shrink-0">
        <motion.div
          className="h-full rounded-r-full"
          style={{ backgroundColor: activeStep.accentColor }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* Main content - split panel */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Left: Paper canvas */}
        <div className="w-full lg:w-[60%] h-[40vh] lg:h-full flex-shrink-0 relative">
          <AnimatePresence mode="wait">
            {showReveal ? (
              <motion.div
                key="reveal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full"
              >
                {renderRevealComponent()}
              </motion.div>
            ) : (
              <motion.div
                key="canvas"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full"
              >
                <PaperCanvas
                  ref={canvasRef}
                  onFoldComplete={handleFoldComplete}
                  onAnimatingChange={handleAnimatingChange}
                  paperStyle={config.paperStyle}
                />
                {showDiagram && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-background">
                    <Suspense fallback={null}>
                      <config.diagramComponent
                        step={activeStepIndex}
                        accentColor={activeStep.accentColor}
                        className="w-full max-w-[320px]"
                      />
                    </Suspense>
                  </div>
                )}
                <SimulatorToolbar
                  onUndo={() => {
                    canvasRef.current?.undo();
                    setCanUndo(canvasRef.current?.getUndoCount() > 0);
                  }}
                  onFlip={() => canvasRef.current?.flip()}
                  onReset={() => {
                    canvasRef.current?.reset();
                    setCanUndo(false);
                    setActiveStepIndex(0);
                    const fresh = new Set([0]);
                    setVisitedSteps(fresh);
                    saveVisitedSteps(animalId, fresh);
                  }}
                  isAnimating={isAnimating}
                  canUndo={canUndo}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Content panel */}
        <div className="flex-1 lg:w-[40%] min-h-0 overflow-hidden">
          <SimulatorContentPanel
            step={activeStep}
            totalSteps={totalSteps}
            direction={direction}
            isAnimating={isAnimating}
            onExecuteFold={handleExecuteFold}
            onNextStep={
              (activeStep.type === 'display' || activeStep.type === 'crease') &&
              !activeStep.isComplete &&
              activeStepIndex < totalSteps - 1
                ? () => navigateToStep(activeStepIndex + 1)
                : null
            }
            onSeeItFly={activeStep.isComplete ? handleReveal : null}
            isComplete={showReveal}
            completionTitle={config.completion.title}
            completionDescription={config.completion.description}
            revealButtonLabel={config.completion.revealButtonLabel}
          />
        </div>
      </div>

      {/* Navigation bar */}
      <div className="flex-shrink-0 border-t border-border bg-background/80 backdrop-blur-sm">
        <SimulatorNavigationBar
          steps={steps}
          activeStepIndex={activeStepIndex}
          visitedSteps={visitedSteps}
          onNavigate={navigateToStep}
          isLightMode={isLightMode}
        />
      </div>
    </motion.div>
  );
}
