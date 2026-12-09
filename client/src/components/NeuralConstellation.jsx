import { useRef, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Billboard, useTexture, useGLTF, Text, Stars, Sparkles as DreiSparkles, Grid } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useTheme } from '@/components/theme-provider';
import { agentComponents } from '@/data/agentComponents';
import {
  Sparkles,
  ArrowRight,
  Box,
  Layers,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Check,
} from 'lucide-react';

// Map component names to agentComponent IDs
const componentToAgentMap = {
  'System Prompt': 'instructions',
  'Your Prompt': 'user-prompt',
  Planning: 'planning',
  Reasoning: 'reasoning',
  Memory: 'memory',
  Tools: 'tools',
  Safety: 'knowledge',
  Evaluation: 'evaluation',
};

// Component data matching AgentDemo
const orbitComponents = [
  { name: 'System Prompt', color: '#3b82f6', modelPath: '/attached_assets/3d_models/origami-crane-3d.glb' },
  { name: 'Your Prompt', color: '#22c55e', modelPath: '/attached_assets/3d_models/origami-bull-3d.glb' },
  { name: 'Planning', color: '#06b6d4', modelPath: '/attached_assets/3d_models/origami-koi-3d.glb' },
  { name: 'Reasoning', color: '#f97316', modelPath: '/attached_assets/3d_models/origami-turtle-3d.glb' },
  { name: 'Memory', color: '#ec4899', modelPath: '/attached_assets/3d_models/origami-elephant-3d.glb' },
  { name: 'Tools', color: '#eab308', modelPath: '/attached_assets/3d_models/origami-butterfly-3d.glb' },
  { name: 'Safety', color: '#ef4444', modelPath: '/attached_assets/3d_models/origami-dog-3d.glb' },
  { name: 'Evaluation', color: '#6366f1', modelPath: '/attached_assets/3d_models/origami-frog-3d.glb' },
];

// Get agent component data by name
function getAgentComponent(name) {
  const agentId = componentToAgentMap[name];
  return agentComponents.find((c) => c.id === agentId);
}

// Orbital Ring Component
function OrbitalRing({ radius, color, speed, tilt, thickness = 0.02, opacity = 0.4 }) {
  const ringRef = useRef();

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * speed;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, thickness, 16, 100]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Energy Wave that pulses outward from reactor
function EnergyWave({ isActive, isLightMode }) {
  const wavesRef = useRef([]);
  const numWaves = 3;

  useFrame((state) => {
    if (!isActive) return;
    const time = state.clock.elapsedTime;

    wavesRef.current.forEach((wave, i) => {
      if (!wave) return;
      const offset = i / numWaves;
      const progress = ((time * 0.5 + offset) % 1);
      const scale = 0.5 + progress * 3;
      wave.scale.setScalar(scale);
      wave.material.opacity = Math.max(0, 0.4 * (1 - progress));
    });
  });

  if (!isActive) return null;

  const waveColor = isLightMode ? '#D4A574' : '#facc15';

  return (
    <group>
      {Array.from({ length: numWaves }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (wavesRef.current[i] = el)}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.9, 1, 64]} />
          <meshBasicMaterial
            color={waveColor}
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

// Holographic Data Display
function HolographicDisplay({ position, data, color, isActive }) {
  const groupRef = useRef();
  const linesRef = useRef([]);

  useFrame((state) => {
    if (!groupRef.current || !isActive) return;
    const time = state.clock.elapsedTime;

    // Subtle float animation
    groupRef.current.position.y = position[1] + Math.sin(time * 2) * 0.05;

    // Animate scan lines
    linesRef.current.forEach((line, i) => {
      if (line) {
        line.material.opacity = 0.3 + Math.sin(time * 4 + i * 0.5) * 0.2;
      }
    });
  });

  if (!isActive) return null;

  return (
    <group ref={groupRef} position={position}>
      {/* Holographic frame */}
      <mesh>
        <planeGeometry args={[0.8, 0.5]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Scan lines */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (linesRef.current[i] = el)}
          position={[0, -0.2 + i * 0.1, 0.01]}
        >
          <planeGeometry args={[0.7, 0.01]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Data text */}
      <Text
        position={[0, 0.1, 0.02]}
        fontSize={0.08}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        {data}
      </Text>
    </group>
  );
}

// Solar Flare Component - Animated flame-like projections
function SolarFlare({ angle, baseRadius, isActive }) {
  const flareRef = useRef();
  const length = 0.4 + Math.random() * 0.6;
  const width = 0.08 + Math.random() * 0.12;

  useFrame((state) => {
    if (!flareRef.current) return;
    const time = state.clock.elapsedTime;

    // Animate flare length and opacity
    const pulse = 1 + Math.sin(time * 3 + angle) * 0.3;
    const waver = Math.sin(time * 5 + angle * 2) * 0.1;

    flareRef.current.scale.y = pulse * (isActive ? 1.3 : 1);
    flareRef.current.scale.x = 1 + waver;
    flareRef.current.material.opacity = 0.6 + Math.sin(time * 4 + angle) * 0.2;
  });

  const x = Math.cos(angle) * baseRadius;
  const z = Math.sin(angle) * baseRadius;

  return (
    <mesh
      ref={flareRef}
      position={[x, 0, z]}
      rotation={[0, -angle + Math.PI / 2, Math.PI / 2]}
    >
      <coneGeometry args={[width, length, 8]} />
      <meshBasicMaterial
        color="#ff6b00"
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Sun/LLM Core - Central glowing sun with solar flares
function SunCore({ isActive, isLightMode }) {
  const groupRef = useRef();
  const sunRef = useRef();
  const coronaRef = useRef();
  const innerGlowRef = useRef();

  // Load sun texture
  const sunTexture = useTexture('/attached_assets/generated_images/llm-sun-transparent.png');

  // Theme colors
  const glowColor = '#facc15';
  const coronaColor = '#ff8c00';
  const flareColor = '#ff4500';

  // Generate random flare angles
  const flareAngles = useMemo(() => {
    const angles = [];
    const numFlares = 12;
    for (let i = 0; i < numFlares; i++) {
      angles.push((i / numFlares) * Math.PI * 2 + Math.random() * 0.3);
    }
    return angles;
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Rotate sun slowly
    if (sunRef.current) {
      sunRef.current.rotation.z = time * 0.1;
    }

    // Pulse the group when active
    if (groupRef.current) {
      const pulse = isActive ? 1 + Math.sin(time * 2) * 0.05 : 1;
      groupRef.current.scale.setScalar(pulse);
    }

    // Animate corona
    if (coronaRef.current) {
      coronaRef.current.rotation.z = -time * 0.05;
      coronaRef.current.material.opacity = 0.3 + Math.sin(time * 1.5) * 0.1;
    }

    // Inner glow pulse
    if (innerGlowRef.current) {
      innerGlowRef.current.material.opacity = isActive
        ? 0.8 + Math.sin(time * 3) * 0.2
        : 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer corona glow */}
      <mesh ref={coronaRef} position={[0, 0, -0.1]}>
        <circleGeometry args={[1.8, 64]} />
        <meshBasicMaterial
          color={coronaColor}
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Secondary corona layer */}
      <mesh position={[0, 0, -0.05]}>
        <circleGeometry args={[1.5, 64]} />
        <meshBasicMaterial
          color={glowColor}
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Solar flares */}
      {flareAngles.map((angle, i) => (
        <SolarFlare
          key={i}
          angle={angle}
          baseRadius={0.9}
          isActive={isActive}
        />
      ))}

      {/* Main sun image */}
      <mesh ref={sunRef} position={[0, 0, 0]}>
        <planeGeometry args={[2.2, 2.2]} />
        <meshBasicMaterial
          map={sunTexture}
          transparent
          alphaTest={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Inner bright core */}
      <mesh ref={innerGlowRef} position={[0, 0, 0.05]}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Energy waves emanating */}
      <EnergyWave isActive={isActive} isLightMode={isLightMode} />

      {/* Sparkle effects */}
      <DreiSparkles
        count={40}
        scale={3}
        size={2}
        speed={0.5}
        color={glowColor}
        opacity={0.7}
      />

      {/* Orbital energy rings */}
      <OrbitalRing radius={1.4} color={glowColor} speed={0.4} tilt={Math.PI / 5} thickness={0.012} opacity={0.25} />
      <OrbitalRing radius={1.6} color={coronaColor} speed={-0.25} tilt={-Math.PI / 4} thickness={0.008} opacity={0.2} />
      <OrbitalRing radius={1.8} color={flareColor} speed={0.15} tilt={Math.PI / 3} thickness={0.006} opacity={0.15} />

      {/* Label */}
      <Billboard position={[0, -1.5, 0]}>
        <Text
          fontSize={0.28}
          color={glowColor}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="#000000"
          fontWeight="bold"
        >
          LLM
        </Text>
      </Billboard>
    </group>
  );
}

// 3D Origami Node - Actual 3D GLB models
function Origami3DNode({
  position,
  modelPath,
  name,
  color,
  isActive,
  isCompleted,
  onClick,
  index
}) {
  const groupRef = useRef();
  const modelRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Load 3D GLB model
  const { scene } = useGLTF(modelPath);

  // Clone the scene to avoid sharing issues
  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    // Apply color tint to materials
    clone.traverse((child) => {
      if (child.isMesh) {
        child.material = child.material.clone();
        // Keep original colors but allow emission when active
        if (isActive) {
          child.material.emissive = new THREE.Color(color);
          child.material.emissiveIntensity = 0.2;
        }
      }
    });
    return clone;
  }, [scene, color, isActive]);

  // Face the center
  const rotation = useMemo(() => {
    const angle = Math.atan2(position[0], position[2]);
    return [0, angle + Math.PI, 0];
  }, [position]);

  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    // Scale pulse when active or hovered
    const targetScale = isActive ? 1.3 : hovered ? 1.15 : 1;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );

    // Rotate model slowly when active
    if (modelRef.current) {
      if (isActive) {
        modelRef.current.rotation.y = time * 0.5;
      } else {
        // Gentle idle rotation
        modelRef.current.rotation.y = Math.sin(time * 0.3 + index) * 0.1;
      }
      // Subtle bobbing
      modelRef.current.position.y = Math.sin(time * 1.5 + index * 0.5) * 0.05;
    }
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Main interactive group */}
      <group
        ref={groupRef}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* 3D Model */}
        <group ref={modelRef} scale={[1.2, 1.2, 1.2]}>
          <primitive object={clonedScene} />
        </group>

        {/* Glow effect when active */}
        {isActive && (
          <mesh scale={[1.5, 1.5, 1.5]}>
            <sphereGeometry args={[0.8, 16, 16]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0.15}
              blending={THREE.AdditiveBlending}
              side={THREE.BackSide}
            />
          </mesh>
        )}

        {/* Hover glow */}
        {hovered && !isActive && (
          <mesh scale={[1.3, 1.3, 1.3]}>
            <sphereGeometry args={[0.7, 16, 16]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0.1}
              blending={THREE.AdditiveBlending}
              side={THREE.BackSide}
            />
          </mesh>
        )}

        {/* Ground shadow */}
        <mesh position={[0, -0.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.6, 32]} />
          <meshBasicMaterial
            color="#000000"
            transparent
            opacity={isActive ? 0.3 : 0.15}
          />
        </mesh>

        {/* Completion indicator */}
        {isCompleted && !isActive && (
          <group position={[0.5, 0.8, 0]}>
            <mesh>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshBasicMaterial color="#22c55e" />
            </mesh>
          </group>
        )}

        {/* Sparkles when active */}
        {isActive && (
          <DreiSparkles
            count={20}
            scale={2}
            size={1.5}
            speed={0.4}
            color={color}
            opacity={0.8}
          />
        )}
      </group>

      {/* Label */}
      <Billboard position={[0, -1.3, 0]}>
        <Text
          fontSize={0.22}
          color={isActive ? '#ffffff' : color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.04}
          outlineColor="#000000"
          fontWeight="bold"
        >
          {name}
        </Text>
      </Billboard>
    </group>
  );
}

// Enhanced Particle Synapse
function ParticleSynapse({ start, end, color, isActive, isCompleted }) {
  const particlesRef = useRef([]);
  const lineRef = useRef();
  const numParticles = isActive ? 8 : 5;

  // Create curved path
  const curve = useMemo(() => {
    const midPoint = new THREE.Vector3(
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2 + 0.8,
      (start[2] + end[2]) / 2
    );
    return new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      midPoint,
      new THREE.Vector3(...end)
    );
  }, [start, end]);

  // Create tube geometry
  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 32, isActive ? 0.025 : 0.015, 8, false);
  }, [curve, isActive]);

  useFrame((state) => {
    if (!isActive && !isCompleted) return;

    const time = state.clock.elapsedTime;

    // Animate particles
    particlesRef.current.forEach((particle, i) => {
      if (!particle) return;

      const speed = isActive ? 0.4 : 0.25;
      const offset = (i / numParticles + time * speed) % 1;
      const point = curve.getPoint(offset);
      particle.position.copy(point);

      // Pulse size
      const pulse = 1 + Math.sin(time * 5 + i) * 0.4;
      const baseSize = isActive ? 1.2 : 0.8;
      particle.scale.setScalar(pulse * baseSize);
    });

    // Pulse line opacity
    if (lineRef.current && isActive) {
      lineRef.current.material.opacity = 0.4 + Math.sin(time * 3) * 0.2;
    }
  });

  if (!isActive && !isCompleted) return null;

  return (
    <group>
      {/* Base line */}
      <mesh ref={lineRef} geometry={tubeGeometry}>
        <meshBasicMaterial
          color={color}
          transparent
          opacity={isActive ? 0.6 : 0.25}
        />
      </mesh>

      {/* Glow tube */}
      {isActive && (
        <mesh>
          <tubeGeometry args={[curve, 32, 0.05, 8, false]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.15}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* Animated particles */}
      {Array.from({ length: numParticles }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (particlesRef.current[i] = el)}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial
            color={isActive ? '#ffffff' : color}
            transparent
            opacity={0.95}
          />
        </mesh>
      ))}
    </group>
  );
}

// Floating Data Particles
function FloatingDataParticles({ count = 50, isLightMode }) {
  const particlesRef = useRef();
  const particleData = useRef([]);

  // Initialize particle data
  useMemo(() => {
    particleData.current = Array.from({ length: count }).map(() => ({
      speed: 0.2 + Math.random() * 0.3,
      offset: Math.random() * Math.PI * 2,
      radius: 2 + Math.random() * 4,
      height: (Math.random() - 0.5) * 3,
    }));
  }, [count]);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const d = particleData.current[i];
      pos[i * 3] = Math.cos(d.offset) * d.radius;
      pos[i * 3 + 1] = d.height;
      pos[i * 3 + 2] = Math.sin(d.offset) * d.radius;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.elapsedTime;
    const posArray = particlesRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const d = particleData.current[i];
      const angle = d.offset + time * d.speed;
      posArray[i * 3] = Math.cos(angle) * d.radius;
      posArray[i * 3 + 1] = d.height + Math.sin(time * 0.5 + d.offset) * 0.3;
      posArray[i * 3 + 2] = Math.sin(angle) * d.radius;
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={isLightMode ? '#D4A574' : '#facc15'}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Ambient particle field
function ParticleField({ count = 100, isLightMode }) {
  const particlesRef = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const r = 5 + Math.random() * 8;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color={isLightMode ? '#8B7355' : '#60a5fa'}
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

// Ground Grid
function GroundGrid({ isLightMode }) {
  return (
    <Grid
      position={[0, -2, 0]}
      args={[20, 20]}
      cellSize={0.5}
      cellThickness={0.5}
      cellColor={isLightMode ? '#C4A488' : '#1e40af'}
      sectionSize={2}
      sectionThickness={1}
      sectionColor={isLightMode ? '#A0705D' : '#3b82f6'}
      fadeDistance={25}
      fadeStrength={1}
      followCamera={false}
      infiniteGrid={true}
    />
  );
}

// Main 3D Scene
function Scene({
  activeStep,
  highestStep,
  hasStarted,
  onComponentClick,
  isLightMode,
}) {
  const radius = 3.8;
  const yOffset = 0;

  // Calculate positions
  const getPosition = (index, total) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2;
    return [
      Math.cos(angle) * radius,
      yOffset,
      Math.sin(angle) * radius,
    ];
  };

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={1.5} color={isLightMode ? '#D4A574' : '#facc15'} />
      <pointLight position={[5, 3, 5]} intensity={0.7} color="#3b82f6" />
      <pointLight position={[-5, 3, -5]} intensity={0.7} color="#f59e0b" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.5}
        penumbra={0.5}
        intensity={1}
        color={isLightMode ? '#D4A574' : '#facc15'}
      />

      {/* Stars background */}
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        fade
        speed={0.3}
      />

      {/* Ground grid */}
      <GroundGrid isLightMode={isLightMode} />

      {/* Ambient particles */}
      <ParticleField count={100} isLightMode={isLightMode} />
      <FloatingDataParticles count={40} isLightMode={isLightMode} />

      {/* Central Sun/LLM Core */}
      <SunCore isActive={hasStarted} isLightMode={isLightMode} />

      {/* Energy connections */}
      {orbitComponents.map((comp, index) => {
        const isActive = hasStarted && activeStep === index;
        const isCompleted = hasStarted && highestStep > index;
        const pos = getPosition(index, orbitComponents.length);

        return (
          <ParticleSynapse
            key={`synapse-${index}`}
            start={[0, 0, 0]}
            end={pos}
            color={comp.color}
            isActive={isActive}
            isCompleted={isCompleted}
          />
        );
      })}

      {/* 3D Origami nodes */}
      {orbitComponents.map((comp, index) => {
        const isActive = hasStarted && activeStep === index;
        const isCompleted = hasStarted && highestStep > index;
        const pos = getPosition(index, orbitComponents.length);

        return (
          <Origami3DNode
            key={comp.name}
            position={pos}
            name={comp.name}
            color={comp.color}
            modelPath={comp.modelPath}
            isActive={isActive}
            isCompleted={isCompleted}
            onClick={() => onComponentClick(index)}
            index={index}
          />
        );
      })}

      {/* Post-processing effects */}
      <EffectComposer>
        <Bloom
          intensity={0.5}
          luminanceThreshold={0.6}
          luminanceSmoothing={0.9}
          blendFunction={BlendFunction.ADD}
        />
      </EffectComposer>

      {/* Camera controls */}
      <OrbitControls
        enablePan={false}
        minDistance={5}
        maxDistance={20}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate={!hasStarted}
        autoRotateSpeed={0.5}
      />
    </>
  );
}

// Loading fallback
function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#666" wireframe />
    </mesh>
  );
}

// Preload all 3D models for better performance
orbitComponents.forEach((comp) => {
  useGLTF.preload(comp.modelPath);
});

// Main exported component
export default function NeuralConstellation({
  onNavigateToOrigami,
  is3DMode = true,
  onToggle3DMode,
}) {
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  const [activeStep, setActiveStep] = useState(0);
  const [highestStep, setHighestStep] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const handleComponentClick = (index) => {
    if (!hasStarted) setHasStarted(true);
    setActiveStep(index);
    setHighestStep(Math.max(highestStep, index + 1));
  };

  const handleNext = () => {
    if (!hasStarted) setHasStarted(true);
    if (activeStep < orbitComponents.length - 1) {
      setHighestStep(Math.max(highestStep, activeStep + 1));
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrevious = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  const handleReset = () => {
    setActiveStep(0);
    setHighestStep(0);
    setHasStarted(false);
  };

  const currentComponent = orbitComponents[activeStep];
  const agentComp = getAgentComponent(currentComponent?.name);

  return (
    <div className={`relative w-full ${is3DMode ? 'h-screen' : 'h-[600px]'}`}>
      {/* Header overlay */}
      <div className="absolute top-14 left-4 lg:top-4 z-50">
        <div className="flex items-center gap-2 sm:gap-2.5 mb-2">
          <div
            className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg flex-shrink-0"
            style={{
              background: isLightMode
                ? 'linear-gradient(135deg, rgba(6, 95, 70, 0.15) 0%, rgba(13, 123, 92, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(251, 191, 36, 0.1) 100%)',
            }}
          >
            <Sparkles className={`w-4 h-4 sm:w-5 sm:h-5 ${isLightMode ? 'text-[#065F46]' : 'text-cyan-400'}`} />
          </div>
          <div>
            <h1
              className={`text-base sm:text-xl md:text-2xl font-bold tracking-tight leading-none ${
                isLightMode ? 'text-[#054D38]' : 'text-white'
              }`}
            >
              AI Agent Architecture
            </h1>
            <p
              className={`text-[10px] sm:text-xs md:text-sm leading-snug mt-0.5 ${
                isLightMode ? 'text-[#8B7355]' : 'text-white/70'
              }`}
            >
              Interactive 3D Neural Constellation
            </p>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-1.5 sm:gap-2 mt-2 sm:mt-3">
          <Button
            onClick={onNavigateToOrigami || (() => setLocation('/learn/beginner/origami'))}
            size="sm"
            className={`gap-1 sm:gap-1.5 text-[10px] sm:text-xs ${
              isLightMode
                ? 'bg-[#065F46] hover:bg-[#054D38] text-white'
                : 'bg-cyan-600 hover:bg-cyan-700 text-white'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Agent Origami
            <ArrowRight className="w-3 h-3" />
          </Button>

          {onToggle3DMode && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={onToggle3DMode}
                    size="sm"
                    variant="outline"
                    className="gap-1.5 text-xs"
                  >
                    {is3DMode ? <Layers className="w-3 h-3" /> : <Box className="w-3 h-3" />}
                    {is3DMode ? '2D View' : '3D View'}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Switch to {is3DMode ? '2D' : '3D'} visualization
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
      </div>

      {/* Info panel */}
      <AnimatePresence>
        {hasStarted && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50"
          >
            <Card
              className="p-3 sm:p-4 w-[200px] sm:w-[280px] backdrop-blur-md border-2"
              style={{
                background: isLightMode ? 'rgba(255,255,255,0.95)' : 'rgba(15,23,42,0.95)',
                borderColor: currentComponent?.color,
              }}
            >
              {/* Component header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full animate-pulse"
                    style={{ background: currentComponent?.color }}
                  />
                  <span
                    className="text-sm font-bold"
                    style={{ color: currentComponent?.color }}
                  >
                    {currentComponent?.name}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {activeStep + 1}/{orbitComponents.length}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full mb-3">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${((activeStep + 1) / orbitComponents.length) * 100}%`,
                    background: currentComponent?.color,
                  }}
                />
              </div>

              {/* Description */}
              <p className={`text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-4 ${isLightMode ? 'text-[#054D38]' : 'text-white/90'}`}>
                {agentComp?.shortDescription}
              </p>

              {/* Navigation */}
              <div className="flex items-center gap-1.5 sm:gap-2">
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
                  onClick={handleNext}
                  disabled={activeStep >= orbitComponents.length - 1}
                  variant="outline"
                  size="sm"
                  className="h-7 w-7 sm:h-8 sm:w-8 p-0"
                >
                  {activeStep >= orbitComponents.length - 1 ? (
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  ) : (
                    <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  )}
                </Button>

                <Button
                  onClick={() => setLocation('/learn/beginner/origami')}
                  size="sm"
                  className="h-7 sm:h-8 px-2 sm:px-3 text-[10px] sm:text-xs flex-1 font-semibold"
                  style={{
                    background: currentComponent?.color,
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

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 12, 0.1], fov: 50 }}
        style={{ background: isLightMode ? '#faf5f0' : '#0f172a' }}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene
            activeStep={activeStep}
            highestStep={highestStep}
            hasStarted={hasStarted}
            onComponentClick={handleComponentClick}
            isLightMode={isLightMode}
          />
        </Suspense>
      </Canvas>

      {/* Start prompt */}
      {!hasStarted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-50"
        >
          <Button
            onClick={() => {
              setHasStarted(true);
              setHighestStep(1);
            }}
            size="lg"
            className={`gap-2 shadow-lg ${
              isLightMode
                ? 'bg-[#065F46] hover:bg-[#054D38]'
                : 'bg-cyan-600 hover:bg-cyan-700'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Start Exploring
            <ArrowRight className="w-4 h-4" />
          </Button>
          <p className={`text-center text-xs mt-2 ${isLightMode ? 'text-[#8B7355]' : 'text-white/50'}`}>
            Click to begin • Drag to rotate • Scroll to zoom
          </p>
        </motion.div>
      )}
    </div>
  );
}
