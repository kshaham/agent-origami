import { useEffect, useState } from 'react';
import { useRoute, useLocation, useSearch } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/components/theme-provider';
import CSSWhale from '@/components/animals/CSSWhale';
import CSSCrane from '@/components/animals/CSSCrane';
import CSSOwl from '@/components/animals/CSSOwl';
import CSSKoi from '@/components/animals/CSSKoi';
import CSSTurtle from '@/components/animals/CSSTurtle';
import CSSButterfly from '@/components/animals/CSSButterfly';
import CSSFrog from '@/components/animals/CSSFrog';
import CSSDog from '@/components/animals/CSSDog';
import CSSElephant from '@/components/animals/CSSElephant';
import {
  ArrowLeft,
  Clock,
  Lightbulb,
  Presentation,
  Database,
  Brain,
  Mail,
  Wrench,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
  Sparkles,
  ExternalLink,
  FormInput,
  BookOpen,
  Cpu,
  History,
  MessageSquare,
  Activity,
  Zap,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Check,
  PawPrint,
} from 'lucide-react';
import { agentComponents } from '@/data/agentComponents';
import { activityMap } from '@/components/activities';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const iconMap = {
  Database,
  Brain,
  Mail,
  Wrench,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
  Sparkles,
  FormInput,
  BookOpen,
  Cpu,
  History,
  MessageSquare,
  Activity,
};

const difficultyConfig = {
  beginner: {
    bg: 'bg-[#D0FFE8]/90',
    border: 'border-[#80FFBB]',
    text: 'text-[#08312A]',
  },
  intermediate: {
    bg: 'bg-[#FFF3D6]/90',
    border: 'border-[#F1D79D]',
    text: 'text-[#6B4F00]',
  },
  advanced: {
    bg: 'bg-[#EAF0FF]/90',
    border: 'border-[#C9D7F6]',
    text: 'text-[#1E3A6E]',
  },
};

// Map component IDs to their CSS animal component
const componentAnimalMap = {
  llm: CSSWhale,
  'instructions': CSSCrane,
  'user-prompt': CSSCrane,
  prompts: CSSCrane,
  planning: CSSKoi,
  reasoning: CSSTurtle,
  memory: CSSButterfly,
  tools: CSSDog,
  knowledge: CSSElephant,
  orchestration: CSSFrog,
  evaluation: CSSFrog,
  safety: CSSDog,
};

// Map componentId to animal game tab name
const activityTabName = {
  llm: 'Whale Game',
  instructions: 'Crane Flight',
  knowledge: 'Apple Harvest',
  memory: 'Butterfly Game',
  safety: 'Dog Game',
  evaluation: 'Bug Catcher',
};

const subtitleMap = {
  'instructions':
    'The absolute rulebook that defines your agent\'s persona — like a crane, every fold must be precise.',
  'user-prompt':
    'Your direct communication with the AI — powerful and purposeful, like a bull charging forward.',
  prompts:
    'Crafting precise instructions for the LLM — every point must be sharp, like a ninja star.',
  llm: 'The foundation of every AI agent — choose the right model and configure how it thinks.',
  planning:
    'Structured input fields that give your agent clear direction — like a koi fish navigating crystal-clear water.',
  reasoning:
    'Ground your agent in your company\'s actual data — like a turtle carrying its home on its back.',
  memory:
    'An agent without tools is just a chatbot — tools are the metamorphosis from caterpillar to butterfly.',
  tools:
    'How the agent thinks about solving problems — like training a dog: fetch on command or track a scent.',
  knowledge:
    'An elephant never forgets — connect knowledge sources to ground your agent in real data.',
  orchestration:
    'Guide users on how to talk to your agent — like a frog on a lily pad, ready to leap into action.',
  evaluation:
    'Leap before you launch — test every scenario before your agent goes live.',
  safety:
    'The loyal guard dog — protect your agent and users with responsible AI guardrails.',
};

export default function ComponentDetail() {
  const [match, params] = useRoute('/component/:componentId');
  const [, setLocation] = useLocation();
  const search = useSearch();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Parse where the user came from (slideshow slide, etc.)
  const searchParams = new URLSearchParams(search);
  const cameFrom = searchParams.get('from');
  const slideIndex = searchParams.get('slide');

  const handleBack = () => {
    if (cameFrom === 'slideshow' && slideIndex !== null) {
      setLocation(`/learn/beginner/slideshow?slide=${slideIndex}`);
    } else {
      setLocation('/learn/beginner');
    }
  };

  const componentId = match ? params?.componentId || 'instructions' : null;
  const component = componentId
    ? agentComponents.find((c) => c.id === componentId) || agentComponents[0]
    : null;

  useEffect(() => {
    if (!componentId) return;
    const mainElement = document.querySelector('main');
    if (mainElement) {
      mainElement.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [componentId]);

  if (!match || !component) return null;

  const difficulty = difficultyConfig[component.difficulty] || difficultyConfig.beginner;
  const Icon = iconMap[component.iconName];
  const subtitle = subtitleMap[componentId] || component.shortDescription;

  const hasGame = !!activityMap[componentId];
  const hasOrigami = !!component.youtubeId;
  const hasFacts = component.animalFacts && component.animalFacts.length > 0;
  const tabCount = 1 + Number(hasOrigami) + Number(hasGame);
  const tabGridClass = {
    1: 'grid-cols-1',
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-4',
  }[tabCount];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="h-full flex flex-col bg-[#E8F5E9] dark:bg-background"
    >
      <div className="flex-1 flex flex-col p-1.5 sm:p-4 lg:p-5 pb-10 sm:pb-12 overflow-y-auto">
        {/* ── Page Layout ── */}
        <Tabs defaultValue="origami" className="w-full flex flex-col gap-2 sm:gap-3">
        {/* Top tile: Banner + Tab buttons */}
        <div className="rounded-2xl glass-card relative overflow-hidden">
        {/* CSS-animated origami animal — spans entire banner + tabs area */}
        {(() => {
          const Animal = componentAnimalMap[componentId];
          return Animal ? <Animal className="hidden sm:block" style={{ opacity: 0.15, position: 'absolute', inset: 0, zIndex: 1 }} /> : null;
        })()}

        {/* Subtle gradient overlay — covers entire tile (banner + tabs) */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none rounded-2xl"
          style={{
            background: isDark
              ? 'linear-gradient(135deg, rgba(8,49,42,0.6) 0%, rgba(8,49,42,0.2) 50%, transparent 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
          }}
        />

        {/* Banner section */}
        <div
          className="relative rounded-t-2xl"
          style={{ minHeight: 64 }}
          data-testid="component-banner"
        >

          {/* Banner content */}
          <div className="relative z-20 flex flex-col sm:flex-row sm:items-center sm:justify-between h-full min-h-[48px] sm:min-h-[64px] px-3 sm:px-5 py-2">
            {/* Title section — top left */}
            <div className="flex items-start gap-3 sm:gap-4 min-w-0">
              {Icon && (
                <div
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center flex-shrink-0 backdrop-blur-md bg-white/40 border border-white/60 dark:bg-[rgba(52,211,153,0.15)] dark:border-[rgba(52,211,153,0.3)]"
                  style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.5)' }}
                  data-testid="component-icon"
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-black/70 dark:text-[#34d399]" />
                </div>
              )}
              <div>
                <h1
                  className="text-black dark:text-white font-bold"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(19px, 2vw, 28px)',
                    letterSpacing: '-0.5px',
                    lineHeight: 1.1,
                  }}
                >
                  {component.name}
                </h1>
                <p
                  className="text-black/60 dark:text-[#B0D8C0] mt-0.5 leading-snug line-clamp-1 sm:line-clamp-2"
                  style={{ fontSize: 'clamp(13px, 1vw, 16px)' }}
                  data-testid="component-subtitle"
                >
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Badges — wraps on mobile */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0 mt-2 sm:mt-0">
              <button
                onClick={handleBack}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-black/70 hover:text-black dark:text-white/80 dark:hover:text-white text-[11px] sm:text-xs font-semibold transition-all backdrop-blur-md bg-white/40 dark:bg-white/10 border border-white/50 dark:border-white/15 shadow-sm hover:shadow-md hover:bg-white/60 dark:hover:bg-white/15"
                data-testid="button-back"
              >
                <ArrowLeft className="w-3 h-3" />
                {cameFrom === 'slideshow' ? 'Back to Slideshow' : 'Back to Workshop'}
              </button>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border backdrop-blur-md ${difficulty.bg} ${difficulty.border} ${difficulty.text}`}
                style={{ boxShadow: '0 2px 12px rgba(15,23,42,0.08), 0 4px 20px rgba(15,23,42,0.04)' }}
                data-testid={`badge-difficulty-${component.difficulty}`}
              >
                {component.difficulty.charAt(0).toUpperCase() + component.difficulty.slice(1)}
              </span>
              <span
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border backdrop-blur-md bg-white/50 border-white/60 text-black/80 dark:bg-white/90 dark:border-white/60 dark:text-[#08312A]"
                style={{ boxShadow: '0 2px 12px rgba(15,23,42,0.08), 0 4px 20px rgba(15,23,42,0.04)' }}
                data-testid="badge-duration"
              >
                <Clock className="w-3 h-3" />
                {component.duration}
              </span>
            </div>
          </div>
        </div>

          <div className="relative z-20 px-2 sm:px-5 py-1.5 sm:py-2.5 overflow-x-auto">
            <TabsList className={`w-full grid ${tabGridClass} min-w-0`}>
            <TabsTrigger value="origami" className="text-[11px] sm:text-sm px-1 sm:px-3">Overview</TabsTrigger>
            {hasOrigami && (
              <TabsTrigger value="fold" className="text-[11px] sm:text-sm px-1 sm:px-3">Origami</TabsTrigger>
            )}
            {hasGame && (
              <TabsTrigger value="game" className="text-[11px] sm:text-sm px-1 sm:px-3">{activityTabName[componentId] || 'Activity'}</TabsTrigger>
            )}
            </TabsList>
          </div>
        </div>

          {/* Tab 1: Overview — concept explainer */}
          <TabsContent value="origami" className="rounded-2xl glass-card p-2.5 sm:p-5">
            <div data-testid="card-overview-lesson">
              <h3
                className="font-bold text-[#08312A] dark:text-white tracking-tight mb-2 sm:mb-4"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(16px, 1.5vw, 26px)',
                }}
              >
                Learn the Concept
              </h3>
              <div className="flex flex-col md:grid md:grid-cols-2 gap-3 sm:gap-5">
                <div>
                  <VideoCard
                    youtubeId={component.explainerYoutubeId}
                    videoPath={component.explainerVideoPath}
                    title="Concept Explainer"
                    subtitle={`Learn how ${component.name} works in AI agents`}
                  />
                </div>
                <div>
                  <ConceptSummary data={component} />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Tab 2: Fold the Origami */}
          {hasOrigami && (
            <TabsContent value="fold" className="rounded-2xl glass-card p-2.5 sm:p-5">
              <div data-testid="card-fold-lesson">
                <h3
                  className="font-bold text-[#08312A] dark:text-white tracking-tight mb-2 sm:mb-4"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(16px, 1.5vw, 26px)',
                  }}
                >
                  Fold the {component.origamiType}
                </h3>
                <div className="flex flex-col md:grid md:grid-cols-2 gap-3 sm:gap-5">
                  <div>
                    <VideoCard
                      youtubeId={component.youtubeId}
                      title="Folding Tutorial"
                      subtitle={`Follow along to create your ${component.origamiType}`}
                    />
                  </div>
                  <div>
                    <PresentationTipsPanel component={component} />
                  </div>
                </div>
              </div>
            </TabsContent>
          )}


          {/* Tab 3: Game (conditional) */}
          {hasGame && (
            <TabsContent value="game" className="rounded-2xl glass-card p-2.5 sm:p-5">
              {(() => {
                const Activity = activityMap[componentId];
                return <Activity />;
              })()}
              {hasFacts && (
                <ExpandableFactsCard facts={component.animalFacts} className="mt-3 sm:mt-4" />
              )}
            </TabsContent>
          )}
        </Tabs>
      </div>
    </motion.div>
  );
}

function ConceptSummary({ data: source }) {
  const points = [
    ...(Array.isArray(source.whatItDoes) ? source.whatItDoes : [source.whatItDoes]).slice(0, 3),
    ...(Array.isArray(source.whyItMatters) ? source.whyItMatters : [source.whyItMatters]).slice(0, 2),
  ];

  return (
      <div
        data-testid="card-what-it-does"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-3 sm:mb-5">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
              <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-[#08312A]/70 dark:text-white/70" />
            </div>
            <h3
              className="font-bold text-[#08312A] dark:text-white tracking-tight"
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 'clamp(16px, 1.5vw, 26px)',
              }}
            >
              What It Does
            </h3>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.ul
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="space-y-4"
          >
            {points.map((point, i) => (
              <li key={i} className="flex gap-3.5 items-baseline">
                <span
                  className="shrink-0 w-5 h-5 rounded-md bg-[#08312A]/[0.05] dark:bg-white/[0.06] flex items-center justify-center text-[11px] font-semibold text-[#08312A]/50 dark:text-white/40"
                  style={{ marginTop: '2px' }}
                >
                  {i + 1}
                </span>
                <span
                  className="text-[#08312A]/80 dark:text-white/75 leading-[1.7]"
                  style={{ fontSize: 'clamp(13px, 1.05vw, 16.5px)' }}
                >
                  {point}
                </span>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
  );
}

function PresentationTipsPanel({ component }) {
  const tips = component.presentationTips;

  return (
    <div
      className="rounded-2xl bg-[#08312A]/[0.03] dark:bg-white/[0.04] p-5"
      data-testid="card-presentation-tips"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
            <Presentation className="w-5 h-5 text-[#08312A]/70 dark:text-white/70" />
          </div>
          <h3
            className="font-bold text-[#08312A] dark:text-white tracking-tight"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(19px, 1.5vw, 26px)',
            }}
          >
            Presentation Tips
          </h3>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.ol
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="space-y-3"
        >
          {tips.map((tip, i) => (
            <li key={i} className="flex gap-3" data-testid={`presentation-tip-${i}`}>
              <span
                className="shrink-0 w-6 h-6 rounded-md bg-[#08312A]/[0.05] dark:bg-white/[0.06] flex items-center justify-center text-[11px] font-semibold text-[#08312A]/50 dark:text-white/40"
                style={{ marginTop: '2px' }}
              >
                {i + 1}
              </span>
              <span
                className="text-[#08312A]/80 dark:text-white/70 leading-relaxed"
                style={{ fontSize: 'clamp(14.5px, 1.05vw, 16.5px)' }}
              >
                {tip}
              </span>
            </li>
          ))}
        </motion.ol>
      </AnimatePresence>
    </div>
  );
}

/** Video card — supports YouTube embed OR local video file */
function VideoCard({ youtubeId, videoPath, title, subtitle }) {
  const hasYoutube = youtubeId && youtubeId.length > 0;
  const hasLocal = videoPath && videoPath.length > 0;
  const hasVideo = hasYoutube || hasLocal;
  return (
    <div data-testid={`card-video-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-video bg-black rounded-xl overflow-hidden relative">
        {hasLocal ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            controls
            playsInline
            preload="metadata"
          >
            <source src={videoPath} type="video/mp4" />
          </video>
        ) : hasYoutube ? (
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title={title}
            frameBorder="0"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0"
            data-testid="youtube-embed"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#08312A]/[0.04] dark:bg-white/[0.04]">
            <p className="text-sm text-[#08312A]/40 dark:text-white/30 font-medium">
              Video coming soon
            </p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between mt-3">
        <div>
          <p className="font-semibold text-sm text-[#08312A] dark:text-white">
            {title}
          </p>
          <p className="text-xs text-[#08312A]/60 dark:text-white/50">
            {subtitle}
          </p>
        </div>
        {hasYoutube && (
          <button
            onClick={() =>
              window.open(`https://www.youtube.com/watch?v=${youtubeId}`, '_blank')
            }
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#08312A]/70 dark:text-white/60 hover:text-[#08312A] dark:hover:text-white transition-all backdrop-blur-sm bg-black/5 dark:bg-white/8 border border-black/10 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/12 hover:shadow-md"
            data-testid="button-watch-youtube"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Watch on YouTube
          </button>
        )}
      </div>
    </div>
  );
}

/** Collapsible "Did You Know?" card */
function ExpandableFactsCard({ facts, className = '' }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`pt-4 border-t border-[#08312A]/[0.08] dark:border-white/[0.08] ${className}`} data-testid="card-animal-facts">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 text-left cursor-pointer"
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[#08312A]/[0.06] dark:bg-white/[0.08]">
          <PawPrint className="w-5 h-5 text-[#08312A]/70 dark:text-white/70" />
        </div>
        <h3
          className="font-bold text-[#08312A] dark:text-white tracking-tight flex-1"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: 'clamp(19px, 1.5vw, 26px)',
          }}
        >
          Did You Know?
        </h3>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-[#08312A]/40 dark:text-white/40" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden space-y-4 mt-4"
          >
            {facts.map((item, i) => (
              <li key={i} className="flex gap-3" data-testid={`animal-fact-${i}`}>
                <span
                  className="shrink-0 w-6 h-6 rounded-md bg-[#08312A]/[0.05] dark:bg-white/[0.06] flex items-center justify-center text-[11px] font-semibold text-[#08312A]/50 dark:text-white/40"
                  style={{ marginTop: '2px' }}
                >
                  {i + 1}
                </span>
                <div>
                  <p
                    className="text-[#08312A]/85 dark:text-white/80 leading-relaxed font-medium"
                    style={{ fontSize: 'clamp(14px, 1.05vw, 16px)' }}
                  >
                    {item.fact}
                  </p>
                  <p
                    className="text-[#08312A]/55 dark:text-white/45 leading-relaxed mt-1 italic"
                    style={{ fontSize: 'clamp(13px, 0.95vw, 15px)' }}
                  >
                    {item.analogy}
                  </p>
                </div>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
