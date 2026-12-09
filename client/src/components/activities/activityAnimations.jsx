import confetti from 'canvas-confetti';

// ── Spring presets ──
export const springBouncy = { type: 'spring', stiffness: 400, damping: 15 };
export const springGentle = { type: 'spring', stiffness: 200, damping: 20 };
export const springSnappy = { type: 'spring', stiffness: 600, damping: 25 };

// ── Reusable variants ──
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
};

export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.06 } },
};

export const staggerItem = {
  initial: { opacity: 0, y: 12, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
};

// ── Confetti helpers ──
export const celebrateCompletion = (colors = ['#34d399', '#0D6B4F', '#fbbf24', '#60a5fa', '#f472b6']) => {
  confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors });
  setTimeout(() => confetti({ particleCount: 40, angle: 60, spread: 55, origin: { x: 0, y: 0.6 }, colors }), 150);
  setTimeout(() => confetti({ particleCount: 40, angle: 120, spread: 55, origin: { x: 1, y: 0.6 }, colors }), 300);
};

export const microConfetti = (colors = ['#22c55e', '#fbbf24'], count = 15) => {
  confetti({ particleCount: count, spread: 45, origin: { y: 0.7 }, colors, scalar: 0.7 });
};

// ── SVG Paw Icon ──
export function PawIcon({ className = '', size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor">
      <path d="M12 18c-2.2 0-4-1.5-4-3.4 0-1.2.7-2.3 1.8-3l.8-.5c.5-.3.8-.8.8-1.4 0-.5.4-.9.6-.9s.6.4.6.9c0 .6.3 1.1.8 1.4l.8.5c1.1.7 1.8 1.8 1.8 3C16 16.5 14.2 18 12 18z" />
      <circle cx="8.5" cy="8" r="1.8" />
      <circle cx="15.5" cy="8" r="1.8" />
      <circle cx="6" cy="11.5" r="1.5" />
      <circle cx="18" cy="11.5" r="1.5" />
    </svg>
  );
}

// ── Ambient floating particles ──
export function AmbientParticles({ color = 'rgba(120,205,240,0.3)', count = 6 }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
            top: `${15 + (i * 13) % 70}%`,
            left: `${10 + (i * 17) % 80}%`,
            animation: `dp ${12 + i * 2}s ease-in-out ${i * 1.5}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
