import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import { useLocation } from 'wouter';
import { useTheme } from '@/components/theme-provider';

export default function NotFound() {
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-9xl font-bold gradient-text-primary mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">This Page Has Folded Away</h2>
          <p className="text-muted-foreground leading-relaxed">
            Looks like this origami creation doesn't exist. Let's get you back to familiar folds.
          </p>
        </div>

        <Button
          onClick={() => setLocation('/')}
          variant="outline"
          className="gap-2 border-2 transition-all"
          style={{
            color: 'var(--brand-green)',
            borderColor: 'var(--brand-green)',
          }}
          data-testid="button-home"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
