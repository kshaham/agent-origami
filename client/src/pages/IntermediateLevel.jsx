import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Lock, ChevronLeft, ChevronRight, Maximize2, Minimize2, Lightbulb, X, RotateCcw, Box, Code2 } from 'lucide-react';
import NodeGraphBuilder from '@/components/NodeGraphBuilder';
import CodeExportPanel from '@/components/CodeExportPanel';
import ChallengeQuiz from '@/components/ChallengeQuiz';
import { Toaster } from '@/components/ui/toaster';
import { ReactFlowProvider } from 'reactflow';
import { useTheme } from '@/components/theme-provider';
import { challenges, availableBlocks, getBlock, isChallengeUnlocked } from '@/data/cityBuilderData';

export default function IntermediateLevel() {
  const [, setLocation] = useLocation();
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [completedChallenges, setCompletedChallenges] = useState(() => {
    try {
      const saved = localStorage.getItem('cityBuilder_completedChallenges');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [key, setKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showCodeExport, setShowCodeExport] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  const challenge = challenges[currentChallenge];
  const isUnlocked = isChallengeUnlocked(challenge.id, completedChallenges);

  // Persist completed challenges to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cityBuilder_completedChallenges', JSON.stringify(completedChallenges));
    } catch { /* ignore storage errors */ }
  }, [completedChallenges]);

  // Collapse sidebar when entering fullscreen
  useEffect(() => {
    if (isFullscreen) {
      // Dispatch custom event to collapse sidebar
      window.dispatchEvent(new CustomEvent('collapseSidebar', { detail: { collapsed: true } }));
      document.body.style.overflow = 'hidden';
    } else {
      window.dispatchEvent(new CustomEvent('collapseSidebar', { detail: { collapsed: false } }));
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleComplete = (correct) => {
    setIsCorrect(correct);
    setShowResult(true);
    if (correct && !completedChallenges.includes(challenge.id)) {
      setCompletedChallenges([...completedChallenges, challenge.id]);
    }
  };

  const handleReset = () => {
    setShowResult(false);
    setIsCorrect(false);
    setKey((prev) => prev + 1);
  };

  const nextChallenge = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
      handleReset();
    }
  };

  const prevChallenge = () => {
    if (currentChallenge > 0 && completedChallenges.includes(challenges[currentChallenge - 1].id)) {
      setCurrentChallenge(currentChallenge - 1);
      handleReset();
    }
  };

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(prev => !prev);
  }, []);

  // Handle escape key to exit fullscreen
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isFullscreen]);

  const hintButtonRef = useRef(null);

  return (
    <ReactFlowProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`flex flex-col ${isFullscreen ? 'fixed inset-0 z-[9999]' : 'h-[100dvh]'}`}
        style={{
          background: isLightMode
            ? 'linear-gradient(160deg, #F5F0EB 0%, #EDE7E0 30%, #F0EBE4 60%, #F7F3EE 100%)'
            : undefined,
          backgroundColor: isLightMode ? undefined : 'hsl(var(--background))',
        }}
      >
        {/* Compact Glass Header Bar */}
        <AnimatePresence>
          {!isFullscreen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-shrink-0 px-3 sm:px-4 py-2"
            >
              <div
                className="glass-card rounded-xl px-3 py-2 flex items-center gap-3"
                style={isLightMode ? {
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(245,240,235,0.85) 50%, rgba(255,255,255,0.88) 100%)',
                  borderColor: 'rgba(180,160,140,0.25)',
                  boxShadow: '0 4px 20px rgba(120,90,60,0.08), 0 1px 3px rgba(120,90,60,0.05), inset 0 1px 0 rgba(255,255,255,0.9)',
                } : undefined}
              >
                {/* Navigation + Title */}
                <div className="flex items-center gap-1.5 min-w-0 flex-shrink-0">
                  <button
                    onClick={prevChallenge}
                    disabled={currentChallenge === 0}
                    className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                  </button>

                  <div className="min-w-0">
                    <h1 className="text-xs sm:text-sm font-bold leading-tight truncate" style={{ color: isLightMode ? '#3D2817' : undefined }}>
                      City {challenge.id}: {challenge.title}
                    </h1>
                    <p className="text-[10px] leading-none" style={{ color: isLightMode ? '#8B7355' : undefined }}>{challenge.difficulty}</p>
                  </div>

                  <button
                    onClick={nextChallenge}
                    disabled={currentChallenge === challenges.length - 1 || !completedChallenges.includes(challenge.id)}
                    className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                {/* Separator */}
                <div className="w-px h-6 bg-border/50 flex-shrink-0 hidden sm:block" />

                {/* Progress Dots — always single row */}
                <div className="flex items-center gap-1 flex-shrink-0 overflow-hidden">
                  {challenges.map((c, idx) => {
                    const unlocked = isChallengeUnlocked(c.id, completedChallenges);
                    const completed = completedChallenges.includes(c.id);
                    const isCurrent = idx === currentChallenge;

                    return (
                      <button
                        key={c.id}
                        onClick={() => {
                          if (unlocked) {
                            setCurrentChallenge(idx);
                            handleReset();
                          }
                        }}
                        disabled={!unlocked}
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-all flex-shrink-0 ${
                          isCurrent
                            ? isLightMode
                              ? 'bg-[#8B6914] text-white ring-2 ring-[#8B6914] ring-offset-1 ring-offset-[#F5F0EB] scale-110 shadow-md shadow-[#8B6914]/20'
                              : 'bg-primary text-primary-foreground ring-2 ring-primary ring-offset-1 ring-offset-background scale-110'
                            : completed
                              ? 'bg-green-500 text-white'
                              : unlocked
                                ? isLightMode
                                  ? 'bg-[#E8DFD4] text-[#6B5B4A] hover:bg-[#DDD2C4]'
                                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                : isLightMode
                                  ? 'bg-[#EDE7E0]/50 text-[#B0A090]/60 cursor-not-allowed'
                                  : 'bg-muted/30 text-muted-foreground/50 cursor-not-allowed'
                        }`}
                        title={c.title}
                      >
                        {completed ? <CheckCircle2 className="w-3 h-3" /> : !unlocked ? <Lock className="w-2.5 h-2.5" /> : c.id}
                      </button>
                    );
                  })}
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Action Buttons */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => setLocation('/learn/intermediate/3d')}
                    className={`hidden sm:flex items-center gap-1 px-2 py-1 rounded-md transition-all ${
                      isLightMode
                        ? 'bg-[#8B6914]/10 hover:bg-[#8B6914]/20 text-[#8B6914]'
                        : 'bg-primary/10 hover:bg-primary/20 text-primary'
                    }`}
                    title="Switch to 3D View"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-medium">3D</span>
                  </button>
                  <button
                    onClick={() => setLocation('/learn/intermediate/3d')}
                    className={`sm:hidden p-1.5 rounded-md transition-all ${
                      isLightMode
                        ? 'bg-[#8B6914]/10 hover:bg-[#8B6914]/20 text-[#8B6914]'
                        : 'bg-primary/10 hover:bg-primary/20 text-primary'
                    }`}
                    title="Switch to 3D View"
                  >
                    <Box className="w-3.5 h-3.5" />
                  </button>

                  {/* Hint Button with Popover */}
                  <div className="relative" ref={hintButtonRef}>
                    <button
                      onClick={() => setShowHint(!showHint)}
                      className={`p-1.5 rounded-md transition-all ${
                        showHint ? 'bg-primary/20 text-primary' : 'hover:bg-black/5 dark:hover:bg-white/10 text-muted-foreground'
                      }`}
                      title="Toggle Hint"
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                    </button>
                    <AnimatePresence>
                      {showHint && (
                        <motion.div
                          initial={{ opacity: 0, y: -4, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -4, scale: 0.95 }}
                          className="absolute top-full right-0 mt-2 z-50 w-64"
                        >
                          <div className="glass-card rounded-lg px-3 py-2 border border-primary/20">
                            <div className="flex items-start gap-2">
                              <Lightbulb className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                              <p className="text-xs text-card-foreground leading-relaxed">{challenge.hint}</p>
                              <button onClick={() => setShowHint(false)} className="shrink-0 mt-0.5">
                                <X className="w-3 h-3 text-muted-foreground hover:text-card-foreground" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    onClick={handleReset}
                    className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 text-muted-foreground transition-all"
                    title="Reset"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={toggleFullscreen}
                    className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 text-muted-foreground transition-all"
                    title="Fullscreen"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Graph Area */}
        {isUnlocked ? (
          <div
            className={`relative flex-1 min-h-0 ${isFullscreen ? '' : 'px-3 sm:px-4 pb-2'}`}
          >
            {/* Fullscreen Controls Overlay */}
            {isFullscreen && (
              <div className="absolute top-3 left-3 z-50 flex items-center gap-2">
                <button
                  onClick={toggleFullscreen}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card hover:scale-[1.02] transition-all"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span className="text-xs font-medium">Exit</span>
                </button>
                <div className="px-3 py-1.5 rounded-lg glass-card">
                  <span className="text-xs font-medium">City {challenge.id}: {challenge.title}</span>
                </div>
              </div>
            )}

            {/* Fullscreen Hint */}
            {isFullscreen && showHint && (
              <div className="absolute top-3 right-3 z-50 max-w-xs">
                <div className="glass-card rounded-lg px-3 py-2 border border-primary/20 flex items-start gap-2">
                  <Lightbulb className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs text-card-foreground leading-relaxed">{challenge.hint}</p>
                  <button onClick={() => setShowHint(false)} className="shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-muted-foreground hover:text-card-foreground" />
                  </button>
                </div>
              </div>
            )}

            {/* Graph Builder */}
            <div
              className={`overflow-hidden ${
                isFullscreen ? '' : 'rounded-xl'
              }`}
              style={{
                width: '100%',
                height: '100%',
                ...(isLightMode && !isFullscreen ? {
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(245,240,235,0.6) 50%, rgba(255,255,255,0.7) 100%)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(180,160,140,0.2)',
                  boxShadow: '0 8px 32px rgba(120,90,60,0.06), 0 2px 8px rgba(120,90,60,0.04), inset 0 1px 0 rgba(255,255,255,0.8)',
                } : !isFullscreen ? {
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border) / 0.5)',
                } : {
                  backgroundColor: 'hsl(var(--card))',
                }),
              }}
            >
              <NodeGraphBuilder
                key={key}
                availableBlocks={availableBlocks}
                requiredBlocks={challenge.requiredBlocks}
                challenge={challenge}
                onComplete={handleComplete}
                onReset={handleReset}
                onNextLevel={nextChallenge}
                isLastLevel={currentChallenge === challenges.length - 1}
                isFullscreen={isFullscreen}
                onToggleFullscreen={toggleFullscreen}
              />
            </div>

            {/* Success Overlay */}
            <AnimatePresence>
              {showResult && isCorrect && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 overflow-auto py-8"
                >
                  <motion.div
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    className="glass-card rounded-2xl p-6 sm:p-8 max-w-lg mx-4 border border-green-500/30"
                  >
                    <div className="text-center">
                      <div className="text-5xl mb-4 animate-bounce">🎉</div>
                      <h2 className="text-2xl font-bold text-card-foreground mb-1">City Complete!</h2>
                      {challenge.patternName && (
                        <p className="text-xs font-semibold text-green-500 mb-3">Pattern: {challenge.patternName}</p>
                      )}

                      {/* Architecture flow diagram */}
                      <div className="flex items-center justify-center gap-1 flex-wrap mb-3 px-2">
                        {challenge.requiredBlocks.filter((b, i, arr) => arr.indexOf(b) === i).map((blockId, idx, arr) => {
                          const block = getBlock(blockId);
                          return (
                            <div key={`${blockId}-${idx}`} className="flex items-center gap-1">
                              <span className="text-xs px-2 py-0.5 rounded-md font-medium" style={{ backgroundColor: `${block?.color || '#666'}20`, color: block?.color || '#666' }}>
                                {block?.icon} {block?.name}
                              </span>
                              {idx < arr.length - 1 && <span className="text-xs text-muted-foreground">→</span>}
                            </div>
                          );
                        })}
                      </div>

                      {/* Teaching moment */}
                      {challenge.teachingMoment && (
                        <p className="text-sm text-muted-foreground mb-2 leading-relaxed italic">
                          "{challenge.teachingMoment}"
                        </p>
                      )}

                      {/* Real world example */}
                      {challenge.realWorldExample && (
                        <p className="text-xs text-muted-foreground/70 mb-4">
                          💡 {challenge.realWorldExample}
                        </p>
                      )}

                      {/* Quiz section — shown before progression buttons */}
                      {!quizCompleted && (
                        <ChallengeQuiz
                          challengeId={challenge.id}
                          onComplete={() => setQuizCompleted(true)}
                        />
                      )}

                      {/* Action buttons — shown after quiz or if no quiz */}
                      {quizCompleted && (
                        <div className="flex gap-3 justify-center flex-wrap mt-4">
                          <button
                            onClick={() => setShowCodeExport(true)}
                            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 text-sm transition-all"
                          >
                            <Code2 className="w-3.5 h-3.5" />
                            Export Code
                          </button>
                          <button
                            onClick={() => { setShowResult(false); setQuizCompleted(false); }}
                            className="px-4 py-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 text-sm transition-all"
                          >
                            Continue Building
                          </button>
                          {currentChallenge < challenges.length - 1 ? (
                            <button
                              onClick={() => { setShowResult(false); setQuizCompleted(false); nextChallenge(); }}
                              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-all"
                            >
                              Next City →
                            </button>
                          ) : (
                            <button
                              onClick={() => setLocation('/learn/advanced')}
                              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-all"
                            >
                              🏆 Advanced Level →
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Code Export Modal */}
            <AnimatePresence>
              {showCodeExport && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-[60] p-4"
                >
                  <CodeExportPanel
                    challenge={challenge}
                    availableBlocks={availableBlocks}
                    onClose={() => setShowCodeExport(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex items-center justify-center flex-1 min-h-0 px-4">
            <div className="text-center">
              <Lock className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="text-xl font-bold mb-2 text-card-foreground">Challenge Locked</h2>
              <p className="text-muted-foreground text-sm">Complete the previous challenge to unlock!</p>
            </div>
          </div>
        )}

        <Toaster />
      </motion.div>
    </ReactFlowProvider>
  );
}
