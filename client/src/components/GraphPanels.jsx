import { useState } from 'react';
import { Panel } from 'reactflow';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useTheme } from '@/components/theme-provider';

/** Warm liquid-glass style for light-mode panels */
const warmGlassStyle = {
  background: 'linear-gradient(135deg, rgba(255,252,248,0.92) 0%, rgba(245,238,228,0.88) 50%, rgba(255,252,248,0.9) 100%)',
  backdropFilter: 'blur(20px) saturate(1.3)',
  WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
  border: '1px solid rgba(200,180,155,0.3)',
  borderTop: '1px solid rgba(255,255,255,0.8)',
  borderLeft: '1px solid rgba(255,255,255,0.6)',
  boxShadow: '0 4px 24px rgba(120,90,50,0.08), 0 1px 4px rgba(120,90,50,0.04), inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(120,90,50,0.03)',
};
import {
  CheckCircle2,
  XCircle,
  Trash2,
  Link as LinkIcon,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Eye,
  Loader2,
  Play,
  Square,
  Bug,
  HelpCircle,
} from 'lucide-react';

/**
 * Agent Blocks palette with integrated actions footer (top-left).
 * Uses glass-card styling for visual consistency.
 */
export function AgentBlocksPanel({
  availableBlocks,
  requiredBlocks,
  nodes,
  getBlockColors,
  addNode,
  showStartHint,
  isActionsExpanded,
  setIsActionsExpanded,
  connectSelectedNodes,
  deleteSelected,
  clearCanvas,
  showOptimalSolution,
  showingOptimal,
  currentStage,
  isValid,
  challenge,
  edges,
}) {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  return (
    <Panel position="top-left" style={{ marginLeft: '8px' }}>
      <div className="space-y-1.5" style={{ maxWidth: '280px' }}>
      <div
        className="glass-card rounded-xl p-2.5 relative overflow-visible"
        style={isLightMode ? warmGlassStyle : undefined}
      >
        {/* Bouncing Hint Tooltip */}
        {showStartHint && nodes.length === 0 && (
          <div
            className="absolute left-full ml-1 z-[100]"
            style={{
              top: 'calc(3.5rem - 7px)',
              animation: 'gentleBounce 1.5s ease-in-out infinite',
            }}
          >
            <div className="bg-primary text-primary-foreground text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap font-medium">
              Start by adding the Input block!
              <div className="absolute top-1/2 -translate-y-1/2 -left-1 w-2 h-2 bg-primary rotate-45" />
            </div>
          </div>
        )}
        <style>{`
          @keyframes gentleBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          @keyframes demoGlow {
            0%, 100% { opacity: 0.6; }
            50% { opacity: 1; }
          }
          .demo-node-active {
            animation: demoGlow 1.2s ease-in-out infinite;
          }
        `}</style>

        {/* Header */}
        <div className="flex items-center gap-1.5 mb-1.5 px-0.5">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <h3 className="font-semibold text-sm" style={{ color: isLightMode ? '#3D2817' : undefined }}>Agent Blocks</h3>
        </div>

        {/* Blocks Grid */}
        <div className="grid grid-cols-2 gap-2">
          {availableBlocks.map((block) => {
            const colors = getBlockColors(block.id);
            const isRequired = requiredBlocks.includes(block.id);
            const isAdded = nodes.some((n) => n.data.blockId === block.id);

            return (
              <button
                key={block.id}
                onClick={() => addNode(block.id)}
                className="flex items-center gap-2 text-left rounded-lg px-2 py-1.5 transition-all duration-200 hover:scale-[1.02] border"
                style={{
                  borderColor: `${colors.color}40`,
                  background: isAdded && isRequired
                    ? 'rgba(128,128,128,0.06)'
                    : `linear-gradient(135deg, ${colors.color}06 0%, transparent 100%)`,
                  opacity: isAdded && isRequired ? 0.45 : 1,
                }}
              >
                <span className="text-sm leading-none flex-shrink-0">{colors.icon}</span>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-0.5">
                    <span className="font-medium text-xs leading-tight text-card-foreground truncate">
                      {block.name}
                    </span>
                    {isRequired && (
                      <Badge
                        className="text-[7px] px-0.5 py-0 rounded-full leading-none"
                        style={{
                          backgroundColor: `${colors.color}15`,
                          color: colors.color,
                          border: `1px solid ${colors.color}25`,
                        }}
                      >
                        Req
                      </Badge>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Integrated Actions Footer */}
        <div className="mt-1.5 pt-1.5 border-t border-border/30">
          <button
            onClick={() => setIsActionsExpanded(!isActionsExpanded)}
            className="flex items-center justify-between w-full px-0.5 text-[10px] font-medium text-muted-foreground hover:text-card-foreground transition-colors"
          >
            <span>Actions</span>
            {isActionsExpanded ? (
              <ChevronUp className="w-3 h-3" />
            ) : (
              <ChevronDown className="w-3 h-3" />
            )}
          </button>
          {isActionsExpanded && (
            <div className="flex flex-col gap-1 mt-1">
              <Button
                size="sm"
                variant="outline"
                onClick={connectSelectedNodes}
                className="gap-1.5 border-primary/40 text-primary hover:bg-primary/10 text-[10px] h-7"
                disabled={nodes.filter((n) => n.selected).length !== 2}
              >
                <LinkIcon className="w-3 h-3" />
                Connect ({nodes.filter((n) => n.selected).length}/2)
              </Button>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={deleteSelected}
                  className="gap-1 border-destructive/30 text-destructive hover:bg-destructive/10 text-[10px] h-6 flex-1"
                >
                  <Trash2 className="w-3 h-3" />
                  Delete
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={clearCanvas}
                  className="gap-1 border-border text-muted-foreground hover:bg-muted text-[10px] h-6 flex-1"
                >
                  Clear
                </Button>
              </div>
              {!isValid && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={showOptimalSolution}
                  disabled={showingOptimal}
                  className="gap-1.5 border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 text-[10px] h-6"
                >
                  {showingOptimal ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Building...
                    </>
                  ) : (
                    <>
                      <Eye className="w-3 h-3" />
                      Show Solution
                    </>
                  )}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      </div>
    </Panel>
  );
}

/**
 * Unified validation panel — zoom controls, required blocks checklist, and stats
 * merged into a single glass-card panel (top-right).
 */
/**
 * "How to Solve" panel — top-right inside the ReactFlow graph builder.
 */
export function HowToSolvePanel({ challenge, nodes, requiredBlocks, edges }) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!challenge?.hints || challenge.hints.length === 0) return null;

  const getCompletedStepCount = () => {
    const nodeBlockIds = nodes.map((n) => n.data.blockId);
    const placedCount = requiredBlocks.filter((id) => nodeBlockIds.includes(id)).length;
    if (placedCount >= requiredBlocks.length && edges?.length > 0) {
      return challenge.hints.length;
    }
    return Math.min(placedCount, challenge.hints.length - 1);
  };

  const completedSteps = getCompletedStepCount();

  return (
    <Panel position="top-right">
      <div className="glass-card rounded-xl p-2.5" style={{ maxWidth: '260px' }}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full mb-1"
        >
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-primary" />
            <h3 className="text-card-foreground font-semibold text-sm">How to Solve</h3>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
          )}
        </button>
        {isExpanded && (
          <div className="space-y-1">
            {challenge.hints.map((hint, idx) => {
              const isDone = idx < completedSteps;
              const isCurrent = idx === completedSteps;
              return (
                <div
                  key={hint.step}
                  className={`flex items-start gap-2 rounded-lg px-2 py-1.5 transition-all ${
                    isCurrent
                      ? 'bg-primary/10'
                      : isDone
                        ? 'opacity-50'
                        : ''
                  }`}
                >
                  <span className="text-base leading-none flex-shrink-0 mt-0.5">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      hint.icon
                    )}
                  </span>
                  <p className={`text-xs leading-snug ${
                    isCurrent
                      ? 'text-card-foreground font-medium'
                      : isDone
                        ? 'text-muted-foreground line-through'
                        : 'text-muted-foreground'
                  }`}>
                    {hint.text}
                  </p>
                </div>
              );
            })}

            {challenge.solution && (
              <div className="mt-1.5 pt-1.5 border-t border-border/30 px-2">
                <p className="text-[11px] text-muted-foreground leading-snug">
                  <span className="font-semibold text-primary/70">Goal: </span>
                  {challenge.solution}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </Panel>
  );
}

export function ValidationPanel({
  nodes,
  edges,
  availableBlocks,
  requiredBlocks,
  isValid,
  validationMessage,
  isLastLevel,
  isArchitectureReady,
  isRequiredBlocksExpanded,
  setIsRequiredBlocksExpanded,
  isStatsExpanded,
  setIsStatsExpanded,
  validateArchitecture,
  onNextLevel,
  zoomIn,
  zoomOut,
  fitView,
  challenge,
}) {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';
  const [isHintsExpanded, setIsHintsExpanded] = useState(true);

  const getCompletedStepCount = () => {
    if (!challenge?.hints) return 0;
    const nodeBlockIds = nodes.map((n) => n.data.blockId);
    const placedCount = requiredBlocks.filter((id) => nodeBlockIds.includes(id)).length;
    if (placedCount >= requiredBlocks.length && edges?.length > 0) {
      return challenge.hints.length;
    }
    return Math.min(placedCount, challenge.hints.length - 1);
  };

  const completedSteps = getCompletedStepCount();

  return (
    <Panel position="top-right">
      <div className="space-y-1.5" style={{ maxWidth: '260px' }}>

      {/* How to Solve Tile */}
      {challenge?.hints && challenge.hints.length > 0 && (
        <div className="glass-card rounded-xl p-2.5" style={isLightMode ? warmGlassStyle : undefined}>
          <button
            onClick={() => setIsHintsExpanded(!isHintsExpanded)}
            className="flex items-center justify-between w-full mb-1"
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-sm" style={{ color: isLightMode ? '#3D2817' : undefined }}>How to Solve</h3>
            </div>
            {isHintsExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
          {isHintsExpanded && (
            <div className="space-y-1">
              {challenge.hints.map((hint, idx) => {
                const isDone = idx < completedSteps;
                const isCurrent = idx === completedSteps;
                return (
                  <div
                    key={hint.step}
                    className={`flex items-start gap-2 rounded-lg px-2 py-1.5 transition-all ${
                      isCurrent
                        ? 'bg-primary/10'
                        : isDone
                          ? 'opacity-50'
                          : ''
                    }`}
                  >
                    <span className="text-base leading-none flex-shrink-0 mt-0.5">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        hint.icon
                      )}
                    </span>
                    <p className={`text-xs leading-snug ${
                      isCurrent
                        ? 'text-card-foreground font-medium'
                        : isDone
                          ? 'text-muted-foreground line-through'
                          : 'text-muted-foreground'
                    }`}>
                      {hint.text}
                    </p>
                  </div>
                );
              })}

              {challenge.solution && (
                <div className="mt-1.5 pt-1.5 border-t border-border/30 px-2">
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    <span className="font-semibold text-primary/70">Goal: </span>
                    {challenge.solution}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Required Blocks + Controls */}
      <div className="glass-card rounded-xl p-2" style={isLightMode ? warmGlassStyle : undefined}>
        {/* Zoom Controls Row */}
        <div className="flex items-center gap-0.5 mb-2 pb-2 border-b border-border/30">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => zoomIn()}
            className="h-7 w-7 text-card-foreground hover:bg-primary/10"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => zoomOut()}
            className="h-7 w-7 text-card-foreground hover:bg-primary/10"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => {
              const maxZoom = nodes.length >= 4 ? 0.7 : nodes.length >= 2 ? 0.8 : 0.9;
              fitView({ padding: 0.4, duration: 600, maxZoom, minZoom: 0.2 });
            }}
            className="h-7 w-7 text-card-foreground hover:bg-primary/10"
            title="Fit View"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </Button>
          {/* Stats inline */}
          <div className="ml-auto flex items-center gap-2 text-[10px] text-muted-foreground">
            <span>{nodes.length}N</span>
            <span>{edges.length}C</span>
          </div>
        </div>

        {/* Required Blocks Section */}
        <div>
          <button
            onClick={() => setIsRequiredBlocksExpanded(!isRequiredBlocksExpanded)}
            className="flex items-center justify-between w-full mb-1"
          >
            <h3 className="font-semibold text-xs" style={{ color: isLightMode ? '#3D2817' : undefined }}>Required Blocks</h3>
            {isRequiredBlocksExpanded ? (
              <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </button>
          {isRequiredBlocksExpanded && (
            <>
              <div className="space-y-0.5 mb-2">
                {requiredBlocks.map((reqId) => {
                  const block = availableBlocks.find((b) => b.id === reqId);
                  const hasBlock = nodes.some((n) => n.data.blockId === reqId);

                  return (
                    <div key={reqId} className="flex items-center gap-1.5 text-xs">
                      {hasBlock ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-destructive flex-shrink-0" />
                      )}
                      <span className={hasBlock ? 'text-primary' : 'text-muted-foreground'}>
                        {block?.name || reqId}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="relative">
                {/* Bouncing Hint Tooltip */}
                {isArchitectureReady && (
                  <div
                    className="absolute right-full mr-2 z-[100]"
                    style={{
                      top: 'calc(50% - 15px)',
                      transform: 'translateY(-50%)',
                      animation: 'gentleBounce 1.5s ease-in-out infinite',
                    }}
                  >
                    <div className="bg-primary text-primary-foreground text-xs px-2.5 py-1.5 rounded-lg shadow-lg whitespace-nowrap font-medium">
                      Click to verify!
                      <div className="absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 bg-primary rotate-45" />
                    </div>
                  </div>
                )}
                <Button
                  onClick={
                    isValid ? (isLastLevel ? undefined : onNextLevel) : validateArchitecture
                  }
                  className="w-full gap-1.5 h-8 text-xs"
                  variant={isValid ? 'default' : 'secondary'}
                >
                  {isValid ? (
                    isLastLevel ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        All Cities Complete!
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Next City
                      </>
                    )
                  ) : (
                    <>
                      <LinkIcon className="w-3.5 h-3.5" />
                      Check City
                    </>
                  )}
                </Button>
              </div>

              {validationMessage && (
                <div
                  className={`mt-2 p-1.5 rounded text-[10px] leading-relaxed ${
                    isValid
                      ? 'bg-green-500/15 text-green-700 dark:text-green-400'
                      : 'bg-destructive/10 text-destructive'
                  }`}
                >
                  {validationMessage}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      </div>
    </Panel>
  );
}

/**
 * Connection message / suggestion popup (top-center).
 */
export function ConnectionMessagePanel({
  connectionMessage,
  suggestedNextNode,
  selectedNodeForConnection,
  connectToSuggested,
  clearSuggestion,
}) {
  if (connectionMessage) {
    return (
      <Panel position="top-center">
        <div
          className={`glass-card rounded-xl max-w-md animate-in zoom-in duration-300 ${
            connectionMessage.type === 'success'
              ? 'border border-primary/30'
              : 'border border-destructive/30'
          }`}
        >
          <div className="px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="text-lg">
                {connectionMessage.type === 'success' ? '\u2705' : '\u274C'}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xs font-bold text-card-foreground truncate">
                  {connectionMessage.title}
                </h3>
                <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-2">
                  {connectionMessage.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Panel>
    );
  }

  if (suggestedNextNode && selectedNodeForConnection) {
    return (
      <Panel position="top-center">
        <div className="glass-card rounded-xl border border-primary/30 animate-in zoom-in duration-300">
          <div className="px-3 py-2">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="text-base animate-pulse">{'💡'}</div>
              <div>
                <h3 className="text-xs font-bold text-card-foreground">Connect to Next?</h3>
                <p className="text-[9px] text-muted-foreground">
                  {selectedNodeForConnection.data.label} {'→'} {suggestedNextNode.data.label}
                </p>
              </div>
            </div>
            <div className="flex gap-1">
              <Button
                onClick={connectToSuggested}
                size="sm"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-[10px] h-6"
              >
                <LinkIcon className="w-3 h-3 mr-0.5" />
                Connect
              </Button>
              <Button
                onClick={clearSuggestion}
                size="sm"
                variant="outline"
                className="border-border text-card-foreground hover:bg-muted text-[10px] h-6"
              >
                Skip
              </Button>
            </div>
          </div>
        </div>
      </Panel>
    );
  }

  return null;
}

/**
 * Bottom center panel — shows active challenge goal, demo progress, or stage badge.
 * Replaces the old static instructions text with contextual challenge information.
 */
export function InstructionsPanel({
  demoState,
  tryItDemo,
  challenge,
  currentStage,
  isValid,
  edges,
  debugMode,
  setDebugMode,
  demoComplete,
  startDemo,
  stopDemo,
}) {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  // Demo playback mode
  if (demoState.isPlaying && tryItDemo) {
    return (
      <Panel position="top-center">
        <div className="glass-card rounded-xl px-4 py-2 border border-primary/20" style={isLightMode ? warmGlassStyle : undefined}>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-primary font-semibold uppercase tracking-wider">Demo</span>
            <div className="flex gap-1">
              {tryItDemo.map((_, idx) => (
                <div
                  key={idx}
                  className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: idx <= demoState.currentStep
                      ? 'var(--primary, #8b5cf6)'
                      : 'var(--muted, #374151)',
                    opacity: idx <= demoState.currentStep ? 1 : 0.3,
                    transform: idx === demoState.currentStep ? 'scale(1.5)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground">
              {demoState.currentStep + 1}/{tryItDemo.length}
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={stopDemo}
              className="h-5 px-1.5 text-destructive hover:bg-destructive/10 text-[10px]"
            >
              <Square className="w-2.5 h-2.5 mr-0.5" />
              Stop
            </Button>
          </div>
        </div>
      </Panel>
    );
  }

  // Default: show challenge goal + stage indicator + action buttons
  return (
    <Panel position="top-center">
      <div
        className="glass-card rounded-xl px-4 py-2.5 max-w-xl"
        style={{
          ...(isLightMode ? {
            ...warmGlassStyle,
            border: '1.5px solid rgba(139, 105, 20, 0.4)',
            boxShadow: '0 0 12px rgba(139, 105, 20, 0.15), 0 0 24px rgba(139, 105, 20, 0.08), 0 4px 20px rgba(120,90,50,0.06), inset 0 1px 0 rgba(255,255,255,0.7)',
            animation: 'panelGlow 2s ease-in-out infinite',
          } : {
            border: '1.5px solid rgba(var(--primary-rgb, 139, 92, 246), 0.5)',
            boxShadow: '0 0 12px rgba(var(--primary-rgb, 139, 92, 246), 0.25), 0 0 24px rgba(var(--primary-rgb, 139, 92, 246), 0.1)',
            animation: 'panelGlow 2s ease-in-out infinite',
          }),
        }}
      >
        <style>{`
          @keyframes panelGlow {
            0%, 100% { box-shadow: ${isLightMode
              ? '0 0 12px rgba(139, 105, 20, 0.15), 0 0 24px rgba(139, 105, 20, 0.08), 0 4px 20px rgba(120,90,50,0.06), inset 0 1px 0 rgba(255,255,255,0.7)'
              : '0 0 12px rgba(var(--primary-rgb, 139, 92, 246), 0.25), 0 0 24px rgba(var(--primary-rgb, 139, 92, 246), 0.1)'}; }
            50% { box-shadow: ${isLightMode
              ? '0 0 18px rgba(139, 105, 20, 0.25), 0 0 36px rgba(139, 105, 20, 0.12), 0 6px 24px rgba(120,90,50,0.08), inset 0 1px 0 rgba(255,255,255,0.8)'
              : '0 0 18px rgba(var(--primary-rgb, 139, 92, 246), 0.4), 0 0 36px rgba(var(--primary-rgb, 139, 92, 246), 0.2)'}; }
          }
        `}</style>
        <div className="flex items-center gap-2.5">
          {/* Stage Badge */}
          <span
            className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full flex-shrink-0 ${
              currentStage === 'result'
                ? 'bg-green-500/15 text-green-600 dark:text-green-400'
                : currentStage === 'solution'
                  ? 'bg-primary/15 text-primary'
                  : 'bg-primary/15 text-primary'
            }`}
          >
            {currentStage === 'result' ? 'Done' : currentStage === 'solution' ? 'Building' : 'Start'}
          </span>

          {/* Challenge Text */}
          <p className="text-xs leading-snug line-clamp-2 font-medium" style={{ color: isLightMode ? '#3D2817' : undefined }}>
            {challenge?.challenge || 'Click blocks to add, drag to position, select 2 to connect'}
          </p>

          {/* Action buttons for completed state */}
          {currentStage === 'result' && (
            <div className="flex items-center gap-1 ml-auto flex-shrink-0">
              {demoComplete && (
                <span className="text-[10px] font-medium text-primary animate-in fade-in duration-300">
                  Done!
                </span>
              )}
              {tryItDemo && tryItDemo.length > 0 && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={startDemo}
                  className="h-6 px-2 text-primary hover:bg-primary/10 text-[10px] gap-1"
                >
                  <Play className="w-3 h-3" />
                  Watch
                </Button>
              )}
            </div>
          )}

          {/* Debug toggle */}
          {edges && edges.length > 0 && (
            <button
              onClick={() => setDebugMode?.((prev) => !prev)}
              className={`p-1 rounded-md flex-shrink-0 transition-all ${
                debugMode
                  ? 'text-amber-400 bg-amber-500/20'
                  : 'text-muted-foreground/50 hover:text-muted-foreground'
              }`}
              title={debugMode ? 'Disable Debug Mode' : 'Enable Debug Mode'}
            >
              <Bug className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </Panel>
  );
}
