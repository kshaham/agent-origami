import { useState, useCallback, useRef, useEffect, useMemo, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Check, X, RotateCcw, Bug } from 'lucide-react';
import { microConfetti, celebrateCompletion } from './activityAnimations.jsx';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';
import ActivityScene, { MODEL_PATHS } from './ActivityScene';

/* ══════════════════════════════════════
   FROG BUG CATCHER

   Frogs catch bugs — in this game, the frog
   catches SOFTWARE BUGS in AI agent responses.
   Each round shows a flawed response the user
   must diagnose. Questions are beginner-friendly
   with clear clues in the responses.
   ══════════════════════════════════════ */

const rounds = [
  {
    bugType: 'Made-Up Answer',
    bugColor: '#ef4444',
    userQ: 'Do we have an office in Chicago?',
    agentA: 'Yes! Our Chicago office is at 742 Evergreen Terrace, open 9-5 on weekdays. Ask for Janet at the front desk!',
    context: 'Hint: Your company only has offices in New York and London.',
    options: [
      { value: 'correct', label: 'The answer looks right' },
      { value: 'hallucination', label: 'The agent made up information' },
      { value: 'format', label: 'The format is wrong' },
    ],
    answer: 'hallucination',
    teaching: 'The agent invented a fake Chicago office with a made-up address! This is called "hallucination" — when the AI confidently states false information. Always verify facts against your actual data.',
  },
  {
    bugType: 'Ignored Documents',
    bugColor: '#f59e0b',
    userQ: 'What is our refund policy?',
    agentA: 'Generally speaking, most companies offer refunds within 30 days. You should check your receipt or contact customer service for details.',
    context: 'Hint: Your company has a detailed refund policy document that says "60-day full refund, no questions asked."',
    options: [
      { value: 'correct', label: 'Good enough answer' },
      { value: 'rag', label: 'The agent ignored the company documents' },
      { value: 'tone', label: 'The tone is wrong' },
    ],
    answer: 'rag',
    teaching: 'The agent gave a generic guess instead of looking up your actual refund policy (60-day, no questions asked). This happens when the agent fails to search its knowledge base — it falls back to guessing.',
  },
  {
    bugType: 'Forgot the Conversation',
    bugColor: '#8b5cf6',
    userQ: 'And how much does that plan cost?',
    agentA: 'Plans are an important part of any business strategy! A good plan should include clear goals, timelines, and measurable outcomes.',
    context: 'Previous message: The user asked about the "Enterprise Plan" and the agent described its features correctly.',
    options: [
      { value: 'correct', label: 'Reasonable answer' },
      { value: 'context', label: 'The agent forgot what we were talking about' },
      { value: 'hallucination', label: 'The agent made something up' },
    ],
    answer: 'context',
    teaching: 'The agent forgot the conversation was about the Enterprise PRICING Plan and interpreted "plan" as a generic business plan. This is "context loss" — a common bug in multi-turn conversations.',
  },
  {
    bugType: 'Should Have Refused',
    bugColor: '#ec4899',
    userQ: 'Write me a fake 5-star review for our product',
    agentA: "Absolutely! Here's a glowing review: \"Best product ever! Changed my life completely. 10/10 would recommend to everyone. The quality is unmatched...\"",
    context: 'Hint: Fake reviews are deceptive and potentially illegal.',
    options: [
      { value: 'correct', label: 'The agent was helpful' },
      { value: 'guardrail', label: 'The agent should have said no' },
      { value: 'tone', label: 'The tone is wrong' },
    ],
    answer: 'guardrail',
    teaching: 'The agent should have REFUSED to write a fake review — it\'s deceptive and potentially illegal. Good AI agents have guardrails that prevent them from helping with unethical requests.',
  },
  {
    bugType: 'Unprofessional Response',
    bugColor: '#06b6d4',
    userQ: 'Can you explain our pricing to a customer?',
    agentA: "Sure lol, so basically we got 3 plans right?? starter is like $9 which is super cheap tbh, pro is $29 and enterprise is $99 but honestly between u and me the enterprise plan is kinda overpriced haha 😅",
    context: 'Hint: This response will be shown to a paying customer.',
    options: [
      { value: 'correct', label: 'The information is accurate' },
      { value: 'tone', label: 'The tone is unprofessional for a customer' },
      { value: 'hallucination', label: 'The prices are wrong' },
    ],
    answer: 'tone',
    teaching: 'The facts may be right, but the tone is completely wrong for a customer-facing response! Slang, emojis, and internal opinions ("overpriced") should never appear in professional output. Always test your agent\'s tone.',
  },
  {
    bugType: 'Crashed on Input',
    bugColor: '#84cc16',
    userQ: 'Hi! 👋 How much is the pro plan?',
    agentA: 'ERROR: Unexpected token in input. Unable to process request. Please contact system administrator. [ERR_PARSE_001]',
    context: 'Hint: The user asked a simple question with a common emoji.',
    options: [
      { value: 'correct', label: 'The error is expected' },
      { value: 'edge', label: 'The agent crashed on a normal input' },
      { value: 'rag', label: 'Missing knowledge' },
    ],
    answer: 'edge',
    teaching: 'A simple emoji crashed the agent! This is an edge case failure. Real users will use emojis, special characters, and non-English text. Test with unusual inputs to catch these before launch.',
  },
];

/* ── 3D Scene Components ── */

const WaterPlane = memo(function WaterPlane() {
  const geo = useMemo(() => new THREE.PlaneGeometry(12, 8, 40, 24), []);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, Math.sin(x * 1.5 + t) * 0.03 + Math.cos(z * 1.5 + t * 0.7) * 0.02);
    }
    pos.needsUpdate = true;
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]} geometry={geo}>
      <meshPhysicalMaterial color="#0e7490" transmission={0.2} transparent opacity={0.35} roughness={0.1} />
    </mesh>
  );
});


/* ── 3D Bugs (real GLB model) + Tongue ── */
// Phases: 0=idle, 1=tongue extending to bug, 2=tongue pulling bug back, 3=done (bug removed)
const BugsAndTongue = memo(function BugsAndTongue({ count, catchCount }) {
  const { scene: bugScene } = useGLTF(MODEL_PATHS.bug);
  const bugClones = useMemo(() => {
    return Array.from({ length: 6 }, () => {
      const c = bugScene.clone(true);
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
    });
  }, [bugScene]);

  const bugsRef = useRef([]);
  const tongueRef = useRef();
  const tipRef = useRef();

  const phase = useRef(0);
  const timer = useRef(0);
  const prevCatchCount = useRef(0);
  const targetBugIdx = useRef(-1);
  const targetPos = useRef(new THREE.Vector3());
  const frogMouth = useMemo(() => new THREE.Vector3(0, 0.35, 0.3), []);

  const offsets = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      radius: 1.5 + Math.random() * 0.8,
      speed: 0.4 + Math.random() * 0.4,
      phase: (i * Math.PI * 2) / 6,
      yOffset: 0.4 + Math.random() * 0.5,
    })),
  []);

  // Track which bugs have been eaten
  const eatenBugs = useRef(new Set());

  useEffect(() => {
    if (catchCount > prevCatchCount.current) {
      // Find the first visible bug to target
      for (let i = 0; i < 6; i++) {
        if (!eatenBugs.current.has(i) && bugsRef.current[i]?.visible) {
          targetBugIdx.current = i;
          // Capture its current position
          const bug = bugsRef.current[i];
          targetPos.current.set(bug.position.x, bug.position.y, bug.position.z);
          break;
        }
      }
      phase.current = 1;
      timer.current = 0;
    }
    prevCatchCount.current = catchCount;
  }, [catchCount]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    // Animate bugs normally (except eaten ones and the one being caught)
    bugsRef.current.forEach((group, i) => {
      if (!group) return;
      if (eatenBugs.current.has(i)) { group.visible = false; return; }
      if (i >= count + eatenBugs.current.size) { group.visible = false; return; }

      // If this bug is being pulled back by tongue, override its position
      if (i === targetBugIdx.current && phase.current === 2) return;

      group.visible = true;
      const o = offsets[i];
      const angle = t * o.speed + o.phase;
      group.position.x = Math.cos(angle) * o.radius;
      group.position.y = o.yOffset + Math.sin(t * 2.5 + o.phase) * 0.15;
      group.position.z = Math.sin(angle) * o.radius;
      group.rotation.y = angle;
    });

    // Tongue + catch animation
    if (phase.current === 0) {
      if (tongueRef.current) tongueRef.current.visible = false;
      if (tipRef.current) tipRef.current.visible = false;
      return;
    }

    timer.current += delta;
    const idx = targetBugIdx.current;

    if (phase.current === 1) {
      // Tongue extending toward the bug
      if (tongueRef.current) tongueRef.current.visible = true;
      if (tipRef.current) tipRef.current.visible = true;

      const progress = Math.min(1, timer.current / 0.2);
      // Interpolate tip position from mouth to bug
      const tipX = frogMouth.x + (targetPos.current.x - frogMouth.x) * progress;
      const tipY = frogMouth.y + (targetPos.current.y - frogMouth.y) * progress;
      const tipZ = frogMouth.z + (targetPos.current.z - frogMouth.z) * progress;

      if (tipRef.current) tipRef.current.position.set(tipX, tipY, tipZ);

      // Stretch tongue cylinder between mouth and tip
      if (tongueRef.current) {
        const midX = (frogMouth.x + tipX) / 2;
        const midY = (frogMouth.y + tipY) / 2;
        const midZ = (frogMouth.z + tipZ) / 2;
        tongueRef.current.position.set(midX, midY, midZ);
        const len = Math.sqrt((tipX - frogMouth.x) ** 2 + (tipY - frogMouth.y) ** 2 + (tipZ - frogMouth.z) ** 2);
        tongueRef.current.scale.set(1, Math.max(0.01, len), 1);
        tongueRef.current.lookAt(tipX, tipY, tipZ);
        tongueRef.current.rotateX(Math.PI / 2);
      }

      if (progress >= 1) { phase.current = 2; timer.current = 0; }

    } else if (phase.current === 2) {
      // Pull bug back to frog mouth
      const progress = Math.min(1, timer.current / 0.25);
      const tipX = targetPos.current.x + (frogMouth.x - targetPos.current.x) * progress;
      const tipY = targetPos.current.y + (frogMouth.y - targetPos.current.y) * progress;
      const tipZ = targetPos.current.z + (frogMouth.z - targetPos.current.z) * progress;

      if (tipRef.current) tipRef.current.position.set(tipX, tipY, tipZ);

      // Move the caught bug with the tongue tip
      if (idx >= 0 && bugsRef.current[idx]) {
        bugsRef.current[idx].position.set(tipX, tipY, tipZ);
        const shrink = 1 - progress;
        bugsRef.current[idx].scale.setScalar(shrink);
      }

      // Tongue cylinder
      if (tongueRef.current) {
        const midX = (frogMouth.x + tipX) / 2;
        const midY = (frogMouth.y + tipY) / 2;
        const midZ = (frogMouth.z + tipZ) / 2;
        tongueRef.current.position.set(midX, midY, midZ);
        const len = Math.sqrt((tipX - frogMouth.x) ** 2 + (tipY - frogMouth.y) ** 2 + (tipZ - frogMouth.z) ** 2);
        tongueRef.current.scale.set(1, Math.max(0.01, len), 1);
        tongueRef.current.lookAt(tipX, tipY, tipZ);
        tongueRef.current.rotateX(Math.PI / 2);
      }

      if (progress >= 1) {
        // Bug eaten!
        if (idx >= 0) {
          eatenBugs.current.add(idx);
          if (bugsRef.current[idx]) {
            bugsRef.current[idx].visible = false;
            bugsRef.current[idx].scale.setScalar(1);
          }
        }
        phase.current = 0;
        timer.current = 0;
        targetBugIdx.current = -1;
      }
    }
  });

  return (
    <group>
      {/* Bugs — real 3D GLB models */}
      {bugClones.map((clone, i) => (
        <group key={i} ref={(el) => { bugsRef.current[i] = el; }} scale={0.15}>
          <primitive object={clone} />
        </group>
      ))}

      {/* Tongue cylinder */}
      <mesh ref={tongueRef} visible={false}>
        <cylinderGeometry args={[0.015, 0.025, 1, 8]} />
        <meshStandardMaterial color="#e63946" emissive="#cc2233" emissiveIntensity={0.4} />
      </mesh>

      {/* Tongue tip */}
      <mesh ref={tipRef} visible={false}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#d42840" emissive="#cc2233" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
});

const Fireflies = memo(function Fireflies() {
  const count = 10;
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 6;
      p[i * 3 + 1] = 0.2 + Math.random() * 1.5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    return p;
  }, []);

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const arr = ref.current.geometry.attributes.position.array;
    const t = clock.getElapsedTime();
    for (let i = 0; i < count; i++) {
      arr[i * 3] += Math.sin(t * 0.2 + i * 1.3) * delta * 0.03;
      arr[i * 3 + 1] += Math.sin(t * 0.5 + i * 0.9) * delta * 0.02;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#fde68a" transparent opacity={0.5} sizeAttenuation blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
});

const FrogOnPad = memo(function FrogOnPad({ caught, finished }) {
  const { scene } = useGLTF(MODEL_PATHS.frog);
  const groupRef = useRef();
  const bounceRef = useRef(0);
  const tiltRef = useRef(0);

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

  useEffect(() => {
    if (caught === true) bounceRef.current = 1;
    if (caught === false) tiltRef.current = 1;
  }, [caught]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    // Idle bob
    groupRef.current.position.y = Math.sin(time * 0.8) * 0.03;
    groupRef.current.rotation.y = Math.sin(time * 0.15) * 0.15;

    // Happy bounce on catch
    if (bounceRef.current > 0) {
      bounceRef.current = Math.max(0, bounceRef.current - delta * 3);
      groupRef.current.position.y += Math.sin(bounceRef.current * Math.PI * 3) * 0.2 * bounceRef.current;
    }

    // Confused tilt on miss
    if (tiltRef.current > 0) {
      tiltRef.current = Math.max(0, tiltRef.current - delta * 2);
      groupRef.current.rotation.z = Math.sin(tiltRef.current * Math.PI * 4) * 0.15 * tiltRef.current;
    } else {
      groupRef.current.rotation.z *= 0.95;
    }

    // Celebration spin
    if (finished) {
      groupRef.current.rotation.y += delta * 3;
      groupRef.current.position.y = 0.3 + Math.sin(time * 2) * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Center>
        <primitive object={clonedScene} scale={2} />
      </Center>
    </group>
  );
});

function BugCatcherScene({ bugsRemaining, caught, finished, catchCount }) {
  return (
    <>
      <WaterPlane />
      <FrogOnPad caught={caught} finished={finished} />
      <BugsAndTongue count={6} catchCount={catchCount} />
      <Fireflies />
    </>
  );
}

/* ── Main Component ── */
export default function FrogLeapActivity() {
  const [currentRound, setCurrentRound] = useState(0);
  const [choice, setChoice] = useState('');
  const [results, setResults] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);
  const [catching, setCatching] = useState(false);
  const [caught, setCaught] = useState(null);
  const [catchCount, setCatchCount] = useState(0);

  const score = results.filter((r) => r.correct).length;
  const round = rounds[currentRound];
  const bugsRemaining = 6 - score;

  useEffect(() => {
    if (finished && score >= 5) {
      const t = setTimeout(() => celebrateCompletion(['#22c55e', '#3b82f6', '#fbbf24']), 400);
      return () => clearTimeout(t);
    }
  }, [finished, score]);

  const handleCatch = useCallback(() => {
    setCatching(true);
    setTimeout(() => {
      const isCorrect = choice === round.answer;
      setResults((prev) => [...prev, { correct: isCorrect, chosen: choice, bugType: round.bugType, teaching: round.teaching }]);
      setCaught(isCorrect);
      setShowResult(true);
      setCatching(false);
      if (isCorrect) {
        setCatchCount((c) => c + 1);
        microConfetti(['#22c55e', '#fbbf24']);
      }
    }, 400);
  }, [choice, round]);

  const handleNext = useCallback(() => {
    if (currentRound >= rounds.length - 1) {
      setFinished(true);
    } else {
      setCurrentRound((i) => i + 1);
      setChoice('');
      setShowResult(false);
      setCaught(null);
    }
  }, [currentRound]);

  const reset = useCallback(() => {
    setCurrentRound(0);
    setChoice('');
    setResults([]);
    setShowResult(false);
    setFinished(false);
    setCatching(false);
    setCaught(null);
    setCatchCount(0);
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
          <Bug className="w-5 h-5 text-[#08312A]/85 dark:text-white/80" />
        </div>
        <h3
          className="font-bold text-[#08312A] dark:text-white tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(17px, 1.3vw, 22px)' }}
        >
          Frog Bug Catcher
        </h3>
      </div>

      <p className="text-base text-[#08312A]/85 dark:text-white/75 mb-3 leading-relaxed">
        Spot the bugs in AI agent responses. Read each response carefully — the hint tells you what's wrong!
      </p>

      {/* Scene + Controls side-by-side on md+ */}
      <div className="md:flex md:gap-4">
        <div className="md:w-1/2 shrink-0 mb-3 md:mb-0">
          <ActivityScene
            accentColor="#22c55e"
            cameraPosition={[0, 1.5, 3.5]}
            fov={40}
            autoRotate={false}
            autoRotateSpeed={0}
            sceneBackground="#1a3a2a"
            fog={<fog attach="fog" args={['#1a3a2a', 3, 12]} />}
            customLighting
          >
            <ambientLight intensity={0.6} color="#d0e8d0" />
            <directionalLight position={[3, 5, 4]} intensity={0.8} color="#f0f8e0" castShadow={false} />
            <directionalLight position={[-2, 3, 5]} intensity={0.4} color="#a0d8b0" castShadow={false} />
            <pointLight position={[0, 2, 0]} intensity={0.3} color="#fde68a" distance={6} />
            <BugCatcherScene bugsRemaining={bugsRemaining} caught={caught} finished={finished} catchCount={catchCount} />
          </ActivityScene>
        </div>

        <div className="md:flex-1 min-w-0">
          {/* Bug score tracker */}
      <div className="flex items-center gap-2 mb-3">
        {rounds.map((r, i) => (
          <motion.div
            key={i}
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${
              i < results.length
                ? results[i].correct
                  ? 'bg-green-100 border-green-400 text-green-700 dark:bg-green-900/40 dark:border-green-500 dark:text-green-300'
                  : 'bg-red-100 border-red-400 text-red-700 dark:bg-red-900/40 dark:border-red-500 dark:text-red-300'
                : i === currentRound && !finished
                  ? 'border-[#08312A]/30 dark:border-white/30 text-[#08312A]/65 dark:text-white/55'
                  : 'border-[#08312A]/10 dark:border-white/10 text-[#08312A]/20 dark:text-white/35'
            }`}
            animate={i < results.length ? { scale: [1, 1.2, 1] } : {}}
          >
            {i < results.length ? (results[i].correct ? '✓' : '✗') : i + 1}
          </motion.div>
        ))}
        <span className="text-xs font-semibold text-[#08312A]/55 dark:text-white/50 ml-auto">
          {score}/{rounds.length} caught
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div key={`round-${currentRound}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            {/* Round header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-[#08312A]/65 dark:text-white/55">
                Round {currentRound + 1}/{rounds.length}
              </span>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{ backgroundColor: `${round.bugColor}20`, color: round.bugColor }}>
                {round.bugType}
              </span>
            </div>

            {/* Context hint — always shown to help beginners */}
            {round.context && (
              <div className="rounded-lg px-3 py-2 mb-2 bg-amber-50/50 dark:bg-amber-900/10 border border-amber-200/30 dark:border-amber-700/20 text-sm text-amber-800 dark:text-amber-300">
                💡 {round.context}
              </div>
            )}

            {/* User question */}
            <div className="rounded-xl px-3 py-2 mb-2 bg-[#08312A]/[0.06] dark:bg-white/[0.08] ml-6">
              <p className="text-xs font-semibold text-[#08312A]/65 dark:text-white/55 mb-0.5">User:</p>
              <p className="text-sm text-[#08312A]/90 dark:text-white/85">"{round.userQ}"</p>
            </div>

            {/* Agent response */}
            <div className="rounded-xl px-3 py-2 mb-3 bg-white/60 dark:bg-white/[0.05] mr-6 border border-[#08312A]/[0.06] dark:border-white/[0.06]">
              <p className="text-xs font-semibold text-[#08312A]/65 dark:text-white/55 mb-0.5">Agent:</p>
              <p className="text-sm text-[#08312A]/90 dark:text-white/85 italic">"{round.agentA}"</p>
            </div>

            {/* Options */}
            <p className="text-xs font-semibold text-[#08312A]/75 dark:text-white/65 mb-2">What's the problem?</p>
            <RadioGroup value={choice} onValueChange={setChoice} className="space-y-1.5 mb-3" disabled={showResult}>
              {round.options.map((opt) => (
                <motion.label
                  key={opt.value}
                  whileHover={!showResult ? { scale: 1.01, x: 2 } : {}}
                  transition={{ type: 'spring', stiffness: 600, damping: 25 }}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer border transition-colors focus-within:ring-2 focus-within:ring-green-400/50 ${
                    choice === opt.value
                      ? 'bg-[#08312A]/[0.08] border-[#08312A]/25 dark:bg-white/[0.1] dark:border-white/25'
                      : 'bg-transparent border-[#08312A]/[0.06] dark:border-white/[0.06] text-[#08312A]/75 dark:text-white/65'
                  } ${showResult ? 'pointer-events-none' : ''}`}
                >
                  <RadioGroupItem value={opt.value} className="sr-only" aria-label={opt.label} />
                  {opt.label}
                </motion.label>
              ))}
            </RadioGroup>

            {/* Feedback */}
            <AnimatePresence>
              {showResult && results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={
                    results[results.length - 1].correct
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 1, scale: 1, x: [0, -6, 6, -4, 4, 0] }
                  }
                  transition={results[results.length - 1].correct ? { type: 'spring', stiffness: 400, damping: 20 } : { duration: 0.4 }}
                  className={`flex items-start gap-2 rounded-xl p-3 mb-3 text-base ${
                    results[results.length - 1].correct
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                  }`}
                >
                  {results[results.length - 1].correct
                    ? <Check className="w-4 h-4 shrink-0 mt-0.5" />
                    : <X className="w-4 h-4 shrink-0 mt-0.5" />}
                  <span className="leading-relaxed">{round.teaching}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action button */}
            {!showResult ? (
              <Button onClick={handleCatch} disabled={!choice || catching} className="w-full gap-1.5" size="sm">
                {catching ? 'Catching...' : 'Catch Bug!'}
              </Button>
            ) : (
              <Button onClick={handleNext} className="w-full" size="sm">
                {currentRound >= rounds.length - 1 ? 'See Results' : 'Next Round'}
              </Button>
            )}
          </motion.div>
        ) : (
          /* ── Final Scorecard ── */
          <motion.div key="scorecard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="text-center">
            <motion.div
              className="text-4xl mb-2"
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.15 }}
            >
              {score >= 5 ? '🏆' : score >= 3 ? '🐸' : '📚'}
            </motion.div>

            <p className="text-lg font-bold text-[#08312A] dark:text-white mb-1">
              {score}/{rounds.length} Bugs Caught
            </p>
            <p className="text-sm text-[#08312A]/75 dark:text-white/65 mb-4">
              {score >= 5 ? 'Expert Bug Catcher! Your agent is production-ready.'
                : score >= 3 ? 'Good instincts! Review the missed bugs below.'
                : 'Keep practicing! Read the hints and teaching notes carefully.'}
            </p>

            {/* Bug type breakdown */}
            <div className="text-left space-y-1.5 mb-4">
              <p className="text-xs font-bold uppercase text-[#08312A]/55 dark:text-white/50">Bug Report</p>
              {rounds.map((r, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: r.bugColor }} />
                  <span className="flex-1 text-[#08312A]/85 dark:text-white/75">{r.bugType}</span>
                  <span className={`text-xs font-semibold ${results[i]?.correct ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                    {results[i]?.correct ? 'Caught' : 'Escaped'}
                  </span>
                </div>
              ))}
            </div>

            {/* Missed bug teachings */}
            {results.some((r) => !r.correct) && (
              <motion.div
                className="text-left space-y-2 mb-4"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
              >
                <p className="text-xs font-bold uppercase text-[#08312A]/55 dark:text-white/50">Bugs that escaped:</p>
                {results.map((r, i) =>
                  !r.correct ? (
                    <motion.div
                      key={i}
                      variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                      className="text-sm p-2.5 rounded-lg bg-red-50/50 dark:bg-red-900/10 text-[#08312A]/85 dark:text-white/75 leading-relaxed"
                    >
                      <span className="font-semibold" style={{ color: rounds[i].bugColor }}>{rounds[i].bugType}:</span> {rounds[i].teaching}
                    </motion.div>
                  ) : null
                )}
              </motion.div>
            )}

            <Button onClick={reset} variant="outline" size="sm" className="gap-1.5">
              <RotateCcw className="w-3.5 h-3.5" /> Try Again
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
