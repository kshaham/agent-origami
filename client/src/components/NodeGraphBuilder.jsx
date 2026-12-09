import { useCallback, useState, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { getConnectionInfo as getConnectionInfoFromData } from '@/data/cityBuilderData';

import SmartEdge, { NODE_WIDTH, NODE_HEIGHT } from './SmartEdge';
import AgentNode from './AgentNode';
import { useTheme } from '@/components/theme-provider';
import {
  AgentBlocksPanel,
  ValidationPanel,
  HowToSolvePanel,
  ConnectionMessagePanel,
  InstructionsPanel,
} from './GraphPanels';

// nodeTypes and edgeTypes MUST be defined outside the component to avoid
// re-creation on every render (React Flow requirement).
const nodeTypes = {
  agentNode: AgentNode,
};

const edgeTypes = {
  smart: SmartEdge,
};

export default function NodeGraphBuilder({
  availableBlocks,
  requiredBlocks,
  challenge,
  onComplete,
  onReset,
  onNextLevel,
  isLastLevel = false,
  isFullscreen = false,
  onToggleFullscreen,
}) {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [isValid, setIsValid] = useState(false);
  const [validationMessage, setValidationMessage] = useState('');
  const [isActionsExpanded, setIsActionsExpanded] = useState(true);
  const [isRequiredBlocksExpanded, setIsRequiredBlocksExpanded] = useState(true);
  const [isStatsExpanded, setIsStatsExpanded] = useState(true);
  const [currentStage, setCurrentStage] = useState('challenge'); // 'challenge', 'solution', 'result'
  const [connectionMessage, setConnectionMessage] = useState(null); // { type: 'success' | 'error', title: '', description: '' }
  const [selectedNodeForConnection, setSelectedNodeForConnection] = useState(null);
  const [suggestedNextNode, setSuggestedNextNode] = useState(null);
  const [showStartHint, setShowStartHint] = useState(true);
  const [demoState, setDemoState] = useState({ isPlaying: false, currentStep: -1 });
  const [demoComplete, setDemoComplete] = useState(false);
  const [debugMode, setDebugMode] = useState(false);
  const [showingOptimal, setShowingOptimal] = useState(false);
  const { fitView, zoomIn, zoomOut } = useReactFlow();

  // Check if architecture is ready to validate (all blocks and connections present)
  const isArchitectureReady = (() => {
    if (isValid) return false; // Already validated

    // Check if we have all required blocks
    const nodeBlockIds = nodes.map((node) => node.data.blockId);
    const hasAllRequired = requiredBlocks.every((required) => nodeBlockIds.includes(required));
    if (!hasAllRequired) return false;

    // Check if all nodes are connected
    if (nodes.length > 1 && edges.length === 0) return false;

    // Check if required blocks are connected in the correct sequence
    for (let i = 0; i < requiredBlocks.length - 1; i++) {
      const currentBlockId = requiredBlocks[i];
      const nextBlockId = requiredBlocks[i + 1];
      const currentNode = nodes.find((n) => n.data.blockId === currentBlockId);
      const nextNode = nodes.find((n) => n.data.blockId === nextBlockId);
      if (!currentNode || !nextNode) return false;

      const hasConnection = edges.some(
        (edge) =>
          (edge.source === currentNode.id && edge.target === nextNode.id) ||
          (edge.source === nextNode.id && edge.target === currentNode.id)
      );
      if (!hasConnection) return false;
    }

    return true;
  })();

  // Helper to show connection messages prominently
  const showConnectionMessage = useCallback((type, title, description) => {
    setConnectionMessage({ type, title, description });
    // Auto-dismiss after 20 seconds
    setTimeout(() => {
      setConnectionMessage(null);
    }, 20000);
  }, []);

  // Node dimensions for collision detection
  const MIN_SPACING = 20;

  // Check if two nodes overlap
  const nodesOverlap = useCallback((node1Pos, node2Pos) => {
    const buffer = MIN_SPACING;
    return !(
      node1Pos.x + NODE_WIDTH + buffer < node2Pos.x ||
      node1Pos.x > node2Pos.x + NODE_WIDTH + buffer ||
      node1Pos.y + NODE_HEIGHT + buffer < node2Pos.y ||
      node1Pos.y > node2Pos.y + NODE_HEIGHT + buffer
    );
  }, []);

  // Custom node change handler with collision detection
  const handleNodesChange = useCallback(
    (changes) => {
      const positionChanges = changes.filter(
        (change) => change.type === 'position' && change.dragging
      );

      if (positionChanges.length > 0) {
        // Check each position change for collisions
        const validatedChanges = changes.map((change) => {
          if (change.type === 'position' && change.position && change.dragging) {
            const movingNode = nodes.find((n) => n.id === change.id);
            if (!movingNode) return change;

            // Check if new position overlaps with any other node
            const hasCollision = nodes.some((otherNode) => {
              if (otherNode.id === change.id) return false;
              return nodesOverlap(change.position, otherNode.position);
            });

            // If collision detected, return the original position
            if (hasCollision) {
              return {
                ...change,
                position: movingNode.position,
              };
            }
          }
          return change;
        });

        onNodesChange(validatedChanges);
      } else {
        onNodesChange(changes);
      }
    },
    [nodes, onNodesChange, nodesOverlap]
  );

  // Reset stage and demo when challenge changes
  useEffect(() => {
    setCurrentStage('challenge');
    setDemoState({ isPlaying: false, currentStep: -1 });
    setDemoComplete(false);
    setShowingOptimal(false);
  }, [challenge]);

  // Track stage based on user progress
  useEffect(() => {
    if (isValid) {
      setCurrentStage('result');
    } else if (nodes.length > 0) {
      setCurrentStage('solution');
    } else {
      setCurrentStage('challenge');
    }
  }, [nodes.length, isValid]);

  // Fit view whenever nodes are added to keep everything visible with proper zoom
  useEffect(() => {
    if (nodes.length > 0) {
      setTimeout(() => {
        // Calculate appropriate zoom based on number of nodes
        let maxZoom = 0.9;
        if (nodes.length >= 2) maxZoom = 0.8;
        if (nodes.length >= 4) maxZoom = 0.7;
        if (nodes.length >= 6) maxZoom = 0.6;
        if (nodes.length >= 8) maxZoom = 0.5;

        fitView({
          padding: 0.4,
          duration: 600,
          includeHiddenNodes: false,
          maxZoom: maxZoom,
          minZoom: 0.2,
        });
      }, 150);
    }
  }, [nodes.length, fitView]);

  // "Watch It Work" demo animation - advance through tryItDemo steps
  const tryItDemo = challenge?.tryItDemo;

  useEffect(() => {
    if (!demoState.isPlaying || !tryItDemo) return;

    // If we've gone past all steps, show completion then stop
    if (demoState.currentStep >= tryItDemo.length) {
      setDemoComplete(true);
      setDemoState({ isPlaying: false, currentStep: -1 });
      // Clear demo highlight from nodes
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: { ...n.data, demoHighlight: false, demoText: null },
        }))
      );
      // Auto-dismiss completion message
      const t = setTimeout(() => setDemoComplete(false), 2500);
      return () => clearTimeout(t);
    }

    const step = tryItDemo[demoState.currentStep];

    // Highlight the matching node and set speech bubble text
    setNodes((nds) =>
      nds.map((n) => {
        const isTarget = n.data.blockId === step.node;
        return {
          ...n,
          data: {
            ...n.data,
            demoHighlight: isTarget,
            demoText: isTarget ? step.text : null,
          },
        };
      })
    );

    // Advance to next step after 2.5 seconds
    const timer = setTimeout(() => {
      setDemoState((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
    }, 2500);

    return () => clearTimeout(timer);
  }, [demoState.isPlaying, demoState.currentStep, tryItDemo, setNodes]);

  const startDemo = useCallback(() => {
    if (!tryItDemo || tryItDemo.length === 0) return;
    setDemoComplete(false);
    setDemoState({ isPlaying: true, currentStep: 0 });
  }, [tryItDemo]);

  const stopDemo = useCallback(() => {
    setDemoState({ isPlaying: false, currentStep: -1 });
    setDemoComplete(false);
    // Clear all demo highlights
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: { ...n.data, demoHighlight: false, demoText: null },
      }))
    );
  }, [setNodes]);

  // Define color schemes for different block types with building theme
  const getBlockColors = useCallback((blockId) => {
    const colorMap = {
      input: { color: '#3b82f6', colorDark: '#1e40af', icon: '\u{1F3DB}\uFE0F', building: 'City Hall' },
      llm: { color: '#8b5cf6', colorDark: '#6d28d9', icon: '\u2699\uFE0F', building: 'Data Center' },
      output: { color: '#06b6d4', colorDark: '#0e7490', icon: '\uD83D\uDCFA', building: 'TV Station' },
      memory: { color: '#f59e0b', colorDark: '#d97706', icon: '\uD83D\uDCDA', building: 'City Library' },
      tools: { color: '#10b981', colorDark: '#059669', icon: '\uD83C\uDFE2', building: 'Service Center' },
      router: { color: '#ef4444', colorDark: '#dc2626', icon: '\uD83D\uDEE3\uFE0F', building: 'Highway System' },
      validator: {
        color: '#ec4899',
        colorDark: '#db2777',
        icon: '\uD83D\uDD10',
        building: 'Checkpoint',
      },
      logger: { color: '#6366f1', colorDark: '#4f46e5', icon: '\uD83D\uDCF0', building: 'News Bureau' },
      cache: { color: '#14b8a6', colorDark: '#0d9488', icon: '\uD83D\uDCA8', building: 'Express Lane' },
      planner: { color: '#06b6d4', colorDark: '#0e7490', icon: '\uD83D\uDDFA\uFE0F', building: 'Urban Planning' },
      reasoning: { color: '#f97316', colorDark: '#ea580c', icon: '\u2696\uFE0F', building: 'Supreme Court' },
      safety: {
        color: '#ef4444',
        colorDark: '#dc2626',
        icon: '\uD83D\uDEA8',
        building: 'Emergency',
      },
    };
    return (
      colorMap[blockId] || {
        color: '#6b7280',
        colorDark: '#4b5563',
        icon: '\uD83C\uDFE2',
        building: 'Office',
      }
    );
  }, []);

  // Helper to derive a debug label from source/target blockIds
  const getDebugLabel = useCallback((sourceBlockId, targetBlockId) => {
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
  }, []);

  // Update all edges when debugMode toggles to inject/remove debug data
  useEffect(() => {
    setEdges((eds) =>
      eds.map((edge) => {
        const sourceNode = nodes.find((n) => n.id === edge.source);
        const targetNode = nodes.find((n) => n.id === edge.target);
        const sourceBlockId = sourceNode?.data?.blockId || '';
        const targetBlockId = targetNode?.data?.blockId || '';
        const sourceColor = sourceNode?.data?.color || '#8b5cf6';
        return {
          ...edge,
          data: {
            ...edge.data,
            debugMode,
            debugLabel: debugMode ? getDebugLabel(sourceBlockId, targetBlockId) : undefined,
            sourceBlockId,
            targetBlockId,
            sourceColor,
          },
        };
      })
    );
  }, [debugMode, nodes, setEdges, getDebugLabel]);

  // Get connection description and validate if connection is allowed
  // Delegates to the canonical connection rules in cityBuilderData.js
  const getConnectionInfo = useCallback(
    (sourceBlockId, targetBlockId) => getConnectionInfoFromData(sourceBlockId, targetBlockId),
    []
  );

  // Add a new node to the canvas
  // Helper function to find a non-overlapping position for a new node
  const findNonOverlappingPosition = useCallback(
    (existingNodes) => {
      const padding = MIN_SPACING + 30; // Extra spacing for initial placement
      const gridSpacing = NODE_WIDTH + padding;

      // Start positioning after the Agent Blocks panel (top-left)
      // Panel is approximately 250px wide and extends down ~600px
      const startX = 350;
      const startY = 50;
      const panelHeight = 600; // Approximate height of the Agent Blocks panel

      // Try positions in a grid pattern, starting after the left panel
      const maxCols = 3; // Use 3 columns to keep components more compact
      let row = 0;
      let col = 0;

      while (row < 10) {
        // Limit search to 10 rows
        let x;

        // For rows that would overlap with the panel, only use positions to the right
        // For rows below the panel, can start from the left
        if (startY + row * gridSpacing < panelHeight) {
          // Still in the panel area - keep components to the right
          x = startX + col * gridSpacing;
        } else {
          // Below the panel - can use the full width
          x = 100 + col * gridSpacing;
        }

        const y = startY + row * gridSpacing;
        const testPosition = { x, y };

        // Check if this position overlaps with any existing node using our collision function
        const overlaps = existingNodes.some((node) => {
          return nodesOverlap(testPosition, node.position);
        });

        if (!overlaps) {
          return { x, y };
        }

        // Move to next grid position
        col++;
        if (col >= maxCols) {
          col = 0;
          row++;
        }
      }

      // Fallback: if no position found, place it far to the right
      return { x: startX + maxCols * gridSpacing, y: startY };
    },
    [nodesOverlap]
  );

  const addNode = useCallback(
    (blockId) => {
      const block = availableBlocks.find((b) => b.id === blockId);
      if (!block) return;

      // Hide the start hint when first block is added
      setShowStartHint(false);

      const colors = getBlockColors(blockId);
      const position = findNonOverlappingPosition(nodes);

      const newNode = {
        id: `${blockId}-${Date.now()}`,
        type: 'agentNode',
        position,
        data: {
          label: block.name,
          description: block.description || '',
          blockId: blockId,
          isRequired: requiredBlocks.includes(blockId),
          ...colors,
        },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [availableBlocks, setNodes, getBlockColors, nodes, findNonOverlappingPosition, requiredBlocks]
  );

  // Validate the current architecture
  const validateArchitecture = useCallback(() => {
    // Check if we have all required blocks
    const nodeBlockIds = nodes.map((node) => node.data.blockId);
    const hasAllRequired = requiredBlocks.every((required) => nodeBlockIds.includes(required));

    if (!hasAllRequired) {
      const missing = requiredBlocks.filter((req) => !nodeBlockIds.includes(req));
      setIsValid(false);
      setValidationMessage(
        `Missing required blocks: ${missing.map((id) => availableBlocks.find((b) => b.id === id)?.name || id).join(', ')}`
      );
      return;
    }

    // Check if all nodes are connected (basic check)
    if (nodes.length > 1 && edges.length === 0) {
      setIsValid(false);
      setValidationMessage('Connect your blocks to create a data flow!');
      return;
    }

    // Check if required blocks are connected in the correct sequence
    // For each consecutive pair in requiredBlocks, verify there's a connection
    for (let i = 0; i < requiredBlocks.length - 1; i++) {
      const currentBlockId = requiredBlocks[i];
      const nextBlockId = requiredBlocks[i + 1];

      // Find the nodes for these blocks
      const currentNode = nodes.find((n) => n.data.blockId === currentBlockId);
      const nextNode = nodes.find((n) => n.data.blockId === nextBlockId);

      if (!currentNode || !nextNode) continue;

      // Check if there's an edge connecting them
      const hasConnection = edges.some(
        (edge) =>
          (edge.source === currentNode.id && edge.target === nextNode.id) ||
          (edge.source === nextNode.id && edge.target === currentNode.id)
      );

      if (!hasConnection) {
        const currentBlockName =
          availableBlocks.find((b) => b.id === currentBlockId)?.name || currentBlockId;
        const nextBlockName =
          availableBlocks.find((b) => b.id === nextBlockId)?.name || nextBlockId;

        setIsValid(false);
        setValidationMessage(
          `Missing connection: ${currentBlockName} \u2192 ${nextBlockName}. Follow the solution sequence!`
        );
        return;
      }
    }

    // Success!
    setIsValid(true);
    setValidationMessage('Perfect! Your agent architecture is valid!');

    // Trigger completion after a short delay to show the success message
    setTimeout(() => {
      if (onComplete) {
        onComplete(true);
      }
    }, 1500);
  }, [nodes, edges, requiredBlocks, availableBlocks, onComplete]);

  // Clear the canvas
  const clearCanvas = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setIsValid(false);
    setValidationMessage('');
    setCurrentStage('challenge');
    if (onReset) {
      onReset();
    }
  }, [setNodes, setEdges, onReset]);

  // Show the optimal solution with staggered animation
  const showOptimalSolution = useCallback(() => {
    if (!challenge || !challenge.requiredBlocks) return;

    setShowingOptimal(true);
    // Clear existing canvas
    setNodes([]);
    setEdges([]);
    setIsValid(false);
    setValidationMessage('');
    setCurrentStage('challenge');
    setShowStartHint(false);

    // Use ALL requiredBlocks including duplicates (e.g. challenge 5 has 'safety' twice)
    const blocks = challenge.requiredBlocks;

    // Place nodes with staggered timing
    blocks.forEach((blockId, index) => {
      setTimeout(() => {
        const block = availableBlocks.find((b) => b.id === blockId);
        if (!block) return;
        const colors = getBlockColors(blockId);

        const newNode = {
          id: `optimal-${blockId}-${index}`,
          type: 'agentNode',
          position: {
            x: 350 + index * 280,
            y: 200 + (index % 2 === 0 ? 0 : 40),
          },
          data: {
            label: block.name,
            description: block.description || '',
            blockId: blockId,
            isRequired: true,
            ...colors,
          },
        };

        setNodes((prev) => [...prev, newNode]);
      }, index * 400);
    });

    // After all nodes placed, create edges connecting them in sequence
    const edgeDelay = blocks.length * 400 + 300;
    for (let i = 0; i < blocks.length - 1; i++) {
      setTimeout(() => {
        setEdges((prev) => [
          ...prev,
          {
            id: `optimal-edge-${i}`,
            source: `optimal-${blocks[i]}-${i}`,
            target: `optimal-${blocks[i + 1]}-${i + 1}`,
            type: 'smart',
            data: { allNodes: [], allEdges: [] },
          },
        ]);

        // After last edge, mark complete
        if (i === blocks.length - 2) {
          setTimeout(() => {
            setShowingOptimal(false);
            setCurrentStage('solution');
            // Fit view to show everything nicely
            fitView({
              padding: 0.4,
              duration: 600,
              maxZoom: 0.8,
              minZoom: 0.2,
            });
          }, 500);
        }
      }, edgeDelay + i * 300);
    }

    // Handle edge case: single block (no edges to create)
    if (blocks.length <= 1) {
      setTimeout(() => {
        setShowingOptimal(false);
        setCurrentStage('solution');
      }, blocks.length * 400 + 500);
    }
  }, [challenge, availableBlocks, getBlockColors, setNodes, setEdges, fitView]);

  // Delete selected nodes
  const deleteSelected = useCallback(() => {
    setNodes((nds) => nds.filter((node) => !node.selected));
    setEdges((eds) => eds.filter((edge) => !edge.selected));
  }, [setNodes, setEdges]);

  // Connect two selected nodes
  const connectSelectedNodes = useCallback(() => {
    const selectedNodes = nodes.filter((node) => node.selected);

    if (selectedNodes.length !== 2) {
      showConnectionMessage(
        'error',
        'Selection Required',
        '\u26A0\uFE0F Please select exactly 2 components to connect!'
      );
      return;
    }

    const [sourceNode, targetNode] = selectedNodes;
    const sourceBlockId = sourceNode.data.blockId;
    const targetBlockId = targetNode.data.blockId;

    // Prevent self-connections (shouldn't happen but just in case)
    if (sourceNode.id === targetNode.id) {
      showConnectionMessage(
        'error',
        'Invalid Connection',
        '\u274C Cannot connect a component to itself!'
      );
      return;
    }

    // Prevent input from connecting directly to output
    if (sourceBlockId === 'input' && targetBlockId === 'output') {
      showConnectionMessage(
        'error',
        'Invalid Connection',
        '\u274C City Hall cannot broadcast directly to TV Station! You need processing (like a Data Center) in between.'
      );
      return;
    }

    const info = getConnectionInfo(sourceBlockId, targetBlockId);

    if (!info.valid) {
      showConnectionMessage('error', 'Invalid Connection', info.message);
      return;
    }

    // Create the new edge with flowing particle animation (no arrows needed!)
    const sourceColor = sourceNode.data?.color || '#8b5cf6';
    const newEdge = {
      id: `e${sourceNode.id}-${targetNode.id}`,
      source: sourceNode.id,
      target: targetNode.id,
      type: 'smart',
      zIndex: 0,
      data: {
        allNodes: nodes,
        allEdges: edges,
        debugMode,
        debugLabel: debugMode ? getDebugLabel(sourceBlockId, targetBlockId) : undefined,
        sourceBlockId,
        targetBlockId,
        sourceColor,
      },
    };

    setEdges((eds) => addEdge(newEdge, eds));

    // Show success message with connection info
    showConnectionMessage(
      'success',
      `Connected ${sourceNode.data.label} \u2192 ${targetNode.data.label}`,
      info.message
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, setEdges, getConnectionInfo, showConnectionMessage, debugMode, getDebugLabel]);

  // Mini map node colors
  const nodeColor = useCallback((node) => {
    return node.data.color || '#6b7280';
  }, []);

  // Watch for node selection and suggest next connection
  useEffect(() => {
    const selectedNodes = nodes.filter((n) => n.selected);

    if (selectedNodes.length === 1) {
      const selectedNode = selectedNodes[0];
      const selectedBlockId = selectedNode.data.blockId;

      // Find the index of this block in the required sequence
      const currentIndex = requiredBlocks.indexOf(selectedBlockId);

      if (currentIndex !== -1 && currentIndex < requiredBlocks.length - 1) {
        // Get the next required block
        const nextRequiredBlockId = requiredBlocks[currentIndex + 1];

        // Check if that block exists on the canvas
        const nextNode = nodes.find((n) => n.data.blockId === nextRequiredBlockId);

        if (nextNode) {
          // Check if they're already connected
          const alreadyConnected = edges.some(
            (edge) =>
              (edge.source === selectedNode.id && edge.target === nextNode.id) ||
              (edge.source === nextNode.id && edge.target === selectedNode.id)
          );

          if (!alreadyConnected) {
            // Clear any existing connection message to show suggestion
            setConnectionMessage(null);
            setSelectedNodeForConnection(selectedNode);
            setSuggestedNextNode(nextNode);
            return;
          }
        }
      }
    }

    // Clear suggestions if conditions aren't met
    setSelectedNodeForConnection(null);
    setSuggestedNextNode(null);
  }, [nodes, edges, requiredBlocks]);

  // Connect selected node to suggested next node
  const connectToSuggested = useCallback(() => {
    if (!selectedNodeForConnection || !suggestedNextNode) return;

    const sourceBlockId = selectedNodeForConnection.data.blockId;
    const targetBlockId = suggestedNextNode.data.blockId;

    const info = getConnectionInfo(sourceBlockId, targetBlockId);

    if (!info.valid) {
      showConnectionMessage('error', 'Invalid Connection', info.message);
      return;
    }

    // Create the connection with flowing particle animation (no arrows needed!)
    const sourceColor = selectedNodeForConnection.data?.color || '#8b5cf6';
    const newEdge = {
      id: `e${selectedNodeForConnection.id}-${suggestedNextNode.id}`,
      source: selectedNodeForConnection.id,
      target: suggestedNextNode.id,
      type: 'smart',
      zIndex: 0,
      data: {
        allNodes: nodes,
        allEdges: edges,
        debugMode,
        debugLabel: debugMode ? getDebugLabel(sourceBlockId, targetBlockId) : undefined,
        sourceBlockId,
        targetBlockId,
        sourceColor,
      },
    };

    setEdges((eds) => addEdge(newEdge, eds));

    showConnectionMessage(
      'success',
      `Connected ${selectedNodeForConnection.data.label} \u2192 ${suggestedNextNode.data.label}`,
      info.message
    );

    // Clear selection and suggestions
    setSelectedNodeForConnection(null);
    setSuggestedNextNode(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedNodeForConnection,
    suggestedNextNode,
    setEdges,
    getConnectionInfo,
    showConnectionMessage,
    debugMode,
    getDebugLabel,
  ]);

  return (
    <div className="w-full h-full overflow-hidden" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Graph Builder - Takes full space */}
      <div
        className="relative w-full"
        style={{ background: isLightMode ? 'linear-gradient(135deg, #FAF7F2 0%, #F3EDE4 50%, #F8F4EE 100%)' : 'hsl(var(--background))' }}
        style={{ flex: '1 1 auto', minHeight: 0 }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.5, duration: 800, maxZoom: 0.9, minZoom: 0.5 }}
          defaultViewport={{ x: 0, y: 0, zoom: 0.6 }}
          minZoom={0.5}
          maxZoom={1.2}
          className="react-flow-dark"
          defaultEdgeOptions={{
            type: 'smart',
            zIndex: 0,
          }}
          snapToGrid={false}
          snapGrid={[15, 15]}
          deleteKeyCode="Delete"
          selectionKeyCode="Shift"
          multiSelectionKeyCode="Control"
          panOnDrag={true}
          zoomOnScroll={true}
          zoomOnPinch={true}
          zoomOnDoubleClick={false}
          nodesDraggable={true}
          nodesConnectable={false}
          elementsSelectable={true}
        >
          <Background color={isLightMode ? '#C4B5A0' : 'currentColor'} gap={20} size={0.8} className={isLightMode ? 'opacity-[0.3]' : 'opacity-[0.08] text-muted-foreground'} />
          <MiniMap
            nodeColor={nodeColor}
            className="glass-card !border-0"
            maskColor="rgba(15, 23, 42, 0.7)"
            style={{ width: 140, height: 90 }}
          />

          {/* Connection Message / Suggestion Popup - Top Center */}
          <ConnectionMessagePanel
            connectionMessage={connectionMessage}
            suggestedNextNode={suggestedNextNode}
            selectedNodeForConnection={selectedNodeForConnection}
            connectToSuggested={connectToSuggested}
            clearSuggestion={() => {
              setSelectedNodeForConnection(null);
              setSuggestedNextNode(null);
            }}
          />

          {/* Agent Blocks Panel - Top Left */}
          <AgentBlocksPanel
            availableBlocks={availableBlocks}
            requiredBlocks={requiredBlocks}
            nodes={nodes}
            getBlockColors={getBlockColors}
            addNode={addNode}
            showStartHint={showStartHint}
            isActionsExpanded={isActionsExpanded}
            setIsActionsExpanded={setIsActionsExpanded}
            connectSelectedNodes={connectSelectedNodes}
            deleteSelected={deleteSelected}
            clearCanvas={clearCanvas}
            showOptimalSolution={showOptimalSolution}
            showingOptimal={showingOptimal}
            currentStage={currentStage}
            isValid={isValid}
            challenge={challenge}
            edges={edges}
          />

          {/* Validation Panel - Top Right */}
          <ValidationPanel
            nodes={nodes}
            edges={edges}
            availableBlocks={availableBlocks}
            requiredBlocks={requiredBlocks}
            isValid={isValid}
            validationMessage={validationMessage}
            isLastLevel={isLastLevel}
            isArchitectureReady={isArchitectureReady}
            isRequiredBlocksExpanded={isRequiredBlocksExpanded}
            setIsRequiredBlocksExpanded={setIsRequiredBlocksExpanded}
            isStatsExpanded={isStatsExpanded}
            setIsStatsExpanded={setIsStatsExpanded}
            validateArchitecture={validateArchitecture}
            onNextLevel={onNextLevel}
            zoomIn={zoomIn}
            zoomOut={zoomOut}
            fitView={fitView}
            challenge={challenge}
          />

          {/* Instructions Panel / Demo Progress - Bottom Center */}
          <InstructionsPanel
            demoState={demoState}
            tryItDemo={tryItDemo}
            challenge={challenge}
            currentStage={currentStage}
            isValid={isValid}
            edges={edges}
            debugMode={debugMode}
            setDebugMode={setDebugMode}
            demoComplete={demoComplete}
            startDemo={startDemo}
            stopDemo={stopDemo}
          />
        </ReactFlow>
        </div>
      </div>
    </div>
  );
}
