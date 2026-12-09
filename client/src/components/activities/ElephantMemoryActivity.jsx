import { useState, useRef, useMemo, useCallback, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, ChevronRight, Loader2, RotateCcw } from 'lucide-react';
import { useFrame } from '@react-three/fiber';
import ParticleAnimal from './ParticleAnimal';
import * as THREE from 'three';
import ActivityScene, { MODEL_PATHS } from './ActivityScene';

/* ══════════════════════════════════════
   ELEPHANT'S APPLE HARVEST

   Each apple = an enterprise data source.
   Collecting apples = connecting knowledge to your agent (RAG).
   More sources = smarter, more accurate agent.
   Without sources, the agent guesses (hallucinates).
   ══════════════════════════════════════ */

/* ── Knowledge Sources (Apples) ── */
const apples = [
  { id: 'intranet', label: 'Intranet', color: '#0078d4',
    desc: 'Company intranet with policies, org charts, and internal docs.',
    smarterHint: 'The intranet gives the agent access to company policies, HR documents, and internal wikis — it can now answer questions about processes and procedures.' },
  { id: 'confluence', label: 'Confluence', color: '#1868db',
    desc: 'Team wikis, project documentation, and meeting notes.',
    smarterHint: 'Confluence provides project context, architecture decisions, and team knowledge — the agent understands HOW things were built and WHY.' },
  { id: 'chat', label: 'Team chat', color: '#6264a7',
    desc: 'Chat history, channel discussions, and shared decisions.',
    smarterHint: 'Chat conversations capture real-time decisions and context that never make it into formal docs — the agent gains institutional knowledge.' },
  { id: 'slides', label: 'Slide decks', color: '#d04423',
    desc: 'Presentations with strategy decks, quarterly reviews, and roadmaps.',
    smarterHint: 'Slide decks contain executive summaries, roadmaps, and strategic plans — the agent can now reference high-level business direction.' },
  { id: 'documents', label: 'Text documents', color: '#2b579a',
    desc: 'Contracts, proposals, SOPs, and detailed reports.',
    smarterHint: 'Text documents hold detailed SOPs, contracts, and reports — the agent gains precision for process and compliance questions.' },
  { id: 'pdf', label: 'PDF Files', color: '#ff0000',
    desc: 'Research papers, compliance certs, and vendor agreements.',
    smarterHint: 'PDFs often contain signed agreements, certifications, and research — the agent can now cite official sources and compliance data.' },
];

/* ── Questions & Answers ── */
const questions = [
  {
    q: 'What is our company\'s remote work policy?',
    needs: 'intranet',
    withKnowledge: 'Our remote work policy (updated Jan 2026) allows up to 3 remote days per week. Employees must be available during core hours (10am-4pm ET) and attend in-person team meetings on Tuesdays. Full details are in the HR Policy Hub on the intranet.',
    without: "I'm not sure about the specific remote work policy... most companies allow some flexibility? I'd recommend checking with HR or your manager for the current guidelines.",
    hintWith: 'The intranet provided the exact policy with dates and specifics. RAG grounds the agent in your actual company documents instead of generic guesses.',
    hintWithout: 'Without intranet access, the agent gives generic advice. Your employees get frustrated when the AI can\'t answer basic company policy questions.',
  },
  {
    q: 'How was the authentication service designed?',
    needs: 'confluence',
    withKnowledge: 'The auth service uses OAuth 2.0 with PKCE flow, implemented in the Q3 2025 sprint. It supports SSO via an identity provider and stores refresh tokens in Redis with a 7-day TTL. The architecture decision record (ADR-042) explains why we chose PKCE over implicit flow.',
    without: "Authentication services typically use OAuth or similar protocols... I don't have access to your specific architecture documentation to give you implementation details.",
    hintWith: 'Confluence wikis gave the agent architecture decisions, ADR references, and implementation specifics. This is institutional knowledge that only exists in your documentation.',
    hintWithout: 'The agent can only offer textbook answers without your Confluence docs. Technical questions require access to YOUR architecture decisions, not generic patterns.',
  },
  {
    q: 'What did the team decide about the migration timeline?',
    needs: 'chat',
    withKnowledge: 'In last Thursday\'s #platform-migration channel discussion, the team agreed to push the database migration to March 15th. Sarah noted that the staging environment needs 2 more weeks of testing, and Jake confirmed the rollback plan is ready.',
    without: "I don't have visibility into recent team discussions. There may have been conversations about timelines, but I can't tell you what was specifically decided.",
    hintWith: 'Chat history captured a real-time decision that never made it into formal docs. Many critical decisions live only in chat threads — connecting chat gives the agent this context.',
    hintWithout: 'Critical decisions often happen in chat channels and never get documented. Without access, the agent misses the most current organizational context.',
  },
  {
    q: 'What are our Q1 revenue targets?',
    needs: 'slides',
    withKnowledge: 'According to the Q1 2026 Strategy Deck: Revenue target is $4.2M (up 18% YoY). Key growth levers are enterprise expansion (+$800K) and new product line launch (+$500K). The board review is scheduled for April 2nd.',
    without: "I don't have access to financial targets or strategy documents. Revenue information would typically be in internal presentations or board materials.",
    hintWith: 'The slide deck contained executive-level strategy with specific numbers. Presentations hold condensed, decision-ready information that agents need for business questions.',
    hintWithout: 'Financial and strategic questions require access to actual business documents. Generic answers about revenue are useless — your team needs real numbers.',
  },
  {
    q: 'What are the SLA requirements in the Acme Corp contract?',
    needs: 'documents',
    withKnowledge: 'The Acme Corp MSA (signed Nov 2025) specifies: 99.9% uptime SLA, 4-hour P1 response time, 24-hour P2 response time. Penalties: 5% monthly credit per 0.1% downtime below threshold. Annual review clause in Section 8.3.',
    without: "I don't have access to specific contract details. SLA requirements vary by agreement — you'd need to check the actual contract document or ask the legal team.",
    hintWith: 'The text document contained exact SLA numbers, penalty clauses, and section references. Contract questions need verbatim access to the actual agreements.',
    hintWithout: 'Redirecting to "check the contract" is unhelpful. With access to the documents, the agent can pull exact clauses, saving time and reducing risk of misquoting terms.',
  },
  {
    q: 'Are we SOC2 compliant? When was the last audit?',
    needs: 'pdf',
    withKnowledge: 'Yes, we maintain SOC2 Type II compliance. Our most recent audit was completed December 2025 by Deloitte, covering the period July-December 2025. The certification PDF is available in the compliance folder. Next audit is scheduled for June 2026.',
    without: "SOC2 compliance is an important security certification... I'm not sure about the current status or last audit date. You should check with the compliance or security team.",
    hintWith: 'The compliance PDF provided exact audit dates, auditor name, coverage period, and next steps. Compliance questions demand precise, citable answers — not "check with the team."',
    hintWithout: 'Compliance and security questions have zero tolerance for vague answers. Without access to certification PDFs, the agent can\'t confirm your security posture to customers or auditors.',
  },
];

/* ── Hoisted THREE constants ── */
const APPLE_COLORS_3D = apples.map((a) => new THREE.Color(a.color));

/* ── Apple SVG for buttons ── */
function AppleSVG({ color, filled, size = 28 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0">
      {/* Stem */}
      <path d="M12 2 Q12 5 11 6" stroke="#5c3a1e" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Leaf */}
      <path d="M12 3 Q15 2 14 4.5 Q13 5 12 4" fill="#22c55e" opacity="0.8" />
      {/* Apple body */}
      <path
        d="M7 9 Q4 9 4 13 Q4 18 8 20 Q10 21 12 20 Q14 21 16 20 Q20 18 20 13 Q20 9 17 9 Q15 7 12 8 Q9 7 7 9 Z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={filled ? 0 : 1.5}
        opacity={filled ? 1 : 0.4}
      />
      {/* Highlight */}
      {filled && (
        <ellipse cx="9" cy="12" rx="2" ry="3" fill="white" opacity="0.2" />
      )}
    </svg>
  );
}

/* ── 3D Floating Apple ── */
const FloatingApple = memo(function FloatingApple({ position, color, index }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = position[1] + Math.sin(t * 0.8 + index * 1.1) * 0.12;
    groupRef.current.rotation.y = t * 0.3 + index;
    groupRef.current.rotation.z = Math.sin(t * 0.5 + index * 0.7) * 0.1;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Apple body */}
      <mesh>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} roughness={0.4} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry args={[0.01, 0.015, 0.08, 6]} />
        <meshStandardMaterial color="#5c3a1e" roughness={0.8} />
      </mesh>
      {/* Leaf */}
      <mesh position={[0.04, 0.18, 0]} rotation={[0, 0, -0.4]}>
        <planeGeometry args={[0.06, 0.04]} />
        <meshStandardMaterial color="#22c55e" side={THREE.DoubleSide} transparent opacity={0.8} />
      </mesh>
    </group>
  );
});

/* ── 3D Scene: Elephant with floating apples ── */
const ElephantScene = memo(function ElephantScene({ collectedCount, bouncing, collectedSet }) {
  const groupRef = useRef();
  const bounceRef = useRef(0);

  // Apple orbit positions — spread around the elephant
  const appleOrbitPositions = useMemo(() => [
    [1.4, 0.6, 0.5], [-1.3, 0.8, 0.6], [0.8, 1.1, -0.9],
    [-0.9, 0.5, -0.8], [1.1, 0.9, -0.3], [-1.1, 0.7, 0.2],
  ], []);

  useEffect(() => {
    if (bouncing) bounceRef.current = 1;
  }, [bouncing]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;

    groupRef.current.rotation.y = Math.sin(time * 0.12) * 0.25;
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.04;

    if (bounceRef.current > 0) {
      bounceRef.current = Math.max(0, bounceRef.current - delta * 3);
      groupRef.current.position.y += Math.sin(bounceRef.current * Math.PI * 3) * 0.12 * bounceRef.current;
    }
  });

  return (
    <group>
      {/* Particle elephant */}
      <group ref={groupRef}>
        <ParticleAnimal
          modelPath={MODEL_PATHS.elephant}
          color="#7b68ae"
          scale={1.6}
          size={0.018}
          breathe={0.3}
          pulse={bouncing}
          rotateSpeed={0}
        />
      </group>

      {/* Floating apples — only show collected ones */}
      {apples.map((apple, i) => (
        collectedSet.has(apple.id) && (
          <FloatingApple
            key={apple.id}
            position={appleOrbitPositions[i]}
            color={apple.color}
            index={i}
          />
        )
      ))}
    </group>
  );
});

/* ── Main Component ── */
export default function ElephantMemoryActivity() {
  const [collected, setCollected] = useState(new Set());
  const [currentQ, setCurrentQ] = useState(0);
  const [history, setHistory] = useState([]);
  const [answering, setAnswering] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [lastCollected, setLastCollected] = useState(null);

  const question = questions[currentQ];
  const hasRelevantApple = collected.has(question.needs);

  const collectApple = useCallback((id) => {
    if (collected.has(id)) return;
    setCollected((prev) => new Set([...prev, id]));
    setLastCollected(id);
    setBouncing(true);
    setTimeout(() => setBouncing(false), 600);
    setTimeout(() => setLastCollected(null), 3000);
  }, [collected]);

  const handleAsk = useCallback(() => {
    setAnswering(true);
    setTimeout(() => {
      const response = hasRelevantApple ? question.withKnowledge : question.without;
      const hint = hasRelevantApple ? question.hintWith : question.hintWithout;
      const neededApple = apples.find((a) => a.id === question.needs);
      setHistory((prev) =>
        [{ q: question.q, response, hint, hasKnowledge: hasRelevantApple, neededSource: neededApple?.label || '', collectedCount: collected.size }, ...prev].slice(0, 3)
      );
      setAnswering(false);
    }, 700);
  }, [hasRelevantApple, question, collected]);

  const nextQuestion = useCallback(() => {
    setCurrentQ((i) => (i + 1) % questions.length);
  }, []);

  const reset = useCallback(() => {
    setCollected(new Set());
    setCurrentQ(0);
    setHistory([]);
    setLastCollected(null);
  }, []);

  const lastAppleData = lastCollected ? apples.find((a) => a.id === lastCollected) : null;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
          <Brain className="w-5 h-5 text-[#08312A]/85 dark:text-white/80" />
        </div>
        <h3
          className="font-bold text-[#08312A] dark:text-white tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 'clamp(17px, 1.3vw, 22px)' }}
        >
          Elephant's Apple Harvest
        </h3>
      </div>

      <p className="text-base text-[#08312A]/85 dark:text-white/75 mb-3 leading-relaxed">
        Each apple is a data source your agent can learn from. Collect them to see how knowledge transforms vague guesses into precise, sourced answers.
      </p>

      {/* Scene + Controls side-by-side on md+ */}
      <div className="md:flex md:gap-4">
        <div className="md:w-1/2 shrink-0 mb-3 md:mb-0">
          <div className="relative rounded-xl overflow-hidden" style={{ height: 'clamp(240px, 40vw, 360px)' }}>
            <ActivityScene
              accentColor="#7b68ae"
              cameraPosition={[0, 0.8, 4]}
              fov={38}
              autoRotate={false}
              autoRotateSpeed={0}
              className="!h-full !mb-0 !rounded-none"
              sceneBackground="#1a1225"
              fog={<fog attach="fog" args={['#1a1225', 4, 16]} />}
              customLighting
            >
              <ambientLight intensity={0.8} color="#c8b8e8" />
              <directionalLight position={[3, 5, 4]} intensity={0.7} color="#d8c8f0" castShadow={false} />
              <directionalLight position={[-3, 3, 5]} intensity={0.4} color="#a898d0" castShadow={false} />
              <pointLight position={[0, 2, 0]} intensity={0.3} color="#7b68ae" distance={8} />
              <ElephantScene collectedCount={collected.size} bouncing={bouncing} collectedSet={collected} />
            </ActivityScene>
          </div>
        </div>

        <div className="md:flex-1 min-w-0">
          {/* "Smarter" notification when apple is collected */}
      <AnimatePresence>
        {lastAppleData && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-lg px-3 py-2 mb-3 text-sm leading-relaxed border border-emerald-200/30 dark:border-emerald-700/20 bg-emerald-50/50 dark:bg-emerald-900/10 text-emerald-800 dark:text-emerald-300"
          >
            <span className="font-semibold">{lastAppleData.label} connected!</span> {lastAppleData.smarterHint}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apple-shaped collection buttons */}
      <div className="mb-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[#08312A]/55 dark:text-white/50 mb-2">
          Data Sources — click apples to connect
        </p>
        <div className="grid grid-cols-3 gap-2">
          {apples.map((apple) => {
            const isCollected = collected.has(apple.id);
            return (
              <motion.button
                key={apple.id}
                whileHover={!isCollected ? { scale: 1.04, y: -2 } : {}}
                whileTap={!isCollected ? { scale: 0.96 } : {}}
                onClick={() => collectApple(apple.id)}
                disabled={isCollected}
                aria-label={`Connect ${apple.label} data source: ${apple.desc}`}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all text-center ${
                  isCollected
                    ? 'border-[#08312A]/10 dark:border-white/10 bg-[#08312A]/[0.03] dark:bg-white/[0.03]'
                    : 'cursor-pointer border-[#08312A]/12 dark:border-white/12 hover:border-[#08312A]/25 dark:hover:border-white/25 bg-transparent hover:bg-[#08312A]/[0.02] dark:hover:bg-white/[0.02]'
                }`}
              >
                <AppleSVG color={apple.color} filled={isCollected} size={32} />
                <span className={`text-xs font-semibold leading-tight ${
                  isCollected ? 'text-[#08312A]/55 dark:text-white/50' : 'text-[#08312A]/90 dark:text-white/80'
                }`}>
                  {apple.label}
                </span>
                <span className="text-xs text-[#08312A]/55 dark:text-white/45 leading-tight line-clamp-2">
                  {apple.desc}
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          {apples.map((apple) => (
            <div
              key={apple.id}
              className="w-2.5 h-2.5 rounded-full transition-all"
              style={{
                backgroundColor: collected.has(apple.id) ? apple.color : 'rgba(8,49,42,0.08)',
                boxShadow: collected.has(apple.id) ? `0 0 6px ${apple.color}40` : 'none',
              }}
            />
          ))}
          <span className="text-xs font-semibold text-[#08312A]/55 dark:text-white/50 ml-1">
            {collected.size}/{apples.length} connected
          </span>
        </div>
      </div>

      {/* Question panel */}
      <div className="rounded-xl p-3 mb-3 bg-[#08312A]/[0.04] dark:bg-white/[0.06] border border-[#08312A]/[0.08] dark:border-white/[0.08]">
        <p className="text-xs font-semibold text-[#08312A]/55 dark:text-white/50 mb-1">
          Question {currentQ + 1}/{questions.length}
        </p>
        <p className="text-sm text-[#08312A]/90 dark:text-white/85 font-medium mb-2">
          "{question.q}"
        </p>
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-xs text-[#08312A]/55 dark:text-white/50">Needs:</span>
          <Badge
            variant="secondary"
            className="text-xs px-1.5 py-0"
            style={{
              backgroundColor: `${apples.find((a) => a.id === question.needs)?.color}15`,
              color: apples.find((a) => a.id === question.needs)?.color,
              borderColor: `${apples.find((a) => a.id === question.needs)?.color}30`,
            }}
          >
            {apples.find((a) => a.id === question.needs)?.label}
            {hasRelevantApple ? ' ✓' : ''}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleAsk} disabled={answering} size="sm" className="flex-1 gap-1.5">
            {answering ? <><Loader2 className="w-3 h-3 animate-spin" /> Thinking...</> : 'Ask Agent'}
          </Button>
          <Button onClick={nextQuestion} variant="outline" size="sm" className="gap-1">
            Next <ChevronRight className="w-3 h-3" />
          </Button>
          <Button onClick={reset} variant="outline" size="sm" aria-label="Reset all">
            <RotateCcw className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Response history */}
      <AnimatePresence mode="popLayout">
        {history.map((entry, i) => (
          <motion.div
            key={`${entry.q}-${i}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: i === 0 ? 1 : 0.5, y: 0, scale: i === 0 ? 1 : 0.97 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className={`rounded-xl p-3 mb-2 border ${
              i === 0
                ? entry.hasKnowledge
                  ? 'border-emerald-300/30 bg-emerald-50/30 dark:bg-emerald-900/10'
                  : 'border-amber-300/30 bg-amber-50/30 dark:bg-amber-900/10'
                : 'border-[#08312A]/[0.06] dark:border-white/[0.06] bg-[#08312A]/[0.02] dark:bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <p className="text-xs text-[#08312A]/55 dark:text-white/55 flex-1 truncate">
                "{entry.q}" | {entry.collectedCount} sources
              </p>
              <Badge
                variant="secondary"
                className={`text-xs px-1.5 py-0 shrink-0 ${
                  entry.hasKnowledge
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                }`}
              >
                {entry.hasKnowledge ? 'Grounded' : 'Guessing'}
              </Badge>
            </div>
            <p className={`${i === 0 ? 'text-base' : 'text-sm'} text-[#08312A]/90 dark:text-white/85 leading-relaxed italic`}>
              "{entry.response}"
            </p>
            {i === 0 && entry.hint && (
              <p className="text-sm text-[#08312A]/60 dark:text-white/55 mt-1.5 pt-1.5 border-t border-[#08312A]/[0.06] dark:border-white/[0.06] leading-relaxed">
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
