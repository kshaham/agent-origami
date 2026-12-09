import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import {
  Clock,
  ArrowRight,
  ArrowLeft,
  Database,
  Brain,
  Mail,
  Wrench,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
  Sparkles,
  FormInput,
  BookOpen,
  Cpu,
  History,
  MessageSquare,
  Activity,
} from 'lucide-react';
import { agentComponents } from '@/data/agentComponents';

const iconMap = {
  Database,
  Brain,
  Mail,
  Wrench,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
  Sparkles,
  FormInput,
  BookOpen,
  Cpu,
  History,
  MessageSquare,
  Activity,
};

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const pageTransition = {
  duration: 0.3,
  ease: [0.48, 0.15, 0.25, 0.96],
};

export default function AgentOrigami() {
  const [, setLocation] = useLocation();
  const { theme } = useTheme();
  const isLightMode = theme === 'light';

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Map icon names to colors matching AgentDemo component colors
  const iconColorMap = {
    Sparkles: {
      bg: 'bg-blue-500/10',
      text: 'text-blue-500',
      border: 'border-blue-500/20',
      color: '#3b82f6',
    },
    Mail: {
      bg: 'bg-blue-500/10',
      text: 'text-blue-500',
      border: 'border-blue-500/20',
      color: '#3b82f6',
    },
    Brain: {
      bg: 'bg-blue-500/10',
      text: 'text-blue-500',
      border: 'border-blue-500/20',
      color: '#3b82f6',
    },
    FormInput: {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-500',
      border: 'border-cyan-500/20',
      color: '#06b6d4',
    },
    BookOpen: {
      bg: 'bg-orange-500/10',
      text: 'text-orange-500',
      border: 'border-orange-500/20',
      color: '#f97316',
    },
    Wrench: {
      bg: 'bg-pink-500/10',
      text: 'text-pink-500',
      border: 'border-pink-500/20',
      color: '#ec4899',
    },
    Cpu: {
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-500',
      border: 'border-yellow-500/20',
      color: '#eab308',
    },
    History: {
      bg: 'bg-red-500/10',
      text: 'text-red-500',
      border: 'border-red-500/20',
      color: '#ef4444',
    },
    MessageSquare: {
      bg: 'bg-purple-500/10',
      text: 'text-purple-500',
      border: 'border-purple-500/20',
      color: '#8b5cf6',
    },
    Activity: {
      bg: 'bg-indigo-500/10',
      text: 'text-indigo-500',
      border: 'border-indigo-500/20',
      color: '#6366f1',
    },
  };

  const getComponentColorClasses = (iconName) => {
    return (
      iconColorMap[iconName] || {
        bg: 'bg-gray-500/10',
        text: 'text-gray-500',
        border: 'border-gray-500/20',
        color: '#6b7280',
      }
    );
  };

  const difficultyColors = {
    beginner: isLightMode
      ? 'bg-[var(--brand-green)] text-[#064e3b] border-[var(--brand-green-hover)] font-semibold'
      : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    intermediate: isLightMode
      ? 'bg-orange-300 text-black border-orange-400 font-semibold'
      : 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    advanced: isLightMode
      ? 'bg-rose-400/50 text-rose-900 border-rose-400/70 font-semibold'
      : 'bg-green-500/10 text-green-400 border-green-500/20',
  };

  const getImageUrl = (imagePath) => {
    // Images in public directory are served directly from root
    return imagePath;
  };

  return (
    <motion.div
      className="min-h-screen bg-background"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      <div className="container mx-auto px-2 sm:px-6 lg:px-8 py-2 sm:py-6 lg:py-8 space-y-3 sm:space-y-6 lg:space-y-8 max-w-7xl ">
        <Card
          className="max-w-full mx-auto p-3 sm:p-6 lg:p-8 bg-card border-border relative"
          data-testid="card-selection-instructions"
        >
          {/* Header Row: Back Button + Title */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
            <Button
              onClick={() => setLocation('/learn/beginner')}
              className={`gap-2 border-2 transition-all flex-shrink-0 ${
                isLightMode
                  ? 'bg-white/90 text-[var(--brand-green)] border-[var(--brand-green)] hover:bg-[var(--brand-green)] hover:text-white active:bg-[var(--brand-green)] active:text-white'
                  : 'bg-[#08312A]/90 text-[var(--brand-green)] border-[var(--brand-green)] hover:bg-[var(--brand-green)] hover:text-[var(--brand-dark-green)] active:bg-[var(--brand-green)] active:text-[var(--brand-dark-green)]'
              }`}
              size="sm"
              variant="outline"
            >
              <ArrowLeft className="w-4 h-4" />
              Agent Breakdown
            </Button>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-card-foreground text-center sm:flex-1">
              Learn by doing: Select an origami component to fold and present
            </h2>
          </div>

          <div className="text-center space-y-4">
            <Badge className={difficultyColors.beginner} data-testid="badge-beginner">
              Beginner: Origami Workshop
            </Badge>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Each team member chooses one component to master. Watch the tutorial, create your
              origami, and present how this component fits into AI agent architecture.
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 max-w-7xl mx-auto">
          {agentComponents.map((component) => (
            <Card
              key={component.id}
              className="hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer overflow-hidden group h-full flex flex-col border-border hover:shadow-lg"
              onClick={() => {
                // Scroll to top before navigation
                const mainElement = document.querySelector('main');
                if (mainElement) {
                  mainElement.scrollTo({ top: 0, behavior: 'instant' });
                }
                setLocation(`/component/${component.id}`);
              }}
              data-testid={`card-component-${component.id}`}
            >
              <div className="relative h-40 sm:h-48 lg:h-56 overflow-hidden bg-muted flex items-center justify-center">
                <img
                  src={getImageUrl(component.imagePath)}
                  alt={`${component.origamiType} origami`}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  data-testid={`image-${component.id}`}
                />
              </div>
              <div className="p-3 sm:p-4 lg:p-5 flex flex-col flex-1 space-y-3 sm:space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg ${getComponentColorClasses(component.iconName).bg} flex items-center justify-center shrink-0`}
                      data-testid={`icon-${component.id}`}
                    >
                      {(() => {
                        const Icon = iconMap[component.iconName];
                        const colorClasses = getComponentColorClasses(component.iconName);
                        return Icon ? (
                          <Icon className="w-5 h-5" style={{ color: colorClasses.color }} />
                        ) : null;
                      })()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-lg font-semibold leading-tight text-card-foreground truncate"
                        data-testid={`name-${component.id}`}
                      >
                        {component.name}
                      </h3>
                      <p
                        className="text-xs text-muted-foreground mt-0.5 truncate"
                        data-testid={`origami-type-${component.id}`}
                      >
                        {component.origamiType}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0 ml-2">
                    <Badge
                      className={`${getComponentColorClasses(component.iconName).bg} ${getComponentColorClasses(component.iconName).border} border text-xs font-semibold`}
                      style={{
                        color: getComponentColorClasses(component.iconName).color,
                      }}
                      data-testid={`badge-difficulty-${component.id}`}
                    >
                      {component.difficulty}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`gap-1 text-xs ${isLightMode ? 'text-muted-foreground border-border/40 font-medium' : ''}`}
                      data-testid={`badge-duration-${component.id}`}
                    >
                      <Clock className="w-3 h-3" />
                      {component.duration}
                    </Badge>
                  </div>
                </div>

                <p
                  className="text-sm leading-relaxed text-muted-foreground flex-grow"
                  data-testid={`description-${component.id}`}
                >
                  {component.shortDescription}
                </p>

                <Button
                  variant="default"
                  className="w-full gap-2 group-hover:gap-3 transition-all mt-auto border-none hover:opacity-90 active:opacity-80"
                  style={{
                    background: 'var(--brand-green)',
                    color: 'var(--brand-dark-green)',
                  }}
                  data-testid={`button-select-${component.id}`}
                >
                  View tutorial & details
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Card
          className="max-w-3xl mx-auto p-6 sm:p-8 bg-card border-border"
          data-testid="card-instructions"
        >
          <h3 className="font-semibold text-xl mb-4 text-card-foreground">Workshop Instructions</h3>
          <ol className="space-y-3 text-sm sm:text-base">
            <li className="flex gap-3 leading-relaxed" data-testid="instruction-1">
              <span className="font-semibold shrink-0" style={{ color: 'var(--brand-green)' }}>
                1.
              </span>
              <span className="text-muted-foreground">
                Each team member selects one AI agent component from the options above
              </span>
            </li>
            <li className="flex gap-3 leading-relaxed" data-testid="instruction-2">
              <span className="font-semibold shrink-0" style={{ color: 'var(--brand-green)' }}>
                2.
              </span>
              <span className="text-muted-foreground">
                Watch the origami tutorial and create your physical model (bring square paper)
              </span>
            </li>
            <li className="flex gap-3 leading-relaxed" data-testid="instruction-3">
              <span className="font-semibold shrink-0" style={{ color: 'var(--brand-green)' }}>
                3.
              </span>
              <span className="text-muted-foreground">
                Study the technical concepts and presentation tips provided - focus on
                understanding, not coding
              </span>
            </li>
            <li className="flex gap-3 leading-relaxed" data-testid="instruction-4">
              <span className="font-semibold shrink-0" style={{ color: 'var(--brand-green)' }}>
                4.
              </span>
              <span className="text-muted-foreground">
                Present your component to the team, and demonstrate how it fits into the bigger
                picture
              </span>
            </li>
            <li className="flex gap-3 leading-relaxed" data-testid="instruction-5">
              <span className="font-semibold shrink-0" style={{ color: 'var(--brand-green)' }}>
                5.
              </span>
              <span className="text-muted-foreground">
                By the end, everyone will understand all 9 components and have built a complete
                origami agent
              </span>
            </li>
          </ol>
        </Card>
      </div>
    </motion.div>
  );
}
