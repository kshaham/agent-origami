import { useState, useRef, useMemo, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Waves, Thermometer, Loader2 } from 'lucide-react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';
import ActivityScene, { MODEL_PATHS } from './ActivityScene';

/* ── Temperature key: 7 levels for granular responses ── */
const getTempKey = (t) => {
  if (t < 0.3) return 'frozen';
  if (t < 0.5) return 'cold';
  if (t < 0.8) return 'cool';
  if (t < 1.0) return 'warm';
  if (t < 1.3) return 'hot';
  if (t < 1.7) return 'blazing';
  return 'volcanic';
};

/* ── 21 unique responses: 7 temp levels × 3 tiers ── */
const responses = {
  'fast-frozen': 'Paris. Capital of France.',
  'fast-cold': 'The capital of France is Paris, located in northern France on the river Seine.',
  'fast-cool': 'Paris — the City of Light! Known for the Eiffel Tower, world-class cuisine, and vibrant culture.',
  'fast-warm': "Paris is France's beloved capital! A city of romance, art, and freshly baked croissants on every corner.",
  'fast-hot': 'Oh, Paris! Where every street corner is a postcard and the aroma of fresh bread could make angels weep with joy.',
  'fast-blazing': "Paris is basically what happens when an entire city decides to be dramatic — and somehow pulls it off brilliantly.",
  'fast-volcanic': "Paris? It's a city-shaped love letter written in butter, wine, and questionable parking. The pigeons judge you but the pastries forgive everything.",

  'balanced-frozen': 'Paris is the capital and largest city of France, with a metropolitan population of approximately 13 million. It serves as the nation\'s center of government, commerce, and culture.',
  'balanced-cold': 'Paris is the capital of France, home to over 2 million residents in the city proper. It serves as the political, economic, and cultural center, housing landmarks like the Eiffel Tower, the Louvre, and Notre-Dame Cathedral.',
  'balanced-cool': 'Paris, the capital of France, seamlessly blends centuries of history with modern innovation. From the Gothic spires of Notre-Dame to the cutting-edge Centre Pompidou, it tells a story of constant reinvention while honoring its heritage.',
  'balanced-warm': "Paris is a city that rewards wandering. The capital of France isn't just a destination — it's a mood. Walk along the Seine at dusk, and you'll understand why artists and writers have been falling in love with it for centuries.",
  'balanced-hot': "Imagine a city where cobblestone streets hum with the echoes of revolutionaries, where every café table becomes a stage for philosophical debate, and where the simple act of buying bread feels like participating in a centuries-old ritual.",
  'balanced-blazing': "Paris doesn't just exist — it performs. Every bridge tells a love story, every bakery is a temple, and the city somehow makes even getting lost feel like a personal revelation about the human condition.",
  'balanced-volcanic': "What is Paris, really? A conspiracy of beauty orchestrated by centuries of dreamers who refused to build anything ordinary. The Seine doesn't flow — it promenades. The Eiffel Tower doesn't stand — it poses. Even the rain falls more elegantly here.",

  'powerful-frozen': 'Paris (48.8566° N, 2.3522° E) is the capital of France, serving as the seat of government since the 10th century CE. It hosts all major national institutions including the Élysée Palace, National Assembly, and Senate. The city covers 105.4 km² with a population density of 20,382/km².',
  'powerful-cold': 'Paris is the capital of France and one of the most influential cities in human history. It has been the nation\'s capital since 987 CE, served as the epicenter of the Enlightenment, French Revolution, and multiple artistic movements. Today it functions as a global hub for diplomacy, fashion, gastronomy, and the arts.',
  'powerful-cool': "Paris occupies a unique position in global culture, simultaneously serving as a living museum and a modern metropolis. Its urban transformation under Baron Haussmann in the 1860s became a blueprint for city planning worldwide. The city has shaped movements from Impressionism to Existentialism, and continues to influence global culture, fashion, and cuisine.",
  'powerful-warm': "Paris is perhaps the only city that has successfully monetized nostalgia as a national resource. Its genius lies not just in what it has built — the Eiffel Tower, the Louvre, Sacré-Cœur — but in the intangible atmosphere it cultivates: the light, the pace, the permission to sit with a single espresso for two hours contemplating existence.",
  'powerful-hot': "Paris represents humanity's most sustained experiment in aesthetic living. For over a millennium, successive generations have collectively decided that beauty is not a luxury but a necessity. This philosophical stance has produced a city where even the Metro stations have art, the public parks have chess games, and the municipal response to any problem is 'but does it look good?'",
  'powerful-blazing': "Consider Paris not as a city but as an argument — humanity's most compelling case that civilization, at its best, can transform stone, water, and light into something that makes the heart ache. Every boulevard is a thesis statement about what urban life could be. Every neighborhood is a counterargument to the idea that progress must be ugly.",
  'powerful-volcanic': "What if Paris isn't a city at all, but a collective hallucination — a shared dream of humanity's longing for beauty? The Seine doesn't flow; it reminisces. The Louvre doesn't display art; it hoards civilization's diary entries. The Eiffel Tower doesn't stand; it levitates through sheer force of aesthetic will. Paris is the universe's rough draft of paradise, scribbled in limestone and pastry cream, and we all just agreed not to notice the editing marks.",
};

const responseHints = {
  'fast-frozen': 'Temp 0.0-0.2 + Fast: Bare minimum. Robotic and factual — no personality at all.',
  'fast-cold': 'Temp 0.3-0.4 + Fast: Clean and factual. Gets the job done with no flair.',
  'fast-cool': 'Temp 0.5-0.7 + Fast: A touch of personality emerges. Still brief.',
  'fast-warm': 'Temp 0.8-0.9 + Fast: Conversational and friendly. The model starts to have fun.',
  'fast-hot': 'Temp 1.0-1.2 + Fast: Noticeably creative. Metaphors appear but brevity holds.',
  'fast-blazing': 'Temp 1.3-1.6 + Fast: The model gets cheeky. Personality overflows even in short form.',
  'fast-volcanic': 'Temp 1.7-2.0 + Fast: Maximum chaos in minimum words. Unpredictable and entertaining.',

  'balanced-frozen': 'Temp 0.0-0.2 + Balanced: Encyclopedia-like. Dense facts, zero style.',
  'balanced-cold': 'Temp 0.3-0.4 + Balanced: Thorough and precise. Wikipedia quality.',
  'balanced-cool': 'Temp 0.5-0.7 + Balanced: Facts woven into narrative. Good all-rounder.',
  'balanced-warm': 'Temp 0.8-0.9 + Balanced: Storytelling emerges. The model paints a picture.',
  'balanced-hot': 'Temp 1.0-1.2 + Balanced: Rich imagery. The response reads like a travel essay.',
  'balanced-blazing': 'Temp 1.3-1.6 + Balanced: Poetic and dramatic. The model finds its voice.',
  'balanced-volcanic': 'Temp 1.7-2.0 + Balanced: Philosophical and grand. Every sentence is a statement.',

  'powerful-frozen': 'Temp 0.0-0.2 + Powerful: Data-driven precision. Coordinates, statistics, raw facts.',
  'powerful-cold': 'Temp 0.3-0.4 + Powerful: Deep factual analysis. Historical context included.',
  'powerful-cool': 'Temp 0.5-0.7 + Powerful: Nuanced analysis with cultural perspective. Academic quality.',
  'powerful-warm': 'Temp 0.8-0.9 + Powerful: Insightful observations. The model offers original perspectives.',
  'powerful-hot': 'Temp 1.0-1.2 + Powerful: Philosophical depth. The model constructs arguments.',
  'powerful-blazing': 'Temp 1.3-1.6 + Powerful: Thesis-quality writing. Every sentence builds on the last.',
  'powerful-volcanic': 'Temp 1.7-2.0 + Powerful: Mind-bending creativity. Poetic, philosophical, wildly original.',
};

const tempLabel = (t) => {
  if (t < 0.3) return 'Frozen';
  if (t < 0.5) return 'Precise';
  if (t < 0.8) return 'Balanced';
  if (t < 1.0) return 'Warm';
  if (t < 1.3) return 'Creative';
  if (t < 1.7) return 'Wild';
  return 'Volcanic';
};

const tempBorderColor = (t) => {
  if (t < 0.5) return 'border-blue-400/30 dark:border-blue-400/20';
  if (t < 1.2) return 'border-amber-400/30 dark:border-amber-400/20';
  return 'border-rose-400/30 dark:border-rose-400/20';
};

const tempColor = (t) => {
  if (t < 0.5) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
  if (t < 1.2) return 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
  return 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300';
};

const tiers = [
  { value: 'fast', label: 'Fast', desc: 'Quick, simple' },
  { value: 'balanced', label: 'Balanced', desc: 'All-rounder' },
  { value: 'powerful', label: 'Powerful', desc: 'Deep reasoning' },
];

/* ── Hoisted THREE constants (avoid per-frame allocation) ── */
const COLOR_SHALLOW = new THREE.Color('#1E5FA0');
const COLOR_DEEP = new THREE.Color('#020810');

/* ── 3D Scene Components ── */

const UnderwaterDust = memo(function UnderwaterDust() {
  const count = 60;
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 12;
      p[i * 3 + 1] = (Math.random() - 0.5) * 8;
      p[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return p;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      arr[i * 3] += Math.sin(t * 0.15 + i * 0.7) * delta * 0.04;
      arr[i * 3 + 1] += delta * 0.015;
      if (arr[i * 3 + 1] > 4) arr[i * 3 + 1] = -4;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#8ec8e8" transparent opacity={0.35} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
});

const FishSchool = memo(function FishSchool() {
  const count = 12;
  const fishRef = useRef([]);
  const offsets = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 6,
      y: (Math.random() - 0.5) * 3,
      z: -1 - Math.random() * 2,
      speed: 0.3 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      size: 0.04 + Math.random() * 0.03,
    })),
  []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    fishRef.current.forEach((mesh, i) => {
      if (!mesh) return;
      const o = offsets[i];
      mesh.position.x = o.x + Math.sin(t * o.speed + o.phase) * 3;
      mesh.position.y = o.y + Math.sin(t * 0.4 + o.phase) * 0.3;
      mesh.position.z = o.z;
      // Face direction of travel
      const dir = Math.cos(t * o.speed + o.phase);
      mesh.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
    });
  });

  return (
    <group>
      {offsets.map((o, i) => (
        <mesh key={i} ref={(el) => { fishRef.current[i] = el; }} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[o.size, o.size * 3, 4]} />
          <meshStandardMaterial color="#6cb4d9" emissive="#4a8ab0" emissiveIntensity={0.15} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
});

const JellyfishComponent = memo(function JellyfishComponent() {
  const jellies = useMemo(() => [
    { x: -3.5, y: 0.5, z: -1, size: 0.25, speed: 0.3, color: '#c084fc' },
    { x: 3, y: -1, z: -0.5, size: 0.18, speed: 0.25, color: '#f0abfc' },
    { x: -1.5, y: -2.5, z: -1.5, size: 0.22, speed: 0.35, color: '#93c5fd' },
  ], []);

  const refs = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((group, i) => {
      if (!group) return;
      const j = jellies[i];
      group.position.y = j.y + Math.sin(t * j.speed) * 0.8;
      group.position.x = j.x + Math.sin(t * 0.2 + i) * 0.3;
      group.scale.y = 1 + Math.sin(t * 1.5 + i) * 0.15;
    });
  });

  return (
    <group>
      {jellies.map((j, i) => (
        <group key={i} ref={(el) => { refs.current[i] = el; }} position={[j.x, j.y, j.z]}>
          <mesh>
            <sphereGeometry args={[j.size, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshPhysicalMaterial color={j.color} transparent opacity={0.35} roughness={0.1} transmission={0.4} side={THREE.DoubleSide} emissive={j.color} emissiveIntensity={0.2} depthWrite={false} />
          </mesh>
          {[-0.08, 0, 0.08].map((dx, ti) => (
            <mesh key={ti} position={[dx, -j.size * 1.5, 0]}>
              <cylinderGeometry args={[0.005, 0.005, j.size * 2, 4]} />
              <meshBasicMaterial color={j.color} transparent opacity={0.25} depthWrite={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
});

const Seaweed = memo(function Seaweed() {
  const strands = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      x: (i - 3.5) * 1.2 + (Math.random() - 0.5) * 0.6,
      z: -1 + Math.random() * 3,
      height: 0.8 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
    })),
  []);

  const refs = useRef([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.current.forEach((group, i) => {
      if (!group) return;
      group.rotation.z = Math.sin(t * 0.6 + strands[i].phase) * 0.15;
      group.rotation.x = Math.sin(t * 0.4 + strands[i].phase + 1) * 0.08;
    });
  });

  return (
    <group>
      {strands.map((s, i) => (
        <group
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          position={[s.x, -4, s.z]}
        >
          <mesh position={[0, s.height / 2, 0]}>
            <cylinderGeometry args={[0.02, 0.04, s.height, 6]} />
            <meshStandardMaterial color="#1a6b3a" emissive="#0d4a25" emissiveIntensity={0.1} transparent opacity={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
});

const OceanFloor = memo(function OceanFloor() {
  return (
    <group>
      <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#0c1a2e" roughness={0.95} metalness={0} />
      </mesh>
      {[
        [-2.5, -3.8, 1, 0.2], [1.8, -3.85, -0.5, 0.15], [-1, -3.9, 2, 0.12],
        [3, -3.82, 1.5, 0.18], [-3, -3.88, -1, 0.14], [0.5, -3.86, -1.5, 0.16],
      ].map(([x, y, z, s], i) => (
        <mesh key={i} position={[x, y, z]}>
          <dodecahedronGeometry args={[s, 0]} />
          <meshStandardMaterial color="#1a2840" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
});

/* ── Main 3D Scene ── */
function WhaleScene({ temperature, diving }) {
  const { scene } = useGLTF(MODEL_PATHS.whale);
  const whaleRef = useRef();
  const bubblesRef = useRef();
  const depthLightRef = useRef();
  const surfaceLightRef = useRef();

  const clonedScene = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = false;
        if (child.material) {
          child.material = child.material.clone();
          child.material.side = THREE.DoubleSide;
        }
      }
    });
    return c;
  }, [scene]);

  const bubbleCount = 35;
  const bubblePositions = useMemo(() => {
    const pos = new Float32Array(bubbleCount * 3);
    for (let i = 0; i < bubbleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 1] = -10; // start hidden below viewport
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (!whaleRef.current) return;
    const t = temperature / 2;
    const time = state.clock.elapsedTime;

    // Whale depth — offset downward briefly when diving (generate)
    const baseY = THREE.MathUtils.lerp(0.8, -1.8, t);
    const diveOffset = diving ? -0.5 : 0;
    const targetY = baseY + diveOffset;
    whaleRef.current.position.y = THREE.MathUtils.lerp(whaleRef.current.position.y, targetY, delta * 3);

    // Nose tilts down when diving
    whaleRef.current.rotation.x = THREE.MathUtils.lerp(whaleRef.current.rotation.x, -t * 0.5, delta * 3);

    // Bounded Y oscillation (no continuous spin)
    whaleRef.current.rotation.y = Math.sin(time * 0.15) * 0.3;
    whaleRef.current.rotation.z = Math.sin(time * 0.5) * 0.04;

    // Depth-reactive lighting (hoisted colors, no allocation)
    if (depthLightRef.current) {
      depthLightRef.current.color.lerpColors(COLOR_SHALLOW, COLOR_DEEP, t);
      depthLightRef.current.intensity = THREE.MathUtils.lerp(0.8, 0.15, t);
    }
    if (surfaceLightRef.current) {
      surfaceLightRef.current.intensity = THREE.MathUtils.lerp(1.4, 0.2, t);
    }

    // Bubbles — hide inactive ones below viewport
    if (bubblesRef.current) {
      const positions = bubblesRef.current.geometry.attributes.position;
      const visible = Math.max(4, Math.ceil(t * bubbleCount));
      const bubbleSpeed = diving ? 0.8 : 0.35;
      for (let i = 0; i < bubbleCount; i++) {
        if (i < visible) {
          // Activate if hidden
          if (positions.array[i * 3 + 1] < -8) {
            positions.array[i * 3 + 1] = baseY - 1.5 - Math.random() * 2;
            positions.array[i * 3] = (Math.random() - 0.5) * 4;
            positions.array[i * 3 + 2] = (Math.random() - 0.5) * 4;
          }
          positions.array[i * 3 + 1] += delta * (bubbleSpeed + Math.sin(time + i) * 0.15);
          positions.array[i * 3] += Math.sin(time * 0.6 + i * 0.7) * delta * 0.025;
          if (positions.array[i * 3 + 1] > 4) {
            positions.array[i * 3 + 1] = baseY - 1.5 - Math.random() * 2;
            positions.array[i * 3] = (Math.random() - 0.5) * 4;
            positions.array[i * 3 + 2] = (Math.random() - 0.5) * 4;
          }
        } else {
          // Hide inactive bubbles
          positions.array[i * 3 + 1] = -10;
        }
      }
      positions.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Bright ambient — eliminates all dark patches */}
      <ambientLight intensity={1.5} color="#90c8ee" />
      {/* Main surface light from above — no shadows */}
      <directionalLight ref={surfaceLightRef} position={[2, 8, 1]} intensity={1.5} color="#b0daf5" castShadow={false} />
      {/* Front fill — lights the whale from camera direction */}
      <directionalLight position={[0, 1, 8]} intensity={1.0} color="#c0e0f8" castShadow={false} />
      {/* Side fills — eliminate any remaining dark sides */}
      <directionalLight position={[-5, 3, 2]} intensity={0.6} color="#80b8e0" castShadow={false} />
      <directionalLight position={[5, 0, -2]} intensity={0.4} color="#70a8d0" castShadow={false} />
      <UnderwaterDust />
      <FishSchool />
      <JellyfishComponent />
      <Seaweed />

      {/* Water surface */}
      <mesh position={[0, 3.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[24, 24, 32, 32]} />
        <meshPhysicalMaterial color="#1E90FF" transparent opacity={0.1} roughness={0.05} transmission={0.5} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>

      <OceanFloor />

      {/* Whale */}
      <group ref={whaleRef}>
        <Center>
          <primitive object={clonedScene} scale={2.2} />
        </Center>
      </group>

      {/* Bubbles */}
      <points ref={bubblesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={bubbleCount} array={bubblePositions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#a0d8ef" transparent opacity={0.65} blending={THREE.AdditiveBlending} sizeAttenuation depthWrite={false} />
      </points>

      <pointLight ref={depthLightRef} position={[0, -4, 0]} intensity={0.8} distance={14} color="#3a8ac4" />
      <pointLight position={[-5, 1, -3]} intensity={0.3} color="#4a9ad4" distance={16} />
      <pointLight position={[4, -1, 2]} intensity={0.25} color="#5aaadd" distance={12} />
    </>
  );
}

/* ── Main Component ── */
export default function WhaleDiveActivity() {
  const [temperature, setTemperature] = useState([0.7]);
  const [tier, setTier] = useState('balanced');
  const [history, setHistory] = useState([]);
  const [diving, setDiving] = useState(false);
  const [genCount, setGenCount] = useState(0);

  const temp = temperature[0];
  const tierKey = getTempKey(temp);
  const responseKey = `${tier}-${tierKey}`;

  // Clear history when params change
  useEffect(() => {
    setHistory([]);
  }, [temp, tier]);

  const handleGenerate = () => {
    setDiving(true);
    setGenCount((c) => c + 1);
    setTimeout(() => {
      setHistory((prev) => [
        { text: responses[responseKey], hint: responseHints[responseKey], tier, temp, tierKey, key: responseKey },
        ...prev,
      ].slice(0, 3));
      setDiving(false);
    }, 800);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
          <Waves className="w-5 h-5 text-[#08312A]/85 dark:text-white/80" />
        </div>
        <h3
          className="font-bold text-[#08312A] dark:text-white tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(17px, 1.3vw, 22px)' }}
        >
          Whale Dive Depth
        </h3>
      </div>

      <p className="text-base text-[#08312A]/85 dark:text-white/75 mb-3 leading-relaxed">
        Adjust parameters and watch how the whale dives deeper into creativity.
      </p>

      {/* ── Scene + Controls side-by-side on md+ ── */}
      <div className="md:flex md:gap-4">
        <div className="md:w-1/2 shrink-0 mb-3 md:mb-0">
          {/* 3D Underwater Scene */}
          <div className="relative rounded-xl overflow-hidden h-[clamp(260px,40vw,400px)] md:h-full">
            <ActivityScene
              accentColor="#1E5FA0"
              cameraPosition={[0, 0, 5.5]}
              fov={40}
              autoRotate={false}
              className="!h-full !mb-0 !rounded-none"
              customLighting
              sceneBackground="#082a4a"
              fog={<fog attach="fog" args={['#082a4a', 3, 22]} />}
            >
              <WhaleScene temperature={temp} diving={diving} />
            </ActivityScene>

            {/* Temperature depth gauge — right of scene */}
            <div className="absolute right-3 top-4 bottom-4 flex flex-col items-center pointer-events-none z-10">
              <div className="relative w-0.5 h-full bg-white/20 rounded-full">
                {[
                  { label: '0.0', pct: 0 },
                  { label: '0.5', pct: 25 },
                  { label: '1.0', pct: 50 },
                  { label: '1.5', pct: 75 },
                  { label: '2.0', pct: 100 },
                ].map((tick) => (
                  <div
                    key={tick.label}
                    className="absolute flex items-center gap-1.5"
                    style={{ top: `${tick.pct}%`, transform: 'translateY(-50%)', right: 8 }}
                  >
                    <span className="text-sm font-mono font-bold text-white/70 whitespace-nowrap">
                      {tick.label}
                    </span>
                    <div className="w-2 h-px bg-white/40" />
                  </div>
                ))}
                <motion.div
                  className="absolute left-1/2 w-3 h-3 -ml-[6px] rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(52,211,153,0.95) 0%, rgba(52,211,153,0.4) 60%, transparent 100%)',
                    boxShadow: '0 0 10px rgba(52,211,153,0.7)',
                  }}
                  animate={{ top: `${(temp / 2) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                />
              </div>
            </div>

            {/* Depth labels — left side */}
            <div className="absolute left-3 top-4 bottom-4 flex flex-col justify-between pointer-events-none z-10">
              {['Surface', 'Shallow', 'Mid', 'Deep', 'Abyss'].map((label) => (
                <span key={label} className="text-sm font-semibold text-white/60 leading-none drop-shadow-sm">{label}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="md:flex-1 min-w-0">
          {/* ── Temperature Control ── */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <Thermometer className="w-4 h-4 text-[#08312A]/75 dark:text-white/65 shrink-0" />
              <span className="text-sm font-bold text-[#08312A] dark:text-white">Temperature</span>
              <Badge variant="secondary" className={`text-sm px-2 py-0.5 shrink-0 ${tempColor(temp)}`}>
                {tempLabel(temp)} ({temp.toFixed(1)})
              </Badge>
            </div>
            <p className="text-base text-[#08312A]/65 dark:text-white/55 mb-2">
              Controls how creative the AI is. Low = factual and predictable. High = creative and surprising.
            </p>
            <Slider value={temperature} onValueChange={setTemperature} min={0} max={2} step={0.1} className="w-full" aria-label="Temperature" />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-[#08312A]/55 dark:text-white/45">Precise (0.0)</span>
              <span className="text-xs text-[#08312A]/55 dark:text-white/45">Volcanic (2.0)</span>
            </div>
          </div>

          {/* ── Model Tier + Generate ── */}
          <div className="mb-4">
            <p className="text-base text-[#08312A]/65 dark:text-white/55 mb-2">
              Choose the AI model's power level. Faster models are quicker but simpler. Powerful models reason deeper.
            </p>
            <div className="flex flex-col gap-2">
              <RadioGroup value={tier} onValueChange={setTier} className="flex gap-2 min-w-0">
                {tiers.map((t) => (
                  <motion.label
                    key={t.value}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 600, damping: 25 }}
                    className={`flex-1 flex flex-col items-center justify-center px-2 py-2 rounded-xl cursor-pointer border-2 transition-colors focus-within:ring-2 focus-within:ring-blue-400/50 ${
                      tier === t.value
                        ? 'bg-[#08312A]/10 border-[#08312A]/30 dark:bg-white/15 dark:border-white/30'
                        : 'bg-transparent border-[#08312A]/[0.08] dark:border-white/[0.08]'
                    }`}
                  >
                    <RadioGroupItem value={t.value} className="sr-only" />
                    <span className="text-sm font-semibold text-[#08312A] dark:text-white">{t.label}</span>
                    <span className="text-xs text-[#08312A]/55 dark:text-white/50">{t.desc}</span>
                  </motion.label>
                ))}
              </RadioGroup>
              <Button onClick={handleGenerate} disabled={diving} className="w-full gap-1.5 rounded-xl" size="default">
                {diving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                {diving ? 'Generating...' : 'Generate Response'}
              </Button>
            </div>
          </div>

          {/* Response history (last 3) */}
          <AnimatePresence mode="popLayout">
        {history.map((entry, i) => (
          <motion.div
            key={`${entry.key}-${genCount - i}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: i === 0 ? 1 : 0.5, y: 0, scale: i === 0 ? 1 : 0.97 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className={`rounded-xl p-3 border ${i === 0 ? tempBorderColor(entry.temp) : 'border-[#08312A]/[0.06] dark:border-white/[0.06]'} ${
              i === 0
                ? 'bg-[#08312A]/[0.04] dark:bg-white/[0.06] mb-2'
                : 'bg-[#08312A]/[0.02] dark:bg-white/[0.03] mb-1.5'
            }`}
          >
            {i === 0 && (
              <p className="text-sm font-semibold text-[#08312A]/65 dark:text-white/55 mb-1">
                Prompt: "What is the capital of France?"
              </p>
            )}
            <p className="text-sm text-[#08312A]/55 dark:text-white/55 mb-1">
              {entry.tier.charAt(0).toUpperCase() + entry.tier.slice(1)} Model | Temperature {entry.temp.toFixed(1)} ({tempLabel(entry.temp)})
            </p>
            <p className={`${i === 0 ? 'text-lg' : 'text-base'} text-[#08312A]/90 dark:text-white/85 leading-relaxed italic`}>
              "{entry.text}"
            </p>
            {i === 0 && entry.hint && (
              <p className="text-sm text-[#08312A]/60 dark:text-white/55 mt-2 pt-2 border-t border-[#08312A]/[0.06] dark:border-white/[0.06] leading-relaxed">
                {entry.hint}
              </p>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
