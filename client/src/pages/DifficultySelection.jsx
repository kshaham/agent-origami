import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';

const cards = [
  {
    level: 'beginner',
    title: 'Origami Workshop',
    description:
      'Master prompts, knowledge, tools, planning, and safety through fold-by-fold lessons.',
    badge: 'Beginner',
    badgeBg: 'bg-[#D0FFE8]/90 border-[#80FFBB]',
    badgeText: 'text-[#08312A]',
    buttonLabel: 'Open Workshop',
    buttonStyle: 'bg-gradient-to-b from-[#08312A] to-[#0D4A3A] text-white shadow-lg shadow-[#08312A]/20',
    image: '/attached_assets/generated_images/banner-origami-collage.png',
    path: '/learn/beginner',
    comingSoon: false,
  },
  {
    level: 'intermediate',
    title: 'City Builder',
    description:
      'Build agent workflows with reusable nodes, branching logic, and guided architecture challenges.',
    badge: 'Intermediate',
    badgeBg: 'bg-[#FFF3D6]/90 border-[#F1D79D]',
    badgeText: 'text-[#6B4F00]',
    buttonLabel: 'Open Builder',
    buttonStyle: 'bg-gradient-to-b from-[#08312A] to-[#0D4A3A] text-white shadow-lg shadow-[#08312A]/20',
    image: '/attached_assets/generated_images/card-city-builder.png',
    path: '/learn/intermediate',
    comingSoon: false,
  },
  {
    level: 'advanced',
    title: 'Nation of Agents',
    description:
      'Build and orchestrate multi-agent systems across an entire country — coordinate cities, infrastructure, and resources at scale.',
    badge: 'Advanced',
    badgeBg: 'bg-[#EAF0FF]/90 border-[#C9D7F6]',
    badgeText: 'text-[#1E3A6E]',
    buttonLabel: 'Coming Soon',
    buttonStyle: 'bg-[#08312A]/5 text-[#08312A] border border-[#08312A]/20',
    image: '/attached_assets/generated_images/card-multi-agent-country.png',
    path: '/learn/advanced',
    comingSoon: true,
  },
  {
    level: 'expert',
    title: 'The Collider',
    description:
      'Push agents to their limits — defend against prompt injections, scale to thousands of agents, and stress-test resilience inside a particle accelerator.',
    badge: 'Expert',
    badgeBg: 'bg-[#F0EBFF]/90 border-[#D9CEFF]',
    badgeText: 'text-[#4A2D8A]',
    buttonLabel: 'Coming Soon',
    buttonStyle: 'bg-[#08312A]/5 text-[#08312A] border border-[#08312A]/20',
    image: '/attached_assets/generated_images/card-particle-accelerator.png',
    path: '/learn/expert',
    comingSoon: true,
  },
];

const stats = [
  { value: '4', label: 'learning\npaths' },
  { value: '40+', label: 'hands-on\nlessons' },
  { value: '3D', label: 'agent\nexplorer' },
];

export default function DifficultySelection() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="h-full flex flex-col bg-[#E8F5E9] dark:bg-background overflow-hidden"
    >
      <div className="flex-1 flex flex-col p-3 sm:p-4 lg:p-5 gap-2 sm:gap-3 overflow-hidden min-h-0">
        {/* Hero Banner */}
        <div
          className="relative rounded-2xl overflow-hidden shrink-0"
          style={{
            background: 'linear-gradient(135deg, #08312A 0%, #0C4438 40%, #105842 70%, #14694E 100%)',
          }}
        >
          {/* Background: butterfly image faded behind everything */}
          <img
            src="/attached_assets/generated_images/hero-butterfly.png"
            alt=""
            aria-hidden="true"
            className="absolute right-0 top-0 h-full object-cover opacity-30 md:opacity-50 pointer-events-none"
            style={{
              width: '65%',
              maskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%)',
            }}
          />
          {/* Glow accent */}
          <div
            className="absolute right-[15%] top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
            style={{
              width: '40%',
              maxWidth: 500,
              aspectRatio: '1',
              background: 'radial-gradient(circle, rgba(52,211,153,0.12) 0%, transparent 70%)',
            }}
          />

          {/* Content row */}
          <div className="relative z-10 flex items-stretch min-h-[120px] sm:min-h-[140px]">
            {/* Left: Text content */}
            <div className="flex-1 flex flex-col justify-center gap-1 px-4 sm:px-5 py-3 sm:py-4">
              <h1
                className="text-white font-bold"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(26px, 3.5vw, 60px)',
                  letterSpacing: '-1px',
                  lineHeight: 1.05,
                }}
              >
                Learn how AI Agents think, plan, and act.
              </h1>
              <p
                className="text-[#B0D8C0] leading-relaxed"
                style={{ fontSize: 'clamp(13px, 1.1vw, 18px)', maxWidth: '50em' }}
              >
                Turn agent concepts into hands-on learning through paper craft, simulation, and 3D exploration.
              </p>
            </div>

          </div>

          {/* Decorative dot grid */}
          <div className="absolute right-6 top-4 opacity-[0.05] hidden xl:grid grid-cols-6 gap-[18px] pointer-events-none">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="w-1 h-1 bg-white rounded-full" />
            ))}
          </div>
        </div>

        {/* Cards Grid — 2x2, fills all remaining height */}
        <div
          className="flex-1 grid grid-cols-2 gap-2 sm:gap-3 min-h-0"
          style={{ gridTemplateRows: '1fr 1fr' }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.level}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
              className={`relative rounded-[18px] overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-xl hover:shadow-[#08312A]/12 ${card.comingSoon ? 'opacity-70' : ''}`}
              style={{
                boxShadow: '0 12px 24px rgba(8,49,42,0.06), 0 30px 60px rgba(8,49,42,0.03)',
              }}
              onClick={() => !card.comingSoon && setLocation(card.path)}
              data-testid={`card-difficulty-${card.level}`}
            >
              {/* Full-bleed image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Gradient overlay — dark at bottom for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Badge */}
              <div
                className={`absolute top-3 left-3 px-2.5 py-1 rounded-full font-semibold border z-10 ${card.badgeBg} ${card.badgeText}`}
                style={{ fontSize: 'clamp(10px, 0.75vw, 12px)', boxShadow: '0 2px 8px rgba(15,23,42,0.1)' }}
              >
                {card.badge}
              </div>

              {/* Text overlay at bottom */}
              <div className="relative z-10 flex flex-col justify-end h-full p-3 sm:p-4 lg:p-5">
                <h3
                  className="text-white font-extrabold tracking-tight drop-shadow-lg"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(20px, 2vw, 32px)',
                    letterSpacing: '-0.5px',
                  }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-white/75 leading-[1.45] mt-1 drop-shadow-md"
                  style={{ fontSize: 'clamp(11px, 0.9vw, 15px)', maxWidth: '40em' }}
                >
                  {card.description}
                </p>
                {card.comingSoon && (
                  <span
                    className="self-start rounded-lg px-4 lg:px-5 py-1.5 lg:py-2 font-semibold mt-2 lg:mt-3 bg-white/15 text-white/80 border border-white/20 backdrop-blur-sm"
                    style={{ fontSize: 'clamp(11px, 0.85vw, 14px)' }}
                  >
                    {card.buttonLabel}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
