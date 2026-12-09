import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import { animalRegistry, animalOrder } from '@/data/animalRegistry';
import AnimalTile from '@/components/animals/AnimalTile';

const STEP_COUNTS = {
  crane: 14,
  boat: 7,
  balloon: 12,
  turtle: 12,
  flower: 10,
  dragon: 16,
};

export default function AnimalSelectionPage() {
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="min-h-screen bg-background"
    >
      {/* Header */}
      <header className="sticky top-0 z-50 glass-morphism border-b">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4">
          <Button
            variant="outline"
            onClick={() => setLocation('/')}
            className="gap-2 -ml-2 border-2 transition-all"
            style={{
              color: 'var(--brand-green)',
              borderColor: 'var(--brand-green)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Origami <span className="gradient-text-primary">Animal Simulator</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Choose an origami animal to fold step-by-step with interactive paper simulation.
            Each model teaches different AI agent concepts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {animalOrder.map((animalId, index) => {
            const animal = animalRegistry[animalId];
            return (
              <motion.div
                key={animalId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                <AnimalTile
                  animal={{ ...animal, stepCount: STEP_COUNTS[animalId] }}
                  onSelect={() => setLocation(`/learn/animals/${animalId}`)}
                />
              </motion.div>
            );
          })}
        </div>

        <div className="text-center text-sm text-muted-foreground">
          <p>New to origami? Start with the Paper Boat -- it is the simplest model.</p>
        </div>
      </main>
    </motion.div>
  );
}
