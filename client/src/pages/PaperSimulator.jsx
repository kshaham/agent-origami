import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/theme-provider';
import { paperSimulatorSteps } from '@/data/paperSimulatorSteps';
import PaperCanvas from '@/components/paper-simulator/PaperCanvas';
import SimulatorToolbar from '@/components/paper-simulator/SimulatorToolbar';
import SimulatorContentPanel from '@/components/paper-simulator/SimulatorContentPanel';
import SimulatorNavigationBar from '@/components/paper-simulator/SimulatorNavigationBar';
import CraneReveal3D from '@/components/paper-simulator/CraneReveal3D';

const STORAGE_KEY = 'paper-simulator-visited';

function loadVisitedSteps() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return new Set(JSON.parse(stored));
    }
  } catch {
    // ignore
  }
  return new Set([0]);
}

function saveVisitedSteps(visited) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...visited]));
  } catch {
    // ignore
  }
}

export default function PaperSimulator() {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [visitedSteps, setVisitedSteps] = useState(loadVisitedSteps);
  const [direction, setDirection] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showReveal3D, setShowReveal3D] = useState(false);
  const [canUndo, setCanUndo] = useState(false);

  const canvasRef = useRef(null);

  // Ref that always holds the latest state for use in async callbacks (setTimeout, onComplete)
  const stateRef = useRef({ activeStepIndex: 0, isAnimating: false });
  stateRef.current.activeStepIndex = activeStepIndex;
  stateRef.current.isAnimating = isAnimating;

  const activeStep = paperSimulatorSteps[activeStepIndex];
  const progress = (visitedSteps.size / paperSimulatorSteps.length) * 100;

  // Stable navigation function — reads from stateRef so it never goes stale
  const navigateToStep = useCallback(
    (index) => {
      const { activeStepIndex: currentStep, isAnimating: currentlyAnimating } = stateRef.current;
      if (index < 0 || index >= paperSimulatorSteps.length || index === currentStep) return;
      if (currentlyAnimating) return;
      setDirection(index > currentStep ? 1 : -1);
      setActiveStepIndex(index);
      setVisitedSteps((prev) => {
        const next = new Set(prev);
        next.add(index);
        saveVisitedSteps(next);
        return next;
      });
    },
    [],
  );

  const handleAnimatingChange = useCallback((animating) => {
    setIsAnimating(animating);
  }, []);

  const handleFoldComplete = useCallback(() => {
    setCanUndo(canvasRef.current?.getUndoCount() > 0);
    // Auto-advance to next step after fold completes
    setTimeout(() => {
      navigateToStep(stateRef.current.activeStepIndex + 1);
    }, 400);
  }, [navigateToStep]);

  const handleExecuteFold = useCallback(() => {
    const currentStep = stateRef.current.activeStepIndex;
    const step = paperSimulatorSteps[currentStep];
    if (!canvasRef.current || stateRef.current.isAnimating) return;

    if (step.type === 'crease' && step.foldDef) {
      const success = canvasRef.current.executeCrease(step.foldDef);
      if (!success) {
        navigateToStep(currentStep + 1);
      }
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
      if (!success) {
        navigateToStep(currentStep + 1);
      }
    }
  }, [navigateToStep]);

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

  const handleSeeItFly = useCallback(() => {
    setShowReveal3D(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="w-full h-full flex flex-col bg-background overflow-hidden"
    >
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
            {showReveal3D ? (
              <motion.div
                key="reveal3d"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full"
              >
                <CraneReveal3D isLightMode={isLightMode} />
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
                />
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
                    setVisitedSteps(new Set([0]));
                    saveVisitedSteps(new Set([0]));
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
            totalSteps={paperSimulatorSteps.length}
            direction={direction}
            isAnimating={isAnimating}
            onExecuteFold={handleExecuteFold}
            onNextStep={
              (activeStep.type === 'display' || activeStep.type === 'crease') &&
              !activeStep.isComplete &&
              activeStepIndex < paperSimulatorSteps.length - 1
                ? () => navigateToStep(activeStepIndex + 1)
                : null
            }
            onSeeItFly={activeStep.isComplete ? handleSeeItFly : null}
            isComplete={showReveal3D}
          />
        </div>
      </div>

      {/* Navigation bar */}
      <div className="flex-shrink-0 border-t border-border bg-background/80 backdrop-blur-sm">
        <SimulatorNavigationBar
          steps={paperSimulatorSteps}
          activeStepIndex={activeStepIndex}
          visitedSteps={visitedSteps}
          onNavigate={navigateToStep}
          isLightMode={isLightMode}
        />
      </div>
    </motion.div>
  );
}
