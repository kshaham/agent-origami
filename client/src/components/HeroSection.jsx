import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroBackground from '@assets/generated_images/Origami_paper_hero_background_8ce67bea.png';
import craneImage from '@assets/generated_images/Origami_crane_illustration_5ea755e0.png';

export default function HeroSection({ onGetStarted }) {
  const [craneVisible, setCraneVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setCraneVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background"></div>
      </div>

      <div className="absolute top-20 right-10 md:right-20 lg:right-32 animate-float opacity-30">
        <div className="w-24 h-24 md:w-32 md:h-32 bg-chart-1/20 rounded-md transform rotate-45"></div>
      </div>
      <div
        className="absolute bottom-32 left-10 md:left-20 animate-float opacity-20"
        style={{ animationDelay: '1s' }}
      >
        <div className="w-20 h-20 md:w-28 md:h-28 bg-chart-3/20 rounded-md transform rotate-12"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 text-center">
        <div
          className={`mb-8 flex justify-center transition-all duration-1000 ${
            craneVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
        >
          <img
            src={craneImage}
            alt="Origami Crane"
            className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 drop-shadow-2xl animate-float"
          />
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
          Master AI Agents,
          <br />
          <span className="gradient-text-primary">One Fold at a Time</span>
        </h1>

        <p
          className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 animate-slide-up leading-relaxed"
          style={{ animationDelay: '0.1s' }}
        >
          Discover the art of building intelligent agents through interactive, origami-themed
          lessons. Unfold the mysteries of AI, one beautiful fold at a time.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up"
          style={{ animationDelay: '0.2s' }}
        >
          <Button
            size="lg"
            className="text-lg px-8 py-6 min-h-12"
            onClick={onGetStarted}
            data-testid="button-get-started"
          >
            Begin Your Journey
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 min-h-12 glass-morphism"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>

        <div className="mt-16 animate-pulse-glow">
          <ChevronDown className="w-8 h-8 mx-auto text-muted-foreground" />
        </div>
      </div>
    </section>
  );
}
