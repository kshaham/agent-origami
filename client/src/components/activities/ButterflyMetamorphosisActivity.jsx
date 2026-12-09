import { useState, useEffect, useCallback, useRef, useMemo, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wrench, Search, Calculator, Mail, Database, CloudSun, Check, X } from 'lucide-react';
import { celebrateCompletion } from './activityAnimations.jsx';
import ActivityScene, { MODEL_PATHS } from './ActivityScene';
import ParticleAnimal from './ParticleAnimal';

/* ── Hoisted THREE constants (avoid per-frame allocation) ── */
const CATERPILLAR_START = new THREE.Color('#4ADE80');
const CATERPILLAR_END = new THREE.Color('#16A34A');
const COCOON_COLOR = new THREE.Color('#8B7355');
const COCOON_EMISSIVE = new THREE.Color('#A0926B');

/* ── Pre-computed caterpillar segment colors ── */
const SEGMENT_COLORS = Array.from({ length: 6 }, (_, i) =>
  new THREE.Color().lerpColors(CATERPILLAR_START, CATERPILLAR_END, i / 5)
);

/* ── Data ── */
const tools = [
  { id: 'search', name: 'Web Search', icon: Search, desc: 'Search the internet for real-time info', color: '#60a5fa', capability: 'Enables: real-time data retrieval' },
  { id: 'calc', name: 'Calculator', icon: Calculator, desc: 'Perform math and unit conversions', color: '#fbbf24', capability: 'Enables: mathematical operations' },
  { id: 'email', name: 'Email', icon: Mail, desc: 'Send and read emails', color: '#f472b6', capability: 'Enables: message delivery' },
  { id: 'db', name: 'Database', icon: Database, desc: 'Query structured data', color: '#a78bfa', capability: 'Enables: structured data queries' },
  { id: 'weather', name: 'Weather', icon: CloudSun, desc: 'Get weather forecasts', color: '#34d399', capability: 'Enables: weather data access' },
];

const scenarios = [
  { question: '"Send me a summary of today\'s weather forecast for Tokyo and convert the temperature to Fahrenheit."',
    correct: ['weather', 'calc', 'email'], explanation: 'Weather API for the forecast, Calculator for C\u2192F conversion, Email to send the summary.' },
  { question: '"Find the latest quarterly revenue for Acme Corp and email it to my manager."',
    correct: ['search', 'email'], explanation: 'Web Search to find the revenue data, Email to send it to the manager.' },
  { question: '"How many customers signed up last week? Cross-reference with industry benchmarks."',
    correct: ['db', 'search'], explanation: 'Database to query signup counts, Web Search for industry benchmark data.' },
];

const chainHints = {
  0: {
    correct: 'The agent chains: Weather API (get forecast) \u2192 Calculator (convert C\u2192F) \u2192 Email (send summary). Each tool\'s output feeds the next step.',
    missing: {
      weather: 'Without Weather, the agent has no source for forecast data. It would have to guess or refuse the request entirely.',
      calc: 'Without Calculator, the agent can get the forecast but can\'t convert Celsius to Fahrenheit. The chain breaks at the conversion step.',
      email: 'Without Email, the agent can get and convert the data but can\'t deliver it. The user must copy the result manually.',
    },
  },
  1: {
    correct: 'Simple two-tool chain: Search finds the revenue data \u2192 Email delivers it to the manager.',
    missing: {
      search: 'Without Search, the agent can\'t find current revenue data. It might hallucinate outdated numbers.',
      email: 'Without Email, the agent finds the data but can\'t send it to the manager.',
    },
  },
  2: {
    correct: 'Database queries internal signup counts \u2192 Search finds external benchmarks. The agent cross-references both sources.',
    missing: {
      db: 'Without Database access, the agent can\'t query internal signup counts. It has no access to proprietary data.',
      search: 'Without Search, the agent has internal data but can\'t find industry benchmarks for comparison.',
    },
  },
};

const STAGES = { CATERPILLAR: 0, COCOON: 1, BUTTERFLY: 2 };
const styleId = 'butterfly-metamorphosis-styles';
const cssKeyframes = `
@keyframes cocoon-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.08); } }
@keyframes line-pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
`;

/* ── Stage Progress ── */
const StageProgress = memo(function StageProgress({ stage }) {
  const labels = ['Caterpillar', 'Cocoon', 'Butterfly'];
  return (
    <div className="flex items-center justify-center gap-0 mb-5">
      {labels.map((label, i) => {
        const completed = i < stage;
        const current = i === stage;
        return (
          <div key={label} className="flex items-center">
            {i > 0 && (
              <div className={`w-8 sm:w-12 h-0.5 transition-colors duration-500 ${
                completed ? 'bg-green-400' : 'bg-[#08312A]/10 dark:bg-white/10'
              }`} />
            )}
            <div className="flex flex-col items-center gap-1">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${
                completed
                  ? 'bg-green-400 text-white'
                  : current
                    ? 'bg-[#08312A]/20 dark:bg-white/20 text-[#08312A] dark:text-white ring-2 ring-[#08312A]/30 dark:ring-white/30'
                    : 'bg-[#08312A]/[0.06] dark:bg-white/[0.06] text-[#08312A]/55 dark:text-white/50'
              }`} style={current ? { animation: 'cocoon-pulse 1.5s ease-in-out infinite' } : {}}>
                {completed ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              <span className={`text-xs font-medium ${
                current ? 'text-[#08312A] dark:text-white' : 'text-[#08312A]/55 dark:text-white/50'
              }`}>{label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
});

/* ── 3D Scene Components ── */

const CaterpillarSpheres = memo(function CaterpillarSpheres({ time }) {
  const meshRefs = useRef([]);
  useFrame(() => {
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) mesh.position.y = Math.sin(time.current * 2 + i * 0.5) * 0.08;
    });
  });
  return (
    <group>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} ref={(el) => { meshRefs.current[i] = el; }} position={[-0.5 + i * 0.2, 0, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={SEGMENT_COLORS[i]} emissive="#22c55e" emissiveIntensity={0.15} />
        </mesh>
      ))}
    </group>
  );
});

const MetamorphosisScene = memo(function MetamorphosisScene({ stage, wingFlap, wingDroop }) {
  const timeRef = useRef(0), prevStageRef = useRef(stage), transitionRef = useRef(0);
  const cocoonVisibleRef = useRef(false), butterflyScaleRef = useRef(0);
  const butterflySpinRef = useRef(0), butterflyEnteredRef = useRef(false);
  const wingFlapSpinRef = useRef(0), wingDroopRef = useRef(0);
  const sphereGroupRef = useRef(), sphereRefs = useRef([]);
  const cocoonRef = useRef(), butterflyRef = useRef();

  useEffect(() => {
    if (stage !== prevStageRef.current) {
      transitionRef.current = 0;
      if (stage === STAGES.COCOON) cocoonVisibleRef.current = false;
      if (stage === STAGES.BUTTERFLY) {
        butterflyScaleRef.current = 0; butterflySpinRef.current = 0;
        butterflyEnteredRef.current = false;
      }
      prevStageRef.current = stage;
    }
  }, [stage]);

  useEffect(() => { if (wingFlap) wingFlapSpinRef.current = Math.PI * 2; }, [wingFlap]);
  useEffect(() => { if (wingDroop) wingDroopRef.current = 1; }, [wingDroop]);

  useFrame((_, delta) => {
    timeRef.current += delta;
    transitionRef.current += delta;
    const t = timeRef.current, elapsed = transitionRef.current;

    if (stage === STAGES.COCOON) {
      const lerpFactor = Math.min(elapsed / 1.0, 1);
      sphereRefs.current.forEach((mesh, i) => {
        if (!mesh) return;
        mesh.position.x = THREE.MathUtils.lerp(-0.5 + i * 0.2, 0, lerpFactor);
        mesh.position.y = THREE.MathUtils.lerp(Math.sin(t * 2 + i * 0.5) * 0.08, 0, lerpFactor);
        mesh.scale.setScalar(THREE.MathUtils.lerp(1, 0, lerpFactor));
      });
      if (lerpFactor >= 0.95) cocoonVisibleRef.current = true;
      if (cocoonRef.current) {
        if (cocoonVisibleRef.current) {
          cocoonRef.current.visible = true;
          const cs = Math.min((elapsed - 0.95) / 0.3, 1);
          cocoonRef.current.scale.set(0.3 * cs, 0.5 * cs, 0.3 * cs);
          cocoonRef.current.rotation.y += delta * 0.5;
          cocoonRef.current.material.emissiveIntensity = 0.1 + Math.sin(t * 3) * 0.15;
        } else { cocoonRef.current.visible = false; }
      }
    }

    if (stage === STAGES.BUTTERFLY && butterflyRef.current) {
      if (!butterflyEnteredRef.current) {
        butterflyScaleRef.current = Math.min(elapsed / 0.8, 1);
        butterflySpinRef.current = (elapsed / 0.8) * Math.PI * 2;
        if (elapsed >= 0.8) { butterflyEnteredRef.current = true; butterflySpinRef.current = 0; }
      }
      const s = butterflyScaleRef.current;
      butterflyRef.current.scale.setScalar(s * 1.5);
      if (!butterflyEnteredRef.current) {
        butterflyRef.current.rotation.y = butterflySpinRef.current;
      } else {
        butterflyRef.current.rotation.z = Math.sin(t * 4) * 0.08;
        butterflyRef.current.rotation.y += delta * 0.3;
      }
      if (wingFlapSpinRef.current > 0) {
        wingFlapSpinRef.current = Math.max(0, wingFlapSpinRef.current - delta * 10);
        butterflyRef.current.rotation.y += wingFlapSpinRef.current * delta;
      }
      if (wingDroopRef.current > 0) {
        wingDroopRef.current = Math.max(0, wingDroopRef.current - delta * 2);
        butterflyRef.current.rotation.z = -0.2 * wingDroopRef.current;
        butterflyRef.current.scale.y = s * 1.5 * (1 - 0.15 * wingDroopRef.current);
      }
    }
  });

  return (
    <group>
      {stage === STAGES.CATERPILLAR && <CaterpillarSpheres time={timeRef} />}
      {stage === STAGES.COCOON && (
        <group ref={sphereGroupRef}>
          {Array.from({ length: 6 }, (_, i) => (
            <mesh key={i} ref={(el) => { sphereRefs.current[i] = el; }} position={[-0.5 + i * 0.2, 0, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color={SEGMENT_COLORS[i]} emissive="#22c55e" emissiveIntensity={0.15} />
            </mesh>
          ))}
          <mesh ref={cocoonRef} visible={false}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color={COCOON_COLOR} emissive={COCOON_EMISSIVE} emissiveIntensity={0.1} roughness={0.6} metalness={0.2} />
          </mesh>
        </group>
      )}
      {stage === STAGES.BUTTERFLY && (
        <group ref={butterflyRef}>
          <ParticleAnimal
            modelPath={MODEL_PATHS.butterfly}
            color="#e8a0b4"
            scale={1.5}
            size={0.03}
            breathe={0.4}
            pulse={wingFlap}
            rotateSpeed={0}
          />
        </group>
      )}
    </group>
  );
});

/* ── Main Component ── */
export default function ButterflyMetamorphosisActivity() {
  const [checked, setChecked] = useState(new Set());
  const [transformed, setTransformed] = useState(false);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [answer, setAnswer] = useState(new Set());
  const [result, setResult] = useState(null);
  const [stage, setStage] = useState(STAGES.CATERPILLAR);
  const [quizDone, setQuizDone] = useState(false);
  const [wingDroop, setWingDroop] = useState(false);
  const [wingFlap, setWingFlap] = useState(false);
  const [shakeResult, setShakeResult] = useState(false);
  const [quizHistory, setQuizHistory] = useState([]);

  /* Inject keyframe styles once */
  useEffect(() => {
    if (!document.getElementById(styleId)) {
      const el = document.createElement('style');
      el.id = styleId;
      el.textContent = cssKeyframes;
      document.head.appendChild(el);
    }
  }, []);

  const toggle = (id) => {
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const hasEnough = checked.size >= 3;

  const handleTransform = useCallback(() => {
    setStage(STAGES.COCOON);
    setTimeout(() => {
      setStage(STAGES.BUTTERFLY);
      setTransformed(true);
      setScenarioIdx(0);
      setAnswer(new Set());
      setResult(null);
    }, 2000);
  }, []);

  const toggleAnswer = (id) => {
    setAnswer((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    setResult(null);
  };

  const checkAnswer = () => {
    const scenario = scenarios[scenarioIdx];
    const correctSet = new Set(scenario.correct);
    const isCorrect = answer.size === correctSet.size && [...answer].every((a) => correctSet.has(a));

    let hint = '';
    if (isCorrect) {
      hint = chainHints[scenarioIdx].correct;
    } else {
      const missing = scenario.correct.find((t) => !answer.has(t));
      hint = chainHints[scenarioIdx].missing?.[missing] || scenario.explanation;
    }

    setResult({ correct: isCorrect, explanation: scenario.explanation });
    setQuizHistory((prev) => [{
      scenarioIdx,
      correct: isCorrect,
      tools: [...answer],
      expectedTools: scenario.correct,
      hint,
    }, ...prev].slice(0, 3));

    if (isCorrect) {
      setWingFlap(true);
      setTimeout(() => setWingFlap(false), 800);
    } else {
      setWingDroop(true);
      setShakeResult(true);
      setTimeout(() => { setWingDroop(false); setShakeResult(false); }, 600);
    }
  };

  const nextScenario = () => {
    if (scenarioIdx < scenarios.length - 1) {
      setScenarioIdx((i) => i + 1);
      setAnswer(new Set());
      setResult(null);
    } else {
      setQuizDone(true);
      celebrateCompletion(['#f472b6', '#a78bfa', '#60a5fa', '#34d399', '#fbbf24']);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
          <Wrench className="w-5 h-5 text-[#08312A]/85 dark:text-white/80" />
        </div>
        <h3
          className="font-bold text-[#08312A] dark:text-white tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(17px, 1.3vw, 22px)' }}
        >
          Metamorphosis Workshop
        </h3>
      </div>
      <p className="text-base text-[#08312A]/85 dark:text-white/75 mb-3 leading-relaxed">
        Each tool is a nutrient the caterpillar consumes. Select tools to build capabilities, then watch the metamorphosis.
      </p>

      {/* Stage Progress */}
      <StageProgress stage={stage} />

      {/* Scene + Controls side-by-side on md+ */}
      <div className="md:flex md:gap-4">
        <div className="md:w-1/2 shrink-0 mb-3 md:mb-0">
          <ActivityScene accentColor="#a78bfa" cameraPosition={[0, 0.5, 3.5]} fov={42} autoRotateSpeed={0.8}>
            <MetamorphosisScene stage={stage} wingFlap={wingFlap} wingDroop={wingDroop} />
          </ActivityScene>
        </div>

        <div className="md:flex-1 min-w-0">
          {!transformed ? (
        <>
          {/* Tool cards with connection lines */}
          <div className="space-y-2 mb-4">
            {tools.map((tool) => {
              const Icon = tool.icon;
              const isChecked = checked.has(tool.id);
              return (
                <div key={tool.id}>
                  <motion.label
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-3 p-2.5 rounded-xl cursor-pointer border transition-all ${
                      isChecked
                        ? 'bg-[#08312A]/[0.06] dark:bg-white/[0.08] border-[#08312A]/20 dark:border-white/20'
                        : 'bg-transparent border-[#08312A]/[0.06] dark:border-white/[0.06] hover:border-[#08312A]/15 dark:hover:border-white/15'
                    }`}
                    style={isChecked ? { borderColor: tool.color + '66' } : {}}
                  >
                    <Checkbox checked={isChecked} onCheckedChange={() => toggle(tool.id)} aria-label={`Select ${tool.name}`} />
                    <Icon className="w-4 h-4 text-[#08312A]/75 dark:text-white/65 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#08312A] dark:text-white leading-relaxed">{tool.name}</p>
                      <p className="text-xs text-[#08312A]/65 dark:text-white/55 truncate">{tool.desc}</p>
                      <p className="text-xs text-[#08312A]/55 dark:text-white/45 italic">{tool.capability}</p>
                    </div>
                  </motion.label>
                  {/* Connection line */}
                  <AnimatePresence>
                    {isChecked && (
                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: '100%', opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="h-[2px] mx-4 mt-1 rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${tool.color}44, ${tool.color})`,
                          animation: 'line-pulse 1.5s ease-in-out infinite',
                        }}
                      />
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <Button
            onClick={handleTransform}
            disabled={!hasEnough || stage !== STAGES.CATERPILLAR}
            className="w-full"
            size="sm"
          >
            {hasEnough ? 'Transform!' : `Select ${3 - checked.size} more tool(s)`}
          </Button>
        </>
      ) : (
        <>
          {/* Scenario quiz */}
          {!quizDone ? (
            <>
              <div className="rounded-xl p-3 mb-3 bg-[#08312A]/[0.04] dark:bg-white/[0.06] border border-[#08312A]/[0.08] dark:border-white/[0.08]">
                <p className="text-xs font-semibold text-[#08312A]/55 dark:text-white/50 mb-1">
                  Scenario {scenarioIdx + 1}/{scenarios.length}
                </p>
                <p className="text-sm text-[#08312A]/90 dark:text-white/80 italic mb-2 leading-relaxed">
                  {scenarios[scenarioIdx].question}
                </p>
                <p className="text-xs text-[#08312A]/65 dark:text-white/55">Which tools would the agent use?</p>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {tools.map((tool) => (
                  <Badge
                    key={tool.id}
                    variant="outline"
                    className={`cursor-pointer text-sm px-2 py-0.5 transition-all ${
                      answer.has(tool.id)
                        ? 'bg-[#08312A]/10 border-[#08312A]/30 dark:bg-white/15 dark:border-white/30 text-[#08312A] dark:text-white'
                        : 'text-[#08312A]/65 dark:text-white/55 border-[#08312A]/10 dark:border-white/10'
                    }`}
                    onClick={() => toggleAnswer(tool.id)}
                  >
                    {tool.name}
                  </Badge>
                ))}
              </div>

              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0, x: shakeResult && !result.correct ? [0, -4, 4, -4, 4, 0] : 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start gap-2 rounded-xl p-2.5 mb-3 text-sm ${
                      result.correct
                        ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 shadow-[0_0_12px_rgba(34,197,94,0.2)]'
                        : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                    }`}
                  >
                    {result.correct ? <Check className="w-4 h-4 shrink-0 mt-0.5" /> : <X className="w-4 h-4 shrink-0 mt-0.5" />}
                    <span>{result.correct ? 'Correct! ' : 'Not quite. '}{result.explanation}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quiz history with chain hints */}
              <AnimatePresence mode="popLayout">
                {quizHistory.map((entry, i) => (
                  <motion.div
                    key={`quiz-${entry.scenarioIdx}-${i}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: i === 0 ? 1 : 0.5, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className={`rounded-xl p-3 mb-2 border ${
                      i === 0
                        ? entry.correct ? 'border-green-300/30 bg-green-50/30 dark:bg-green-900/10' : 'border-red-300/30 bg-red-50/30 dark:bg-red-900/10'
                        : 'border-[#08312A]/[0.06] dark:border-white/[0.06] bg-[#08312A]/[0.02] dark:bg-white/[0.03]'
                    }`}
                  >
                    <p className="text-xs text-[#08312A]/55 dark:text-white/55 mb-1">
                      Scenario {entry.scenarioIdx + 1} | Tools: {entry.tools.map((t) => tools.find((x) => x.id === t)?.name).join(' + ')} | {entry.correct ? '\u2713 Correct' : '\u2717 Wrong'}
                    </p>
                    {i === 0 && (
                      <>
                        <p className="text-xs text-[#08312A]/65 dark:text-white/55 mb-1">
                          Expected chain: {entry.expectedTools.map((t) => tools.find((x) => x.id === t)?.name).join(' \u2192 ')}
                        </p>
                        <p className="text-xs text-[#08312A]/60 dark:text-white/55 leading-relaxed">
                          {entry.hint}
                        </p>
                      </>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              <div className="flex gap-2">
                <Button onClick={checkAnswer} disabled={answer.size === 0} className="flex-1" size="sm">
                  Check Answer
                </Button>
                {result && (
                  <Button onClick={nextScenario} variant="outline" size="sm">
                    {scenarioIdx < scenarios.length - 1 ? 'Next' : 'Finish'}
                  </Button>
                )}
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <p className="text-sm font-semibold text-[#08312A] dark:text-white mb-1">All scenarios complete!</p>
              <p className="text-sm text-[#08312A]/75 dark:text-white/65 leading-relaxed">
                Your butterfly has mastered tool selection.
              </p>
            </motion.div>
          )}
        </>
          )}
        </div>
      </div>
    </div>
  );
}
