import { useState, useEffect, useCallback, useMemo, useRef, Component } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Lock, RotateCcw, Link as LinkIcon, Lightbulb, ArrowRight, HelpCircle, Zap, Maximize2, Minimize2, Undo2, Redo2, ChevronUp, ChevronDown, X } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { useTheme } from '@/components/theme-provider';
import CityBuilderScene from '@/components/city-builder-3d/CityBuilderScene';
import { CityBuilderProvider } from '@/components/city-builder-3d/CityBuilderContext';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { challenges, availableBlocks, AGENT_DETAILS, getConnectionInfo, detectCycle } from '@/data/cityBuilderData';
import AchievementToast from '@/components/AchievementToast';

// Error boundary for 3D scene — catches WebGL/model load failures
class Scene3DErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-card border border-border rounded-xl">
          <div className="text-4xl mb-3">⚠️</div>
          <h3 className="text-lg font-bold text-card-foreground mb-2">3D Scene Failed to Load</h3>
          <p className="text-sm text-muted-foreground mb-4 max-w-md">
            Your browser may not support WebGL, or a 3D model failed to load.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-4 py-2 rounded-lg bg-muted text-muted-foreground hover:bg-muted/80 text-sm transition-all"
            >
              Try Again
            </button>
            <a
              href="/learn/intermediate"
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-all"
            >
              Switch to 2D Mode
            </a>
          </div>
          {this.state.error && (
            <p className="mt-3 text-xs text-muted-foreground/60 font-mono max-w-md truncate">
              {this.state.error.message}
            </p>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}

export default function IntermediateLevel3D() {
  const [, setLocation] = useLocation();
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [completedChallenges, setCompletedChallenges] = useState(() => {
    try {
      const saved = localStorage.getItem('cityBuilder_completedChallenges');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [placedBuildings, setPlacedBuildings] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [connectionSource, setConnectionSource] = useState(null);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [isValid, setIsValid] = useState(false);
  const [validationMessage, setValidationMessage] = useState('');
  const [showHints, setShowHints] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const { theme } = useTheme();
  const { toast } = useToast();
  const isLightMode = theme === 'light';

  // --- Time tracking per challenge ---
  const challengeStartTime = useRef(Date.now());
  const [challengeTimes, setChallengeTimes] = useState(() => {
    try {
      const saved = localStorage.getItem('cityBuilder_challengeTimes');
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  // Reset start time when challenge changes
  useEffect(() => {
    challengeStartTime.current = Date.now();
  }, [currentChallenge]);

  // Persist challenge times
  useEffect(() => {
    try {
      localStorage.setItem('cityBuilder_challengeTimes', JSON.stringify(challengeTimes));
    } catch { /* ignore */ }
  }, [challengeTimes]);

  // --- Undo/Redo history ---
  const MAX_HISTORY = 20;
  const historyRef = useRef([{ placedBuildings: [], connections: [] }]);
  const historyIndexRef = useRef(0);
  // A counter that forces re-render when history changes, so canUndo/canRedo stay reactive
  const [historyVersion, setHistoryVersion] = useState(0);

  const pushHistory = useCallback((buildings, conns) => {
    const history = historyRef.current;
    const index = historyIndexRef.current;
    // Truncate any redo entries beyond current position
    const newHistory = history.slice(0, index + 1);
    newHistory.push({
      placedBuildings: JSON.parse(JSON.stringify(buildings)),
      connections: JSON.parse(JSON.stringify(conns)),
    });
    // Enforce max size
    if (newHistory.length > MAX_HISTORY) {
      newHistory.shift();
    }
    historyRef.current = newHistory;
    historyIndexRef.current = newHistory.length - 1;
    setHistoryVersion(v => v + 1);
  }, []);

  const undo = useCallback(() => {
    if (historyIndexRef.current <= 0) return;
    historyIndexRef.current -= 1;
    const snapshot = historyRef.current[historyIndexRef.current];
    setPlacedBuildings(JSON.parse(JSON.stringify(snapshot.placedBuildings)));
    setConnections(JSON.parse(JSON.stringify(snapshot.connections)));
    setHistoryVersion(v => v + 1);
  }, []);

  const redo = useCallback(() => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current += 1;
    const snapshot = historyRef.current[historyIndexRef.current];
    setPlacedBuildings(JSON.parse(JSON.stringify(snapshot.placedBuildings)));
    setConnections(JSON.parse(JSON.stringify(snapshot.connections)));
    setHistoryVersion(v => v + 1);
  }, []);

  const canUndo = historyVersion >= 0 && historyIndexRef.current > 0;
  const canRedo = historyVersion >= 0 && historyIndexRef.current < historyRef.current.length - 1;

  // Keyboard shortcuts for undo/redo
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          redo();
        } else {
          e.preventDefault();
          undo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  const challenge = challenges[currentChallenge];
  const isUnlocked = currentChallenge === 0 || completedChallenges.includes(challenges[currentChallenge - 1].id);

  // Persist completed challenges to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('cityBuilder_completedChallenges', JSON.stringify(completedChallenges));
    } catch { /* ignore storage errors */ }
  }, [completedChallenges]);

  // Calculate current hint based on progress
  const currentHint = useMemo(() => {
    if (!challenge.hints) return null;

    const placedBlockIds = placedBuildings.map(b => b.blockId);
    const requiredBlocks = challenge.requiredBlocks;

    // Count how many required blocks are placed
    const placedRequiredCount = requiredBlocks.filter(req => placedBlockIds.includes(req)).length;

    // If all blocks placed, check connections
    if (placedRequiredCount >= requiredBlocks.length) {
      // Check if all connections are made
      let allConnected = true;
      for (let i = 0; i < requiredBlocks.length - 1; i++) {
        const currentBlock = requiredBlocks[i];
        const nextBlock = requiredBlocks[i + 1];
        const currentBuilding = placedBuildings.find(b => b.blockId === currentBlock);
        const nextBuilding = placedBuildings.find(b => b.blockId === nextBlock);

        if (!currentBuilding || !nextBuilding) continue;

        const hasConnection = connections.some(
          conn => (conn.sourceId === currentBuilding.id && conn.targetId === nextBuilding.id) ||
                  (conn.sourceId === nextBuilding.id && conn.targetId === currentBuilding.id)
        );

        if (!hasConnection) {
          allConnected = false;
          // Return connection hint
          return {
            step: challenge.hints.length,
            text: `Connect ${availableBlocks.find(b => b.id === currentBlock)?.name} to ${availableBlocks.find(b => b.id === nextBlock)?.name}`,
            icon: '🔗',
            highlight: [currentBlock, nextBlock]
          };
        }
      }

      if (allConnected) {
        return { step: 'done', text: 'All set! Click Verify to complete the challenge', icon: '✅' };
      }
    }

    // Find the next block to place
    for (let i = 0; i < requiredBlocks.length; i++) {
      if (!placedBlockIds.includes(requiredBlocks[i])) {
        const hint = challenge.hints[i] || { step: i + 1, text: `Place ${requiredBlocks[i]}`, icon: '📍' };
        return { ...hint, highlight: [requiredBlocks[i]] };
      }
    }

    return challenge.hints[challenge.hints.length - 1];
  }, [challenge, placedBuildings, connections]);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle building placement
  const handlePlaceBuilding = useCallback((position, gridCell) => {
    if (!selectedBlock) return;

    // Check if cell is occupied
    const isOccupied = placedBuildings.some(
      b => b.gridCell.row === gridCell.row && b.gridCell.col === gridCell.col
    );

    if (isOccupied) {
      toast({
        title: 'Cell Occupied',
        description: 'This grid cell already has a building!',
        variant: 'destructive',
      });
      return;
    }

    const blockData = availableBlocks.find(b => b.id === selectedBlock);
    const newBuilding = {
      id: `${selectedBlock}-${Date.now()}`,
      blockId: selectedBlock,
      position,
      gridCell,
      ...blockData,
    };

    const newBuildings = [...placedBuildings, newBuilding];
    setPlacedBuildings(newBuildings);
    setSelectedBlock(null);
    pushHistory(newBuildings, connections);

    toast({
      title: `${blockData.description} Placed!`,
      description: `${blockData.icon} ${blockData.name} building added to your city.`,
    });
  }, [selectedBlock, placedBuildings, connections, toast, pushHistory]);

  // Handle building click - direct connection without needing Connect button
  const handleBuildingClick = useCallback((buildingId) => {
    const clickedBuilding = placedBuildings.find(b => b.id === buildingId);

    // If no connection source is set, this becomes the source
    if (!connectionSource) {
      setConnectionSource(buildingId);
      setSelectedBuilding(clickedBuilding);
      toast({
        title: `${clickedBuilding.icon} ${clickedBuilding.description} Selected`,
        description: 'Click another building to create a connection',
      });
      return;
    }

    // Clicking the same building deselects it
    if (connectionSource === buildingId) {
      setConnectionSource(null);
      setSelectedBuilding(null);
      return;
    }

    // Check if connection already exists
    const exists = connections.some(
      c => (c.sourceId === connectionSource && c.targetId === buildingId) ||
           (c.sourceId === buildingId && c.targetId === connectionSource)
    );

    if (exists) {
      toast({
        title: 'Already Connected',
        description: 'These buildings are already connected!',
        variant: 'destructive',
      });
      // Keep source selected for connecting to another building
      return;
    }

    const sourceBuilding = placedBuildings.find(b => b.id === connectionSource);
    const targetBuilding = clickedBuilding;

    const connectionInfo = getConnectionInfo(sourceBuilding.blockId, targetBuilding.blockId);

    if (!connectionInfo.valid) {
      toast({
        title: 'Invalid Connection',
        description: connectionInfo.message,
        variant: 'destructive',
      });
      // Keep source selected for trying another connection
      return;
    }

    // Check for circular dependency before creating connection
    const candidateConnections = [...connections, {
      sourceId: connectionSource,
      targetId: buildingId,
    }];
    if (detectCycle(candidateConnections)) {
      toast({
        title: 'Circular Dependency',
        description: 'This connection would create a cycle! Re-arrange your connections.',
        variant: 'destructive',
      });
      return;
    }

    // Create the connection
    const newConnections = [...connections, {
      id: `conn-${Date.now()}`,
      sourceId: connectionSource,
      targetId: buildingId,
    }];
    setConnections(newConnections);
    pushHistory(placedBuildings, newConnections);

    toast({
      title: 'Connected!',
      description: connectionInfo.message,
    });

    // Clear selection after successful connection
    setConnectionSource(null);
    setSelectedBuilding(null);
  }, [connectionSource, connections, placedBuildings, toast, pushHistory]);

  // Validate architecture
  const validateArchitecture = useCallback(() => {
    const requiredBlocks = challenge.requiredBlocks;
    const placedBlockIds = placedBuildings.map(b => b.blockId);

    // Check all required blocks are placed
    const hasAllRequired = requiredBlocks.every(req => placedBlockIds.includes(req));

    if (!hasAllRequired) {
      const missing = requiredBlocks.filter(req => !placedBlockIds.includes(req));
      const missingNames = missing.map(id => availableBlocks.find(b => b.id === id)?.name || id);
      setIsValid(false);
      setValidationMessage(`Missing required buildings: ${missingNames.join(', ')}`);
      toast({
        title: 'Missing Buildings',
        description: `You need: ${missingNames.join(', ')}`,
        variant: 'destructive',
      });
      return;
    }

    // Check connections follow required sequence
    for (let i = 0; i < requiredBlocks.length - 1; i++) {
      const currentBlock = requiredBlocks[i];
      const nextBlock = requiredBlocks[i + 1];

      const currentBuilding = placedBuildings.find(b => b.blockId === currentBlock);
      const nextBuilding = placedBuildings.find(b => b.blockId === nextBlock);

      if (!currentBuilding || !nextBuilding) continue;

      const hasConnection = connections.some(
        conn =>
          (conn.sourceId === currentBuilding.id && conn.targetId === nextBuilding.id) ||
          (conn.sourceId === nextBuilding.id && conn.targetId === currentBuilding.id)
      );

      if (!hasConnection) {
        const currentName = availableBlocks.find(b => b.id === currentBlock)?.name;
        const nextName = availableBlocks.find(b => b.id === nextBlock)?.name;
        setIsValid(false);
        setValidationMessage(`Missing connection: ${currentName} -> ${nextName}`);
        toast({
          title: 'Missing Connection',
          description: `Connect ${currentName} to ${nextName}`,
          variant: 'destructive',
        });
        return;
      }
    }

    // Success!
    setIsValid(true);
    setValidationMessage('Perfect! Your city infrastructure is complete!');

    // Calculate elapsed time
    const elapsedMs = Date.now() - challengeStartTime.current;
    const totalSecs = Math.floor(elapsedMs / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    const timeStr = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;

    // Save per-challenge time
    setChallengeTimes(prev => {
      const updated = { ...prev, [challenge.id]: elapsedMs };
      return updated;
    });

    if (!completedChallenges.includes(challenge.id)) {
      setCompletedChallenges(prev => [...prev, challenge.id]);
    }

    toast({
      title: 'City Complete!',
      description: `Completed in ${timeStr}! ${challenge.benefit}`,
    });
  }, [challenge, placedBuildings, connections, completedChallenges, toast]);

  // Clear canvas
  const clearCanvas = useCallback(() => {
    const hadContent = placedBuildings.length > 0 || connections.length > 0;
    setPlacedBuildings([]);
    setConnections([]);
    setSelectedBlock(null);
    setConnectionSource(null);
    setSelectedBuilding(null);
    setIsValid(false);
    setValidationMessage('');
    if (hadContent) {
      pushHistory([], []);
    }
  }, [placedBuildings, connections, pushHistory]);

  // Delete building
  const deleteBuilding = useCallback((buildingId) => {
    const newBuildings = placedBuildings.filter(b => b.id !== buildingId);
    const newConnections = connections.filter(c => c.sourceId !== buildingId && c.targetId !== buildingId);
    setPlacedBuildings(newBuildings);
    setConnections(newConnections);
    pushHistory(newBuildings, newConnections);
  }, [placedBuildings, connections, pushHistory]);

  // Reset undo history (used when switching challenges)
  const resetHistory = useCallback(() => {
    historyRef.current = [{ placedBuildings: [], connections: [] }];
    historyIndexRef.current = 0;
    setHistoryVersion(v => v + 1);
  }, []);

  // Next challenge
  const nextChallenge = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
      clearCanvas();
      resetHistory();
    }
  };

  // Bundle all city-builder state & callbacks into context to avoid prop drilling
  const cityBuilderContextValue = useMemo(() => ({
    // State
    placedBuildings,
    connections,
    selectedBlock,
    connectionSource,
    selectedBuilding,
    isValid,
    validationMessage,
    showHints,
    isFullscreen,
    currentChallenge,
    challenge,
    currentHint,
    availableBlocks,
    isLightMode,
    connectionMode: !!connectionSource,
    challengesLength: challenges.length,
    // Callbacks
    handlePlaceBuilding,
    handleBuildingClick,
    deleteBuilding,
    clearCanvas,
    validateArchitecture,
    nextChallenge,
    // Setters
    setSelectedBlock,
    setConnectionSource,
    onSelectBuilding: setSelectedBuilding,
    setShowHints,
    onToggleFullscreen: () => setIsFullscreen(prev => !prev),
  }), [
    placedBuildings, connections, selectedBlock, connectionSource,
    selectedBuilding, isValid, validationMessage, showHints, isFullscreen,
    currentChallenge, challenge, currentHint, isLightMode,
    handlePlaceBuilding, handleBuildingClick, deleteBuilding, clearCanvas,
    validateArchitecture, nextChallenge,
    setSelectedBlock, setConnectionSource, setSelectedBuilding, setShowHints,
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="min-h-screen bg-background"
    >
      <div className="w-full px-4 sm:px-6 py-3 sm:py-4">
        {/* Header */}
        <Card className="p-3 sm:p-4 mb-3 sm:mb-4 bg-card border-border backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="text-2xl sm:text-3xl flex-shrink-0">🏙️</div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-xl font-bold text-card-foreground flex items-center gap-2">
                  3D AI Agent City Builder
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Build your agent city in 3D - click grid to place buildings
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
              {challenges.map((c, idx) => {
                const unlocked = idx === 0 || completedChallenges.includes(challenges[idx - 1].id);
                const completed = completedChallenges.includes(c.id);

                return (
                  <button
                    key={c.id}
                    onClick={() => {
                      if (unlocked) {
                        setCurrentChallenge(idx);
                        clearCanvas();
                        resetHistory();
                      }
                    }}
                    disabled={!unlocked}
                    className={`px-3 py-2 rounded-lg text-sm font-bold transition-all transform hover:scale-105 ${
                      idx === currentChallenge
                        ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/50 scale-110'
                        : completed
                          ? 'bg-green-500/30 text-green-400 border-2 border-green-500/50'
                          : unlocked
                            ? 'bg-muted text-card-foreground hover:bg-muted/70 border border-border'
                            : 'bg-muted/50 text-muted-foreground cursor-not-allowed border border-border'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      {completed && <CheckCircle2 className="w-4 h-4" />}
                      {!unlocked && <Lock className="w-4 h-4" />}
                      <span>City {c.id}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          {/* Challenge Description - Below Level Buttons */}
          {isUnlocked && (
            <div className="pt-3 border-t border-border">
              <div className="flex flex-col sm:flex-row items-start gap-2 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-card-foreground text-sm">{challenge.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{challenge.description}</p>
                </div>
                <div className="text-xs space-y-1 sm:text-right flex-shrink-0">
                  <p className="text-primary"><strong>Challenge:</strong> {challenge.challenge}</p>
                  <p className="text-green-500"><strong>Solution:</strong> {challenge.solution}</p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {isUnlocked ? (
          <div className="flex flex-col md:flex-row gap-4 relative">
            {/* Left Panel - Building Palette (Desktop only - hidden on mobile) */}
            <div className="hidden md:block md:w-56 lg:w-64 space-y-4 flex-shrink-0">
              {/* Steps/Hints Tile - Above More Info */}
              <AnimatePresence mode="wait">
                {showHints && currentHint && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card className={`p-3 border-2 ${
                      currentHint.step === 'done'
                        ? 'bg-green-500/10 border-green-500/50'
                        : 'bg-primary/5 border-primary/30'
                    }`}>
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb className={`w-4 h-4 ${
                          currentHint.step === 'done' ? 'text-green-500' : 'text-primary'
                        }`} />
                        <span className={`text-xs font-medium ${
                          currentHint.step === 'done' ? 'text-green-500' : 'text-primary'
                        }`}>
                          {currentHint.step === 'done' ? 'Ready!' : `Step ${currentHint.step}`}
                        </span>
                        <button
                          onClick={() => setShowHints(false)}
                          className="ml-auto p-1 hover:bg-muted rounded text-muted-foreground hover:text-card-foreground transition-colors"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-start gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-base shrink-0 ${
                          currentHint.step === 'done'
                            ? 'bg-green-500/20'
                            : 'bg-primary/20'
                        }`}>
                          {currentHint.icon}
                        </div>
                        <p className="text-xs text-card-foreground font-medium leading-relaxed">
                          {currentHint.text}
                        </p>
                      </div>
                      {currentHint.highlight && (
                        <div className="flex items-center gap-1 mt-2 flex-wrap">
                          {currentHint.highlight.map((blockId, idx) => {
                            const block = availableBlocks.find(b => b.id === blockId);
                            return block ? (
                              <span key={blockId} className="flex items-center">
                                <span
                                  className="px-2 py-0.5 rounded text-[10px] font-medium text-white"
                                  style={{ background: block.color }}
                                >
                                  {block.icon} {block.name}
                                </span>
                                {idx < currentHint.highlight.length - 1 && (
                                  <ArrowRight className="w-3 h-3 mx-1 text-muted-foreground" />
                                )}
                              </span>
                            ) : null;
                          })}
                        </div>
                      )}
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Show hints toggle when hidden */}
              {!showHints && (
                <button
                  onClick={() => setShowHints(true)}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  Show hints
                </button>
              )}

              {/* Selected Building More Info */}
              <Card className={`p-4 bg-card border-border transition-all ${selectedBuilding ? '' : 'opacity-60'}`}>
                {selectedBuilding && AGENT_DETAILS[selectedBuilding.blockId] ? (
                  <>
                    <div
                      className="p-3 rounded-lg mb-3"
                      style={{
                        background: `linear-gradient(135deg, ${selectedBuilding.color}, ${selectedBuilding.colorDark})`,
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{selectedBuilding.icon}</span>
                        <div>
                          <div className="text-white font-bold text-sm">{AGENT_DETAILS[selectedBuilding.blockId].title}</div>
                          <div className="text-white/80 text-xs">{AGENT_DETAILS[selectedBuilding.blockId].role}</div>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      {AGENT_DETAILS[selectedBuilding.blockId].description}
                    </p>
                    <div className="space-y-1">
                      {AGENT_DETAILS[selectedBuilding.blockId].capabilities.map((cap, i) => (
                        <div key={i} className="text-xs flex items-center gap-1.5">
                          <span style={{ color: selectedBuilding.color }}>•</span>
                          <span className="text-muted-foreground">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <div className="text-2xl mb-2">🏗️</div>
                    <p className="text-sm text-muted-foreground">Click a placed building to see details</p>
                  </div>
                )}
              </Card>

              {/* Clear/Verify Actions Tile - Below More Info */}
              <div className="relative">
                <Card className="p-3 bg-card border-border">
                  <div className="flex flex-col gap-2">
                    {connectionSource && (
                      <div className="flex items-center gap-2 px-2 py-1.5 bg-primary/10 rounded-lg border border-primary/30">
                        <Zap className="w-3.5 h-3.5 text-primary animate-pulse" />
                        <span className="text-xs text-primary font-medium flex-1">
                          Click to connect
                        </span>
                        <button
                          onClick={() => setConnectionSource(null)}
                          className="text-xs text-muted-foreground hover:text-destructive"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                    <div className="flex gap-1.5">
                      <TooltipProvider delayDuration={300}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button onClick={undo} variant="outline" size="sm" disabled={!canUndo} className="px-2">
                              <Undo2 className="w-3.5 h-3.5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent side="bottom"><p>Undo (Ctrl+Z)</p></TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <TooltipProvider delayDuration={300}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button onClick={redo} variant="outline" size="sm" disabled={!canRedo} className="px-2">
                              <Redo2 className="w-3.5 h-3.5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent side="bottom"><p>Redo (Ctrl+Shift+Z)</p></TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <Button onClick={clearCanvas} variant="outline" size="sm" className="gap-1.5 flex-1">
                        <RotateCcw className="w-3.5 h-3.5" />
                        Clear
                      </Button>
                      <Button
                        onClick={validateArchitecture}
                        size="sm"
                        disabled={isValid}
                        className="flex-1"
                      >
                        {isValid ? 'Complete!' : 'Verify'}
                      </Button>
                    </div>
                    {isValid && currentChallenge < challenges.length - 1 && (
                      <Button onClick={nextChallenge} size="sm" className="w-full">
                        Next Challenge
                      </Button>
                    )}
                    {validationMessage && (
                      <span className={`text-xs text-center ${isValid ? 'text-green-500' : 'text-destructive'}`}>
                        {validationMessage}
                      </span>
                    )}
                  </div>
                </Card>

                {/* Bouncing Hint Tooltip - Show when architecture is ready to verify */}
                {currentHint?.step === 'done' && !isValid && (
                  <div
                    className="absolute left-full ml-2 z-[100]"
                    style={{
                      top: '50%',
                      transform: 'translateY(-50%)',
                      animation: 'gentleBounce 1.5s ease-in-out infinite',
                    }}
                  >
                    <div className="bg-primary text-primary-foreground text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap font-medium">
                      Click to verify! 👉
                      <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-2 h-2 bg-primary rotate-45" />
                    </div>
                  </div>
                )}
              </div>

              {/* Building Blocks */}
              <div className="relative">
                <Card className="p-4 bg-card border-border">
                  <h3 className="font-semibold text-card-foreground mb-3">Buildings</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {availableBlocks.map((block) => {
                      const isRequired = challenge.requiredBlocks.includes(block.id);
                      const isPlaced = placedBuildings.some(b => b.blockId === block.id);
                      const isSelected = selectedBlock === block.id;

                      return (
                        <button
                          key={block.id}
                          onClick={() => setSelectedBlock(isSelected ? null : block.id)}
                          className={`p-2 rounded-lg text-xs font-medium transition-all ${
                            isSelected
                              ? 'ring-2 ring-primary scale-105'
                              : ''
                          } ${isPlaced && isRequired ? 'opacity-50' : ''}`}
                          style={{
                            background: `linear-gradient(135deg, ${block.color}, ${block.colorDark})`,
                          }}
                        >
                          <div className="text-lg mb-1">{block.icon}</div>
                          <div className="text-white font-semibold">{block.name}</div>
                          <div className="text-white/70 text-[10px]">{block.description}</div>
                          {isRequired && (
                            <div className="text-[10px] bg-white/20 rounded px-1 mt-1">Required</div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </Card>

                {/* Bouncing Hint Tooltip - Show when no buildings placed */}
                {placedBuildings.length === 0 && (
                  <div
                    className="absolute left-full ml-2 z-[100]"
                    style={{
                      top: '3rem',
                      animation: 'gentleBounce 1.5s ease-in-out infinite',
                    }}
                  >
                    <div className="bg-primary text-primary-foreground text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap font-medium">
                      👈 Start by adding the Input block!
                      <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-2 h-2 bg-primary rotate-45" />
                    </div>
                  </div>
                )}
              </div>

              {/* Bouncing Animation Keyframes */}
              <style>{`
                @keyframes gentleBounce {
                  0%, 100% { transform: translateX(0); }
                  50% { transform: translateX(5px); }
                }
              `}</style>

            </div>

            {/* 3D Scene */}
            <div className="flex-1 flex flex-col">
              <Card className="bg-card border-border overflow-hidden flex-1 relative" style={{ height: 'calc(100vh - 200px)', minHeight: '350px' }}>
                <Scene3DErrorBoundary>
                <CityBuilderProvider value={cityBuilderContextValue}>
                  <CityBuilderScene />
                </CityBuilderProvider>
                </Scene3DErrorBoundary>
              </Card>
            </div>

            {/* Mobile Bottom Drawer - Toggle Button (visible when drawer is closed) */}
            <div className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[60]">
              <AnimatePresence>
                {!mobileDrawerOpen && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setMobileDrawerOpen(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 font-medium text-sm"
                  >
                    <ChevronUp className="w-4 h-4" />
                    Buildings & Tools
                    {selectedBlock && (
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Bottom Drawer */}
            <AnimatePresence>
              {mobileDrawerOpen && (
                <>
                  {/* Backdrop overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="md:hidden fixed inset-0 bg-black/40 z-[70]"
                    onClick={() => setMobileDrawerOpen(false)}
                  />

                  {/* Drawer panel */}
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                    className="md:hidden fixed bottom-0 left-0 right-0 z-[80] bg-background border-t border-border rounded-t-2xl shadow-2xl"
                    style={{ maxHeight: '60vh' }}
                  >
                    {/* Drag handle and close */}
                    <div className="sticky top-0 bg-background rounded-t-2xl z-10 pt-2 pb-1 px-4 border-b border-border">
                      <div className="w-10 h-1 rounded-full bg-muted-foreground/30 mx-auto mb-2" />
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-card-foreground">Buildings & Tools</span>
                        <button
                          onClick={() => setMobileDrawerOpen(false)}
                          className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-card-foreground transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Scrollable drawer content */}
                    <div className="overflow-y-auto p-4 space-y-3" style={{ maxHeight: 'calc(60vh - 56px)' }}>
                      {/* Hints */}
                      {showHints && currentHint && (
                        <Card className={`p-3 border-2 ${
                          currentHint.step === 'done'
                            ? 'bg-green-500/10 border-green-500/50'
                            : 'bg-primary/5 border-primary/30'
                        }`}>
                          <div className="flex items-center gap-2 mb-1">
                            <Lightbulb className={`w-4 h-4 ${
                              currentHint.step === 'done' ? 'text-green-500' : 'text-primary'
                            }`} />
                            <span className={`text-xs font-medium ${
                              currentHint.step === 'done' ? 'text-green-500' : 'text-primary'
                            }`}>
                              {currentHint.step === 'done' ? 'Ready!' : `Step ${currentHint.step}`}
                            </span>
                          </div>
                          <div className="flex items-start gap-2">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm shrink-0 ${
                              currentHint.step === 'done' ? 'bg-green-500/20' : 'bg-primary/20'
                            }`}>
                              {currentHint.icon}
                            </div>
                            <p className="text-xs text-card-foreground font-medium leading-relaxed">
                              {currentHint.text}
                            </p>
                          </div>
                          {currentHint.highlight && (
                            <div className="flex items-center gap-1 mt-2 flex-wrap">
                              {currentHint.highlight.map((blockId, idx) => {
                                const block = availableBlocks.find(b => b.id === blockId);
                                return block ? (
                                  <span key={blockId} className="flex items-center">
                                    <span
                                      className="px-2 py-0.5 rounded text-[10px] font-medium text-white"
                                      style={{ background: block.color }}
                                    >
                                      {block.icon} {block.name}
                                    </span>
                                    {idx < currentHint.highlight.length - 1 && (
                                      <ArrowRight className="w-3 h-3 mx-1 text-muted-foreground" />
                                    )}
                                  </span>
                                ) : null;
                              })}
                            </div>
                          )}
                        </Card>
                      )}

                      {/* Action buttons */}
                      <Card className="p-2.5 bg-card border-border">
                        <div className="flex flex-col gap-2">
                          {connectionSource && (
                            <div className="flex items-center gap-2 px-2 py-1.5 bg-primary/10 rounded-lg border border-primary/30">
                              <Zap className="w-3.5 h-3.5 text-primary animate-pulse" />
                              <span className="text-xs text-primary font-medium flex-1">Click to connect</span>
                              <button
                                onClick={() => setConnectionSource(null)}
                                className="text-xs text-muted-foreground hover:text-destructive"
                              >
                                ✕
                              </button>
                            </div>
                          )}
                          <div className="flex gap-1.5">
                            <Button onClick={undo} variant="outline" size="sm" disabled={!canUndo} className="px-2">
                              <Undo2 className="w-3.5 h-3.5" />
                            </Button>
                            <Button onClick={redo} variant="outline" size="sm" disabled={!canRedo} className="px-2">
                              <Redo2 className="w-3.5 h-3.5" />
                            </Button>
                            <Button onClick={clearCanvas} variant="outline" size="sm" className="gap-1.5 flex-1">
                              <RotateCcw className="w-3.5 h-3.5" />
                              Clear
                            </Button>
                            <Button
                              onClick={() => { validateArchitecture(); setMobileDrawerOpen(false); }}
                              size="sm"
                              disabled={isValid}
                              className="flex-1"
                            >
                              {isValid ? 'Complete!' : 'Verify'}
                            </Button>
                          </div>
                          {isValid && currentChallenge < challenges.length - 1 && (
                            <Button onClick={() => { nextChallenge(); setMobileDrawerOpen(false); }} size="sm" className="w-full">
                              Next Challenge
                            </Button>
                          )}
                          {validationMessage && (
                            <span className={`text-xs text-center ${isValid ? 'text-green-500' : 'text-destructive'}`}>
                              {validationMessage}
                            </span>
                          )}
                        </div>
                      </Card>

                      {/* Building Blocks - 3 columns for compact mobile layout */}
                      <Card className="p-3 bg-card border-border">
                        <h3 className="font-semibold text-card-foreground mb-2 text-sm">Buildings</h3>
                        <div className="grid grid-cols-3 gap-2">
                          {availableBlocks.map((block) => {
                            const isRequired = challenge.requiredBlocks.includes(block.id);
                            const isPlaced = placedBuildings.some(b => b.blockId === block.id);
                            const isSelected = selectedBlock === block.id;

                            return (
                              <button
                                key={block.id}
                                onClick={() => { setSelectedBlock(isSelected ? null : block.id); setMobileDrawerOpen(false); }}
                                className={`p-2 rounded-lg text-xs font-medium transition-all ${
                                  isSelected ? 'ring-2 ring-primary scale-105' : ''
                                } ${isPlaced && isRequired ? 'opacity-50' : ''}`}
                                style={{
                                  background: `linear-gradient(135deg, ${block.color}, ${block.colorDark})`,
                                }}
                              >
                                <div className="text-lg mb-0.5">{block.icon}</div>
                                <div className="text-white font-semibold text-[11px]">{block.name}</div>
                                {isRequired && (
                                  <div className="text-[9px] bg-white/20 rounded px-1 mt-0.5">Required</div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </Card>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Bouncing Animation Keyframes */}
            <style>{`
              @keyframes gentleBounce {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(5px); }
              }
            `}</style>
          </div>
        ) : (
          <Card className="p-6 sm:p-12 text-center bg-card border-border">
            <Lock className="w-12 h-12 sm:w-20 sm:h-20 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl sm:text-3xl font-bold mb-3 text-card-foreground">Challenge Locked</h2>
            <p className="text-muted-foreground text-sm sm:text-lg">
              Complete the previous challenge to unlock this one!
            </p>
          </Card>
        )}
      </div>
      <AchievementToast completedChallenges={completedChallenges} challengeTimes={challengeTimes} />
      <Toaster />
    </motion.div>
  );
}
