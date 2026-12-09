import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 p-1 rounded-full bg-background/80 backdrop-blur border border-border hover:border-primary/50 transition-all shadow-lg"
      aria-label="Toggle theme"
    >
      {/* Track */}
      <div
        className="relative w-16 h-8 rounded-full transition-colors duration-300"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #0d4a3a 0%, #08312A 100%)'
            : 'linear-gradient(135deg, var(--brand-green-hover) 0%, var(--brand-green) 100%)',
        }}
      >
        {/* Stars (visible in dark mode) */}
        {isDark && (
          <>
            <div className="absolute top-1.5 left-2 w-1 h-1 bg-emerald-400 rounded-full opacity-80" />
            <div className="absolute top-3 left-4 w-0.5 h-0.5 bg-emerald-300 rounded-full opacity-60" />
            <div className="absolute bottom-2 left-3 w-0.5 h-0.5 bg-emerald-400 rounded-full opacity-70" />
          </>
        )}

        {/* Dots (visible in light mode) */}
        {!isDark && (
          <>
            <div className="absolute top-2 right-2 w-1 h-1 bg-white/50 rounded-full" />
            <div className="absolute bottom-2 right-3 w-0.5 h-0.5 bg-white/40 rounded-full" />
          </>
        )}

        {/* Sliding circle with icon */}
        <motion.div
          className="absolute top-1 w-6 h-6 rounded-full flex items-center justify-center shadow-md"
          initial={false}
          animate={{
            left: isDark ? '2.25rem' : '0.25rem',
            backgroundColor: isDark ? '#34d399' : '#065F46',
          }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 30,
          }}
        >
          {isDark ? (
            <Moon className="w-3.5 h-3.5 text-[#08312A]" />
          ) : (
            <Sun className="w-3.5 h-3.5 text-white" />
          )}
        </motion.div>
      </div>
    </button>
  );
}
