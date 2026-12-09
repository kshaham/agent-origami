import { getSmoothStepPath, Position } from 'reactflow';

// Constants for obstacle detection
export const NODE_WIDTH = 200;
export const NODE_HEIGHT = 120;
const PADDING = 25;

// Determine a debug label based on source/target blockIds
function getDebugLabel(sourceBlockId, targetBlockId) {
  const labels = {
    'input-llm': 'user query',
    'input-safety': 'raw input',
    'input-memory': 'log request',
    'llm-tools': 'tool call',
    'llm-output': 'response',
    'llm-memory': 'save context',
    'llm-planner': 'task request',
    'llm-reasoning': 'analyze',
    'tools-llm': 'tool result',
    'tools-output': 'data',
    'memory-llm': 'context',
    'planner-tools': 'plan step',
    'reasoning-llm': 'analysis',
    'reasoning-planner': 'strategy',
    'safety-llm': 'filtered',
    'safety-output': 'blocked',
  };
  return labels[`${sourceBlockId}-${targetBlockId}`] || 'data';
}

// City Data Flow Edge - shows data flowing between buildings with animated particles
export default function SmartEdge({ id, source, target, sourceX, sourceY, targetX, targetY, data }) {
  let hasObstacle = false;
  let edgePath;

  if (data?.allNodes && data.allNodes.length > 0) {
    const minX = Math.min(sourceX, targetX);
    const maxX = Math.max(sourceX, targetX);
    const minY = Math.min(sourceY, targetY) - PADDING;
    const maxY = Math.max(sourceY, targetY) + PADDING;

    hasObstacle = data.allNodes.some((node) => {
      if (node.id === source || node.id === target) return false;
      const nodeX = node.position.x;
      const nodeY = node.position.y;
      const nodeCenterX = nodeX + NODE_WIDTH / 2;
      const nodeCenterY = nodeY + NODE_HEIGHT / 2;
      return (
        nodeCenterX >= minX && nodeCenterX <= maxX && nodeCenterY >= minY && nodeCenterY <= maxY
      );
    });
  }

  if (hasObstacle) {
    [edgePath] = getSmoothStepPath({
      sourceX,
      sourceY,
      targetX,
      targetY,
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
      borderRadius: 8,
    });
  } else {
    edgePath = `M ${sourceX},${sourceY} L ${targetX},${targetY}`;
  }

  return (
    <g>
      {/* Glowing background line */}
      <path
        d={edgePath}
        fill="none"
        stroke="url(#edge-gradient)"
        strokeWidth="4"
        opacity="0.3"
        style={{ filter: 'blur(4px)' }}
      />

      {/* Main connection line */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke="url(#edge-gradient)"
        strokeWidth="3"
        markerEnd="url(#arrow)"
        className="react-flow__edge-path"
      />

      {/* Animated flowing particles (data flowing through city infrastructure) */}
      <circle r="6" fill="#fbbf24" filter="url(#glow)">
        <animateMotion dur="2s" repeatCount="indefinite" path={edgePath} />
      </circle>
      <circle r="6" fill="#fbbf24" filter="url(#glow)">
        <animateMotion dur="2s" repeatCount="indefinite" path={edgePath} begin="0.5s" />
      </circle>
      <circle r="5" fill="#f59e0b" filter="url(#glow)">
        <animateMotion dur="2s" repeatCount="indefinite" path={edgePath} begin="1s" />
      </circle>
      <circle r="5" fill="#f59e0b" filter="url(#glow)">
        <animateMotion dur="2s" repeatCount="indefinite" path={edgePath} begin="1.5s" />
      </circle>

      {/* Debug Mode: animated data packet label flowing along the edge */}
      {data?.debugMode && (() => {
        const debugLabel = data.debugLabel || getDebugLabel(data.sourceBlockId || '', data.targetBlockId || '');
        const packetColor = data.sourceColor || '#8b5cf6';
        return (
          <g>
            {/* Glow trail behind the packet */}
            <circle r="12" fill={packetColor} opacity="0.15" filter="url(#glow)">
              <animateMotion dur="3s" repeatCount="indefinite" path={edgePath} />
            </circle>
            {/* Pill background for label */}
            <rect rx="7" ry="7" width="60" height="16" x="-30" y="-20" fill={packetColor} opacity="0.9">
              <animateMotion dur="3s" repeatCount="indefinite" path={edgePath} />
            </rect>
            {/* Data packet dot */}
            <circle r="5" fill={packetColor} filter="url(#glow)">
              <animateMotion dur="3s" repeatCount="indefinite" path={edgePath} />
            </circle>
            {/* Label text */}
            <text
              fontSize="8"
              fill="white"
              textAnchor="middle"
              dy="-10"
              fontWeight="600"
              style={{ pointerEvents: 'none' }}
            >
              <animateMotion dur="3s" repeatCount="indefinite" path={edgePath} />
              {debugLabel}
            </text>
          </g>
        );
      })()}

      {/* SVG Definitions for gradients and effects */}
      <defs>
        <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="50%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#a78bfa" />
        </marker>
      </defs>
    </g>
  );
}
