import { useState, useCallback, useRef, useEffect, useMemo, Suspense } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useLocation } from 'wouter';
import confetti from 'canvas-confetti';
import * as _d3 from 'd3';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useTheme } from '@/components/theme-provider';
import { agentComponents } from '@/data/agentComponents';
import {
  Database,
  Mail,
  Wrench,
  Map as MapIcon,
  Target,
  Shield,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Zap as _Zap,
  Play,
  Check,
  ArrowRight,
  Clock,
  Youtube as _Youtube,
  X as _X,
  PanelRightOpen as _PanelRightOpen,
  Brain,
  History,
  Activity,
} from 'lucide-react';
import NeuralConstellation from './NeuralConstellation';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, OrbitControls } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';
import * as THREE from 'three';

// ========================================
// 3D MODEL MINI-VIEWER FOR ORBIT TILES
// ========================================
const miniModelCache = new Map();
const miniDraco = new DRACOLoader();
miniDraco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
const miniGltf = new GLTFLoader();
miniGltf.setDRACOLoader(miniDraco);

function MiniModel({ modelPath }) {
  const groupRef = useRef();
  const [scene, setScene] = useState(null);

  useEffect(() => {
    if (!modelPath) return;
    if (miniModelCache.has(modelPath)) {
      setScene(miniModelCache.get(modelPath).clone(true));
      return;
    }
    miniGltf.load(modelPath, (gltf) => {
      miniModelCache.set(modelPath, gltf.scene);
      const clone = gltf.scene.clone(true);
      clone.traverse((child) => {
        child.frustumCulled = false;
        if (child.isMesh && child.material) {
          if (child.material.map) child.material.map.colorSpace = THREE.SRGBColorSpace;
          child.material.side = THREE.DoubleSide;
          child.material.needsUpdate = true;
        }
      });
      setScene(clone);
    });
  }, [modelPath]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.008;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.06;
    }
  });

  if (!scene) return null;
  return (
    <group ref={groupRef}>
      <Center><primitive object={scene} scale={3} /></Center>
    </group>
  );
}

function MiniModelViewer({ modelPath, fallbackSrc, size = 80 }) {
  if (!modelPath) {
    return fallbackSrc ? (
      <img src={fallbackSrc} alt="" style={{ width: size, height: size, objectFit: 'contain' }} />
    ) : null;
  }
  return (
    <Canvas
      style={{ width: size, height: size }}
      camera={{ position: [0, 0, 5], fov: 35 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <directionalLight position={[-3, -2, -3]} intensity={0.3} />
      <Suspense fallback={null}>
        <MiniModel modelPath={modelPath} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  );
}

// ========================================
// AWARD-WINNING ANIMATION VARIANTS
// ========================================

// Staggered container animation for orchestrating child animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
      when: 'beforeChildren',
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
      when: 'afterChildren',
    },
  },
};

// Individual tile entrance animation with spring physics
const tileVariants = {
  hidden: {
    opacity: 0,
    scale: 0.3,
    y: 50,
    rotateX: -15,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
      mass: 1,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.5,
    y: -30,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

// Pulse animation for active state
const _pulseVariants = {
  pulse: {
    scale: [1, 1.02, 1],
    boxShadow: [
      '0 0 0 0 rgba(52, 211, 153, 0)',
      '0 0 30px 10px rgba(52, 211, 153, 0.3)',
      '0 0 0 0 rgba(52, 211, 153, 0)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// Floating animation for idle state
const _floatVariants = {
  float: {
    y: [-2, 2, -2],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// ========================================
// INTERACTIVE 3D TILE COMPONENT
// ========================================
function Interactive3DTile({ children, isActive: _isActive, color, onClick, index: _index }) {
  const ref = useRef(null);

  // Mouse position for 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for the tilt
  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  // Glow intensity based on mouse proximity
  const glowIntensity = useSpring(0, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    glowIntensity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glowIntensity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      variants={tileVariants}
      whileHover={{
        scale: 1.08,
        z: 50,
        transition: { type: 'spring', stiffness: 400, damping: 25 },
      }}
      whileTap={{ scale: 0.95 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="cursor-pointer"
    >
      {children}
      {/* Dynamic glow effect */}
      <motion.div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}40 0%, transparent 70%)`,
          opacity: glowIntensity,
        }}
      />
    </motion.div>
  );
}

// ========================================
// ENERGY PARTICLE SYSTEM
// ========================================
function EnergyParticles({ sourceX, sourceY, targetX, targetY, color, isActive }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        delay: i * 0.15,
        duration: 1.5 + Math.random() * 0.5,
        offset: (Math.random() - 0.5) * 20,
      })),
    []
  );

  if (!isActive) return null;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      style={{ zIndex: 5 }}
    >
      {particles.map((p) => (
        <motion.circle
          key={p.id}
          r={3}
          fill={color}
          filter="url(#particleGlow)"
          initial={{
            cx: sourceX,
            cy: sourceY,
            opacity: 0,
            scale: 0,
          }}
          animate={{
            cx: [sourceX, (sourceX + targetX) / 2 + p.offset, targetX],
            cy: [sourceY, (sourceY + targetY) / 2 + p.offset, targetY],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      <defs>
        <filter id="particleGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="glow" />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}

// Minimal Nuclear Reactor Component (Center)
function MinimalReactor({ active = false, className = '', isLightMode = false }) {
  // Theme-aware colors
  const primaryColor = isLightMode ? '#065F46' : '#06b6d4';
  const primaryColorMid = isLightMode ? '#0D7B5C' : '#0891b2';
  const primaryColorDark = isLightMode ? '#6B4A3A' : '#0e7490';
  const accentColor = isLightMode ? '#D4A574' : '#0a5563';

  return (
    <div className={`relative ${className}`}>
      {/* Simple Cooling Tower - Shorter Version */}
      <svg width="60" height="60" viewBox="0 0 60 60" className="relative z-10">
        <defs>
          <linearGradient id="towerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.4" />
            <stop offset="50%" stopColor={primaryColorMid} stopOpacity="0.6" />
            <stop offset="100%" stopColor={primaryColorDark} stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="coreGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isLightMode ? '#065F46' : '#fbbf24'} stopOpacity="1" />
            <stop offset="100%" stopColor={isLightMode ? '#0D7B5C' : '#f59e0b'} stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Simplified Tower Shape - Shorter */}
        <path
          d="M 18 50 Q 15 35 18 20 L 18 8 L 42 8 L 42 20 Q 45 35 42 50 Z"
          fill="url(#towerGradient)"
          stroke={primaryColor}
          strokeWidth="1.5"
          className={active ? 'animate-pulse' : ''}
          opacity="0.9"
        />

        {/* Single band */}
        <line
          x1="15"
          y1="30"
          x2="45"
          y2="30"
          stroke={primaryColorMid}
          strokeWidth="1"
          opacity="0.6"
        />

        {/* Base */}
        <rect x="12" y="50" width="36" height="7" rx="1" fill={primaryColorDark} opacity="0.9" />

        {/* Core Glow */}
        <ellipse
          cx="30"
          cy="53"
          rx="14"
          ry="4"
          fill="url(#coreGlow)"
          className={active ? 'animate-pulse' : ''}
          style={{ animationDuration: '2s' }}
        />

        {/* Top Opening */}
        <ellipse
          cx="30"
          cy="8"
          rx="12"
          ry="3"
          fill={accentColor}
          stroke={primaryColor}
          strokeWidth="1"
        />
      </svg>

      {/* Animated Smoke */}
      <SmokeParticles
        count={active ? 12 : 8}
        x={30}
        y={5}
        active={active}
        isLightMode={isLightMode}
      />
    </div>
  );
}

// Smoke Particle Animation Component
function SmokeParticles({ count, x, y, active, isLightMode = false }) {
  const particles = Array.from({ length: count }, (_, i) => {
    const delay = i * 0.4;
    const offset = (Math.random() - 0.5) * 20;
    const size = 3 + Math.random() * 4;
    const duration = 3 + Math.random() * 2;

    return {
      id: i,
      delay,
      offset,
      size,
      duration,
    };
  });

  return (
    <div className="absolute" style={{ left: x, top: y, pointerEvents: 'none' }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: p.offset,
            opacity: 0,
            backgroundColor: isLightMode ? '#C4A488' : '#d1d5db',
            animation: `smoke ${p.duration}s ease-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes smoke {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: ${active ? 0.5 : 0.3};
          }
          50% {
            opacity: ${active ? 0.3 : 0.15};
          }
          100% {
            transform: translateY(-50px) scale(1.4);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

// All 3D model paths to preload
const ALL_MODEL_PATHS = [
  '/attached_assets/generated_images/3d_models/whale/rgb/mesh_textured-transformed.glb',
  '/attached_assets/generated_images/3d_models/crane-new/rgb/mesh_textured-transformed.glb',
  '/attached_assets/generated_images/3d_models/butterfly/rgb/mesh_textured-transformed.glb',
  '/attached_assets/generated_images/3d_models/elephant/rgb/mesh_textured-transformed.glb',
  '/attached_assets/generated_images/3d_models/dog/rgb/mesh_textured-transformed.glb',
];

export default function AgentDemo() {
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';
  const [activeStep, setActiveStep] = useState(0);
  const [highestStep, setHighestStep] = useState(0); // Track furthest step reached
  const [hasStarted, setHasStarted] = useState(false);
  const [expandedComponent, setExpandedComponent] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [containerSize, setContainerSize] = useState({ width: 800, height: 420 });
  const [_rightSidebarOpen, _setRightSidebarOpen] = useState(false);
  const [is3DMode, setIs3DMode] = useState(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Preload all 3D models before rendering the graph
  useEffect(() => {
    const allCached = ALL_MODEL_PATHS.every(p => miniModelCache.has(p));
    if (allCached) {
      setModelsLoaded(true);
      setLoadProgress(100);
      return;
    }

    let loaded = 0;
    const total = ALL_MODEL_PATHS.length;
    let mounted = true;

    ALL_MODEL_PATHS.forEach((path) => {
      if (miniModelCache.has(path)) {
        loaded++;
        if (mounted) setLoadProgress(Math.round((loaded / total) * 100));
        if (loaded === total && mounted) setModelsLoaded(true);
        return;
      }
      miniGltf.load(
        path,
        (gltf) => {
          gltf.scene.traverse((child) => {
            child.frustumCulled = false;
            if (child.isMesh && child.material) {
              if (child.material.map) child.material.map.colorSpace = THREE.SRGBColorSpace;
              child.material.side = THREE.DoubleSide;
              child.material.needsUpdate = true;
            }
          });
          miniModelCache.set(path, gltf.scene);
          loaded++;
          if (mounted) setLoadProgress(Math.round((loaded / total) * 100));
          if (loaded === total && mounted) setModelsLoaded(true);
        },
        undefined,
        () => {
          loaded++;
          if (mounted) setLoadProgress(Math.round((loaded / total) * 100));
          if (loaded === total && mounted) setModelsLoaded(true);
        }
      );
    });

    return () => { mounted = false; };
  }, []);
  const expandedContentRef = useRef(null);
  const origamiSectionRef = useRef(null);
  const containerNodeRef = useRef(null);
  const containerRef = useCallback((node) => {
    containerNodeRef.current = node;
    if (node) {
      const rect = node.getBoundingClientRect();
      setContainerSize({ width: rect.width, height: rect.height });
    }
  }, []);

  // ResizeObserver to keep containerSize in sync on resize/orientation change
  useEffect(() => {
    const node = containerNodeRef.current;
    if (!node) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setContainerSize({ width, height });
        }
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Scroll to origami section when Learn More is clicked
  const scrollToOrigamiSection = useCallback(() => {
    if (origamiSectionRef.current) {
      origamiSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, []);

  // Auto-scroll to expanded content when it opens (legacy - kept for compatibility)
  useEffect(() => {
    if (expandedComponent !== null && expandedContentRef.current) {
      setTimeout(() => {
        expandedContentRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }, 400);
    }
  }, [expandedComponent]);

  // Calculate responsive orbit radius based on container size (for circular layout)
  const orbitRadius = Math.min(containerSize.width, containerSize.height) * 0.45;

  // Responsive tile dimensions based on container width
  const isSmallScreen = containerSize.width < 500;
  const tileWidth = isSmallScreen ? 90 : 115;
  const tileHeight = isSmallScreen ? 120 : 150;
  const tileImageSize = isSmallScreen ? 65 : 90;

  // Map bgColor classes to hex colors
  const bgColorToHex = {
    'bg-blue-500': '#3b82f6',
    'bg-cyan-500': '#06b6d4',
    'bg-orange-500': '#f97316',
    'bg-pink-500': '#ec4899',
    'bg-yellow-500': '#eab308',
    'bg-red-500': '#ef4444',
    'bg-green-500': '#22c55e',
    'bg-indigo-500': '#6366f1',
  };

  const getComponentColor = (bgColor) => {
    return bgColorToHex[bgColor] || '#065F46';
  };

  // Confetti celebration function
  const triggerConfetti = useCallback(() => {
    // Use the component colors for confetti (matching component order)
    const colors = [
      '#3b82f6',
      '#22c55e',
      '#06b6d4',
      '#f97316',
      '#ec4899',
      '#eab308',
      '#ef4444',
      '#6366f1',
    ];

    // First burst - from center
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: colors,
    });

    // Second burst - from left
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: colors,
      });
    }, 150);

    // Third burst - from right
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: colors,
      });
    }, 300);

    // Final shower
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.3 },
        colors: colors,
        gravity: 0.8,
        scalar: 1.2,
      });
    }, 450);
  }, []);

  // Map orbit component names to agentComponent IDs
  const orbitToAgentMap = {
    'Models': 'llm',
    'Instructions': 'instructions',
    'Tools': 'memory',
    'Knowledge': 'knowledge',
    'Safety': 'safety',
    'Testing': 'evaluation',
  };

  // Helper to get 3D model path by agentComponent ID
  const getModelPath = (agentId) => {
    const modelPaths = {
      'llm': '/attached_assets/generated_images/3d_models/whale/rgb/mesh_textured-transformed.glb',
      'instructions': '/attached_assets/generated_images/3d_models/crane-new/rgb/mesh_textured-transformed.glb',
      'memory': '/attached_assets/generated_images/3d_models/butterfly/rgb/mesh_textured-transformed.glb',
      'knowledge': '/attached_assets/generated_images/3d_models/elephant/rgb/mesh_textured-transformed.glb',
      'safety': '/attached_assets/generated_images/3d_models/dog/rgb/mesh_textured-transformed.glb',
      'evaluation': null,
    };
    return modelPaths[agentId] || null;
  };

  // Fallback 2D images for models that don't have a .glb
  const getFallbackImage = (agentId) => {
    const images = {
      'evaluation': '/attached_assets/generated_images/frog-transparent.png',
    };
    return images[agentId] || null;
  };

  // Helper to get agentComponent data by orbit name
  const getAgentComponent = (orbitName) => {
    const agentId = orbitToAgentMap[orbitName];
    return agentComponents.find((c) => c.id === agentId);
  };

  // Components in circular arrangement
  const orbitComponents = [
    { icon: Brain, name: 'Models', color: 'text-blue-500', bgColor: 'bg-blue-500', description: 'AI model and reasoning strategy', usesLLM: false },
    { icon: Sparkles, name: 'Instructions', color: 'text-emerald-500', bgColor: 'bg-emerald-500', description: 'Prompts, behavior, and structured inputs', usesLLM: false },
    { icon: Wrench, name: 'Tools', color: 'text-pink-500', bgColor: 'bg-pink-500', description: 'Enable real-world actions', usesLLM: true },
    { icon: History, name: 'Knowledge', color: 'text-red-500', bgColor: 'bg-red-500', description: 'Connect knowledge sources', usesLLM: true },
    { icon: Shield, name: 'Safety', color: 'text-yellow-500', bgColor: 'bg-yellow-500', description: 'Guardrails and responsible AI', usesLLM: true },
    { icon: Activity, name: 'Testing', color: 'text-indigo-500', bgColor: 'bg-indigo-500', description: 'Validate your agent', usesLLM: true },
  ];

  const demoSteps = [
    {
      message:
        "🧠 Models: Choose the AI brain for your agent and configure its reasoning strategy — select GPT-4o, Claude, Gemini, or others, then enable autonomous planning and multi-step problem solving.",
      example:
        'Select the best model for your use case. Consider speed, cost, reasoning ability, and context window size. Then configure agent mode for autonomous reasoning.',
      analogy: '🐋 Like a whale navigating the deep ocean — choosing the right model and reasoning strategy guides everything that follows',
      expandedContent: {
        title: 'Models Module Deep Dive',
        sections: [
          {
            heading: 'What It Is',
            content:
              'The Models module lets you pick which AI model powers your agent and configure its reasoning strategy. Different models excel at different tasks, and agent mode transforms your agent from a simple responder into an autonomous problem-solver.',
          },
          {
            heading: 'How It Works',
            content:
              'Models & Agent Mode:\n• Select from available AI providers (OpenAI, Anthropic, Google, etc.)\n• Compare capabilities: speed, cost, context window, reasoning\n• Configure model parameters (temperature, max tokens)\n• Enable multi-step reasoning and planning\n• Agent breaks complex tasks into subtasks and self-corrects',
          },
          {
            heading: 'Best Practices',
            content:
              '• Start with a capable model, then optimize for cost\n• Use faster models for simple tasks, powerful ones for complex reasoning\n• Set clear boundaries for autonomous actions\n• Monitor agent reasoning traces and limit steps to prevent runaway loops',
          },
        ],
      },
    },
    {
      message:
        "✨ Instructions: Define your agent's personality, role, and conversation flow — set system prompts, craft user prompts, create greeting messages, and define structured input variables like name, date, or preferences so users provide exactly what your agent needs.",
      example:
        'Write clear instructions that set boundaries and behavior. Add conversation starters and suggested prompts. Define pre-chat form fields and variables to capture structured input.',
      analogy: '🦢 Like a crane folding precisely — clear instructions, conversation starters, and structured inputs shape every interaction',
      expandedContent: {
        title: 'Instructions Module Deep Dive',
        sections: [
          {
            heading: 'What It Is',
            content:
              'Instructions define how your agent behaves and what information it collects. This includes system prompts, user prompts, conversation starters, and structured input fields that users fill in before or during the conversation.',
          },
          {
            heading: 'How It Works',
            content:
              'Instructions:\n• Define the agent\'s role, personality, and constraints\n• Establish response style and tone\n• Define welcome/greeting messages and suggested prompts\n• Create structured input fields (text, dropdown, number)\n• Variables are injected into prompt templates (e.g., "You are an expert in {{industry}}")\n• Users see a clean form instead of a blank text box',
          },
          {
            heading: 'Best Practices',
            content:
              '• Be specific about what the agent should and should not do\n• Include example responses to guide tone\n• Keep greetings warm but concise\n• Offer 3-5 diverse suggested prompts\n• Use descriptive field names and helpful placeholders\n• Mark critical variables as required\n• Keep input fields manageable (3-7 fields)',
          },
        ],
      },
    },
    {
      message:
        "🔧 Tools: Give your agent superpowers — web search, code execution, API calls, file generation. Tools let your agent take real-world actions.",
      example:
        'Connect tools like web search, calculators, or custom APIs. The agent decides when and how to use them.',
      analogy: '🦋 Like a butterfly visiting many flowers — tools let your agent reach out and interact with the world',
      expandedContent: {
        title: 'Tools Module Deep Dive',
        sections: [
          {
            heading: 'What It Is',
            content:
              'Tools extend your agent beyond text generation. Connect web search, code interpreters, APIs, or custom functions so your agent can take real actions.',
          },
          {
            heading: 'How It Works',
            content:
              'Tools:\n• Define available tools with clear descriptions\n• Agent decides which tools to use based on the task\n• Execute tool calls with proper error handling\n• Validate tool responses before using them\n• Chain multiple tools together for complex tasks',
          },
          {
            heading: 'Best Practices',
            content:
              '• Write clear tool descriptions so the agent knows when to use them\n• Implement proper error handling and retries\n• Start with a few essential tools, add more as needed\n• Test tool usage with diverse scenarios',
          },
        ],
      },
    },
    {
      message:
        "🐘 Knowledge: Give your agent a document collection it can search.",
      example:
        "Ask when the library closes and check the answer against the cited schedule.",
      analogy: '🐘 Like an elephant that never forgets — knowledge sources give your agent a vast, reliable memory to draw from',
      expandedContent: {
        title: 'Knowledge Module Deep Dive',
        sections: [
          {
            heading: 'What It Is',
            content:
              "A retrieval agent searches its sources for passages that address a question. Citations let the reader check the evidence.",
          },
          {
            heading: 'How It Works',
            content:
              "Index the documents with their titles and section numbers. Retrieve relevant passages, then include those references with the answer.",
          },
          {
            heading: 'Best Practices',
            content:
              "Keep sources current. Test a question with a known answer and one that the collection cannot answer.",
          },
        ],
      },
    },
    {
      message:
        "🐕 Safety: Protect your agent and users with content moderation, PII detection, prompt injection defense, and topic boundaries — ensuring responsible AI behavior in every conversation.",
      example:
        'Enable content filters, configure sensitive word lists, set up PII redaction, and define topic guardrails to keep conversations safe and on-track.',
      analogy: '🐕 Like a guard dog protecting the perimeter — safety modules watch every input and output to keep your agent trustworthy',
      expandedContent: {
        title: 'Safety Module Deep Dive',
        sections: [
          {
            heading: 'What It Is',
            content:
              'Safety ensures your agent operates responsibly. It includes content moderation, PII detection and redaction, prompt injection defense, topic boundaries, and output filtering to prevent harmful or off-topic responses.',
          },
          {
            heading: 'How It Works',
            content:
              'Safety:\n• Content moderation filters harmful or inappropriate inputs and outputs\n• PII detection automatically redacts personal information\n• Source checks keep retrieved content separate from application settings\n• Topic boundaries keep conversations within defined scope\n• Output filtering ensures responses meet quality and safety standards',
          },
          {
            heading: 'Best Practices',
            content:
              '• Layer multiple safety mechanisms — no single filter catches everything\n• Test with adversarial inputs to find weaknesses\n• Keep sensitive word lists updated\n• Log flagged interactions for review and improvement\n• Balance safety with usability — overly strict filters frustrate users',
          },
        ],
      },
    },
    {
      message:
        "🐸 Testing: Validate your agent end-to-end — run test conversations, check for edge cases, and ensure quality before sharing with users.",
      example:
        'Run automated and manual tests. Verify your agent handles normal cases, edge cases, and unexpected inputs gracefully.',
      analogy: '🐸 Leap before you launch — like a frog testing the water, catch issues before your users do',
      expandedContent: {
        title: 'Testing Module Deep Dive',
        sections: [
          {
            heading: 'What It Is',
            content:
              'Testing lets you validate your agent before sharing it. Run test conversations, check edge cases, and ensure consistent quality.',
          },
          {
            heading: 'How It Works',
            content:
              'Testing:\n• Run sample conversations against your agent\n• Check responses for accuracy and tone\n• Test edge cases and unexpected inputs\n• Evaluate tool usage and memory recall\n• Compare performance across different models',
          },
          {
            heading: 'Best Practices',
            content:
              '• Test with realistic user scenarios\n• Include adversarial and edge-case inputs\n• Check that tools and memory work correctly\n• Iterate on instructions based on test results\n• Re-test after every change to instructions or tools',
          },
        ],
      },
    },
  ];

  const handleNext = () => {
    if (!hasStarted) setHasStarted(true);
    if (activeStep < demoSteps.length - 1) {
      const newStep = activeStep + 1;
      // First mark current step as completed (highestStep should be > current activeStep)
      setHighestStep(Math.max(highestStep, activeStep + 1));
      setActiveStep(newStep);
      setExpandedComponent(null);
    }
  };

  const handleComplete = () => {
    if (!hasStarted) setHasStarted(true);
    // Mark the last step as completed (highestStep should be > last index)
    setHighestStep(demoSteps.length);
    // Keep activeStep at the last step so Evaluation component stays active for celebration
    setActiveStep(demoSteps.length - 1);
    setExpandedComponent(null);
    // Trigger celebration
    setShowCelebration(true);
    triggerConfetti();
    // Hide celebration after animation
    setTimeout(() => setShowCelebration(false), 4000);
  };

  const handlePrevious = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
      setExpandedComponent(null);
    }
  };

  const handleReset = () => {
    setActiveStep(0);
    setHighestStep(0);
    setHasStarted(false);
    setExpandedComponent(null);
    setShowCelebration(false);
  };

  const handleComponentClick = (index) => {
    if (!hasStarted) setHasStarted(true);
    setActiveStep(index);
    // Mark this step and all before it as completed
    setHighestStep(Math.max(highestStep, index + 1));
    setExpandedComponent(null);
    // Open the right sidebar when a component is clicked
    _setRightSidebarOpen(true);
  };

  // Calculate position for components in a circle with custom radius adjustments
  const getCirclePosition = (index, total, radius) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2; // Start from top

    // Custom radius multipliers for each component to adjust line lengths
    // Memory (index 4) gets a shorter line, bottom tiles spread out more
    const radiusMultipliers = {
      0: 1.1, // System Prompt (top)
      1: 1.1, // Your Prompt (top-right)
      2: 1.1, // Planning (right)
      3: 1.2, // Reasoning (bottom-right) - spread more
      4: 0.85, // Memory (bottom) - shorter line
      5: 1.2, // Tools (bottom-left) - spread more
      6: 1.1, // Safety (left)
      7: 1.1, // Evaluation (top-left)
    };

    const adjustedRadius = radius * (radiusMultipliers[index] || 1);

    return {
      x: Math.cos(angle) * adjustedRadius,
      y: Math.sin(angle) * adjustedRadius,
    };
  };

  // Render 3D mode
  if (is3DMode) {
    return (
      <NeuralConstellation
        onNavigateToOrigami={() => setLocation('/learn/beginner/origami')}
        is3DMode={is3DMode}
        onToggle3DMode={() => setIs3DMode(false)}
      />
    );
  }

  // Show loading screen while 3D models preload
  if (!modelsLoaded) {
    return (
      <div className={`flex flex-col items-center justify-center min-h-screen ${isLightMode ? 'bg-[#E8F5E9]' : 'bg-background'}`}>
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#34d399] animate-spin" />
            <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-[#3b82f6] animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          </div>
          <div className="text-center">
            <h2 className={`text-lg font-bold mb-2 ${isLightMode ? 'text-[#08312A]' : 'text-white'}`}>
              Loading 3D Models
            </h2>
            <p className={`text-sm mb-4 ${isLightMode ? 'text-gray-600' : 'text-gray-400'}`}>
              Preparing origami models...
            </p>
          </div>
          <div className={`w-64 h-2 rounded-full overflow-hidden ${isLightMode ? 'bg-gray-200' : 'bg-gray-700'}`}>
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] to-[#34d399] transition-all duration-300"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <span className={`text-xs ${isLightMode ? 'text-gray-500' : 'text-gray-500'}`}>
            {loadProgress}%
          </span>
        </div>
      </div>
    );
  }

  return (
    <>
      <Card
        className="p-3 pl-4 sm:p-4 sm:pl-6 md:p-6 md:pl-8 bg-card border-0 rounded-none w-full min-h-screen flex flex-col relative"
        data-testid="card-agent-demo"
      >
        {/* Info Panel - absolute positioned at top right, scrolls with page */}
        <AnimatePresence>
          {hasStarted && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="absolute top-0 right-[6px] sm:right-[10px] z-50 max-w-[280px]"
            >
              <Card
                className="p-3 sm:p-4 shadow-2xl bg-card/98 backdrop-blur-md border-2 w-[195px] sm:w-[250px] lg:w-[280px] h-auto sm:h-[280px] rounded-xl flex flex-col"
                style={{
                  borderColor: getComponentColor(orbitComponents[activeStep]?.bgColor),
                  boxShadow: `0 8px 32px ${getComponentColor(orbitComponents[activeStep]?.bgColor)}25`,
                }}
              >
                {/* Component name header with step number */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: getComponentColor(orbitComponents[activeStep]?.bgColor),
                      }}
                    />
                    <span
                      className="text-sm sm:text-base font-bold"
                      style={{ color: getComponentColor(orbitComponents[activeStep]?.bgColor) }}
                    >
                      {orbitComponents[activeStep]?.name}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">
                    {activeStep + 1}/{orbitComponents.length}
                  </span>
                </div>

                {/* Component description - strip emoji and component name prefix */}
                <p
                  className={`text-xs sm:text-base mb-3 sm:mb-5 line-clamp-4 sm:line-clamp-6 leading-relaxed flex-1 overflow-hidden ${isLightMode ? 'text-[#6B4A3A]' : 'text-white'}`}
                >
                  {demoSteps[activeStep]?.message?.replace(/^.+?:\s*/, '')}
                </p>

                {/* Navigation buttons - compact row */}
                <div className="flex items-center gap-1.5 sm:gap-2 mt-auto">
                  <Button
                    onClick={handlePrevious}
                    disabled={activeStep === 0}
                    variant="outline"
                    size="sm"
                    className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                  >
                    <ChevronLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </Button>

                  <Button onClick={handleReset} variant="outline" size="sm" className="h-7 w-7 sm:h-8 sm:w-8 p-0">
                    <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </Button>

                  <Button
                    onClick={activeStep >= demoSteps.length - 1 ? handleComplete : handleNext}
                    variant="outline"
                    size="sm"
                    className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                  >
                    {activeStep >= demoSteps.length - 1 ? (
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    ) : (
                      <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    )}
                  </Button>

                  <Button
                    onClick={scrollToOrigamiSection}
                    size="sm"
                    className="h-7 sm:h-8 px-2 sm:px-3 text-[10px] sm:text-xs flex-1 font-semibold"
                    style={{
                      background: getComponentColor(orbitComponents[activeStep]?.bgColor),
                      color: '#FFFFFF',
                    }}
                  >
                    Learn More
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header with Title and Agent Origami Button below subtitle */}
        <div className="mb-3 z-50">
          {/* Stylized Title */}
          <div className="flex items-center gap-2.5 mb-1.5">
            {/* Nuclear reactor icon with glow */}
            <div
              className="relative w-9 h-9 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl flex-shrink-0"
              style={{
                background: isLightMode
                  ? 'linear-gradient(135deg, rgba(6, 95, 70, 0.15) 0%, rgba(160, 112, 93, 0.1) 100%)'
                  : 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(251, 191, 36, 0.1) 100%)',
                boxShadow: isLightMode
                  ? '0 0 12px rgba(6, 95, 70, 0.3)'
                  : '0 0 15px rgba(6, 182, 212, 0.4), 0 0 30px rgba(251, 191, 36, 0.2)',
              }}
            >
              <svg className="w-6 h-6 sm:w-8 sm:h-8" viewBox="0 0 60 60">
                <path
                  d="M 18 50 Q 15 35 18 20 L 18 8 L 42 8 L 42 20 Q 45 35 42 50 Z"
                  fill={isLightMode ? '#0D7B5C' : '#fbbf24'}
                />
                <rect
                  x="12"
                  y="50"
                  width="36"
                  height="7"
                  rx="1"
                  fill={isLightMode ? '#6B4A3A' : '#0e7490'}
                />
                <ellipse
                  cx="30"
                  cy="53"
                  rx="10"
                  ry="3"
                  fill={isLightMode ? '#065F46' : '#06b6d4'}
                />
              </svg>
            </div>
            <div>
              <h1
                className={`text-lg sm:text-2xl md:text-3xl font-bold tracking-tight leading-none ${
                  isLightMode ? 'text-[#6B4A3A]' : 'text-white'
                }`}
              >
                Anatomy of an AI Agent
              </h1>
              <p
                className={`text-xs sm:text-sm md:text-base leading-snug mt-0.5 sm:mt-1 ${
                  isLightMode ? 'text-[#8B7355]' : 'text-white/70'
                }`}
              >
                LLMs power each component
              </p>
            </div>
          </div>
        </div>

        {/* Agent Origami Button and 3D Toggle - positioned lower on the left */}
        <div className="absolute left-4 sm:left-6 md:left-8 top-[72px] sm:top-32 z-50 flex gap-2">
          <Button
            onClick={() => setLocation('/learn/beginner/origami')}
            className={`gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold rounded-lg border-0 transition-all duration-300 ${
              isLightMode ? 'shimmer-button-light' : 'shimmer-button-dark'
            }`}
            size="sm"
            variant="ghost"
            style={{
              color: isLightMode ? '#FFFFFF' : '#08312A',
            }}
          >
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 relative z-10" />
            <span className="relative z-10">Agent Origami</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 relative z-10" />
          </Button>
        </div>

        {/* Main Content - Centered Demo */}
        <div className="flex flex-1 min-h-0 mb-2 relative">
          {/* Centered Circular Component Layout */}
          <div className="flex-1 flex justify-center">
            <div
              ref={containerRef}
              className="relative w-full flex items-center justify-center overflow-visible"
              style={{
                height: '100%',
                minHeight: '380px',
                paddingTop: '0px',
                paddingBottom: '0px',
              }}
            >
              {/* SVG Layer for Connection Lines - z-index lower than all tiles */}
              {/* Note: verticalOffset shifts the entire orbit system down to prevent header overlap */}
              {(() => {
                const verticalOffset = 0; // No offset - keep centered for circular layout
                const centerY = containerSize.height / 2 + verticalOffset;
                const centerX = containerSize.width / 2;
                return (
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    viewBox={`0 0 ${containerSize.width} ${containerSize.height}`}
                    preserveAspectRatio="none"
                    style={{ zIndex: 1 }}
                  >
                    <defs>
                      <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop
                          offset="0%"
                          stopColor={isLightMode ? '#065F46' : '#34d399'}
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="100%"
                          stopColor={isLightMode ? '#065F46' : '#34d399'}
                          stopOpacity="0.2"
                        />
                      </linearGradient>
                      <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop
                          offset="0%"
                          stopColor={isLightMode ? '#065F46' : '#34d399'}
                          stopOpacity="0.6"
                        />
                        <stop
                          offset="100%"
                          stopColor={isLightMode ? '#0D7B5C' : '#00C86B'}
                          stopOpacity="0.4"
                        />
                      </linearGradient>
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <filter id="glowStrong">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                          <feMergeNode in="coloredBlur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <filter id="glowYellow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feFlood floodColor="#FACC15" floodOpacity="0.6" result="glowColor" />
                        <feComposite
                          in="glowColor"
                          in2="coloredBlur"
                          operator="in"
                          result="softGlow"
                        />
                        <feMerge>
                          <feMergeNode in="softGlow" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      {/* Arrowhead marker */}
                      <marker
                        id="arrowhead"
                        markerWidth="8"
                        markerHeight="8"
                        refX="6"
                        refY="3"
                        orient="auto"
                        markerUnits="strokeWidth"
                      >
                        <polygon
                          points="0 0, 8 3, 0 6"
                          fill={isLightMode ? '#065F46' : '#34d399'}
                          opacity="0.7"
                        />
                      </marker>
                      <marker
                        id="arrowheadActive"
                        markerWidth="10"
                        markerHeight="10"
                        refX="7"
                        refY="4"
                        orient="auto"
                        markerUnits="strokeWidth"
                      >
                        <polygon
                          points="0 0, 10 4, 0 8"
                          fill={isLightMode ? '#065F46' : '#34d399'}
                          opacity="1"
                        />
                      </marker>
                    </defs>

                    {/* Connection lines - base layer always visible */}
                    {orbitComponents.map((_, index) => {
                      const pos = getCirclePosition(index, orbitComponents.length, orbitRadius);

                      return (
                        <line
                          key={`base-${index}`}
                          x1={centerX}
                          y1={centerY}
                          x2={centerX + pos.x}
                          y2={centerY + pos.y}
                          stroke={isLightMode ? '#065F46' : '#34d399'}
                          strokeWidth="1.5"
                          opacity="0.35"
                          style={{ transition: 'all 0.5s ease' }}
                        />
                      );
                    })}

                    {/* Highlighted lines for active/completed states with electricity effect */}
                    {orbitComponents.map((_, index) => {
                      const isActive = hasStarted && activeStep === index;
                      // A step is completed if we've moved past it (highestStep > index means we clicked Next from that step)
                      const isCompleted = hasStarted && highestStep > index;
                      // Show electricity on completed lines (when we're past that step)
                      const showElectricity = isCompleted;

                      if (!isActive && !isCompleted) return null;

                      const pos = getCirclePosition(index, orbitComponents.length, orbitRadius);
                      const lineLength = Math.sqrt(pos.x * pos.x + pos.y * pos.y);
                      const _dashLength = lineLength * 0.15;
                      const _gapLength = lineLength * 0.85;

                      return (
                        <g key={`highlight-${index}`}>
                          {/* Base highlighted line */}
                          <line
                            x1={centerX}
                            y1={centerY}
                            x2={centerX + pos.x}
                            y2={centerY + pos.y}
                            stroke={isLightMode ? '#065F46' : '#34d399'}
                            strokeWidth={isActive ? '2.5' : '3'}
                            opacity={isActive ? '0.9' : '0.5'}
                            filter={isActive ? 'url(#glow)' : 'none'}
                            style={{ transition: 'all 0.5s ease' }}
                          />
                          {/* Smooth electricity flowing effect for completed lines */}
                          {showElectricity && (
                            <line
                              x1={centerX + pos.x}
                              y1={centerY + pos.y}
                              x2={centerX}
                              y2={centerY}
                              stroke="#FACC15"
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeDasharray="30 20"
                              opacity="1"
                              className="electricity-flow"
                              style={{
                                filter: 'drop-shadow(0 0 4px #FACC15) drop-shadow(0 0 8px #FACC15)',
                              }}
                            />
                          )}
                        </g>
                      );
                    })}
                  </svg>
                );
              })()}

              {/* Energy Particles Layer - Shows flowing particles ONLY on active connection */}
              {hasStarted &&
                orbitComponents.map((comp, index) => {
                  const isActive = activeStep === index;
                  // Only show particles on the currently active component
                  if (!isActive) return null;

                  const pos = getCirclePosition(index, orbitComponents.length, orbitRadius);
                  const verticalOffset = 0;
                  const centerY = containerSize.height / 2 + verticalOffset;
                  const centerX = containerSize.width / 2;
                  const componentColor = getComponentColor(comp.bgColor);

                  return (
                    <EnergyParticles
                      key={`particles-${index}`}
                      sourceX={centerX}
                      sourceY={centerY}
                      targetX={centerX + pos.x}
                      targetY={centerY + pos.y}
                      color={componentColor}
                      isActive={isActive}
                    />
                  );
                })}

              {/* Center Component - LLM Sun with tile outline */}
              <div
                className="absolute top-1/2 left-1/2"
                style={{ zIndex: 25, transform: 'translate(-50%, -50%)' }}
              >
                <div
                  className="relative flex flex-col items-center p-3 rounded-xl border-2 shadow-lg"
                  style={{
                    background: isLightMode
                      ? 'linear-gradient(135deg, #FFFFFF 0%, #FAF3ED 100%)'
                      : 'linear-gradient(135deg, rgba(8, 49, 42, 1) 0%, rgba(15, 60, 50, 1) 100%)',
                    borderColor: isLightMode ? 'rgba(6, 95, 70, 0.4)' : 'rgba(52, 211, 153, 0.4)',
                  }}
                >
                  <div className="w-[55px] h-[55px] sm:w-[80px] sm:h-[80px]">
                    <MiniModelViewer
                      modelPath="/attached_assets/generated_images/3d_models/whale/rgb/mesh_textured-transformed.glb"
                      size={80}
                    />
                  </div>
                  <div className="mt-1 text-center">
                    <p
                      className={`text-xs font-bold ${isLightMode ? 'text-[#065F46]' : 'text-[#34d399]'}`}
                    >
                      Main LLM
                    </p>
                    <p className="text-[10px] text-muted-foreground">Core Intelligence</p>
                  </div>
                </div>
              </div>

              {/* Orbiting Components with Award-Winning Animations */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="absolute inset-0"
              >
                {orbitComponents.map((comp, index) => {
                  const Icon = comp.icon;
                  const isActive = activeStep === index;
                  const isCompleted = highestStep > index;
                  const pos = getCirclePosition(index, orbitComponents.length, orbitRadius);
                  const verticalOffset = 0;
                  const componentColor = getComponentColor(comp.bgColor);

                  return (
                    <motion.div
                      key={comp.name}
                      className="absolute top-1/2 left-1/2"
                      style={{
                        zIndex: isActive ? 20 : 15,
                      }}
                      initial={{
                        x: -(tileWidth / 2),
                        y: -(tileHeight / 2),
                        opacity: 0,
                        scale: 0.3,
                      }}
                      animate={{
                        x: pos.x - (tileWidth / 2),
                        y: pos.y + verticalOffset - (tileHeight / 2),
                        opacity: 1,
                        scale: 1,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 100,
                        damping: 15,
                        delay: index * 0.1,
                      }}
                    >
                      <Interactive3DTile
                        isActive={isActive}
                        color={componentColor}
                        onClick={() => handleComponentClick(index)}
                        index={index}
                      >
                        <motion.div
                          data-testid={`button-demo-component-${comp.name.toLowerCase()}`}
                          className="relative"
                        >
                          {/* Start Here Badge - static */}
                          <AnimatePresence>
                            {index === 0 && !hasStarted && (
                              <motion.div
                                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: 20, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                className="absolute -top-2 -right-16 sm:-right-24 px-1.5 sm:px-2 py-1 rounded-full text-[9px] sm:text-[10px] font-bold flex items-center gap-1 whitespace-nowrap shadow-lg z-[60]"
                                style={{
                                  background: `linear-gradient(135deg, ${componentColor} 0%, ${componentColor}DD 100%)`,
                                  color: '#FFFFFF',
                                  boxShadow: `0 4px 15px ${componentColor}60`,
                                }}
                              >
                                <Play className="w-2.5 h-2.5" />
                                Start Here!
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Static Glow effect for active component - no animation */}
                          <AnimatePresence>
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 0.5, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                className="absolute inset-[-8px] rounded-2xl blur-xl"
                                style={{
                                  background: `radial-gradient(circle, ${componentColor}80 0%, ${componentColor}20 70%, transparent 100%)`,
                                }}
                              />
                            )}
                          </AnimatePresence>

                          {/* Component card with fully opaque backgrounds */}
                          <motion.div
                            className={`
                              relative rounded-xl flex flex-col items-center gap-0
                              border-2 shadow-md overflow-hidden
                              ${isActive ? 'border-white shadow-2xl' : ''}
                            `}
                            style={{
                              width: `${tileWidth}px`,
                              height: `${tileHeight}px`,
                              background: isActive
                                ? `linear-gradient(135deg, ${componentColor} 0%, ${componentColor} 100%)`
                                : isLightMode
                                  ? isCompleted
                                    ? 'linear-gradient(135deg, #FAF3ED 0%, #F5EBE0 100%)'
                                    : 'linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)'
                                  : isCompleted
                                    ? 'linear-gradient(135deg, rgb(8, 49, 42) 0%, rgb(15, 60, 50) 100%)'
                                    : 'linear-gradient(135deg, rgb(15, 23, 42) 0%, rgb(30, 41, 59) 100%)',
                              borderColor: isActive ? 'white' : componentColor,
                              boxShadow: isActive
                                ? `0 0 40px ${componentColor}80, 0 10px 40px ${componentColor}40`
                                : `0 4px 20px ${componentColor}20`,
                            }}
                            whileHover={{
                              boxShadow: `0 0 30px ${componentColor}60, 0 10px 30px ${componentColor}30`,
                            }}
                          >
                            {/* Origami image with entrance animation - centered */}
                            <motion.div
                              className="flex-1 flex items-center justify-center w-full pt-2"
                              initial={{ scale: 0.5, opacity: 0, rotateY: -30 }}
                              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                              transition={{
                                type: 'spring',
                                stiffness: 200,
                                damping: 15,
                                delay: index * 0.08 + 0.2,
                              }}
                            >
                              {(() => {
                                const agentComp = getAgentComponent(comp.name);
                                return agentComp ? (
                                  <MiniModelViewer
                                    modelPath={getModelPath(agentComp.id)}
                                    fallbackSrc={getFallbackImage(agentComp.id)}
                                    size={tileImageSize}
                                  />
                                ) : (
                                  <Icon
                                    className={`w-14 h-14 ${isActive ? 'text-white' : comp.color}`}
                                  />
                                );
                              })()}
                            </motion.div>

                            <motion.span
                              className={`text-xs font-bold text-center leading-tight px-2 pb-2 w-full truncate ${isActive ? 'text-white' : 'text-card-foreground'}`}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.08 + 0.3 }}
                            >
                              {showCelebration && index === demoSteps.length - 1
                                ? '🎉 Complete!'
                                : comp.name}
                            </motion.span>

                            {/* Enhanced Celebration rings */}
                            <AnimatePresence>
                              {showCelebration && index === demoSteps.length - 1 && (
                                <>
                                  {[0, 1, 2].map((ringIndex) => (
                                    <motion.div
                                      key={ringIndex}
                                      className="absolute inset-0 rounded-xl border-2"
                                      style={{ borderColor: componentColor }}
                                      initial={{ scale: 1, opacity: 1 }}
                                      animate={{ scale: 2 + ringIndex * 0.3, opacity: 0 }}
                                      exit={{ opacity: 0 }}
                                      transition={{
                                        duration: 1.2,
                                        repeat: Infinity,
                                        delay: ringIndex * 0.2,
                                        ease: 'easeOut',
                                      }}
                                    />
                                  ))}
                                </>
                              )}
                            </AnimatePresence>

                            {/* Completed Checkmark - Enhanced with animation */}
                            <AnimatePresence>
                              {isCompleted && !isActive && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0, opacity: 0 }}
                                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-lg"
                                  style={{
                                    background: `linear-gradient(135deg, ${componentColor} 0%, ${componentColor}DD 100%)`,
                                    border: isLightMode
                                      ? '2px solid #FFFFFF'
                                      : '2px solid rgba(8, 49, 42, 1)',
                                    boxShadow: `0 2px 10px ${componentColor}60`,
                                  }}
                                >
                                  <motion.svg
                                    className="w-3.5 h-3.5"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="3"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    style={{ color: '#FFFFFF' }}
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 0.3, delay: 0.1 }}
                                  >
                                    <path d="M5 13l4 4L19 7" />
                                  </motion.svg>
                                </motion.div>
                              )}
                            </AnimatePresence>

                            {/* Active indicator - static, no animation */}
                            <AnimatePresence>
                              {isActive && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute -top-2 -right-2 w-5 h-5 rounded-full shadow-lg"
                                  style={{
                                    background: `linear-gradient(135deg, ${componentColor} 0%, ${componentColor}DD 100%)`,
                                    border: isLightMode
                                      ? '2px solid #FFFFFF'
                                      : '2px solid rgba(8, 49, 42, 1)',
                                    boxShadow: `0 2px 10px ${componentColor}60`,
                                  }}
                                />
                              )}
                            </AnimatePresence>

                            {/* Mini Nuclear Reactor icon for LLM-powered components */}
                            {comp.usesLLM && (
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <motion.div
                                      initial={{ scale: 0, opacity: 0 }}
                                      animate={{ scale: 1, opacity: 1 }}
                                      transition={{
                                        delay: index * 0.08 + 0.4,
                                        type: 'spring',
                                        stiffness: 300,
                                      }}
                                      className="absolute -bottom-1.5 -left-1.5 w-5 h-5 rounded-full flex items-center justify-center cursor-pointer shadow-md"
                                      style={{
                                        background: isLightMode
                                          ? 'linear-gradient(135deg, #065F46 0%, #0D7B5C 100%)'
                                          : 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                                        border: isLightMode
                                          ? '1.5px solid #FFFFFF'
                                          : '1.5px solid rgba(8, 49, 42, 1)',
                                      }}
                                      whileHover={{ scale: 1.2 }}
                                      whileTap={{ scale: 0.9 }}
                                    >
                                      <svg
                                        width="10"
                                        height="10"
                                        viewBox="0 0 60 60"
                                        className="relative z-10"
                                      >
                                        <path
                                          d="M 18 50 Q 15 35 18 20 L 18 8 L 42 8 L 42 20 Q 45 35 42 50 Z"
                                          fill={isLightMode ? '#D4A574' : '#fbbf24'}
                                          opacity="0.9"
                                        />
                                        <rect
                                          x="12"
                                          y="50"
                                          width="36"
                                          height="7"
                                          rx="1"
                                          fill={isLightMode ? '#6B4A3A' : '#0e7490'}
                                          opacity="0.9"
                                        />
                                        <ellipse
                                          cx="30"
                                          cy="53"
                                          rx="10"
                                          ry="3"
                                          fill={isLightMode ? '#065F46' : '#fbbf24'}
                                        />
                                      </svg>
                                    </motion.div>
                                  </TooltipTrigger>
                                  <TooltipContent
                                    side="top"
                                    className="max-w-[200px] text-center z-[100]"
                                  >
                                    <p className="text-xs font-medium">
                                      Can use its own fine-tuned LLM model optimized for this
                                      specific task
                                    </p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            )}
                          </motion.div>
                        </motion.div>
                      </Interactive3DTile>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Legend - bottom left */}
          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-40">
            <div
              className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-[10px] sm:text-xs"
              style={{
                background: isLightMode ? 'rgba(255, 255, 255, 0.9)' : 'rgba(8, 49, 42, 0.9)',
                border: isLightMode
                  ? '1px solid rgba(6, 95, 70, 0.3)'
                  : '1px solid rgba(6, 182, 212, 0.3)',
                backdropFilter: 'blur(4px)',
              }}
            >
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center"
                style={{
                  background: isLightMode
                    ? 'linear-gradient(135deg, #065F46 0%, #0D7B5C 100%)'
                    : 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                }}
              >
                <svg width="8" height="8" viewBox="0 0 60 60">
                  <path
                    d="M 18 50 Q 15 35 18 20 L 18 8 L 42 8 L 42 20 Q 45 35 42 50 Z"
                    fill={isLightMode ? '#D4A574' : '#fbbf24'}
                    opacity="0.9"
                  />
                  <rect
                    x="12"
                    y="50"
                    width="36"
                    height="7"
                    rx="1"
                    fill={isLightMode ? '#6B4A3A' : '#0e7490'}
                    opacity="0.9"
                  />
                  <ellipse
                    cx="30"
                    cy="53"
                    rx="10"
                    ry="3"
                    fill={isLightMode ? '#065F46' : '#fbbf24'}
                  />
                </svg>
              </div>
              <span className="text-muted-foreground">= Can use dedicated fine-tuned LLM</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Origami Content Section - Shows current component's origami details */}
      <div
        ref={origamiSectionRef}
        className="bg-card border-t border-border px-3 pl-4 sm:px-4 sm:pl-6 md:px-8 md:pl-10 py-6 sm:py-8"
      >
        <AnimatePresence mode="wait">
          {activeStep < orbitComponents.length &&
            (() => {
              const agentComp = getAgentComponent(orbitComponents[activeStep]?.name);
              if (!agentComp) return null;
              const componentColor = getComponentColor(orbitComponents[activeStep]?.bgColor);

              return (
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.98 }}
                  transition={{
                    type: 'spring',
                    stiffness: 100,
                    damping: 15,
                    mass: 0.8,
                  }}
                  className="max-w-6xl mx-auto"
                >
                  {/* Title and Meta */}
                  <motion.div
                    className="mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    <motion.div
                      className="flex items-center gap-3 mb-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                    >
                      <Badge
                        className="text-sm font-semibold"
                        style={{
                          background: componentColor + '15',
                          color: componentColor,
                          border: `1px solid ${componentColor}40`,
                        }}
                      >
                        {agentComp.difficulty}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="gap-1 text-sm"
                        style={{
                          color: componentColor,
                          borderColor: componentColor + '40',
                        }}
                      >
                        <Clock className="w-3 h-3" />
                        {agentComp.duration}
                      </Badge>
                    </motion.div>
                    <motion.h2
                      className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 break-words"
                      style={{ color: componentColor }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {agentComp.name}: {agentComp.origamiType}
                    </motion.h2>
                    <motion.p
                      className="text-base sm:text-lg text-muted-foreground break-words max-w-full"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 }}
                    >
                      {agentComp.shortDescription}
                    </motion.p>
                  </motion.div>

                  {/* Origami Image and Video - Same Row */}
                  <div className="flex flex-col lg:flex-row gap-6 mb-8 items-stretch">
                    {/* Origami Image with enhanced animation */}
                    <motion.div
                      className="flex justify-center items-stretch"
                      initial={{ opacity: 0, x: -50, rotateY: -15 }}
                      animate={{ opacity: 1, x: 0, rotateY: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 120,
                        damping: 20,
                        delay: 0.1,
                      }}
                    >
                      <motion.div
                        className="relative w-full max-w-[320px] sm:w-[280px] md:w-[320px] rounded-2xl overflow-hidden border-2 shadow-xl flex items-center justify-center"
                        style={{
                          background: isLightMode
                            ? 'linear-gradient(135deg, #FAF3ED 0%, #FFFFFF 100%)'
                            : 'linear-gradient(135deg, rgba(8, 49, 42, 0.8) 0%, rgba(15, 60, 50, 0.8) 100%)',
                          borderColor: componentColor + '50',
                        }}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: `0 20px 50px ${componentColor}40`,
                          borderColor: componentColor,
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      >
                        {/* Animated gradient overlay */}
                        <motion.div
                          className="absolute inset-0 pointer-events-none"
                          animate={{
                            background: [
                              `radial-gradient(circle at 30% 30%, ${componentColor}10 0%, transparent 50%)`,
                              `radial-gradient(circle at 70% 70%, ${componentColor}10 0%, transparent 50%)`,
                              `radial-gradient(circle at 30% 30%, ${componentColor}10 0%, transparent 50%)`,
                            ],
                          }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        />
                        <div className="w-full h-full relative z-10 flex items-center justify-center">
                          <MiniModelViewer
                            modelPath={getModelPath(agentComp.id)}
                            fallbackSrc={getFallbackImage(agentComp.id)}
                            size={160}
                          />
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Embedded YouTube Video */}
                    {agentComp.youtubeId && (
                      <motion.div
                        className="flex-1 max-w-xl aspect-video rounded-xl overflow-hidden shadow-lg"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        style={{
                          boxShadow: `0 10px 40px ${componentColor}30`,
                        }}
                      >
                        <iframe
                          width="100%"
                          height="100%"
                          src={`https://www.youtube-nocookie.com/embed/${agentComp.youtubeId}`}
                          title={`${agentComp.origamiType} Folding Tutorial`}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </motion.div>
                    )}
                  </div>

                  {/* Content Grid with Staggered Animations */}
                  <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8"
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1, delayChildren: 0.4 },
                      },
                    }}
                  >
                    {/* What It Does */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 30, scale: 0.95 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { type: 'spring', stiffness: 100, damping: 15 },
                        },
                      }}
                    >
                      <Card
                        className="p-4 sm:p-5 border-2 h-full transition-all duration-300 hover:shadow-lg"
                        style={{
                          borderColor: componentColor + '30',
                        }}
                      >
                        <h3
                          className="text-base sm:text-lg font-bold mb-3"
                          style={{ color: componentColor }}
                        >
                          🎯 What It Does
                        </h3>
                        <ul className="space-y-2">
                          {agentComp.whatItDoes.map((item, idx) => (
                            <motion.li
                              key={idx}
                              className="text-sm sm:text-base flex gap-2"
                              style={{ color: isLightMode ? '#6B4A3A' : '#FFFFFF' }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + idx * 0.05 }}
                            >
                              <span style={{ color: componentColor }} className="shrink-0">
                                •
                              </span>
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>

                    {/* Why It Matters */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 30, scale: 0.95 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { type: 'spring', stiffness: 100, damping: 15 },
                        },
                      }}
                    >
                      <Card
                        className="p-4 sm:p-5 border-2 h-full transition-all duration-300 hover:shadow-lg"
                        style={{
                          borderColor: componentColor + '30',
                        }}
                      >
                        <h3
                          className="text-base sm:text-lg font-bold mb-3"
                          style={{ color: componentColor }}
                        >
                          💡 Why It Matters
                        </h3>
                        <ul className="space-y-2">
                          {agentComp.whyItMatters.map((item, idx) => (
                            <motion.li
                              key={idx}
                              className="text-sm sm:text-base flex gap-2"
                              style={{ color: isLightMode ? '#6B4A3A' : '#FFFFFF' }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.55 + idx * 0.05 }}
                            >
                              <span style={{ color: componentColor }} className="shrink-0">
                                •
                              </span>
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>

                    {/* Key Concepts */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 30, scale: 0.95 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { type: 'spring', stiffness: 100, damping: 15 },
                        },
                      }}
                    >
                      <Card
                        className="p-4 sm:p-5 border-2 h-full transition-all duration-300 hover:shadow-lg"
                        style={{
                          borderColor: componentColor + '30',
                        }}
                      >
                        <h3
                          className="text-base sm:text-lg font-bold mb-3"
                          style={{ color: componentColor }}
                        >
                          📚 {agentComp.keyConceptsTitle}
                        </h3>
                        <ul className="space-y-2">
                          {agentComp.keyConcepts.map((item, idx) => (
                            <motion.li
                              key={idx}
                              className="text-sm sm:text-base flex gap-2"
                              style={{ color: isLightMode ? '#6B4A3A' : '#FFFFFF' }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.6 + idx * 0.05 }}
                            >
                              <span style={{ color: componentColor }} className="shrink-0">
                                •
                              </span>
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>

                    {/* Presentation Tips */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, y: 30, scale: 0.95 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: { type: 'spring', stiffness: 100, damping: 15 },
                        },
                      }}
                    >
                      <Card
                        className="p-4 sm:p-5 border-2 h-full transition-all duration-300 hover:shadow-lg"
                        style={{
                          borderColor: componentColor + '30',
                        }}
                      >
                        <h3
                          className="text-base sm:text-lg font-bold mb-3"
                          style={{ color: componentColor }}
                        >
                          🎤 Presentation Tips
                        </h3>
                        <ul className="space-y-2">
                          {agentComp.presentationTips.map((item, idx) => (
                            <motion.li
                              key={idx}
                              className="text-sm sm:text-base flex gap-2"
                              style={{ color: isLightMode ? '#6B4A3A' : '#FFFFFF' }}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.65 + idx * 0.05 }}
                            >
                              <span style={{ color: componentColor }} className="shrink-0">
                                •
                              </span>
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </Card>
                    </motion.div>
                  </motion.div>

                  {/* Technical Details */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 80,
                      damping: 15,
                      delay: 0.7,
                    }}
                  >
                    <Card
                      className="p-4 sm:p-5 border-2 transition-all duration-300 hover:shadow-lg"
                      style={{
                        borderColor: componentColor + '30',
                      }}
                    >
                      <h3
                        className="text-base sm:text-lg font-bold mb-3"
                        style={{ color: componentColor }}
                      >
                        ⚙️ Technical Details
                      </h3>
                      <p
                        className="text-sm sm:text-base leading-relaxed"
                        style={{ color: isLightMode ? '#6B4A3A' : '#FFFFFF' }}
                      >
                        {agentComp.technicalDetails}
                      </p>
                    </Card>
                  </motion.div>
                </motion.div>
              );
            })()}
        </AnimatePresence>
      </div>
    </>
  );
}
