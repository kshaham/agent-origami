import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ACHIEVEMENTS = [
  { id: 'first_steps', name: 'First Steps', description: 'Complete challenge 1', icon: '🏅', check: (completed) => completed.includes(1) },
  { id: 'memory_master', name: 'Memory Master', description: 'Complete challenge 2', icon: '🧠', check: (completed) => completed.includes(2) },
  { id: 'strategic_planner', name: 'Strategic Planner', description: 'Complete challenge 3', icon: '🗺️', check: (completed) => completed.includes(3) },
  { id: 'react_expert', name: 'ReAct Expert', description: 'Complete challenge 4', icon: '⚡', check: (completed) => completed.includes(4) },
  { id: 'security_architect', name: 'Security Architect', description: 'Complete challenge 5', icon: '🛡️', check: (completed) => completed.includes(5) },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    description: 'Complete any challenge under 60 seconds',
    icon: '🔥',
    check: (_completed, times) => Object.values(times || {}).some(t => t < 60000),
  },
  {
    id: 'city_planner',
    name: 'City Planner',
    description: 'Complete all 5 challenges',
    icon: '🏙️',
    check: (completed) => [1, 2, 3, 4, 5].every(id => completed.includes(id)),
  },
];

function loadEarnedAchievements() {
  try {
    const saved = localStorage.getItem('cityBuilder_achievements');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveEarnedAchievements(earned) {
  try {
    localStorage.setItem('cityBuilder_achievements', JSON.stringify(earned));
  } catch { /* ignore */ }
}

export default function AchievementToast({ completedChallenges, challengeTimes }) {
  const [visibleAchievement, setVisibleAchievement] = useState(null);
  const earnedRef = useRef(loadEarnedAchievements());
  const queueRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    const previouslyEarned = earnedRef.current;
    const newlyEarned = [];

    for (const achievement of ACHIEVEMENTS) {
      if (previouslyEarned.includes(achievement.id)) continue;
      if (achievement.check(completedChallenges, challengeTimes)) {
        newlyEarned.push(achievement);
      }
    }

    if (newlyEarned.length === 0) return;

    // Update earned list
    const updatedEarned = [...previouslyEarned, ...newlyEarned.map(a => a.id)];
    earnedRef.current = updatedEarned;
    saveEarnedAchievements(updatedEarned);

    // Queue achievements for display
    queueRef.current = [...queueRef.current, ...newlyEarned];
    showNext();
  }, [completedChallenges, challengeTimes]);

  function showNext() {
    if (timerRef.current) return; // already showing one
    const next = queueRef.current.shift();
    if (!next) return;

    setVisibleAchievement(next);
    timerRef.current = setTimeout(() => {
      setVisibleAchievement(null);
      timerRef.current = null;
      // Show next in queue after a brief gap
      setTimeout(() => showNext(), 300);
    }, 4000);
  }

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {visibleAchievement && (
        <motion.div
          key={visibleAchievement.id}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] pointer-events-none"
        >
          <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-card border-2 border-primary/50 shadow-2xl shadow-primary/20 backdrop-blur-sm">
            <span className="text-3xl">{visibleAchievement.icon}</span>
            <div>
              <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                Achievement Unlocked!
              </div>
              <div className="text-sm font-bold text-card-foreground">
                {visibleAchievement.name}
              </div>
              <div className="text-xs text-muted-foreground">
                {visibleAchievement.description}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
