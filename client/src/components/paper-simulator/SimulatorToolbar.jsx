import { motion } from 'framer-motion';
import { Undo2, FlipHorizontal, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SimulatorToolbar({ onUndo, onFlip, onReset, isAnimating, canUndo }) {
  const buttons = [
    { icon: Undo2, label: 'Undo', onClick: onUndo, disabled: isAnimating || !canUndo },
    { icon: FlipHorizontal, label: 'Flip', onClick: onFlip, disabled: isAnimating },
    { icon: RotateCcw, label: 'Reset', onClick: onReset, disabled: isAnimating },
  ];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
      {buttons.map(({ icon: Icon, label, onClick, disabled }) => (
        <motion.button
          key={label}
          onClick={onClick}
          disabled={disabled}
          whileHover={disabled ? {} : { scale: 1.08 }}
          whileTap={disabled ? {} : { scale: 0.92 }}
          className={cn(
            'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium',
            'backdrop-blur-md border transition-all duration-200',
            disabled
              ? 'opacity-40 cursor-not-allowed bg-background/40 border-border/30 text-muted-foreground'
              : 'bg-background/70 border-border/50 text-foreground hover:bg-background/90 hover:border-border',
          )}
          title={label}
        >
          <Icon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{label}</span>
        </motion.button>
      ))}
    </div>
  );
}
