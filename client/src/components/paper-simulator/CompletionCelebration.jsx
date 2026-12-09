import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const PARTICLE_COUNT = 30;
const COLORS = ['#f59e0b', '#ef4444', '#8b5cf6', '#10b981', '#3b82f6', '#ec4899'];

function ConfettiParticle({ delay, color, startX, startY, targetX, targetY, rotation, duration, repeatDelay }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full"
      style={{ backgroundColor: color }}
      initial={{ x: startX, y: startY, opacity: 0, scale: 0 }}
      animate={{
        x: targetX,
        y: targetY,
        opacity: [0, 1, 1, 0],
        scale: [0, 1.2, 1, 0.5],
        rotate: rotation,
      }}
      transition={{
        duration,
        delay,
        ease: 'easeOut',
        repeat: Infinity,
        repeatDelay,
      }}
    />
  );
}

export default function CompletionCelebration({ iconSrc, animalName, accentColor }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const startX = Math.random() * 300 - 150;
        const startY = Math.random() * 100 + 200;
        return {
          id: i,
          delay: Math.random() * 0.8,
          color: COLORS[i % COLORS.length],
          startX,
          startY,
          targetX: startX + 150 + (Math.random() - 0.5) * 300,
          targetY: startY - Math.random() * 400 - 100,
          rotation: Math.random() * 720 - 360,
          duration: 2.5 + Math.random() * 1.5,
          repeatDelay: Math.random() * 2,
        };
      }),
    [],
  );

  return (
    <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
      {/* Confetti particles */}
      <div className="absolute inset-0 pointer-events-none">
        {isVisible &&
          particles.map((p) => (
            <ConfettiParticle
              key={p.id}
              delay={p.delay}
              color={p.color}
              startX={p.startX + 150}
              startY={p.startY}
              targetX={p.targetX}
              targetY={p.targetY}
              rotation={p.rotation}
              duration={p.duration}
              repeatDelay={p.repeatDelay}
            />
          ))}
      </div>

      {/* Radial glow */}
      <motion.div
        className="absolute w-64 h-64 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: accentColor || '#8b5cf6' }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Animal icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.3, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative z-10 flex flex-col items-center gap-4"
      >
        {iconSrc && (
          <motion.img
            src={iconSrc}
            alt={animalName}
            className="w-40 h-40 object-contain drop-shadow-2xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <motion.p
          className="text-2xl font-bold text-foreground text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          Congratulations!
        </motion.p>
      </motion.div>
    </div>
  );
}
