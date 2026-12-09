import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/theme-provider';
import { Play, Presentation, X } from 'lucide-react';

const modules = [
  {
    id: 'model-parameters',
    title: 'Models',
    description: 'AI model and reasoning strategy',
    difficulty: 'beginner',
    tileImageLight: '/attached_assets/generated_images/tile-whale-light-v2.png',
    tileImageDark: '/attached_assets/generated_images/tile-whale-paper.png',
    componentIds: ['llm', 'tools'],
  },
  {
    id: 'instructions',
    title: 'Instructions',
    description: 'Prompts, behavior, and inputs',
    difficulty: 'intermediate',
    tileImageLight: '/attached_assets/generated_images/tile-crane-light-v2.png',
    tileImageDark: '/attached_assets/generated_images/tile-crane-paper.png',
    componentIds: ['instructions', 'user-prompt', 'prompts', 'orchestration', 'planning'],
  },
  {
    id: 'memory',
    title: 'Knowledge',
    description: 'Connect knowledge sources',
    difficulty: 'intermediate',
    tileImageLight: '/attached_assets/generated_images/tile-elephant-yellow.png',
    tileImageDark: '/attached_assets/generated_images/tile-elephant-yellow-dark.png',
    componentIds: ['knowledge', 'reasoning'],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Enable real-world actions',
    difficulty: 'beginner',
    tileImageLight: '/attached_assets/generated_images/tile-butterfly-light-v2.png',
    tileImageDark: '/attached_assets/generated_images/tile-butterfly-paper.png',
    componentIds: ['memory'],
  },
  {
    id: 'safety',
    title: 'Safety',
    description: 'Guardrails and responsible AI',
    difficulty: 'intermediate',
    tileImageLight: '/attached_assets/generated_images/tile-dog-black-light.png',
    tileImageDark: '/attached_assets/generated_images/tile-dog-black-dark.png',
    componentIds: ['safety'],
  },
  {
    id: 'logs-tracing',
    title: 'Testing',
    description: 'Validate your agent',
    difficulty: 'beginner',
    tileImageLight: '/attached_assets/generated_images/tile-frog-light-v2.png',
    tileImageDark: '/attached_assets/generated_images/tile-frog-paper.png',
    componentIds: ['evaluation'],
  },
];


function BadgePill({ difficulty }) {
  const isB = difficulty === 'beginner';
  return (
    <span
      className="px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-semibold border"
      style={isB ? {
        backgroundColor: 'var(--brand-green-hover)',
        borderColor: 'var(--brand-green)',
        color: '#064e3b',
      } : {
        backgroundColor: '#fdba74',
        borderColor: '#fb923c',
        color: '#000000',
      }}
    >
      {isB ? 'Beginner' : 'Intermediate'}
    </span>
  );
}

function ModuleCard({ mod, index, isDark }) {
  const [, setLocation] = useLocation();
  const tileImage = isDark ? mod.tileImageDark : mod.tileImageLight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.06, duration: 0.4 }}
      className="flex flex-col h-full"
    >
      {/* Image Card — fills all available height in the grid cell */}
      <div
        className="rounded-t-[18px] overflow-hidden cursor-pointer group flex-1 relative"
        style={{ minHeight: 0 }}
        onClick={() => setLocation(`/component/${mod.componentIds[0]}`)}
      >
        <img
          src={tileImage}
          alt={mod.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ display: 'block' }}
        />
        {/* Title Tile */}
        <div
          className={`absolute top-2 sm:top-3 left-2 sm:left-3 px-2 sm:px-3 py-1 sm:py-1.5 rounded-[10px] backdrop-blur-md ${
            isDark ? 'bg-[#08312A]/45 shadow-[0_2px_12px_rgba(0,0,0,0.3)]' : 'bg-white/45 shadow-[0_2px_12px_rgba(0,0,0,0.08)]'
          }`}
        >
          <h3
            className={`font-extrabold tracking-tight whitespace-pre-line ${isDark ? 'text-white' : 'text-[#08312A]'}`}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(14px, 1.8vw, 26px)',
              letterSpacing: '-0.5px',
            }}
          >
            {mod.title}
          </h3>
        </div>
        {/* Badge */}
        <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
          <BadgePill difficulty={mod.difficulty} />
        </div>
      </div>

      {/* Content Strip */}
      <div
        className={`relative rounded-b-[18px] px-2 py-0.5 sm:px-4 sm:py-1.5 shrink-0 ${
          isDark ? 'bg-[#08312A]' : 'bg-white'
        }`}
      >
        <p
          className={`text-[10px] sm:text-sm lg:text-base font-semibold leading-tight sm:leading-[1.3] truncate sm:whitespace-normal ${
            isDark ? 'text-white/75' : 'text-[#08312A]'
          }`}
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {mod.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function BeginnerWorkshop({ onViewChange }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [, setLocation] = useLocation();
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="flex flex-col bg-[#E8F5E9] dark:bg-background overflow-hidden h-[calc(100dvh-3rem)] lg:h-dvh"
    >
      <div className="flex-1 flex flex-col p-2 sm:p-4 lg:p-5 gap-1.5 sm:gap-3 min-h-0 overflow-hidden">
        {/* Hero Banner — compact, never grows */}
        <div className="rounded-2xl overflow-hidden bg-[#08312A] relative shrink-0">
          <div className="flex flex-col px-3 sm:px-5 py-2 sm:py-3 gap-1 pr-[140px] sm:pr-[280px]">
            <h1
              className="text-white font-bold"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(18px, 2.5vw, 38px)',
                letterSpacing: '-1px',
                lineHeight: 1.1,
              }}
            >
              Master the building blocks of AI Agents.
            </h1>
            <p
              className="text-[#B0D8C0] leading-relaxed hidden sm:block"
              style={{ fontSize: 'clamp(12px, 1vw, 16px)' }}
            >
              Each module teaches one core concept through origami. Fold, learn, present — one
              component at a time.
            </p>

          </div>

          {/* Top right buttons — Explainer Video + Slideshow */}
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setShowVideo(true)}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-sm font-semibold transition-all hover:brightness-90 border"
              style={{ backgroundColor: 'var(--brand-green-hover)', color: '#064e3b', borderColor: 'var(--brand-green)' }}
            >
              <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Watch Explainer Video</span>
              <span className="sm:hidden">Video</span>
            </button>
            <button
              onClick={() => setLocation('/learn/beginner/slideshow')}
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-sm font-medium text-white/80 hover:text-white transition-all backdrop-blur-md bg-white/10 border border-white/15 hover:bg-white/15"
            >
              <Presentation className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Slideshow</span>
            </button>
          </div>
        </div>

        {/* Module Grid — takes ALL remaining space, 2 cols on mobile, 3 on desktop */}
        <div
          className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2 lg:gap-3 min-h-0 overflow-hidden"
          style={{ gridTemplateRows: '1fr 1fr' }}
        >
          {modules.map((mod, index) => (
            <ModuleCard key={mod.id} mod={mod} index={index} isDark={isDark} />
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setShowVideo(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube-nocookie.com/embed/F0ssqpspqzM?autoplay=1"
                title="Agent Origami Explainer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
              <button
                onClick={() => setShowVideo(false)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
