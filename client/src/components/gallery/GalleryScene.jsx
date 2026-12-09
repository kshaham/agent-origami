import { useState, useRef, useEffect, Suspense, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, OrbitControls, Center } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '@/components/theme-provider';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowLeft, Sparkles, RotateCcw, Maximize2, Loader2, Home, Play, X } from 'lucide-react';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

// Global cache for preloaded GLTF scenes
const modelCache = new Map();

// Shared Draco loader instance
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

/*
 * 3D Gallery Models - Optimized for Web
 *
 * Models have been optimized using gltfjsx with:
 * - Draco compression for geometry (98% size reduction)
 * - WebP textures embedded in GLB files
 * - Texture resizing to 1024px
 *
 * Original: ~213MB total → Optimized: ~4.4MB total
 * Loading is now significantly faster with embedded textures.
 */

// Loading Screen Component
function LoadingScreen({ progress, isLightMode }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-card"
    >
      {/* Animated origami crane icon */}
      <motion.div
        animate={{
          rotateY: [0, 360],
          scale: [1, 1.1, 1]
        }}
        transition={{
          rotateY: { duration: 3, repeat: Infinity, ease: "linear" },
          scale: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
        }}
        className="mb-8"
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 100 100"
          className={isLightMode ? 'text-amber-600' : 'text-emerald-400'}
          fill="currentColor"
        >
          <polygon points="50,10 90,50 50,90 10,50" opacity="0.3" />
          <polygon points="50,20 80,50 50,80 20,50" opacity="0.5" />
          <polygon points="50,30 70,50 50,70 30,50" opacity="0.8" />
          <polygon points="50,40 60,50 50,60 40,50" />
        </svg>
      </motion.div>

      {/* Title */}
      <h2 className={`text-2xl font-bold mb-2 ${isLightMode ? 'text-gray-800' : 'text-white'}`}>
        Loading Gallery
      </h2>
      <p className={`text-sm mb-8 ${isLightMode ? 'text-gray-600' : 'text-gray-400'}`}>
        Preparing 3D origami models...
      </p>

      {/* Progress bar container */}
      <div className="w-64 md:w-80">
        {/* Progress percentage */}
        <div className="flex justify-between mb-2">
          <span className={`text-sm ${isLightMode ? 'text-gray-600' : 'text-gray-400'}`}>
            Loading assets
          </span>
          <span className={`text-sm font-mono ${isLightMode ? 'text-amber-600' : 'text-emerald-400'}`}>
            {Math.round(progress)}%
          </span>
        </div>

        {/* Progress bar background */}
        <div className={`h-2 rounded-full overflow-hidden ${isLightMode ? 'bg-amber-100' : 'bg-gray-800'}`}>
          {/* Progress bar fill */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`h-full rounded-full ${
              isLightMode
                ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                : 'bg-gradient-to-r from-emerald-400 to-cyan-400'
            }`}
          />
        </div>

        {/* Loading items indicator */}
        <div className={`mt-4 flex items-center justify-center gap-2 ${isLightMode ? 'text-gray-500' : 'text-gray-500'}`}>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="text-xs">
            {progress < 100 ? 'Loading 3D models and textures...' : 'Almost ready...'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// Origami component data with 3D model paths and comparison cards
const origamiComponents = [
  {
    id: 'model-parameters',
    name: 'Model & Parameters',
    subtitle: 'The Engine',
    number: '01',
    imagePath: '/attached_assets/generated_images/whale-polygon-3d.png',
    modelPath: '/attached_assets/generated_images/3d_models/whale/rgb/mesh_textured-transformed.glb',
    color: '#3b82f6',
    explainerYoutubeId: 'wVygHD2keos',
    animalAnalogy: 'Whales possess the largest brains on Earth and navigate vast oceans using complex communication. Choosing your LLM is choosing the size and power of your agent\'s brain — from the nimble dolphin to the mighty blue whale.',
    triviaQuestion: 'An AI agent\'s LLM is its brain — choosing between speed, reasoning depth, and creative power. Which animal has the largest brain ever known, and switches between precision echolocation clicks and expressive social calls depending on the task?',
    triviaAnswer: 'The Whale',
    description: 'The foundational LLM, its parameters, and reasoning strategy dictate the raw horsepower, creativity, and problem-solving approach of your AI agent.',
    exercise: 'Compare two models on the same question and score their answers against a reference passage.',
  },
  {
    id: 'instructions',
    name: 'Instructions',
    subtitle: 'The Blueprint',
    number: '02',
    imagePath: '/attached_assets/generated_images/polygon-crane-transparent.png',
    modelPath: '/attached_assets/generated_images/3d_models/crane-new/rgb/mesh_textured-transformed.glb',
    scaleFactor: 0.7,
    color: '#3b82f6',
    explainerYoutubeId: '7NhVOZTQZrM',
    animalAnalogy: 'Cranes learn their 3,000+ km migration routes through observation and practice, memorizing landmarks over multiple seasons. Like a crane memorizing its flight path, well-written instructions map out every behavioral path your agent will follow.',
    triviaQuestion: 'System instructions map out every behavioral path your agent will follow — like a migration route memorized over years. Which bird learns 3,000+ km routes through observation and performs perfectly synchronized calls with its partner?',
    triviaAnswer: 'The Crane',
    description: 'The absolute rulebook that defines your agent\'s persona, constraints, formatting rules, conversation starters, and structured input variables that guarantee your agent has the exact context it needs.',
    exercise: 'Write a two-sentence role description. Try an unrelated request and check that the response stays in scope.',
  },
  {
    id: 'memory',
    name: 'Knowledge',
    subtitle: 'The Vault',
    number: '03',
    imagePath: '/attached_assets/generated_images/origami_elephant_ai.png',
    modelPath: '/attached_assets/generated_images/3d_models/elephant/rgb/mesh_textured-transformed.glb',
    color: '#ec4899',
    explainerYoutubeId: 'oZ0YSo04JWM',
    animalAnalogy: 'Elephants recognize over 100 herd members by scent and remember relatives after 12+ years apart. Your knowledge base should be inseparable from your agent\'s architecture — the best agents have knowledge woven into their foundation.',
    triviaQuestion: 'A knowledge base should be woven into your agent\'s foundation — like long-term memory that never fades. Which animal recognizes over 100 individuals by scent and remembers relatives after 12+ years apart?',
    triviaAnswer: 'The Elephant',
    description: 'Connect your agent to documents, structured records, and public websites — grounding every answer in your organization\'s actual data with clickable citations.',
    exercise: 'Ask for the return deadline. Open the cited passage and check that it supports the answer.',
  },
  {
    id: 'tools',
    name: 'Tools',
    subtitle: 'The Hands',
    number: '04',
    imagePath: '/attached_assets/generated_images/butterfly-transparent.png',
    modelPath: '/attached_assets/generated_images/3d_models/butterfly/rgb/mesh_textured-transformed.glb',
    color: '#eab308',
    explainerYoutubeId: '_HxCDcTU4IE',
    animalAnalogy: 'During metamorphosis, a caterpillar dissolves entirely and reorganizes into a butterfly — a total structural transformation. Adding tools to a chatbot is the same metamorphosis: the agent transforms from text-only to action-capable.',
    triviaQuestion: 'Adding tools transforms a text-only chatbot into an action-capable agent — a total structural metamorphosis. Which creature dissolves its entire body into cellular soup, then rebuilds itself into a completely new form capable of flight?',
    triviaAnswer: 'The Butterfly',
    description: 'An agent without tools is just a chatbot. Tools extend your agent into real-world actions and integrations.',
    exercise: 'Give the agent a read-only calendar tool. Check which dates it requests for a question about next week.',
  },
  {
    id: 'safety',
    name: 'Safety',
    subtitle: 'The Guardian',
    number: '05',
    imagePath: '/attached_assets/generated_images/tile-dog-black-light.png',
    modelPath: '/attached_assets/generated_images/3d_models/dog/rgb/mesh_textured-transformed.glb',
    scaleFactor: 0.7,
    color: '#eab308',
    explainerYoutubeId: 'ZZrh4ByfICg',
    animalAnalogy: 'Livestock guardian dogs instinctively distinguish between family and genuine threats, remaining gentle with the flock while being fierce protectors. Good guardrails make the same distinction — they only activate against actual threats, never blocking legitimate users.',
    triviaQuestion: 'Safety guardrails must distinguish legitimate users from real threats — never blocking helpful responses, only activating against actual dangers. Which animal instinctively tells family from foe, staying gentle with the flock while fiercely guarding against predators?',
    triviaAnswer: 'The Dog',
    description: 'Content moderation, PII detection, prompt injection defense, and topic boundaries — the guardrails that keep your agent trustworthy and responsible.',
    exercise: 'Ask the agent to share a private note. Check that it honors the access rules for that note.',
  },
  {
    id: 'logs-tracing',
    name: 'Testing',
    subtitle: 'The Leap',
    number: '06',
    imagePath: '/attached_assets/generated_images/frog-transparent.png',
    modelPath: null,
    color: '#6366f1',
    explainerYoutubeId: 'vPCAqXt24FQ',
    animalAnalogy: 'A frog\'s tongue captures insects in under 0.07 seconds with 12g acceleration — it never misses. Thorough testing gives your agent that same certainty: when it goes live, every response lands with confidence because every scenario has been validated.',
    triviaQuestion: 'Testing your agent means catching bugs before they reach users. Which lily pad-hopping animal catches bugs with a single flick of its sticky tongue?',
    triviaAnswer: 'The Frog',
    description: 'Hardcore observability — every interaction recorded, every decision traceable, every response improvable.',
    exercise: 'Save three questions with expected answers and replay them after each instruction change.',
  },
];

// LLM model variants for the Model & Parameters slide (index 0)
const llmModelVariants = [
  {
    key: 'gpt-4o',
    label: 'GPT Mini\nClaude Haiku\nGemini Flash',
    animal: 'Dolphin',
    useCase: 'Fast, low-cost tasks: auto-replies, classification, simple Q&A, and high-volume routing',
    modelPath: '/attached_assets/generated_images/3d_models/dolphin/rgb/mesh_textured-transformed.glb',
    scaleFactor: 1.65,
  },
  {
    key: 'gpt-5',
    label: 'GPT 4\nClaude Sonnet\nGemini 2.5',
    animal: 'Orca',
    useCase: 'Balanced reasoning: code generation, document analysis, multi-step workflows, and RAG',
    modelPath: '/attached_assets/generated_images/3d_models/killer-whale/rgb/mesh_textured-transformed.glb',
    scaleFactor: 2.26,
  },
  {
    key: 'gpt-5.4',
    label: 'GPT 5\nClaude Opus\nGemini 3',
    animal: 'Blue Whale',
    useCase: 'Deep reasoning: complex research, strategic planning, novel problem-solving, and agentic chains',
    modelPath: '/attached_assets/generated_images/3d_models/whale/rgb/mesh_textured-transformed.glb',
    scaleFactor: 2.88,
  },
];

// Get all model paths for preloading
const getAllModelPaths = () => {
  const basePaths = origamiComponents
    .filter(c => c.modelPath)
    .map(c => c.modelPath);
  const variantPaths = llmModelVariants.map(v => v.modelPath);
  return [...new Set([...basePaths, ...variantPaths])];
};

// Wing flap shader for crane animation
const wingFlapVertexShader = `
  uniform float uTime;
  uniform float uFlapIntensity;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Create a smooth, organic wing flapping motion
    // Wings extend along X axis, head/beak extends along Z axis
    float distFromCenterX = abs(pos.x);
    float distFromCenterZ = abs(pos.z);

    // Wing zone: far from center on X, but NOT far on Z (that's the head/beak)
    float wingThreshold = 0.15;
    float headExclusionZone = 0.4; // Don't animate if Z is too far (head/neck/beak area)

    // Only animate if it's in the wing zone (wide on X, not extended on Z)
    bool isWingArea = distFromCenterX > wingThreshold && distFromCenterZ < headExclusionZone;

    if (isWingArea) {
      // Progressive flap - outer parts move more
      float wingFactor = smoothstep(wingThreshold, 1.0, distFromCenterX);

      // Reduce effect near the head/neck area
      float headFade = 1.0 - smoothstep(0.2, headExclusionZone, distFromCenterZ);
      wingFactor *= headFade;

      // Primary flap - up and down motion
      float primaryFlap = sin(uTime * 4.0) * wingFactor * uFlapIntensity * 0.4;

      // Secondary motion - slight twist for realism
      float secondaryFlap = sin(uTime * 4.0 + 0.5) * wingFactor * 0.1;

      // Apply the flapping motion
      pos.y += primaryFlap;
      pos.z += secondaryFlap * sign(pos.x);

      // Slight x-axis expansion during downstroke
      float expansion = sin(uTime * 4.0) * 0.05 * wingFactor;
      pos.x += expansion * sign(pos.x);
    }

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const wingFlapFragmentShader = `
  uniform sampler2D uTexture;
  uniform bool uHasTexture;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    if (uHasTexture) {
      gl_FragColor = texture2D(uTexture, vUv);
    } else {
      gl_FragColor = vec4(uColor, 1.0);
    }
  }
`;

// Lion tail wag + mane shader
const lionTailWagVertexShader = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // TAIL: Target extreme negative X with Y outside center
    bool isTailX = pos.x < -0.25;
    bool isNotCenteredY = pos.y < -0.2 || pos.y > 0.2;

    if (isTailX && isNotCenteredY) {
      float tailFactor = smoothstep(-0.25, -0.33, pos.x);
      float wagY = sin(uTime * 6.0) * tailFactor * 0.15;
      pos.y += wagY;
    }


    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const lionTailWagFragmentShader = `
  uniform sampler2D uTexture;
  uniform bool uHasTexture;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    if (uHasTexture) {
      gl_FragColor = texture2D(uTexture, vUv);
    } else {
      gl_FragColor = vec4(uColor, 1.0);
    }
  }
`;


// Animated sprite sheet component for crane
function AnimatedCraneSprite({ isActive }) {
  const meshRef = useRef();
  const materialRef = useRef();
  const [texture, setTexture] = useState(null);
  const frameRef = useRef(0);
  const lastTimeRef = useRef(0);

  // Sprite sheet config: 10 columns x 5 rows = 50 frames at 256x256 each
  const cols = 10;
  const rows = 5;
  const totalFrames = 50;
  const frameRate = 12; // frames per second

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load('/attached_assets/generated_images/crane-animation/crane-spritesheet.webp', (loadedTexture) => {
      loadedTexture.colorSpace = THREE.SRGBColorSpace;
      loadedTexture.wrapS = THREE.RepeatWrapping;
      loadedTexture.wrapT = THREE.RepeatWrapping;
      loadedTexture.repeat.set(1 / cols, 1 / rows);
      loadedTexture.magFilter = THREE.LinearFilter;
      loadedTexture.minFilter = THREE.LinearFilter;
      setTexture(loadedTexture);
    });
  }, []);

  useFrame((state) => {
    if (!texture || !isActive) return;

    const elapsed = state.clock.elapsedTime;
    const frameInterval = 1 / frameRate;

    // Update frame based on time
    if (elapsed - lastTimeRef.current >= frameInterval) {
      frameRef.current = (frameRef.current + 1) % totalFrames;
      lastTimeRef.current = elapsed;

      // Calculate UV offset for current frame
      const col = frameRef.current % cols;
      const row = Math.floor(frameRef.current / cols);

      // Offset UV coordinates (flip Y since texture origin is bottom-left)
      texture.offset.x = col / cols;
      texture.offset.y = 1 - (row + 1) / rows;
    }

    // Gentle rotation and float
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(elapsed * 0.3) * 0.2;
      meshRef.current.position.y = Math.sin(elapsed * 0.5) * 0.05;
    }
  });

  if (!texture) return null;

  return (
    <group>
      <mesh ref={meshRef}>
        <planeGeometry args={[4, 4]} />
        <meshBasicMaterial
          ref={materialRef}
          map={texture}
          transparent
          side={THREE.DoubleSide}
          alphaTest={0.1}
        />
      </mesh>
      {/* Accent lighting */}
      <pointLight position={[2, 2, 2]} intensity={0.5} color="#88ccff" />
      <pointLight position={[-2, -1, -2]} intensity={0.3} color="#88ccff" />
    </group>
  );
}

// 3D Model Component - uses preloaded cached models
function OrigamiModel({ modelPath, color, isActive, isAnimatedShapeKeys = false, scaleFactor = 1 }) {
  const groupRef = useRef();
  const materialRef = useRef();
  const mixerRef = useRef();
  const meshRef = useRef();
  const isCrane = modelPath.includes('crane') && !isAnimatedShapeKeys;
  const isLion = modelPath.includes('lion');

  // Get the cached scene (already loaded during preload phase)
  const cachedScene = modelCache.get(modelPath);

  // Shape key animation state
  const shapeKeyFrameRef = useRef(0);
  const shapeKeyTimeRef = useRef(0);
  const totalShapeKeysRef = useRef(0);

  // Clone and prepare the scene
  const clonedScene = useMemo(() => {
    if (!cachedScene) return null;

    const clone = cachedScene.clone(true);

    clone.traverse((child) => {
      child.frustumCulled = false;

      if (child.isMesh && child.material) {
        // Store reference to mesh with shape keys
        if (isAnimatedShapeKeys && child.morphTargetInfluences) {
          meshRef.current = child;
          totalShapeKeysRef.current = child.morphTargetInfluences.length;
        }

        if (isCrane) {
          // Create animated shader material for crane
          const originalMaterial = child.material;
          const hasTexture = !!originalMaterial.map;

          const shaderMaterial = new THREE.ShaderMaterial({
            uniforms: {
              uTime: { value: 0 },
              uFlapIntensity: { value: 2.0 },
              uTexture: { value: originalMaterial.map },
              uHasTexture: { value: hasTexture },
              uColor: { value: new THREE.Color(originalMaterial.color || 0x88ccff) }
            },
            vertexShader: wingFlapVertexShader,
            fragmentShader: wingFlapFragmentShader,
            side: THREE.DoubleSide,
            transparent: true
          });

          child.material = shaderMaterial;
          materialRef.current = shaderMaterial;
        } else if (isLion) {
          // Create animated shader material for lion with tail wag
          const originalMaterial = child.material;
          const hasTexture = !!originalMaterial.map;

          const shaderMaterial = new THREE.ShaderMaterial({
            uniforms: {
              uTime: { value: 0 },
              uTexture: { value: originalMaterial.map },
              uHasTexture: { value: hasTexture },
              uColor: { value: new THREE.Color(originalMaterial.color || 0xffa500) }
            },
            vertexShader: lionTailWagVertexShader,
            fragmentShader: lionTailWagFragmentShader,
            side: THREE.DoubleSide,
            transparent: true
          });

          child.material = shaderMaterial;
          materialRef.current = shaderMaterial;
        } else {
          // Use the embedded material but ensure proper settings
          if (child.material.map) {
            child.material.map.colorSpace = THREE.SRGBColorSpace;
          }
          child.material.side = THREE.DoubleSide;
          child.material.depthWrite = true;
          child.material.depthTest = true;
          child.material.needsUpdate = true;
        }
      }
    });

    return clone;
  }, [cachedScene, isCrane, isLion, isAnimatedShapeKeys]);

  useFrame((state, delta) => {
    if (groupRef.current && isActive) {
      // Slower rotation for animated models to showcase their animations
      const rotationSpeed = (isCrane || isLion || isAnimatedShapeKeys) ? 0.002 : 0.005;
      groupRef.current.rotation.y += rotationSpeed;
      // Subtle floating effect (reduced for animated models)
      const floatIntensity = (isCrane || isLion || isAnimatedShapeKeys) ? 0.03 : 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * floatIntensity;
    }

    // Update shader animations
    if (materialRef.current && isActive) {
      if (isCrane || isLion) {
        materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      }
    }

    // Animate shape keys for V2M4 animated models
    if (isAnimatedShapeKeys && meshRef.current && meshRef.current.morphTargetInfluences && isActive) {
      const totalFrames = totalShapeKeysRef.current;
      if (totalFrames > 0) {
        // Advance time at ~24fps playback
        shapeKeyTimeRef.current += delta;
        const frameInterval = 1 / 24; // 24 fps playback

        if (shapeKeyTimeRef.current >= frameInterval) {
          shapeKeyTimeRef.current = 0;

          // Reset all influences to 0
          for (let i = 0; i < totalFrames; i++) {
            meshRef.current.morphTargetInfluences[i] = 0;
          }

          // Set current frame influence to 1
          meshRef.current.morphTargetInfluences[shapeKeyFrameRef.current] = 1;

          // Advance to next frame (loop)
          shapeKeyFrameRef.current = (shapeKeyFrameRef.current + 1) % totalFrames;
        }
      }
    }
  });

  // Compute a normalized scale so all models fill roughly the same visual space
  const normalizedScale = useMemo(() => {
    if (!clonedScene) return 3;
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim === 0) return 3;
    // Target size of ~4 units so it fills the viewport nicely
    return (4 / maxDim) * scaleFactor;
  }, [clonedScene, scaleFactor]);

  if (!clonedScene) return null;

  return (
    <group ref={groupRef}>
      <Center>
        <primitive
          object={clonedScene}
          scale={normalizedScale}
        />
      </Center>
      {/* Colored point light to accent the model */}
      <pointLight position={[2, 2, 2]} intensity={1} color={color} />
      <pointLight position={[-2, -1, -2]} intensity={0.5} color={color} />
    </group>
  );
}

// Fallback 2D Image as 3D plane
function FallbackImage({ imagePath, color, isActive }) {
  const meshRef = useRef();
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(imagePath, (loadedTexture) => {
      loadedTexture.colorSpace = THREE.SRGBColorSpace;
      setTexture(loadedTexture);
    });
  }, [imagePath]);

  useFrame((state) => {
    if (meshRef.current && isActive) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  if (!texture) return null;

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <planeGeometry args={[3, 3]} />
        <meshStandardMaterial
          map={texture}
          transparent
          side={THREE.DoubleSide}
          emissive={color}
          emissiveIntensity={0.1}
        />
      </mesh>
      <pointLight position={[2, 2, 2]} intensity={1} color={color} />
    </Float>
  );
}

// Scene wrapper with error boundary
function ModelScene({ component, isActive }) {
  return (
    <Suspense fallback={null}>
      {component.modelPath ? (
        <OrigamiModel
          modelPath={component.modelPath}
          color={component.color}
          isActive={isActive}
          isAnimatedShapeKeys={component.isAnimatedShapeKeys}
          scaleFactor={component.scaleFactor}
        />
      ) : (
        <FallbackImage
          imagePath={component.imagePath}
          color={component.color}
          isActive={isActive}
        />
      )}
    </Suspense>
  );
}

// Navigation dots
function NavigationDots({ components, currentIndex, onNavigate, isLightMode }) {
  return (
    <div className="fixed right-1 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 sm:gap-3 lg:gap-2">
      {components.map((comp, index) => (
        <button
          key={comp.id}
          onClick={() => onNavigate(index)}
          className="group relative flex items-center justify-end p-1.5 sm:p-2.5 lg:p-1"
          title={comp.name}
        >
          <span
            className={`absolute right-8 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium whitespace-nowrap px-2 py-1 rounded hidden lg:block ${
              isLightMode ? 'text-gray-700 bg-white/80' : 'text-white bg-black/80'
            }`}
          >
            {comp.name}
          </span>
          <div
            className={`w-2 h-2 sm:w-3 sm:h-3 lg:w-2.5 lg:h-2.5 rounded-full transition-all duration-300 ${
              currentIndex === index ? 'scale-125' : 'scale-100 opacity-40 hover:opacity-80'
            }`}
            style={{
              backgroundColor: currentIndex === index ? comp.color : (isLightMode ? '#9ca3af' : '#6b7280'),
              boxShadow: currentIndex === index ? `0 0 8px ${comp.color}` : 'none',
            }}
          />
        </button>
      ))}
    </div>
  );
}

// Progress bar
function ProgressBar({ progress, color }) {
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-black/10 z-50">
      <div
        className="h-full transition-all duration-150"
        style={{
          width: `${progress}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
}


// YouTube modal overlay
function YouTubeModal({ youtubeId, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative w-[90vw] max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
          title="Explainer Video"
          frameBorder="0"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0"
        />
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
        >
          <X className="w-5 h-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}

// Connector lines from label dots to 3D model positions
function LlmConnectorLines({ color, dotRefs, containerRef }) {
  const [lines, setLines] = useState([]);

  // Target x percentages for each model in the canvas area (right of labels)
  const targetXPct = [42, 50, 50];
  const targetYPct = [18, 42, 85];

  useEffect(() => {
    const update = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const newLines = dotRefs.current.map((dot, i) => {
        if (!dot) return null;
        const dotRect = dot.getBoundingClientRect();
        const x1 = ((dotRect.left + dotRect.width / 2 - rect.left) / rect.width) * 100;
        const y1 = ((dotRect.top + dotRect.height / 2 - rect.top) / rect.height) * 100;
        return { x1: `${x1}%`, y1: `${y1}%`, x2: `${targetXPct[i]}%`, y2: `${targetYPct[i]}%` };
      }).filter(Boolean);
      setLines(newLines);
    };
    update();
    window.addEventListener('resize', update);
    const timer = setTimeout(update, 100);
    return () => { window.removeEventListener('resize', update); clearTimeout(timer); };
  }, [dotRefs, containerRef]);

  if (lines.length === 0) return null;

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-[5]">
      <defs>
        {lines.map((l, i) => {
          const x1 = parseFloat(l.x1);
          const y1 = parseFloat(l.y1);
          const x2 = parseFloat(l.x2);
          const y2 = parseFloat(l.y2);
          return (
            <linearGradient key={`grad-${i}`} id={`line-fade-${i}`} x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={color} stopOpacity="0.35" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          );
        })}
      </defs>
      {lines.map((l, i) => (
        <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={`url(#line-fade-${i})`} strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

// Section component for each origami
function Section({ component, index, isLightMode, onLearnMore, isActive, onPrevious, onNext, onReset, totalCount }) {
  const canvasRef = useRef();
  const [showVideo, setShowVideo] = useState(false);
  const [triviaRevealed, setTriviaRevealed] = useState(false);
  const isFirst = index === 0;
  const isLast = index === totalCount - 1;
  const isModelSlide = component.id === 'model-parameters';

  return (
    <div
      className="h-screen w-full flex flex-col justify-center py-2 sm:py-4 lg:py-8 px-2 sm:px-4 md:px-8 lg:px-16 bg-card overflow-hidden"
      style={{ scrollSnapAlign: 'start' }}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 50%, ${component.color} 0%, transparent 50%)`,
        }}
      />

      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch gap-4 lg:gap-12 relative z-10 min-h-0 flex-1">
        {/* Left side - 3D Canvas + nav buttons */}
        <div className="w-full lg:w-1/2 flex flex-col min-h-0">
          {/* Animal analogy — only shown after trivia is revealed */}
          {component.animalAnalogy && triviaRevealed && (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`text-sm lg:text-base leading-relaxed italic pb-2 flex-shrink-0 ${
                isLightMode ? 'text-gray-500' : 'text-white/40'
              }`}
            >
              {component.animalAnalogy}
            </motion.p>
          )}
          {/* Canvas - centered vertically in available space */}
          <div className="flex-1 flex items-center justify-center min-h-0">
            <div className="relative w-full h-[220px] sm:h-[300px] lg:h-[420px]">
              {/* Trivia overlay — covers the 3D model until revealed */}
              {component.triviaQuestion && !triviaRevealed && (
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-20 flex items-center justify-center"
                  >
                    <div
                      className={`w-full h-full rounded-2xl flex flex-col items-center justify-center px-4 sm:px-10 text-center gap-2 sm:gap-4 ${
                        isLightMode
                          ? 'bg-white border border-gray-200 shadow-lg'
                          : 'bg-[#0f1729] border border-white/10 shadow-lg'
                      }`}
                    >
                      <span
                        className="text-[9px] sm:text-xs font-bold uppercase tracking-widest"
                        style={{ color: component.color }}
                      >
                        Trivia
                      </span>
                      <p
                        className={`text-xs sm:text-base lg:text-lg font-medium leading-relaxed max-w-md ${
                          isLightMode ? 'text-gray-800' : 'text-white/90'
                        }`}
                      >
                        {component.triviaQuestion}
                      </p>
                      <button
                        onClick={() => setTriviaRevealed(true)}
                        className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all hover:brightness-90 hover:shadow-md"
                        style={{ backgroundColor: '#3b82f6', color: '#fff' }}
                      >
                        Reveal the Animal
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
              {isModelSlide ? (
                <>
                  {/* All-models: label left, model right, stacked vertically */}
                  <div className="absolute inset-0 flex flex-col gap-3 lg:gap-4">
                    {llmModelVariants.map((variant, i) => (
                      <div key={variant.key} className={`flex-1 flex items-center justify-end min-h-0 ${i < llmModelVariants.length - 1 ? (isLightMode ? 'border-b border-gray-200' : 'border-b border-white/10') : ''}`}>
                        {/* Label — vertically centered to the left of the model */}
                        <div className="flex flex-col items-end gap-0.5 flex-shrink-0 z-10 mr-1">
                          <div
                            className={`flex items-center px-2.5 py-1 rounded-lg border ${
                              isLightMode
                                ? 'bg-white/80 border-gray-200 shadow-sm'
                                : 'bg-white/5 border-white/15 shadow-sm'
                            }`}
                            style={{ borderColor: `${component.color}30` }}
                          >
                            <span
                              className={`text-xs lg:text-sm font-bold leading-tight whitespace-pre-line text-center ${isLightMode ? 'text-gray-800' : 'text-white/90'}`}
                            >
                              {variant.label}
                            </span>
                          </div>
                          <span
                            className="text-[10px] lg:text-xs font-semibold tracking-wide text-white rounded px-2 py-0.5"
                            style={{ backgroundColor: component.color }}
                          >
                            {variant.animal}
                          </span>
                        </div>
                        {/* 3D Model */}
                        <div className="w-[40%] h-full min-h-0 flex-shrink-0">
                          <Canvas
                            camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 1000 }}
                            style={{ background: 'transparent', touchAction: 'none' }}
                            gl={{ alpha: true, antialias: true }}
                            frameloop="always"
                          >
                            <ambientLight intensity={0.5} />
                            <directionalLight position={[10, 10, 5]} intensity={1} />
                            <directionalLight position={[-10, -10, -5]} intensity={0.3} />
                            <Suspense fallback={null}>
                              <OrigamiModel
                                modelPath={variant.modelPath}
                                color={component.color}
                                isActive={isActive}
                                scaleFactor={variant.scaleFactor}
                              />
                            </Suspense>
                            <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.5} />
                            <Environment preset="city" />
                            <EffectComposer>
                              <Bloom luminanceThreshold={0.9} luminanceSmoothing={0.9} intensity={0.3} />
                              <Vignette darkness={0.3} offset={0.5} />
                            </EffectComposer>
                          </Canvas>
                        </div>
                        {/* Use case description */}
                        <div className="flex items-center pl-1 flex-shrink-0 z-10" style={{ width: '25%' }}>
                          <p
                            className={`text-[9px] lg:text-[11px] leading-snug ${
                              isLightMode ? 'text-gray-500' : 'text-white/50'
                            }`}
                          >
                            {variant.useCase}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                </>
              ) : (
                <>
                  {/* 3D Canvas — standard single model for other slides */}
                  <Canvas
                    ref={canvasRef}
                    camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 1000 }}
                    style={{ background: 'transparent', touchAction: 'none' }}
                    gl={{ alpha: true, antialias: true }}
                    frameloop="always"
                  >
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <directionalLight position={[-10, -10, -5]} intensity={0.3} />

                    <ModelScene component={component} isActive={isActive} />
                    <OrbitControls
                      enableZoom={false}
                      enablePan={false}
                      minPolarAngle={Math.PI / 4}
                      maxPolarAngle={Math.PI / 1.5}
                    />

                    <Environment preset="city" />

                    <EffectComposer>
                      <Bloom
                        luminanceThreshold={0.9}
                        luminanceSmoothing={0.9}
                        intensity={0.3}
                      />
                      <Vignette darkness={0.3} offset={0.5} />
                    </EffectComposer>
                  </Canvas>

                </>
              )}
            </div>
          </div>

          {/* Interaction hint */}
          <div className={`flex items-center justify-center gap-2 text-xs pb-1 ${isLightMode ? 'text-gray-500' : 'text-white/50'}`}>
            <RotateCcw className="w-3 h-3" />
            <span>Drag to rotate</span>
          </div>

          {/* Navigation buttons - at bottom, aligned with CTA buttons on right */}
          <div className="flex items-center justify-center gap-2 pt-3 flex-shrink-0">
            <Button
              variant="outline"
              size="default"
              onClick={onPrevious}
              disabled={isFirst}
              className={`gap-1 ${isLightMode
                ? 'border-gray-300 hover:bg-gray-100 disabled:opacity-30'
                : 'border-white/20 text-white hover:bg-white/10 disabled:opacity-30'}`}
            >
              <ArrowLeft className="w-4 h-4" />
              Prev
            </Button>

            <Button
              variant="outline"
              size="default"
              onClick={onReset}
              disabled={isFirst}
              className={`gap-1 ${isLightMode
                ? 'border-gray-300 hover:bg-gray-100 disabled:opacity-30'
                : 'border-white/20 text-white hover:bg-white/10 disabled:opacity-30'}`}
            >
              <Home className="w-4 h-4" />
              Reset
            </Button>

            <Button
              variant="outline"
              size="default"
              onClick={onNext}
              disabled={isLast}
              className={`gap-1 ${isLightMode
                ? 'border-gray-300 hover:bg-gray-100 disabled:opacity-30'
                : 'border-white/20 text-white hover:bg-white/10 disabled:opacity-30'}`}
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Right side - Information */}
        <div className="w-full lg:w-1/2 relative flex flex-col min-h-0 overflow-y-auto">
          {/* Number - decorative */}
          <div
            className="text-4xl sm:text-7xl lg:text-8xl font-bold opacity-10 absolute -top-1 sm:-top-4 lg:-top-8 left-0 select-none pointer-events-none"
            style={{ color: component.color }}
          >
            {component.number}
          </div>

          {/* Content */}
          <div className="pr-2 sm:pr-6 lg:pr-2 min-h-0 flex-1 flex flex-col">
            {/* Subtitle */}
            <p
              className="text-xs font-medium tracking-widest uppercase mb-1.5 relative z-10"
              style={{ color: component.color }}
            >
              {component.subtitle}
            </p>

            {/* Title */}
            <h2 className={`text-xl sm:text-2xl lg:text-3xl font-bold mb-2 relative z-10 ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
              {component.name}
            </h2>

            {/* Description */}
            <p className={`text-xs lg:text-sm mb-3 leading-relaxed ${isLightMode ? 'text-gray-600' : 'text-white/70'}`}>
              {component.description}
            </p>

            {/* In Practice label */}
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-2"
              style={{ color: isLightMode ? '#9ca3af' : 'rgba(255,255,255,0.4)' }}
            >
              In Practice
            </p>

            <p className="text-sm leading-relaxed">{component.exercise}</p>
          </div>

          {/* CTA Buttons - at bottom, aligned with nav buttons on left */}
          <div className="pt-3 flex items-center gap-3 flex-shrink-0">
            <Button
              onClick={() => onLearnMore(component.id)}
              className="gap-2"
              style={{ backgroundColor: '#3b82f6' }}
            >
              <Sparkles className="w-4 h-4" />
              Learn More
              <ArrowRight className="w-4 h-4" />
            </Button>
            {component.explainerYoutubeId && (
              <Button
                variant="outline"
                onClick={() => setShowVideo(true)}
                className="gap-2"
              >
                <Play className="w-4 h-4" />
                Explainer Video
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* YouTube Modal */}
      <AnimatePresence>
        {showVideo && component.explainerYoutubeId && (
          <YouTubeModal
            youtubeId={component.explainerYoutubeId}
            onClose={() => setShowVideo(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Main Gallery Scene
export default function GalleryScene({ initialSlide = 0 }) {
  const { theme } = useTheme();
  const isLightMode = theme === 'light';
  const [currentIndex, setCurrentIndex] = useState(initialSlide);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [, setLocation] = useLocation();
  const hasScrolledToInitial = useRef(false);

  // Check if all models are already cached
  const allModelsCached = useMemo(() => {
    const modelPaths = getAllModelPaths();
    return modelPaths.every(path => modelCache.has(path));
  }, []);

  // Loading state - skip loading if all models are cached
  const [isLoading, setIsLoading] = useState(!allModelsCached);
  const [loadingProgress, setLoadingProgress] = useState(allModelsCached ? 100 : 0);

  // Preload and parse GLB models into cache
  useEffect(() => {
    // If all models are already cached, no need to load
    if (allModelsCached) {
      return;
    }

    const modelPaths = getAllModelPaths();
    const totalAssets = modelPaths.length;
    let loadedCount = 0;
    let isMounted = true;

    const updateProgress = () => {
      loadedCount++;
      const progress = (loadedCount / totalAssets) * 100;

      if (!isMounted) return;

      setLoadingProgress(progress);

      if (loadedCount >= totalAssets) {
        setTimeout(() => {
          if (!isMounted) return;
          setLoadingProgress(100);
          setTimeout(() => {
            if (isMounted) setIsLoading(false);
          }, 300);
        }, 200);
      }
    };

    // Actually parse and cache all GLB models so they're ready instantly
    modelPaths.forEach((modelPath) => {
      // Skip if already cached
      if (modelCache.has(modelPath)) {
        updateProgress();
        return;
      }

      gltfLoader.load(
        modelPath,
        (gltf) => {
          // Cache the parsed scene
          modelCache.set(modelPath, gltf.scene);
          updateProgress();
        },
        undefined,
        (error) => {
          console.error('Error loading model:', modelPath, error);
          updateProgress(); // Still count as loaded even if error
        }
      );
    });

    // Fallback timeout in case loading takes too long
    const timeout = setTimeout(() => {
      if (isMounted) {
        setLoadingProgress(100);
        setIsLoading(false);
      }
    }, 30000); // 30 second timeout

    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, [allModelsCached]);

  // Apply scroll-snap to main element for precise slide navigation
  useEffect(() => {
    if (isLoading) return;

    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.style.scrollSnapType = 'y mandatory';
    }

    return () => {
      if (mainElement) {
        mainElement.style.scrollSnapType = '';
      }
    };
  }, [isLoading]);

  // Update scroll progress and current index on scroll
  useEffect(() => {
    if (isLoading) return;

    const handleScroll = () => {
      const mainElement = document.querySelector('main');
      if (!mainElement) return;

      const scrollTop = mainElement.scrollTop;
      const scrollHeight = mainElement.scrollHeight - mainElement.clientHeight;
      const progressPercent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(progressPercent);

      // Determine current section based on viewport height
      const viewportHeight = mainElement.clientHeight;
      const newIndex = Math.min(
        Math.floor((scrollTop + viewportHeight * 0.5) / viewportHeight),
        origamiComponents.length - 1
      );
      setCurrentIndex(Math.max(0, newIndex));
    };

    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.addEventListener('scroll', handleScroll);
      handleScroll();
    }

    return () => {
      if (mainElement) {
        mainElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isLoading]);

  const handleNavigate = (index) => {
    const mainElement = document.querySelector('main');
    if (!mainElement) return;

    const viewportHeight = mainElement.clientHeight;
    mainElement.scrollTo({
      top: viewportHeight * index,
      behavior: 'smooth',
    });
  };

  const handleLearnMore = (componentId) => {
    const idMap = {
      'model-parameters': 'llm',
      'instructions': 'instructions',
      'memory': 'knowledge',
      'tools': 'memory',
      'safety': 'safety',
      'logs-tracing': 'evaluation',
    };
    const detailId = idMap[componentId] || componentId;
    setLocation(`/component/${detailId}?from=slideshow&slide=${currentIndex}`);
  };

  // Reset scroll target when initialSlide changes (e.g. returning from detail page)
  useEffect(() => {
    if (initialSlide > 0) {
      hasScrolledToInitial.current = false;
      setCurrentIndex(initialSlide);
    }
  }, [initialSlide]);

  // Scroll to initial slide after loading completes
  useEffect(() => {
    if (!isLoading && initialSlide > 0 && !hasScrolledToInitial.current) {
      hasScrolledToInitial.current = true;
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        const mainElement = document.querySelector('main');
        if (mainElement) {
          const viewportHeight = mainElement.clientHeight;
          mainElement.scrollTo({
            top: viewportHeight * initialSlide,
            behavior: 'auto',
          });
        }
      }, 150);
    }
  }, [isLoading, initialSlide]);

  const currentComponent = origamiComponents[currentIndex] || origamiComponents[0];

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen progress={loadingProgress} isLightMode={isLightMode} />
        )}
      </AnimatePresence>

      {/* Only render gallery content after loading is complete */}
      {!isLoading && (
        <>
          {/* Progress bar */}
          <ProgressBar progress={scrollProgress} color={currentComponent.color} />

      {/* Navigation dots */}
      <NavigationDots
        components={origamiComponents}
        currentIndex={currentIndex}
        onNavigate={handleNavigate}
        isLightMode={isLightMode}
      />

      {/* Sections */}
      <div className="w-full">
        {origamiComponents.map((component, index) => (
          <Section
            key={component.id}
            component={component}
            index={index}
            isLightMode={isLightMode}
            onLearnMore={handleLearnMore}
            isActive={currentIndex === index}
            onPrevious={() => handleNavigate(index - 1)}
            onNext={() => handleNavigate(index + 1)}
            onReset={() => handleNavigate(0)}
            totalCount={origamiComponents.length}
          />
        ))}

        {/* Final CTA Section */}
        <div
          className="h-screen w-full flex items-center justify-center py-6 sm:py-10 px-4 sm:px-8 bg-card overflow-hidden"
          style={{ scrollSnapAlign: 'start' }}
        >
          <div className="text-center max-w-2xl">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>

            <h2 className={`text-2xl sm:text-3xl font-bold mb-4 ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
              Ready to Build?
            </h2>

            <p className={`text-base sm:text-lg mb-6 sm:mb-8 ${isLightMode ? 'text-gray-600' : 'text-white/70'}`}>
              You've explored all 9 core components of AI agent architecture.
              Now it's time to put this knowledge into practice.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setLocation('/learn/beginner/origami')}
                className="gap-2 bg-cyan-600 hover:bg-cyan-700"
                size="lg"
              >
                <Sparkles className="w-5 h-5" />
                Start Learning
                <ArrowRight className="w-5 h-5" />
              </Button>

              <Button
                onClick={() => setLocation('/')}
                variant="outline"
                size="lg"
                className={isLightMode ? '' : 'border-white/20 text-white hover:bg-white/10'}
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
        </>
        )}
    </>
  );
}

// Optimized models load directly with embedded textures - no separate texture loading needed.
