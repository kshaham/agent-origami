import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/theme-provider';
import { craneFolds } from '@/data/craneFoldsData';
import AgentCraneCanvas from '@/components/crane-folds/AgentCraneCanvas';
import FoldContentPanel from '@/components/crane-folds/FoldContentPanel';
import FoldNavigationBar from '@/components/crane-folds/FoldNavigationBar';

const STORAGE_KEY = 'crane-folds-visited';

function loadVisitedFolds() {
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

function saveVisitedFolds(visited) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...visited]));
  } catch {
    // ignore
  }
}

export default function CraneFolds() {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  const [activeFoldIndex, setActiveFoldIndex] = useState(0);
  const [visitedFolds, setVisitedFolds] = useState(loadVisitedFolds);
  const [direction, setDirection] = useState(1);

  const activeFold = craneFolds[activeFoldIndex];
  const progress = (visitedFolds.size / craneFolds.length) * 100;

  const navigateToFold = useCallback(
    (index) => {
      if (index < 0 || index >= craneFolds.length || index === activeFoldIndex) return;
      setDirection(index > activeFoldIndex ? 1 : -1);
      setActiveFoldIndex(index);
      setVisitedFolds((prev) => {
        const next = new Set(prev);
        next.add(index);
        saveVisitedFolds(next);
        return next;
      });
    },
    [activeFoldIndex]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        navigateToFold(activeFoldIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        navigateToFold(activeFoldIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeFoldIndex, navigateToFold]);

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
          style={{ backgroundColor: activeFold.accentColor }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>

      {/* Main content — split panel */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Left: 3D crane assembly canvas */}
        <div className="w-full lg:w-[60%] h-[40vh] lg:h-full flex-shrink-0 relative">
          <AgentCraneCanvas step={activeFoldIndex} isLightMode={isLightMode} />
        </div>

        {/* Right: Content Panel */}
        <div className="flex-1 lg:w-[40%] min-h-0 overflow-hidden">
          <FoldContentPanel
            activeFold={activeFold}
            direction={direction}
            isLightMode={isLightMode}
            totalSteps={craneFolds.length}
          />
        </div>
      </div>

      {/* Navigation bar */}
      <div className="flex-shrink-0 border-t border-border bg-background/80 backdrop-blur-sm">
        <FoldNavigationBar
          folds={craneFolds}
          activeFoldIndex={activeFoldIndex}
          visitedFolds={visitedFolds}
          onNavigate={navigateToFold}
          isLightMode={isLightMode}
        />
      </div>
    </motion.div>
  );
}
