import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navigation({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Modules', id: 'modules' },
    { label: 'About', id: 'about' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b">
      <nav className="max-w-7xl mx-auto px-6 md:px-8 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => onNavigate?.('home')}
            className="flex items-center gap-2 hover-elevate p-2 rounded-md -ml-2"
            data-testid="button-logo"
          >
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold gradient-text-primary">Origami AI</span>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate?.(item.id);
                }}
                className="text-foreground hover:text-primary transition-colors font-medium"
                data-testid={`link-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <Button variant="default" size="sm" data-testid="button-nav-start">
              Start Learning
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover-elevate rounded-md"
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 animate-slide-up">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 rounded-md hover-elevate font-medium"
                data-testid={`link-mobile-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <Button
              variant="default"
              size="sm"
              className="w-full"
              data-testid="button-mobile-start"
            >
              Start Learning
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}
