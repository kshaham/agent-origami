import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import { agentComponents } from '@/data/agentComponents';

export default function DataFlowReactor() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const reactorGroupRef = useRef(null);
  const componentRingsRef = useRef({});
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const autoRotateRef = useRef(false);
  const _particlesRef = useRef([]);
  const particleSystemRef = useRef(null);
  const particleSpeedRef = useRef(0.5);
  const reactorActiveRef = useRef(true);
  const scenarioRef = useRef('normal');
  const componentStatusRef = useRef({});
  const completedComponentsRef = useRef(0);

  const [_selectedComponent, setSelectedComponent] = useState(null);
  const [hoveredComponent, setHoveredComponent] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [autoRotate, _setAutoRotate] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reactorActive, setReactorActive] = useState(true);
  const [particleSpeed, setParticleSpeed] = useState(0.5);
  const [scenario, setScenario] = useState('normal');
  const [componentStatus, setComponentStatus] = useState({});
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [_guideMessage, setGuideMessage] = useState(
    'Click "Traffic Spike" to start your first challenge!'
  );
  const [completedComponents, setCompletedComponents] = useState(0);
  const [completedScenarios, setCompletedScenarios] = useState({});

  // Component colors
  const componentColors = [
    0xff6b6b, // Red
    0x4ecdc4, // Teal
    0xffe66d, // Yellow
    0x95e1d3, // Mint
    0xf38181, // Pink
    0xaa96da, // Purple
    0x6c5ce7, // Blue
    0xfd79a8, // Hot Pink
    0xfdcb6e, // Orange
  ];

  // AI Agent Production Scenario Challenges
  const scenarioChallenges = {
    hallucination: {
      title: '🤯 Agent Hallucination Crisis!',
      intro:
        '⚠️ ALERT: AI agent generating false information! 67% accuracy drop detected. Users receiving fabricated data!',
      fixes: [
        {
          action: 'Enable Fact Verification',
          message: '🔍 Agent is making up facts!',
          explanation: 'Add fact-checking layer to verify agent outputs against trusted sources.',
          icon: '✓',
        },
        {
          action: 'Implement RAG System',
          message: '📚 Ground agent in real data!',
          explanation: 'Retrieval Augmented Generation uses your actual knowledge base.',
          icon: '🎯',
        },
        {
          action: 'Add Citation Requirements',
          message: '📖 Force agent to cite sources!',
          explanation: 'Require agent to provide sources for all factual claims.',
          icon: '📝',
        },
        {
          action: 'Enable Confidence Scoring',
          message: '📊 Show uncertainty levels!',
          explanation: 'Display confidence scores to warn users about uncertain outputs.',
          icon: '⚖️',
        },
        {
          action: 'Deploy Output Validation',
          message: '🛡️ Validate all responses!',
          explanation: 'Automated validators catch obviously false information.',
          icon: '🔬',
        },
        {
          action: 'Lower Temperature',
          message: '🌡️ Reduce randomness!',
          explanation: 'Lower temperature setting reduces creative but false outputs.',
          icon: '❄️',
        },
        {
          action: 'Add Human Review',
          message: '👁️ Require human oversight!',
          explanation: 'Critical responses must be reviewed by humans before sending.',
          icon: '✋',
        },
        {
          action: 'Implement Guardrails',
          message: '🚧 Set strict boundaries!',
          explanation: 'Guardrails prevent agent from making unsupported claims.',
          icon: '⛔',
        },
        {
          action: 'Enable Feedback Loop',
          message: '🔄 Learn from errors!',
          explanation: 'User feedback improves agent accuracy over time.',
          icon: '✅',
        },
      ],
    },
    'tool-calling': {
      title: '🔧 Tool Calling Failures!',
      intro:
        '🚨 CRITICAL: Agent calling wrong APIs! 83% of tool calls failing. Users getting incorrect results!',
      fixes: [
        {
          action: 'Add Tool Validation',
          message: '❌ Agent calling non-existent APIs!',
          explanation: 'Validate tool names before execution to prevent errors.',
          icon: '🛡️',
        },
        {
          action: 'Implement Parameter Schemas',
          message: '📋 Wrong parameters being passed!',
          explanation: 'Define strict schemas for all tool parameters.',
          icon: '📝',
        },
        {
          action: 'Add Type Checking',
          message: '🔢 Type mismatches detected!',
          explanation: 'Validate parameter types before calling tools.',
          icon: '✓',
        },
        {
          action: 'Enable Tool Retries',
          message: '🔁 Retry failed tool calls!',
          explanation: 'Implement exponential backoff for transient failures.',
          icon: '⏱️',
        },
        {
          action: 'Add Fallback Tools',
          message: '🔄 Provide backup options!',
          explanation: 'Define fallback tools when primary tool fails.',
          icon: '🆘',
        },
        {
          action: 'Implement Tool Logging',
          message: '📊 Track all tool usage!',
          explanation: 'Log all tool calls for debugging and monitoring.',
          icon: '📈',
        },
        {
          action: 'Add Tool Descriptions',
          message: '📖 Clarify tool purposes!',
          explanation: 'Better descriptions help agent choose correct tools.',
          icon: '💡',
        },
        {
          action: 'Enable Error Handling',
          message: '🚧 Catch tool errors gracefully!',
          explanation: 'Handle tool failures without crashing the agent.',
          icon: '🛡️',
        },
        {
          action: 'Add Tool Testing',
          message: '🧪 Test tools before deployment!',
          explanation: 'Automated tests ensure tools work correctly.',
          icon: '✅',
        },
      ],
    },
    'prompt-injection': {
      title: '🔓 Prompt Injection Attack!',
      intro:
        '⚠️ ALERT: Attackers bypassing agent instructions! 92% injection success rate. Agent executing malicious commands!',
      fixes: [
        {
          action: 'Add Instructions Protection',
          message: '🛡️ Attackers overriding instructions!',
          explanation: 'Protect agent instructions from being modified by user inputs.',
          icon: '🔒',
        },
        {
          action: 'Implement Input Sanitization',
          message: '🧼 Clean malicious inputs!',
          explanation: 'Sanitize user inputs to remove injection attempts.',
          icon: '✨',
        },
        {
          action: 'Deploy Content Filtering',
          message: '🚨 Filter dangerous patterns!',
          explanation: 'Detect and block known injection patterns.',
          icon: '🔍',
        },
        {
          action: 'Add Instruction Hierarchy',
          message: '📊 Prioritize system instructions!',
          explanation: 'System instructions always override user inputs.',
          icon: '⬆️',
        },
        {
          action: 'Enable Attack Detection',
          message: '🎯 Identify injection attempts!',
          explanation: 'ML models detect prompt injection patterns.',
          icon: '🔎',
        },
        {
          action: 'Implement Output Filtering',
          message: '🛡️ Block malicious outputs!',
          explanation: 'Filter agent outputs for leaked sensitive data.',
          icon: '🚧',
        },
        {
          action: 'Add Rate Limiting',
          message: '⏱️ Slow down attackers!',
          explanation: 'Rate limit suspicious users to prevent attacks.',
          icon: '🐌',
        },
        {
          action: 'Deploy Security Monitoring',
          message: '📈 Track attack patterns!',
          explanation: 'Monitor and alert on injection attempts.',
          icon: '📊',
        },
        {
          action: 'Enable Audit Logging',
          message: '📋 Log all suspicious activity!',
          explanation: 'Detailed logs help investigate and prevent attacks.',
          icon: '✅',
        },
      ],
    },
    'context-overflow': {
      title: '💥 Context Window Overflow!',
      intro:
        '🚨 CRITICAL: Agent exceeding 128K token limit! Conversations crashing. Context being truncated!',
      fixes: [
        {
          action: 'Implement Context Summarization',
          message: '📝 Context too long!',
          explanation: 'Summarize old conversation history to save tokens.',
          icon: '📋',
        },
        {
          action: 'Add Token Counting',
          message: '🔢 Track token usage!',
          explanation: 'Count tokens before sending to prevent overflow.',
          icon: '📊',
        },
        {
          action: 'Enable Context Pruning',
          message: '✂️ Remove old messages!',
          explanation: 'Automatically remove oldest messages when limit approached.',
          icon: '🗑️',
        },
        {
          action: 'Implement Sliding Window',
          message: '🪟 Keep recent context only!',
          explanation: 'Maintain fixed-size window of most recent messages.',
          icon: '📏',
        },
        {
          action: 'Add Context Compression',
          message: '🗜️ Compress conversation history!',
          explanation: 'Use compression techniques to reduce token usage.',
          icon: '💾',
        },
        {
          action: 'Deploy Context Caching',
          message: '⚡ Cache repeated context!',
          explanation: 'Cache system prompts and common context to save tokens.',
          icon: '🎯',
        },
        {
          action: 'Implement Smart Truncation',
          message: '🎯 Keep important context!',
          explanation: 'Intelligently truncate less important messages.',
          icon: '🧠',
        },
        {
          action: 'Add Context Monitoring',
          message: '📈 Monitor token usage!',
          explanation: 'Alert when approaching context window limits.',
          icon: '⚠️',
        },
        {
          action: 'Enable Context Overflow Handling',
          message: '🛡️ Graceful overflow handling!',
          explanation: 'Handle context overflow without crashing agent.',
          icon: '✅',
        },
      ],
    },
    'memory-loss': {
      title: '🧠 Agent Memory Loss!',
      intro:
        '⚠️ CRITICAL: Agent forgetting conversation context! 78% of follow-up questions failing. Users frustrated!',
      fixes: [
        {
          action: 'Implement Persistent Storage',
          message: '💾 Agent losing conversation!',
          explanation: 'Store conversation history in persistent database.',
          icon: '🗄️',
        },
        {
          action: 'Add Memory Indexing',
          message: "🔍 Can't find past context!",
          explanation: 'Index conversation history for fast retrieval.',
          icon: '📇',
        },
        {
          action: 'Enable Context Retrieval',
          message: '🎯 Recall relevant memories!',
          explanation: 'Retrieve relevant past context for current query.',
          icon: '🧠',
        },
        {
          action: 'Implement Session Management',
          message: '🔗 Track conversation sessions!',
          explanation: 'Maintain conversation continuity across sessions.',
          icon: '📋',
        },
        {
          action: 'Add Memory Summarization',
          message: '📝 Compress long histories!',
          explanation: 'Summarize old context to maintain key information.',
          icon: '📄',
        },
        {
          action: 'Deploy Vector Database',
          message: '🎯 Semantic memory search!',
          explanation: 'Use vector DB for semantic conversation search.',
          icon: '🔬',
        },
        {
          action: 'Implement Memory Priorities',
          message: '⭐ Prioritize important context!',
          explanation: 'Keep critical information, prune less important details.',
          icon: '📊',
        },
        {
          action: 'Add Memory Validation',
          message: '✓ Verify memory accuracy!',
          explanation: 'Validate stored memories against conversation log.',
          icon: '🛡️',
        },
        {
          action: 'Enable Memory Recovery',
          message: '🔄 Restore lost context!',
          explanation: 'Recover conversation context from backup storage.',
          icon: '✅',
        },
      ],
    },
    'token-costs': {
      title: '💸 Token Cost Explosion!',
      intro:
        '🚨 EMERGENCY: Agent burning $10K/day in tokens! Using GPT-4 for simple tasks. Optimize immediately!',
      fixes: [
        {
          action: 'Implement Model Routing',
          message: '💰 Using expensive models unnecessarily!',
          explanation: 'Route simple queries to cheaper models like GPT-3.5.',
          icon: '🔀',
        },
        {
          action: 'Add Response Caching',
          message: '💾 Repeated queries wasting money!',
          explanation: 'Cache common agent responses to save API costs.',
          icon: '♻️',
        },
        {
          action: 'Enable Token Budgets',
          message: '📏 Set max tokens per query!',
          explanation: 'Limit max_tokens to prevent expensive long responses.',
          icon: '✂️',
        },
        {
          action: 'Optimize Instructions',
          message: '📝 Instructions too long!',
          explanation: 'Shorten agent instructions to reduce token usage.',
          icon: '✨',
        },
        {
          action: 'Deploy Cost Monitoring',
          message: '📊 Track spending in real-time!',
          explanation: 'Monitor costs per query and user to catch issues.',
          icon: '💰',
        },
        {
          action: 'Add Smart Truncation',
          message: '✂️ Truncate excess context!',
          explanation: 'Intelligently truncate conversation history.',
          icon: '🎯',
        },
        {
          action: 'Implement Rate Limiting',
          message: '⏱️ Prevent cost abuse!',
          explanation: 'Rate limit users to prevent runaway costs.',
          icon: '🚦',
        },
        {
          action: 'Deploy Budget Alerts',
          message: '🔔 Alert before overspending!',
          explanation: 'Automated alerts when approaching budget limits.',
          icon: '⚠️',
        },
        {
          action: 'Enable Usage Analytics',
          message: '📈 Identify cost patterns!',
          explanation: 'Analytics help optimize which queries use which models.',
          icon: '✅',
        },
      ],
    },
    'agent-confusion': {
      title: '😵 Agent Confusion Crisis!',
      intro:
        '⚠️ CRITICAL: Agent misunderstanding 64% of requests! Taking wrong actions. Users getting incorrect help!',
      fixes: [
        {
          action: 'Improve Intent Classification',
          message: '🎯 Agent misreading user intent!',
          explanation: 'Better intent detection ensures correct action paths.',
          icon: '🧠',
        },
        {
          action: 'Add Clarification Prompts',
          message: '❓ Ask users to clarify!',
          explanation: 'When uncertain, ask users for clarification.',
          icon: '💬',
        },
        {
          action: 'Implement Confidence Thresholds',
          message: '📊 Set confidence minimums!',
          explanation: 'Only act when confidence is above threshold.',
          icon: '⚖️',
        },
        {
          action: 'Add Example Few-Shots',
          message: '📚 Provide better examples!',
          explanation: 'Few-shot examples improve agent understanding.',
          icon: '💡',
        },
        {
          action: 'Deploy User Confirmation',
          message: '✅ Confirm before acting!',
          explanation: 'Ask users to confirm critical actions.',
          icon: '🤝',
        },
        {
          action: 'Improve Agent Instructions',
          message: '📝 Clarify agent instructions!',
          explanation: 'Better instructions reduce ambiguity and confusion.',
          icon: '📋',
        },
        {
          action: 'Add Constraint Validation',
          message: '🛡️ Validate action constraints!',
          explanation: 'Prevent agent from taking invalid actions.',
          icon: '🚧',
        },
        {
          action: 'Implement Rollback',
          message: '↩️ Undo wrong actions!',
          explanation: 'Allow users to rollback incorrect agent actions.',
          icon: '🔄',
        },
        {
          action: 'Enable Feedback Learning',
          message: '📈 Learn from mistakes!',
          explanation: 'Use user feedback to improve future understanding.',
          icon: '✅',
        },
      ],
    },
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a);
    scene.fog = new THREE.FogExp2(0x0a0a1a, 0.02);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 15, 25);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Enhanced Lighting for award-winning visuals
    const ambientLight = new THREE.AmbientLight(0x1a1a2e, 0.4);
    scene.add(ambientLight);

    // Core spotlight from above
    const coreLight = new THREE.SpotLight(0x00ffff, 3, 50, Math.PI / 4, 0.5);
    coreLight.position.set(0, 20, 0);
    coreLight.target.position.set(0, 0, 0);
    scene.add(coreLight);
    scene.add(coreLight.target);

    // Rotating colored lights
    const pointLight1 = new THREE.PointLight(0x00ffff, 2.5, 50);
    pointLight1.position.set(0, 8, 0);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xff00ff, 2, 40);
    pointLight2.position.set(10, 3, 10);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x00ff88, 2, 40);
    pointLight3.position.set(-10, 3, -10);
    scene.add(pointLight3);

    const pointLight4 = new THREE.PointLight(0xff6600, 1.8, 35);
    pointLight4.position.set(10, 3, -10);
    scene.add(pointLight4);

    const pointLight5 = new THREE.PointLight(0x6600ff, 1.8, 35);
    pointLight5.position.set(-10, 3, 10);
    scene.add(pointLight5);

    // Reactor group
    const reactorGroup = new THREE.Group();
    reactorGroupRef.current = reactorGroup;
    scene.add(reactorGroup);

    // Create multi-layered core reactor for award-winning visuals
    // Inner core - bright energy center
    const innerCoreGeometry = new THREE.SphereGeometry(0.8, 32, 32);
    const innerCoreMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x00ffff,
      emissiveIntensity: 2,
      metalness: 1,
      roughness: 0,
    });
    const innerCore = new THREE.Mesh(innerCoreGeometry, innerCoreMaterial);
    reactorGroup.add(innerCore);

    // Middle core - energy layer
    const coreGeometry = new THREE.SphereGeometry(1.3, 32, 32);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x00ffff,
      emissive: 0x00ffff,
      emissiveIntensity: 1.5,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0.8,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    reactorGroup.add(core);

    // Outer glow layers
    const glow1Geometry = new THREE.SphereGeometry(1.8, 32, 32);
    const glow1Material = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.4,
    });
    const glow1 = new THREE.Mesh(glow1Geometry, glow1Material);
    reactorGroup.add(glow1);

    const glow2Geometry = new THREE.SphereGeometry(2.3, 32, 32);
    const glow2Material = new THREE.MeshBasicMaterial({
      color: 0x00ccff,
      transparent: true,
      opacity: 0.2,
    });
    const glow2 = new THREE.Mesh(glow2Geometry, glow2Material);
    reactorGroup.add(glow2);

    // Energy rings around core
    const ringGeometry = new THREE.TorusGeometry(2, 0.1, 16, 100);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0x00ffff,
      emissive: 0x00ffff,
      emissiveIntensity: 1,
      metalness: 1,
      roughness: 0,
    });
    const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
    ring1.rotation.x = Math.PI / 2;
    reactorGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeometry, ringMaterial.clone());
    ring2.rotation.y = Math.PI / 2;
    reactorGroup.add(ring2);

    const ring3 = new THREE.Mesh(ringGeometry, ringMaterial.clone());
    ring3.rotation.x = Math.PI / 4;
    ring3.rotation.y = Math.PI / 4;
    reactorGroup.add(ring3);

    // Create component rings
    const rings = {};
    const ringRadius = [4, 7, 10]; // Three concentric rings
    const componentsPerRing = [3, 3, 3]; // Distribute 9 components

    agentComponents.forEach((component, index) => {
      const ringIndex = Math.floor(index / 3);
      const positionInRing = index % 3;
      const radius = ringRadius[ringIndex];
      const angleStep = (Math.PI * 2) / componentsPerRing[ringIndex];
      const angle = positionInRing * angleStep;

      // Create unique geometry for each component
      let geometry;
      switch (index % 6) {
        case 0:
          geometry = new THREE.TorusGeometry(0.8, 0.3, 16, 32);
          break;
        case 1:
          geometry = new THREE.OctahedronGeometry(0.9);
          break;
        case 2:
          geometry = new THREE.TetrahedronGeometry(1);
          break;
        case 3:
          geometry = new THREE.IcosahedronGeometry(0.9);
          break;
        case 4:
          geometry = new THREE.DodecahedronGeometry(0.8);
          break;
        case 5:
          geometry = new THREE.TorusKnotGeometry(0.6, 0.2, 64, 16);
          break;
        default:
          geometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
      }

      const material = new THREE.MeshStandardMaterial({
        color: componentColors[index],
        emissive: componentColors[index],
        emissiveIntensity: 0.5,
        metalness: 0.9,
        roughness: 0.15,
        transparent: true,
        opacity: 0.95,
        envMapIntensity: 1.5,
      });

      const mesh = new THREE.Mesh(geometry, material);
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      mesh.position.set(x, 0, z);
      mesh.userData = {
        id: component.id,
        component: component,
        angle: angle,
        radius: radius,
        ringIndex: ringIndex,
      };

      reactorGroup.add(mesh);
      rings[component.id] = mesh;
    });

    componentRingsRef.current = rings;

    // Enhanced particle system for award-winning visuals
    const particleCount = 1000; // Increased particle count
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const particleLife = new Float32Array(particleCount);
    const particleSizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = 0;
      particlePositions[i * 3 + 1] = 0;
      particlePositions[i * 3 + 2] = 0;

      particleColors[i * 3] = Math.random();
      particleColors[i * 3 + 1] = Math.random();
      particleColors[i * 3 + 2] = Math.random();

      particleLife[i] = Math.random();
      particleSizes[i] = Math.random() * 0.3 + 0.2; // Varied particle sizes
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.25, // Larger base size
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    reactorGroup.add(particleSystem);
    particleSystemRef.current = {
      geometry: particleGeometry,
      life: particleLife,
      sizes: particleSizes,
    };

    // Animation loop
    let animationFrameId;
    let time = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      time += 0.016 * particleSpeedRef.current;

      // Auto-rotation
      if (autoRotateRef.current && reactorGroup) {
        reactorGroup.rotation.y += 0.003;
      }

      // Animate multi-layered core with different pulses
      const pulse = Math.sin(time * 2) * 0.1 + 1;
      const pulse2 = Math.sin(time * 2.5) * 0.08 + 1;
      const pulse3 = Math.sin(time * 3) * 0.06 + 1;

      innerCore.scale.set(pulse, pulse, pulse);
      core.scale.set(pulse2, pulse2, pulse2);
      glow1.scale.set(pulse3 * 1.05, pulse3 * 1.05, pulse3 * 1.05);
      glow2.scale.set(pulse * 1.1, pulse * 1.1, pulse * 1.1);

      // Rotate energy rings
      ring1.rotation.z += 0.01;
      ring2.rotation.z += 0.015;
      ring3.rotation.z += 0.008;

      // Rotate individual components
      Object.values(rings).forEach((mesh, i) => {
        mesh.rotation.x += 0.01;
        mesh.rotation.y += 0.02;

        // Floating animation
        const offset = Math.sin(time + i) * 0.2;
        mesh.position.y = offset;
      });

      // Update particles
      if (reactorActiveRef.current && particleSystemRef.current) {
        const positions = particleSystemRef.current.geometry.attributes.position.array;
        const colors = particleSystemRef.current.geometry.attributes.color.array;
        const life = particleSystemRef.current.life;
        const currentScenario = scenarioRef.current;

        // Scenario-specific parameters
        let speedMultiplier = 1;
        let spawnRate = 0.01;
        let particleColor = { r: 1, g: 1, b: 1 };

        if (currentScenario === 'hallucination') {
          speedMultiplier = 1.8;
          spawnRate = 0.02;
          particleColor = { r: 1, g: 0.4, b: 0.8 }; // Pink particles
        } else if (currentScenario === 'tool-calling') {
          speedMultiplier = 0.3;
          spawnRate = 0.005;
          particleColor = { r: 1, g: 0.6, b: 0.2 }; // Orange particles (errors)
        } else if (currentScenario === 'prompt-injection') {
          speedMultiplier = 2.0;
          spawnRate = 0.025;
          particleColor = { r: 0.7, g: 0.2, b: 1 }; // Purple particles (attacks)
        } else if (currentScenario === 'context-overflow') {
          speedMultiplier = 3.0;
          spawnRate = 0.04;
          particleColor = { r: 1, g: 0.2, b: 0.2 }; // Red particles (overload)
        } else if (currentScenario === 'memory-loss') {
          speedMultiplier = 0.5;
          spawnRate = 0.008;
          particleColor = { r: 0.4, g: 0.7, b: 1 }; // Blue particles (fading memory)
        } else if (currentScenario === 'token-costs') {
          speedMultiplier = 2.5;
          spawnRate = 0.035;
          particleColor = { r: 0.2, g: 1, b: 0.3 }; // Green particles (money)
        } else if (currentScenario === 'agent-confusion') {
          speedMultiplier = 0.8;
          spawnRate = 0.012;
          particleColor = { r: 1, g: 1, b: 0.2 }; // Yellow particles (confusion)
        }

        // Each particle is assigned to one of 9 lanes (one per component)
        // Particles flow radially outward through their assigned component
        const componentsPerRing = 3;
        const angleStep = (Math.PI * 2) / componentsPerRing;

        for (let i = 0; i < particleCount; i++) {
          life[i] += spawnRate * particleSpeedRef.current * speedMultiplier;

          if (life[i] > 1) {
            // Reset particle at core
            positions[i * 3] = 0;
            positions[i * 3 + 1] = 0;
            positions[i * 3 + 2] = 0;
            life[i] = 0;

            // Set color based on scenario
            if (currentScenario !== 'normal') {
              colors[i * 3] = particleColor.r;
              colors[i * 3 + 1] = particleColor.g;
              colors[i * 3 + 2] = particleColor.b;
            } else {
              // Rainbow colors for normal
              colors[i * 3] = Math.random();
              colors[i * 3 + 1] = Math.random();
              colors[i * 3 + 2] = Math.random();
            }
          } else {
            // Assign particle to one of 9 lanes (matching component positions)
            const componentIndex = i % 9;
            const _ringIndex = Math.floor(componentIndex / 3);
            const positionInRing = componentIndex % 3;
            const particleAngle = positionInRing * angleStep;

            // Particle flows radially outward from core through rings
            let progress = life[i];

            // In challenge mode, limit particle flow to fixed components
            if (currentScenario !== 'normal') {
              const component = agentComponents[componentIndex];
              const _status = componentStatusRef.current[component?.id];

              // Calculate max allowed progress based on completed components
              const maxProgress = (completedComponentsRef.current + 1) / 9;
              progress = Math.min(progress, maxProgress);
            }

            const radius = progress * 13; // Flow from 0 to beyond last ring

            // Position along the radial path
            const x = Math.cos(particleAngle) * radius;
            const z = Math.sin(particleAngle) * radius;

            // Slight variation within the lane for visual thickness
            const laneVariation = ((i / 9) % 1) * 0.2 - 0.1;

            positions[i * 3] = x + Math.cos(particleAngle + Math.PI / 2) * laneVariation;
            positions[i * 3 + 1] = Math.sin(progress * Math.PI * 2 + i) * 0.1; // Slight wave
            positions[i * 3 + 2] = z + Math.sin(particleAngle + Math.PI / 2) * laneVariation;
          }
        }

        particleSystemRef.current.geometry.attributes.position.needsUpdate = true;
        particleSystemRef.current.geometry.attributes.color.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // Mouse wheel zoom
    const handleWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY;
      setZoom((prev) => {
        const newZoom = delta > 0 ? Math.max(prev - 0.1, 0.5) : Math.min(prev + 0.1, 3);
        return newZoom;
      });
    };

    if (containerRef.current) {
      containerRef.current.addEventListener('wheel', handleWheel, { passive: false });
    }

    const currentContainer = containerRef.current;

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentContainer) {
        currentContainer.removeEventListener('wheel', handleWheel);
      }
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (
        currentContainer &&
        renderer.domElement &&
        currentContainer.contains(renderer.domElement)
      ) {
        currentContainer.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle zoom
  useEffect(() => {
    if (cameraRef.current) {
      const baseDistance = 25;
      const newZ = baseDistance / zoom;
      const newY = 15 / zoom;
      cameraRef.current.position.z = newZ;
      cameraRef.current.position.y = newY;
    }
  }, [zoom]);

  // Handle hover highlighting and component status visualization
  useEffect(() => {
    const components = componentRingsRef.current;
    Object.keys(components).forEach((compId) => {
      const comp = components[compId];
      const componentIndex = agentComponents.findIndex((c) => c.id === compId);
      const status = componentStatus[compId];
      const isNext = componentIndex === completedComponents;

      if (compId === hoveredComponent) {
        comp.material.emissiveIntensity = 0.8;
        comp.material.opacity = 1;
      } else if (status?.fixed) {
        // Fixed component - bright and solid
        comp.material.emissiveIntensity = 0.6;
        comp.material.opacity = 1;
      } else if (isNext && currentChallenge) {
        // Next component to fix - pulsing
        comp.material.emissiveIntensity = 0.5 + Math.sin(Date.now() * 0.005) * 0.3;
        comp.material.opacity = 1;
      } else if (currentChallenge && !status?.fixed) {
        // Blocked component - dim and translucent
        comp.material.emissiveIntensity = 0.1;
        comp.material.opacity = 0.4;
      } else {
        comp.material.emissiveIntensity = 0.3;
        comp.material.opacity = 0.9;
      }
    });
  }, [hoveredComponent, componentStatus, completedComponents, currentChallenge]);

  // Sync autoRotate state
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Sync particleSpeed state
  useEffect(() => {
    particleSpeedRef.current = particleSpeed;
  }, [particleSpeed]);

  // Sync reactorActive state
  useEffect(() => {
    reactorActiveRef.current = reactorActive;
  }, [reactorActive]);

  // Sync scenario state
  useEffect(() => {
    scenarioRef.current = scenario;
  }, [scenario]);

  // Sync componentStatus state
  useEffect(() => {
    componentStatusRef.current = componentStatus;
  }, [componentStatus]);

  // Sync completedComponents state
  useEffect(() => {
    completedComponentsRef.current = completedComponents;
  }, [completedComponents]);

  // Handle scenario change - initialize challenge
  useEffect(() => {
    if (scenario !== 'normal' && scenarioChallenges[scenario]) {
      const challenge = scenarioChallenges[scenario];
      setCurrentChallenge(challenge);
      setGuideMessage(challenge.intro);
      setCompletedComponents(0);

      // Initialize all components as blocked
      const initialStatus = {};
      agentComponents.forEach((comp, _idx) => {
        initialStatus[comp.id] = { fixed: false };
      });
      setComponentStatus(initialStatus);
    } else {
      setCurrentChallenge(null);
      setComponentStatus({});
      setCompletedComponents(0);
      setGuideMessage('Click a scenario button to start a new challenge!');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario]);

  const handleComponentFix = (componentIndex) => {
    if (componentIndex === completedComponents) {
      const component = agentComponents[componentIndex];
      setComponentStatus((prev) => ({
        ...prev,
        [component.id]: { ...prev[component.id], fixed: true },
      }));
      setCompletedComponents((prev) => {
        const newCount = prev + 1;
        // Mark scenario as complete when all components are fixed
        if (newCount === agentComponents.length) {
          setCompletedScenarios((prevCompleted) => ({
            ...prevCompleted,
            [scenario]: true,
          }));
        }
        return newCount;
      });
    }
  };

  // Mouse handlers
  const handleMouseDown = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    mouseRef.current.set(x, y);
    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

    const components = Object.values(componentRingsRef.current);
    const intersects = raycasterRef.current.intersectObjects(components, false);

    if (intersects.length > 0) {
      const clickedMesh = intersects[0].object;
      const componentId = clickedMesh.userData.id;

      setSelectedComponent({
        id: componentId,
        component: clickedMesh.userData.component,
        color: '#' + clickedMesh.material.color.getHexString(),
      });
    } else {
      setIsDragging(true);
    }
  };

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    mouseRef.current.set(x, y);
    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

    if (isDragging && reactorGroupRef.current) {
      const deltaX = e.movementX || 0;
      const deltaY = e.movementY || 0;
      reactorGroupRef.current.rotation.y += deltaX * 0.01;
      reactorGroupRef.current.rotation.x += deltaY * 0.01;
    } else if (!isDragging) {
      const components = Object.values(componentRingsRef.current);
      const intersects = raycasterRef.current.intersectObjects(components, false);

      if (intersects.length > 0) {
        const hoveredMesh = intersects[0].object;
        setHoveredComponent(hoveredMesh.userData.id);
      } else {
        setHoveredComponent(null);
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setHoveredComponent(null);
  };

  const _handleReset = () => {
    if (reactorGroupRef.current) {
      reactorGroupRef.current.rotation.set(0, 0, 0);
    }
    setZoom(1);
    setSelectedComponent(null);
    setParticleSpeed(0.5);
    setReactorActive(true);
    setScenario('normal');
  };

  // Get production impact details for each step
  const getProductionImpact = (scenarioId, stepIndex) => {
    const impacts = {
      hallucination: [
        'Prevents agents from confidently stating false information. Critical for healthcare, legal, and financial applications where accuracy is paramount.',
        'Grounds agent responses in verified data sources. Reduces hallucination rate by 70-90% in production systems.',
        'Enables users to verify claims and builds trust. Essential for compliance and auditing requirements.',
        'Shows users when agent is uncertain. Prevents overconfident incorrect responses that damage user trust.',
        'Catches obviously false outputs before reaching users. Acts as final safety net in multi-layer validation.',
        'Reduces creative but inaccurate responses. Increases factual accuracy from 60% to 95% in production.',
        'Ensures critical decisions get human validation. Required for high-stakes applications like medical diagnosis.',
        "Prevents agent from making claims it can't support. Reduces liability and improves user safety.",
        'Continuously improves accuracy based on user corrections. Creates self-improving system over time.',
      ],
      'tool-calling': [
        'Prevents "function not found" errors that crash the agent. Saves 40% of failed API calls in production.',
        'Ensures parameters match API requirements. Reduces parameter-related errors by 85%.',
        'Catches type errors before calling APIs. Prevents JSON parsing failures and API rejections.',
        'Handles transient API failures gracefully. Improves success rate from 60% to 98% for network issues.',
        'Provides alternative methods when primary tool fails. Ensures task completion even when APIs are down.',
        'Enables debugging and cost optimization. Essential for understanding agent behavior in production.',
        'Helps agent select correct tools. Reduces wrong tool selection by 75%.',
        'Prevents agent crashes from API errors. Improves system uptime from 92% to 99.5%.',
        'Ensures tools work before deployment. Catches 90% of integration issues before production.',
      ],
      'prompt-injection': [
        'Prevents users from overriding critical safety instructions. Protects against "ignore previous instructions" attacks.',
        'Removes malicious patterns and special characters. Blocks 95% of basic injection attempts.',
        'Detects and blocks known attack patterns in real-time. Stops advanced injection techniques.',
        'Ensures system instructions always take precedence. Prevents user prompts from bypassing safety.',
        'Uses ML to identify sophisticated injection attempts. Catches novel attack patterns with 87% accuracy.',
        'Prevents leaking sensitive data or system prompts. Critical for protecting proprietary information.',
        'Slows down automated attack tools. Makes large-scale attacks economically infeasible.',
        'Identifies unusual attack patterns and trends. Enables proactive defense against new threats.',
        'Provides forensic evidence for security incidents. Essential for compliance and incident response.',
      ],
      'context-overflow': [
        'Compresses old messages while retaining key information. Reduces token usage by 60% for long conversations.',
        'Prevents exceeding context limits. Enables accurate billing and cost prediction.',
        'Automatically removes oldest messages when limit approached. Prevents mid-conversation failures.',
        'Maintains most recent context for relevance. Balances memory with token efficiency.',
        'Uses advanced techniques to reduce token count. Extends conversation length by 3-5x.',
        'Reuses system prompts across requests. Saves 20-40% on token costs for repeated context.',
        'Keeps important messages, removes filler. Improves context quality while reducing size.',
        'Warns before hitting limits. Prevents unexpected conversation terminations.',
        'Degrades gracefully instead of crashing. Maintains service availability under load.',
      ],
      'memory-loss': [
        'Maintains conversation history across sessions. Users can continue where they left off.',
        'Enables fast semantic search of conversation history. Finds relevant context in milliseconds.',
        'Retrieves relevant past context for current query. Improves response accuracy by 45%.',
        'Tracks conversation state and user preferences. Enables personalized, coherent interactions.',
        'Condenses long histories for efficiency. Maintains key information while reducing storage costs.',
        'Uses embeddings for similarity search. Finds relevant memories 10x faster than keyword search.',
        'Focuses on user preferences and critical decisions. Improves memory quality while reducing storage.',
        'Ensures stored memories match conversation log. Prevents memory corruption and hallucinations.',
        'Restores lost context from redundant storage. Provides 99.9% uptime for conversation continuity.',
      ],
      'token-costs': [
        'Sends simple queries to GPT-3.5, complex to GPT-4. Reduces costs by 60-80% without quality loss.',
        'Reuses responses for common queries. Saves 40-70% on API costs for FAQ-style applications.',
        'Caps maximum tokens per response. Prevents runaway costs from verbose responses.',
        'Removes redundant context and wordiness. Reduces token usage by 30% without losing meaning.',
        'Tracks spending per user and query type. Enables cost allocation and budget enforcement.',
        'Intelligently removes less important context. Balances quality with cost efficiency.',
        'Caps requests per user to prevent abuse. Protects against malicious or accidental cost spikes.',
        'Notifies before exceeding budget thresholds. Prevents surprise $10K bills at end of month.',
        'Identifies expensive patterns and optimizes. Continuously reduces costs through data-driven insights.',
      ],
      'agent-confusion': [
        'Accurately identifies user goals from ambiguous inputs. Reduces wrong action rate by 70%.',
        'Asks users to clarify ambiguous requests. Prevents incorrect actions from misunderstanding.',
        'Only acts when sufficiently certain of intent. Reduces costly mistakes by 85%.',
        'Provides examples that improve understanding. Increases first-attempt accuracy from 60% to 92%.',
        'Gets explicit approval for important actions. Prevents irreversible mistakes in critical workflows.',
        'Clearer instructions reduce ambiguity. Improves task completion rate from 65% to 94%.',
        'Prevents invalid or impossible actions. Reduces error rate by 60% through pre-validation.',
        'Allows undoing incorrect agent actions. Reduces support tickets by 45% for user mistakes.',
        'Improves from user corrections over time. Increases accuracy by 5-10% monthly.',
      ],
    };

    return (
      impacts[scenarioId]?.[stepIndex] ||
      'This solution addresses a critical production challenge in AI agent systems.'
    );
  };

  const scenarios = [
    { id: 'hallucination', name: 'Hallucination', icon: '🤯', color: 'pink' },
    { id: 'tool-calling', name: 'Tool Failures', icon: '🔧', color: 'orange' },
    { id: 'prompt-injection', name: 'Prompt Injection', icon: '🔓', color: 'purple' },
    { id: 'context-overflow', name: 'Context Overflow', icon: '💥', color: 'red' },
    { id: 'memory-loss', name: 'Memory Loss', icon: '🧠', color: 'blue' },
    { id: 'token-costs', name: 'Token Costs', icon: '💸', color: 'green' },
    { id: 'agent-confusion', name: 'Agent Confusion', icon: '😵', color: 'yellow' },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:h-[750px]">
      {/* Left Panel - 1/3 */}
      <div className="w-full lg:w-1/3 flex flex-col gap-3 overflow-y-auto">
        {/* Header */}
        <Card className="p-3 bg-card border-border">
          <h3 className="text-lg font-bold text-card-foreground flex items-center gap-2">
            ⚡ AI System Simulator
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            Complete challenges to learn production AI practices
          </p>
        </Card>

        {/* Scenarios List */}
        <Card className="p-3 bg-card border-border">
          <h4 className="text-sm font-semibold text-white mb-2">Production Challenges</h4>
          <div className="space-y-2">
            {scenarios.map((s) => {
              const isCompleted = completedScenarios[s.id];
              const isActive = scenario === s.id;
              return (
                <Button
                  key={s.id}
                  onClick={() => setScenario(s.id)}
                  variant="outline"
                  size="sm"
                  className={`w-full justify-between text-xs ${
                    isActive
                      ? `bg-${s.color}-500/30 border-${s.color}-500 text-${s.color}-400`
                      : isCompleted
                        ? 'bg-green-500/20 border-green-500 text-green-400'
                        : 'border-border text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base">{s.icon}</span>
                    <span>{s.name}</span>
                  </span>
                  {isCompleted && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                  {isActive && !isCompleted && (
                    <span className="text-xs text-orange-400">Active</span>
                  )}
                </Button>
              );
            })}
          </div>
        </Card>

        {/* Progress */}
        {currentChallenge && (
          <Card className="p-3 bg-card border-border">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-semibold text-white">{currentChallenge.title}</h4>
              <Badge className="text-xs px-2 py-0.5 bg-primary/10 text-primary border-primary">
                {completedComponents}/9
              </Badge>
            </div>
            <div className="flex gap-0.5">
              {agentComponents.map((comp, idx) => (
                <div
                  key={comp.id}
                  className={`flex-1 h-1.5 rounded-sm transition-all ${
                    componentStatus[comp.id]?.fixed
                      ? 'bg-green-500'
                      : idx === completedComponents
                        ? 'bg-yellow-400 animate-pulse'
                        : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </Card>
        )}

        {/* Current Step Details */}
        {currentChallenge && completedComponents < agentComponents.length && (
          <Card className="p-3 bg-card border-border">
            <div className="flex items-start gap-2 mb-2">
              <div className="text-2xl">{currentChallenge.fixes[completedComponents].icon}</div>
              <div className="flex-1">
                <h4 className="text-xs font-bold text-white mb-1">
                  Step {completedComponents + 1}:{' '}
                  {currentChallenge.fixes[completedComponents].action}
                </h4>
                <p className="text-xs text-orange-300">
                  {currentChallenge.fixes[completedComponents].message}
                </p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-2 border border-border">
              <div className="mb-2">
                <h5 className="text-xs font-semibold text-cyan-400 mb-1 flex items-center gap-1">
                  <span>💡</span> Solution
                </h5>
                <p className="text-xs text-muted-foreground leading-snug">
                  {currentChallenge.fixes[completedComponents].explanation}
                </p>
              </div>
              <div className="border-t border-border pt-2">
                <h5 className="text-xs font-semibold text-primary mb-1 flex items-center gap-1">
                  <span>🎯</span> Impact
                </h5>
                <p className="text-xs text-muted-foreground leading-snug">
                  {getProductionImpact(scenario, completedComponents)}
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Right Panel - 2/3 */}
      <div className="w-full lg:w-2/3">
        <div className="relative h-[400px] sm:h-[500px] lg:h-full">
          <div
            ref={containerRef}
            className={`w-full h-full rounded-lg border border-border shadow-2xl overflow-hidden ${
              hoveredComponent ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
            }`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            style={{ touchAction: 'none' }}
          />

          {/* Overlay Messages on 3D View */}
          {currentChallenge && (
            <>
              {/* Scenario Intro */}
              {completedComponents === 0 && (
                <>
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-10 animate-in fade-in slide-in-from-top-4 duration-500">
                    <Card className="p-4 bg-card border-destructive backdrop-blur-sm shadow-2xl">
                      <div className="text-center">
                        <div className="text-4xl mb-2 animate-bounce">⚠️</div>
                        <h2 className="text-xl font-bold text-white mb-2">
                          {currentChallenge.title}
                        </h2>
                        <p className="text-sm text-orange-100 mb-3">{currentChallenge.intro}</p>
                        <p className="text-sm text-yellow-200 font-semibold animate-pulse">
                          Click the fix button below to start! ⬇️
                        </p>
                      </div>
                    </Card>
                  </div>

                  {/* Initial Fix Button */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="p-4 bg-card border-primary backdrop-blur-md shadow-2xl">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="text-4xl animate-bounce">
                          {currentChallenge.fixes[0].icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-white mb-1">
                            {currentChallenge.fixes[0].message}
                          </p>
                          <p className="text-xs text-orange-100">
                            {currentChallenge.fixes[0].explanation}
                          </p>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleComponentFix(0)}
                        size="lg"
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-pulse"
                      >
                        <span className="text-lg mr-2">{currentChallenge.fixes[0].icon}</span>
                        {currentChallenge.fixes[0].action}
                      </Button>
                    </Card>
                  </div>
                </>
              )}

              {/* Fix Action Card */}
              {completedComponents > 0 && completedComponents < agentComponents.length && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-10 animate-in fade-in slide-in-from-bottom-4 duration-300">
                  <Card className="p-4 bg-card border-primary backdrop-blur-md shadow-2xl">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-4xl animate-bounce">
                        {currentChallenge.fixes[completedComponents].icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white mb-1">
                          {currentChallenge.fixes[completedComponents].message}
                        </p>
                        <p className="text-xs text-orange-100">
                          {currentChallenge.fixes[completedComponents].explanation}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleComponentFix(completedComponents)}
                      size="lg"
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-105"
                    >
                      <span className="text-lg mr-2">
                        {currentChallenge.fixes[completedComponents].icon}
                      </span>
                      {currentChallenge.fixes[completedComponents].action}
                    </Button>
                  </Card>
                </div>
              )}

              {/* Completion Card */}
              {completedComponents >= agentComponents.length && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md z-10 animate-in fade-in zoom-in duration-500">
                  <Card className="p-6 bg-gradient-to-r from-green-500/95 to-emerald-500/95 border-green-500/50 backdrop-blur-md shadow-2xl">
                    <div className="text-center">
                      <div className="text-6xl mb-3 animate-bounce">🎉</div>
                      <h3 className="text-2xl font-bold text-white mb-2">Challenge Complete!</h3>
                      <p className="text-sm text-green-100 mb-4">
                        Amazing work! All 9 components fixed successfully.
                      </p>
                      <Button
                        onClick={() => setScenario('normal')}
                        size="lg"
                        className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                      >
                        Try Another Challenge
                      </Button>
                    </div>
                  </Card>
                </div>
              )}
            </>
          )}

          {/* No Challenge Selected */}
          {!currentChallenge && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md z-10">
              <Card className="p-6 bg-card border-border backdrop-blur-sm shadow-2xl">
                <div className="text-center">
                  <div className="text-5xl mb-3 animate-bounce">👈</div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2">Ready to Learn?</h3>
                  <p className="text-sm text-muted-foreground">
                    Select a production challenge from the left sidebar to start your training!
                  </p>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
