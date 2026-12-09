import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/theme-provider';
import CSSCrane from '@/components/animals/CSSCrane';
import { craneWorkshopData } from '@/data/craneWorkshopData';
import {
  ArrowLeft,
  Clock,
  Target,
  BookOpen,
  Lightbulb,
  Check,
  GraduationCap,
  Users,
  Sparkles,
  Database,
  Wrench,
  ClipboardCheck,
  Quote,
  Scissors,
  Monitor,
} from 'lucide-react';

const agentIconMap = {
  Sparkles,
  Target,
  Wrench,
  Database,
  ClipboardCheck,
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.06 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] } },
};

export default function CraneWorkshop() {
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const data = craneWorkshopData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="h-full flex flex-col bg-[#E8F5E9] dark:bg-background"
    >
      <div className="flex-1 flex flex-col p-3 sm:p-4 lg:p-5 pb-10 sm:pb-12 overflow-y-auto">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-3 sm:gap-4 max-w-5xl mx-auto w-full"
        >
          {/* Banner */}
          <motion.div variants={fadeUp} className="rounded-2xl glass-card relative overflow-hidden">
            <CSSCrane style={{ opacity: 0.12, position: 'absolute', inset: 0, zIndex: 1 }} />
            <div
              className="absolute inset-0 z-[2] pointer-events-none rounded-2xl"
              style={{
                background: isDark
                  ? 'linear-gradient(135deg, rgba(8,49,42,0.7) 0%, rgba(8,49,42,0.3) 50%, transparent 100%)'
                  : 'linear-gradient(135deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
              }}
            />
            <div className="relative z-20 px-3 sm:px-6 py-3 sm:py-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
                <div>
                  <h1
                    className="text-black dark:text-white font-bold"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(18px, 2.5vw, 32px)',
                      letterSpacing: '-0.5px',
                      lineHeight: 1.15,
                    }}
                  >
                    {data.title}
                  </h1>
                  <p
                    className="text-black/60 dark:text-[#B0D8C0] mt-0.5 sm:mt-1 leading-snug"
                    style={{ fontSize: 'clamp(12px, 1.1vw, 18px)' }}
                  >
                    {data.subtitle}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    onClick={() => setLocation('/learn/beginner')}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full text-black/70 hover:text-black dark:text-white/80 dark:hover:text-white text-[11px] sm:text-xs font-semibold transition-all backdrop-blur-md bg-white/40 dark:bg-white/10 border border-white/50 dark:border-white/15 shadow-sm hover:shadow-md hover:bg-white/60 dark:hover:bg-white/15"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    Back to Workshop
                  </button>
                  <span className="px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border backdrop-blur-md bg-[#D0FFE8]/90 border-[#80FFBB] text-[#0A6B3A]">
                    Beginner
                  </span>
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border backdrop-blur-md bg-white/50 border-white/60 text-black/80 dark:bg-white/90 dark:border-white/60 dark:text-[#08312A]">
                    <Clock className="w-3 h-3" />
                    {data.duration}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Overview Card */}
          <motion.div variants={fadeUp} className="rounded-2xl glass-card p-3 sm:p-5 lg:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-[#08312A]/70 dark:text-white/70" />
              </div>
              <h2
                className="font-bold text-[#08312A] dark:text-white tracking-tight"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(16px, 1.4vw, 24px)',
                }}
              >
                Workshop Overview
              </h2>
            </div>

            <p
              className="text-[#08312A]/80 dark:text-white/75 leading-[1.7] mb-3 sm:mb-5"
              style={{ fontSize: 'clamp(12px, 1vw, 16px)' }}
            >
              {data.overview.metaphor}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#08312A]/[0.03] dark:bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-[#08312A]/60 dark:text-white/50" />
                  <span className="text-sm font-semibold text-[#08312A]/80 dark:text-white/70">
                    Target Audience
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {data.overview.audience.map((item, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-500/20 dark:border-emerald-500/30"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-[#08312A]/[0.03] dark:bg-white/[0.04] p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-4 h-4 text-[#08312A]/60 dark:text-white/50" />
                  <span className="text-sm font-semibold text-[#08312A]/80 dark:text-white/70">
                    Learning Objectives
                  </span>
                </div>
                <ul className="space-y-2">
                  {data.overview.objectives.map((obj, i) => (
                    <li key={i} className="flex gap-2 items-start">
                      <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-500" />
                      <span
                        className="text-[#08312A]/70 dark:text-white/65 leading-snug"
                        style={{ fontSize: 'clamp(12.5px, 0.9vw, 14px)' }}
                      >
                        {obj}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Tutorial Steps Header with column labels */}
          <motion.div variants={fadeUp} className="px-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
                <Lightbulb className="w-4 h-4 text-[#08312A]/70 dark:text-white/70" />
              </div>
              <h2
                className="font-bold text-[#08312A] dark:text-white tracking-tight"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(18px, 1.4vw, 24px)',
                }}
              >
                Fold and Build — 12 Steps
              </h2>
            </div>
            {/* Column labels */}
            <div className="hidden md:grid md:grid-cols-2 gap-4 px-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#08312A]/50 dark:text-white/40 uppercase tracking-wider">
                <Scissors className="w-3.5 h-3.5" />
                Fold the Crane
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#08312A]/50 dark:text-white/40 uppercase tracking-wider">
                <Monitor className="w-3.5 h-3.5" />
                Build the Agent
              </div>
            </div>
          </motion.div>

          {/* Two-Column Step Cards */}
          {data.steps.map((step) => (
            <CombinedStepCard key={step.step} step={step} isDark={isDark} />
          ))}

          {/* Takeaways Card */}
          <motion.div variants={fadeUp} className="rounded-2xl glass-card p-3 sm:p-5 lg:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#08312A]/70 dark:text-white/70" />
              </div>
              <h2
                className="font-bold text-[#08312A] dark:text-white tracking-tight"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(18px, 1.4vw, 24px)',
                }}
              >
                What You Will Build
              </h2>
            </div>
            <p
              className="text-[#08312A]/60 dark:text-white/50 mb-4"
              style={{ fontSize: 'clamp(13px, 0.95vw, 15px)' }}
            >
              By the end of this workshop, your Crane Agent will provide:
            </p>
            <ul className="space-y-3">
              {data.takeaways.map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span
                    className="shrink-0 w-6 h-6 rounded-md flex items-center justify-center mt-0.5"
                    style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  </span>
                  <span
                    className="text-[#08312A]/80 dark:text-white/75 leading-relaxed"
                    style={{ fontSize: 'clamp(14px, 1vw, 16px)' }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Pedagogical Framework Card */}
          <motion.div variants={fadeUp} className="rounded-2xl glass-card p-3 sm:p-5 lg:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-[#08312A]/70 dark:text-white/70" />
              </div>
              <div>
                <h2
                  className="font-bold text-[#08312A] dark:text-white tracking-tight"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(18px, 1.4vw, 24px)',
                  }}
                >
                  {data.pedagogicalFramework.title}
                </h2>
                <p className="text-[#08312A]/50 dark:text-white/40 text-xs font-medium italic mt-0.5">
                  {data.pedagogicalFramework.slogan}
                </p>
              </div>
            </div>

            <p
              className="text-[#08312A]/80 dark:text-white/75 leading-[1.7] mb-5"
              style={{ fontSize: 'clamp(14px, 1vw, 16px)' }}
            >
              {data.pedagogicalFramework.description}
            </p>

            <div className="rounded-xl overflow-hidden border border-[#08312A]/[0.08] dark:border-white/[0.08] overflow-x-auto">
              <div className="grid grid-cols-3 text-[10px] sm:text-xs font-semibold text-[#08312A]/60 dark:text-white/50 bg-[#08312A]/[0.03] dark:bg-white/[0.04] min-w-[400px]">
                <div className="px-2 sm:px-4 py-2 sm:py-2.5">Origami Fold</div>
                <div className="px-2 sm:px-4 py-2 sm:py-2.5">Agent Concept</div>
                <div className="px-2 sm:px-4 py-2 sm:py-2.5">Risk if Misaligned</div>
              </div>
              {data.pedagogicalFramework.principles.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-3 text-xs sm:text-sm border-t border-[#08312A]/[0.06] dark:border-white/[0.06] min-w-[400px]"
                >
                  <div className="px-2 sm:px-4 py-2 sm:py-3 font-medium text-[#08312A]/70 dark:text-white/65">
                    {row.fold}
                  </div>
                  <div className="px-2 sm:px-4 py-2 sm:py-3 text-[#08312A]/80 dark:text-white/75 font-medium">
                    {row.agentConcept}
                  </div>
                  <div className="px-2 sm:px-4 py-2 sm:py-3 text-[#08312A]/60 dark:text-white/50 text-[10px] sm:text-xs leading-relaxed">
                    {row.risk}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CombinedStepCard({ step, isDark }) {
  const AgentIcon = agentIconMap[step.agent.iconName] || Lightbulb;

  return (
    <motion.div variants={fadeUp} className="rounded-2xl glass-card overflow-hidden">
      {/* Step number header bar */}
      <div
        className="flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-2 sm:py-3"
        style={{
          borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(8,49,42,0.06)'}`,
        }}
      >
        <div
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 text-white font-bold text-xs sm:text-sm"
          style={{ backgroundColor: step.accentColor }}
        >
          {step.step}
        </div>
        <span
          className="text-[#08312A]/40 dark:text-white/30 text-xs font-medium"
        >
          Step {step.step} of 12
        </span>
      </div>

      {/* Two-column content */}
      <div className="grid md:grid-cols-2">
        {/* LEFT: Origami Fold */}
        <div
          className="p-3 sm:p-5 border-b md:border-b-0 md:border-r"
          style={{
            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(8,49,42,0.06)',
          }}
        >
          {/* Mobile label */}
          <div className="flex items-center gap-1.5 mb-3 md:hidden">
            <Scissors className="w-3 h-3 text-[#08312A]/40 dark:text-white/30" />
            <span className="text-[10px] font-semibold text-[#08312A]/40 dark:text-white/30 uppercase tracking-wider">
              Fold the Crane
            </span>
          </div>

          {/* Fold image */}
          <div className="rounded-xl overflow-hidden mb-3 bg-[#08312A]/[0.03] dark:bg-white/[0.04]">
            <img
              src={step.origami.imageUrl}
              alt={`Step ${step.step}: ${step.origami.title}`}
              className="w-full h-auto object-cover"
              style={{ aspectRatio: '4/3' }}
              loading="lazy"
            />
          </div>

          {/* Fold title */}
          <h3
            className="font-bold text-[#08312A] dark:text-white tracking-tight mb-1.5"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(15px, 1.1vw, 19px)',
            }}
          >
            {step.origami.title}
          </h3>

          {/* Fold instruction */}
          <p
            className="text-[#08312A]/75 dark:text-white/70 leading-[1.65]"
            style={{ fontSize: 'clamp(13px, 0.9vw, 15px)' }}
          >
            {step.origami.instruction}
          </p>
        </div>

        {/* RIGHT: Agent Building */}
        <div className="p-3 sm:p-5">
          {/* Mobile label */}
          <div className="flex items-center gap-1.5 mb-3 md:hidden">
            <Monitor className="w-3 h-3 text-[#08312A]/40 dark:text-white/30" />
            <span className="text-[10px] font-semibold text-[#08312A]/40 dark:text-white/30 uppercase tracking-wider">
              Build the Agent
            </span>
          </div>

          {/* Agent icon + title */}
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${step.accentColor}15`, border: `1px solid ${step.accentColor}25` }}
            >
              <AgentIcon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: step.accentColor }} />
            </div>
            <h3
              className="font-bold text-[#08312A] dark:text-white tracking-tight"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(16px, 1.6vw, 26px)',
              }}
            >
              {step.agent.title}
            </h3>
          </div>

          {/* Agent screenshot (if any) */}
          {step.agent.imageUrl && (
            <div className="rounded-xl overflow-hidden mb-3 bg-[#08312A]/[0.03] dark:bg-white/[0.04] border border-[#08312A]/[0.06] dark:border-white/[0.06]">
              <img
                src={step.agent.imageUrl}
                alt={`Agent step ${step.step}: ${step.agent.title}`}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Agent instruction */}
          <p
            className="text-[#08312A]/75 dark:text-white/70 leading-[1.7] mb-3"
            style={{ fontSize: 'clamp(13px, 1.2vw, 20px)' }}
          >
            {step.agent.instruction}
          </p>

          {/* Example prompt (if any) */}
          {step.agent.examplePrompt && (
            <div
              className="rounded-lg p-3.5 border"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : `${step.accentColor}06`,
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : `${step.accentColor}18`,
              }}
            >
              <div className="flex items-start gap-2.5">
                <Quote className="w-4 h-4 shrink-0 mt-0.5" style={{ color: step.accentColor }} />
                <span
                  className="text-[#08312A]/65 dark:text-white/60 italic leading-relaxed"
                  style={{ fontSize: 'clamp(14px, 1vw, 17px)' }}
                >
                  "{step.agent.examplePrompt}"
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Metaphor bar — full width across both columns */}
      <div
        className="flex items-start gap-2 px-3 sm:px-5 py-2 sm:py-3"
        style={{
          borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(8,49,42,0.06)'}`,
          backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(8,49,42,0.015)',
        }}
      >
        <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: step.accentColor }} />
        <span
          className="text-[#08312A]/55 dark:text-white/45 italic leading-relaxed"
          style={{ fontSize: 'clamp(12px, 0.85vw, 14px)' }}
        >
          {step.metaphor}
        </span>
      </div>
    </motion.div>
  );
}
