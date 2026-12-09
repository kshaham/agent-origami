import { motion } from 'framer-motion';
import { Clock, BookOpen } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const DIFFICULTY_COLORS = {
  beginner: 'bg-chart-5/10 text-chart-5 border-chart-5/20',
  intermediate: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
  advanced: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
};

export default function AnimalTile({ animal, onSelect }) {
  const accentFront = animal.paperStyle?.light?.front || '#94a3b8';

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={onSelect}
      className="cursor-pointer"
    >
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-lg transition-shadow duration-300">
        {/* Image area with paper-color gradient accent */}
        <div
          className="aspect-[4/3] relative flex items-center justify-center p-6"
          style={{
            background: `linear-gradient(135deg, ${accentFront}18 0%, ${accentFront}08 100%)`,
          }}
        >
          {/* Subtle corner accent */}
          <div
            className="absolute top-0 right-0 w-20 h-20 rounded-bl-[60px] opacity-20"
            style={{ backgroundColor: accentFront }}
          />
          <img
            src={animal.icon}
            alt={animal.name}
            className="w-28 h-28 object-contain drop-shadow-md"
          />
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-semibold text-foreground leading-tight">
              {animal.name}
            </h3>
            <Badge variant="outline" className={cn('text-[10px] flex-shrink-0', DIFFICULTY_COLORS[animal.difficulty])}>
              {animal.difficulty}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {animal.description}
          </p>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {animal.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {animal.stepCount || '?'} steps
            </span>
          </div>

          {/* Agent concepts */}
          <div className="flex flex-wrap gap-1">
            {animal.agentConcepts.slice(0, 3).map((concept) => (
              <Badge key={concept} variant="secondary" className="text-[10px] px-1.5 py-0">
                {concept}
              </Badge>
            ))}
          </div>

          {/* CTA */}
          <button
            className={cn(
              'w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
              'text-white shadow-md hover:shadow-lg',
            )}
            style={{
              backgroundColor: accentFront,
              boxShadow: `0 4px 12px ${accentFront}30`,
            }}
          >
            Start Folding
          </button>
        </div>
      </div>
    </motion.div>
  );
}
