import { useState, useRef, useMemo, useEffect, memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Origami, RotateCcw, Send, Sparkles } from 'lucide-react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import ActivityScene, { MODEL_PATHS } from './ActivityScene';
import ParticleAnimal from './ParticleAnimal';

/* ══════════════════════════════════════
   CRANE FLIGHT PATH — Prompt Engineering Game

   Concept: A crane flies with precision and purpose.
   Your system prompt IS the flight plan.
   Good instructions = graceful flight.
   Weak instructions = erratic wobble.
   Each element you add to your prompt (persona, rules,
   format, tone) makes the crane fly more gracefully.
   ══════════════════════════════════════ */

/* ── Prompt elements the user can toggle ── */
const promptElements = [
  { id: 'persona', label: 'Persona',
    instruction: 'You are a friendly cooking expert who loves sharing tips.',
    desc: 'Gives the agent an identity and role.',
    color: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700/40',
    activeColor: '#a855f7' },
  { id: 'rules', label: 'Rules',
    instruction: 'Keep answers under 3 sentences. Never recommend unsafe practices.',
    desc: 'Sets boundaries the agent must follow.',
    color: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-700/40',
    activeColor: '#f59e0b' },
  { id: 'format', label: 'Format',
    instruction: 'Respond with a numbered list. Bold the key action in each step.',
    desc: 'Controls how the output is structured.',
    color: 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-700/40',
    activeColor: '#0ea5e9' },
  { id: 'tone', label: 'Tone',
    instruction: 'Be warm and encouraging. Use simple language a beginner would understand.',
    desc: 'Shapes the voice and personality.',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-700/40',
    activeColor: '#10b981' },
];

/* ── Simulated agent responses for different prompt completeness levels ── */
const agentResponses = {
  0: { text: "Pasta. Boil water. Put pasta in. Wait. Done.", quality: 'poor' },
  1: { text: "Hey there! Cooking pasta is pretty simple — just boil salted water, add your pasta, cook for about 10 minutes, and drain. Enjoy!", quality: 'basic' },
  2: { text: "Great question! Here's a quick guide:\n1. **Boil** a large pot of salted water\n2. **Add** pasta and stir once\n3. **Cook** for 8-10 min until al dente\nYou've got this!", quality: 'good' },
  3: { text: "You're going to love this! Here's how to cook pasta perfectly:\n1. **Fill** a big pot and bring to a rolling boil\n2. **Season** generously with salt (it should taste like the sea)\n3. **Cook** according to package time minus 1 minute for al dente\nRemember: never rinse your pasta — the starch helps sauce stick!", quality: 'great' },
  4: { text: "You're going to nail this! Here's your foolproof pasta guide:\n1. **Fill** a large pot with water and bring to a rolling boil\n2. **Salt** the water generously — it should taste like the ocean\n3. **Add** pasta, stir immediately to prevent sticking\n4. **Taste** one piece 1 minute before the package time\nPro tip: save a cup of pasta water before draining — it's liquid gold for making sauces silky!", quality: 'excellent' },
};

const qualityLabels = {
  poor: { label: 'Poor', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300', border: 'border-red-300/30' },
  basic: { label: 'Basic', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300', border: 'border-amber-300/30' },
  good: { label: 'Good', color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300', border: 'border-sky-300/30' },
  great: { label: 'Great', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300', border: 'border-emerald-300/30' },
  excellent: { label: 'Excellent', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300', border: 'border-purple-300/30' },
};

const flightHints = {
  0: 'No instructions — the crane drifts without purpose. The agent has no direction and produces minimal, unhelpful output.',
  1: 'One element added — the crane finds some stability. But without rules, format, or tone, the response is inconsistent.',
  2: 'Two elements — the flight path is forming. The agent has direction but still lacks precision in structure or voice.',
  3: 'Three elements — the crane soars with grace. Almost there — one more element will perfect the flight.',
  4: 'All four elements — perfect flight! The crane soars away with purpose. Your prompt gives the agent clear identity, boundaries, structure, and voice.',
};

/* ── 3D Crane Scene ── */
const CraneFlightScene = memo(function CraneFlightScene({ flightQuality, generating, flyPhase }) {
  const groupRef = useRef();
  const genPulse = useRef(0);
  const flyProgress = useRef(0);

  useEffect(() => {
    if (generating) genPulse.current = 1;
  }, [generating]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // Phase 2: fly away while flapping
    if (flyPhase === 2) {
      flyProgress.current = Math.min(1, flyProgress.current + delta * 0.35);
      const t = flyProgress.current;
      groupRef.current.position.y = -1.0 + t * 5;
      groupRef.current.position.z = -t * 8;
      groupRef.current.scale.setScalar(Math.max(0.01, 1 - t * 0.85));
      groupRef.current.rotation.x = -t * 0.25;
      return;
    }

    if (flyPhase === 0) flyProgress.current = 0;

    // Gentle stable float — no wobble, positioned lower in scene
    groupRef.current.position.y = -1.0 + Math.sin(time * 0.6) * 0.05;
    groupRef.current.rotation.y = Math.sin(time * 0.15) * 0.2;
    groupRef.current.rotation.z = 0;
    groupRef.current.rotation.x = 0;

    // Generate pulse
    if (genPulse.current > 0) {
      genPulse.current = Math.max(0, genPulse.current - delta * 2);
      const p = Math.sin(genPulse.current * Math.PI * 4) * 0.08;
      groupRef.current.scale.setScalar(1 + p);
    } else {
      groupRef.current.scale.setScalar(1);
    }
  });

  const flapIntensity = flyPhase >= 1 ? 1 : 0;

  return (
    <group ref={groupRef}>
      <ParticleAnimal
        modelPath={MODEL_PATHS.crane}
        color="#e63946"
        scale={1.8}
        size={0.035}
        breathe={flyPhase >= 1 ? 0.1 : 0.25}
        pulse={generating}
        rotateSpeed={0}
        flap={flapIntensity}
        flapAxis="z"
      />
    </group>
  );
});

/* ── Wind particles (more organized with better prompt) ── */
const WindParticles = memo(function WindParticles({ quality }) {
  const count = 20;
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 6;
      p[i * 3 + 1] = (Math.random() - 0.5) * 4;
      p[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return p;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      // Particles flow more smoothly with higher quality
      const chaos = THREE.MathUtils.lerp(0.15, 0.03, quality);
      arr[i * 3] += Math.sin(t * 0.3 + i * 0.5) * delta * chaos * 3;
      arr[i * 3 + 1] += delta * 0.02;
      arr[i * 3 + 2] -= delta * (0.1 + quality * 0.1);
      if (arr[i * 3 + 1] > 2.5 || arr[i * 3 + 2] < -3) {
        arr[i * 3 + 1] = -2 + Math.random() * 2;
        arr[i * 3 + 2] = 3;
        arr[i * 3] = (Math.random() - 0.5) * 6;
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#e6a0a0" transparent opacity={0.35} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
});

/* ── Main Component ── */
export default function CraneFoldActivity() {
  const [active, setActive] = useState(new Set());
  const [history, setHistory] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [genCount, setGenCount] = useState(0);
  const [flyPhase, setFlyPhase] = useState(0);

  const elementCount = active.size;
  const flightQuality = elementCount / 4;
  const response = agentResponses[elementCount];

  // Clear history when prompt elements change
  useEffect(() => { setHistory([]); }, [active]);

  const toggleElement = useCallback((id) => {
    setActive((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const handleTest = useCallback(() => {
    setGenerating(true);
    setGenCount((c) => c + 1);
    setTimeout(() => {
      const activeElements = promptElements.filter((e) => active.has(e.id));
      setHistory((prev) =>
        [{
          text: response.text,
          quality: response.quality,
          elements: activeElements.map((e) => e.label),
          hint: flightHints[elementCount],
          prompt: activeElements.map((e) => e.instruction).join(' '),
        }, ...prev].slice(0, 3)
      );
      setGenerating(false);
      // Trigger flap → fly sequence when all 4 elements complete
      if (elementCount === 4) {
        setTimeout(() => setFlyPhase(1), 800);   // start flapping
        setTimeout(() => setFlyPhase(2), 2300);  // fly away
      }
    }, 600);
  }, [active, response, elementCount]);

  const reset = useCallback(() => {
    setActive(new Set());
    setHistory([]);
    setFlyPhase(0);
  }, []);

  const assembledPrompt = promptElements
    .filter((e) => active.has(e.id))
    .map((e) => e.instruction)
    .join(' ');

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
          <Origami className="w-5 h-5 text-[#08312A]/85 dark:text-white/80" />
        </div>
        <h3
          className="font-bold text-[#08312A] dark:text-white tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(17px, 1.3vw, 22px)' }}
        >
          Crane Flight Path
        </h3>
      </div>

      <p className="text-base text-[#08312A]/85 dark:text-white/75 mb-3 leading-relaxed">
        A crane flies with precision — your system prompt is its flight plan. Add instruction elements and watch the crane stabilize.
      </p>

      {/* Scene + Controls side-by-side on md+ */}
      <div className="md:flex md:gap-4">
        <div className="md:w-1/2 shrink-0 mb-3 md:mb-0">
          <ActivityScene
            accentColor="#e63946"
            cameraPosition={[0, 0.5, 4]}
            fov={38}
            autoRotateSpeed={0}
            autoRotate={false}
            sceneBackground="#1a1520"
            fog={<fog attach="fog" args={['#1a1520', 4, 16]} />}
            customLighting
          >
            <ambientLight intensity={0.7} color="#e8c0c8" />
            <directionalLight position={[3, 6, 4]} intensity={0.8} color="#f0d0d8" castShadow={false} />
            <directionalLight position={[-2, 3, 6]} intensity={0.4} color="#d8a0b0" castShadow={false} />
            <pointLight position={[0, 2, 0]} intensity={0.3} color="#e63946" distance={8} />
            <CraneFlightScene flightQuality={flightQuality} generating={generating} flyPhase={flyPhase} />
            <WindParticles quality={flightQuality} />
          </ActivityScene>
        </div>

        <div className="md:flex-1 min-w-0">
          {/* Flight quality indicator */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-1 flex-1">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="h-1.5 flex-1 rounded-full"
              animate={{
                backgroundColor: i < elementCount
                  ? promptElements[i].activeColor
                  : 'rgba(8,49,42,0.08)',
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
        <span className="text-xs font-semibold text-[#08312A]/65 dark:text-white/55 whitespace-nowrap">
          {elementCount}/4 elements
        </span>
      </div>

      {/* Prompt elements — toggle cards */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        {promptElements.map((el) => {
          const isActive = active.has(el.id);
          return (
            <motion.button
              key={el.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleElement(el.id)}
              aria-label={`Toggle ${el.label}: ${el.desc}`}
              className={`text-left p-2.5 rounded-xl border transition-colors focus-within:ring-2 focus-within:ring-blue-400/50 ${
                isActive ? el.color : 'bg-transparent border-[#08312A]/[0.08] dark:border-white/[0.08]'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                {isActive && <Sparkles className="w-3 h-3" />}
                <span className="text-xs font-semibold">{el.label}</span>
              </div>
              <p className="text-xs opacity-75 leading-tight">{el.desc}</p>
              {isActive && (
                <p className="text-xs opacity-60 mt-1 leading-tight italic truncate">{el.instruction}</p>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Assembled prompt preview */}
      <AnimatePresence>
        {assembledPrompt && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-lg p-2.5 mb-3 bg-[#08312A]/[0.03] dark:bg-white/[0.04] border border-[#08312A]/[0.06] dark:border-white/[0.06] overflow-hidden"
          >
            <p className="text-xs font-semibold text-[#08312A]/55 dark:text-white/50 mb-1">System Prompt:</p>
            <p className="text-sm text-[#08312A]/75 dark:text-white/65 leading-relaxed italic">{assembledPrompt}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="flex gap-2 mb-3">
        <Button onClick={handleTest} disabled={generating} className="flex-1 gap-1.5" size="sm">
          {generating ? 'Flying...' : <><Send className="w-3.5 h-3.5" /> Test Flight</>}
        </Button>
        <Button onClick={reset} variant="outline" size="sm" aria-label="Reset all">
          <RotateCcw className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Response history */}
      <AnimatePresence mode="popLayout">
        {history.map((entry, i) => {
          const ql = qualityLabels[entry.quality];
          return (
            <motion.div
              key={`${entry.quality}-${genCount - i}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: i === 0 ? 1 : 0.5, y: 0, scale: i === 0 ? 1 : 0.97 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className={`rounded-xl p-3 border mb-2 ${i === 0 ? ql.border : 'border-[#08312A]/[0.06] dark:border-white/[0.06]'} ${
                i === 0 ? 'bg-[#08312A]/[0.04] dark:bg-white/[0.06]' : 'bg-[#08312A]/[0.02] dark:bg-white/[0.03]'
              }`}
            >
              {i === 0 && (
                <p className="text-sm font-semibold text-[#08312A]/65 dark:text-white/55 mb-0.5">
                  User: "How do I cook pasta?"
                </p>
              )}
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs text-[#08312A]/55 dark:text-white/55">
                  Elements: {entry.elements.length > 0 ? entry.elements.join(' + ') : 'None'}
                </p>
                <Badge variant="secondary" className={`text-xs px-1.5 py-0 ${ql.color}`}>
                  {ql.label}
                </Badge>
              </div>
              <p className={`${i === 0 ? 'text-base' : 'text-sm'} text-[#08312A]/90 dark:text-white/85 leading-relaxed italic whitespace-pre-line`}>
                "{entry.text}"
              </p>
              {i === 0 && entry.hint && (
                <p className="text-sm text-[#08312A]/60 dark:text-white/55 mt-1.5 pt-1.5 border-t border-[#08312A]/[0.06] dark:border-white/[0.06] leading-relaxed">
                  {entry.hint}
                </p>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
