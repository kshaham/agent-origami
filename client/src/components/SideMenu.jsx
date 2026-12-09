import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import {
  BookOpen,
  Blocks,
  Building2,
  Sparkles,
  Home,
  ChevronDown,
  Menu,
  X,
  Database,
  Brain,
  FileText,
  Plug,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
  MessageSquare,
  User,
  TrendingUp,
  Bot,
  Sun,
  Moon,
  Mail,
  Wrench,
  Presentation,
  PanelLeftClose,
  PanelLeftOpen,
  Bird,
  Layers,
  PawPrint,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { agentComponents } from '@/data/agentComponents';

// Award-winning animation variants for smooth expand/collapse with staggered children
const _expandVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
      opacity: { duration: 0.3 },
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
      opacity: { duration: 0.4, delay: 0.1 },
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const _childItemVariants = {
  collapsed: {
    opacity: 0,
    x: -20,
    y: -5,
    scale: 0.9,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 1, 1],
    },
  },
  expanded: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0, 0, 0.2, 1],
    },
  },
};

// Smooth spring for sidebar collapse/expand
const _sidebarSpring = {
  type: 'spring',
  stiffness: 400,
  damping: 30,
};

const iconMap = {
  Database,
  Brain,
  FileText,
  Plug,
  Map,
  Target,
  Network,
  Shield,
  ClipboardCheck,
  MessageSquare,
  User,
  TrendingUp,
  Sparkles,
  Mail,
  Wrench,
};

export default function SideMenu() {
  const [location, setLocation] = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState({});
  const [isHiddenByFullscreen, setIsHiddenByFullscreen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const isLightMode = theme === 'light';

  // Listen for fullscreen collapse/expand events
  useEffect(() => {
    const handleCollapseSidebar = (event) => {
      const { collapsed } = event.detail;
      setIsHiddenByFullscreen(collapsed);
    };

    window.addEventListener('collapseSidebar', handleCollapseSidebar);
    return () => window.removeEventListener('collapseSidebar', handleCollapseSidebar);
  }, []);

  // Preload crane image for instant display
  useEffect(() => {
    const img = new window.Image();
    img.src = '/attached_assets/generated_images/animated-origami-crane-transparent.png';
    img.loading = 'eager';
    img.fetchPriority = 'high';
  }, []);

  const menuItems = [
    {
      path: '/',
      label: 'Home',
      icon: Home,
      color: 'text-[#0D6B4F] dark:text-white',
      hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10',
      activeColor:
        'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white',
    },
    {
      path: '/learn/beginner',
      label: 'Beginner',
      subtitle: 'Origami Workshop',
      icon: BookOpen,
      color: 'text-[var(--brand-green)] dark:text-white',
      hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10',
      activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white',
      children: [
        { path: '/component/llm', label: 'Models', icon: Brain, color: 'text-[var(--brand-green)] dark:text-white', hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10', activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white' },
        { path: '/component/instructions', label: 'Instructions', icon: Sparkles, color: 'text-[var(--brand-green)] dark:text-white', hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10', activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white' },
        { path: '/component/knowledge', label: 'Knowledge', icon: Database, color: 'text-[var(--brand-green)] dark:text-white', hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10', activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white' },
        { path: '/component/memory', label: 'Tools', icon: Wrench, color: 'text-[var(--brand-green)] dark:text-white', hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10', activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white' },
        { path: '/component/safety', label: 'Safety', icon: Shield, color: 'text-[var(--brand-green)] dark:text-white', hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10', activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white' },
        { path: '/component/evaluation', label: 'Testing', icon: ClipboardCheck, color: 'text-[var(--brand-green)] dark:text-white', hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10', activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white' },
        { path: '/learn/beginner/slideshow', label: 'Slideshow', icon: Presentation, color: 'text-[var(--brand-green)] dark:text-white', hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10', activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white' },
      ],
    },
    // Hidden for now:
    // {
    //   path: '/learn/crane-folds',
    //   label: 'Crane Folds',
    //   subtitle: 'Agent Architecture',
    //   icon: Bird,
    //   color: 'text-[var(--brand-green)] dark:text-white',
    //   hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10',
    //   activeColor: 'bg-[#C67B5C]/15 border-l-[#C67B5C] dark:bg-white/15 dark:border-l-white',
    // },
    // {
    //   path: '/learn/animals/crane',
    //   label: 'Paper Simulator',
    //   subtitle: 'Interactive Origami',
    //   icon: Layers,
    //   color: 'text-[var(--brand-green)] dark:text-white',
    //   hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10',
    //   activeColor: 'bg-[#C67B5C]/15 border-l-[#C67B5C] dark:bg-white/15 dark:border-l-white',
    // },
    // {
    //   path: '/learn/animals',
    //   label: 'Animal Simulator',
    //   subtitle: 'Origami Animals',
    //   icon: PawPrint,
    //   color: 'text-[var(--brand-green)] dark:text-white',
    //   hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10',
    //   activeColor: 'bg-[#C67B5C]/15 border-l-[#C67B5C] dark:bg-white/15 dark:border-l-white',
    // },
    {
      path: '/learn/intermediate',
      label: 'Intermediate',
      subtitle: 'City Builder',
      icon: Blocks,
      color: 'text-[#047857] dark:text-white',
      hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-white/10',
      activeColor: 'bg-[#08312A] text-white dark:bg-white/15 dark:border-l-white',
    },
    {
      path: '/learn/advanced',
      label: 'Advanced',
      subtitle: 'Smart City Architect',
      icon: Building2,
      color: 'text-[#064E3B] dark:text-green-400',
      hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-green-500/10',
      activeColor: 'bg-[#08312A] text-white dark:bg-green-500/15 dark:border-l-green-400',
      comingSoon: true,
    },
    {
      path: '/learn/expert',
      label: 'Expert',
      subtitle: '3D Master Architect',
      icon: Sparkles,
      color: 'text-[var(--brand-green)] dark:text-lime-400',
      hoverColor: 'hover:bg-emerald-500/10 dark:hover:bg-lime-500/10',
      activeColor: 'bg-[#08312A] text-white dark:bg-lime-500/15 dark:border-l-lime-400',
      comingSoon: true,
    },
  ];

  const isActive = (path) => {
    if (path === '/') return location === '/';
    return location.startsWith(path);
  };

  const toggleExpanded = (path) => {
    setExpandedItems((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const MenuContent = () => (
    <>
      {/* Header */}
      <div className="py-3 px-2 border-b border-border">
        <div className="flex items-center w-full justify-between">
          {/* Platform Logo Tile */}
          <motion.div
            layout
            transition={{
              layout: {
                duration: 0.3,
                ease: [0.4, 0, 0.2, 1],
              },
            }}
            onClick={() => setLocation('/')}
            className={cn(
              'flex items-center rounded-lg',
              'cursor-pointer hover:opacity-80 transition-opacity',
              isExpanded ? 'gap-0.5 p-1 -ml-2' : 'p-0'
            )}
          >
            {/* Origami Elephant Logo */}
            <div className={cn(
              'flex-shrink-0 object-contain',
              isExpanded ? 'w-20 h-20 sm:w-24 sm:h-24 min-w-[80px]' : 'w-12 h-12'
            )}>
              <img
                src="/attached_assets/generated_images/origami-elephant-icon.png"
                alt="Origami Elephant"
                className="w-full h-full object-contain"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
            </div>
            {isExpanded && (
              <div className="flex-shrink-0 text-left">
                <h2 className="text-2xl font-bold text-foreground whitespace-nowrap tracking-tight" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                  Agent
                </h2>
                <h2 className="text-2xl font-bold text-foreground whitespace-nowrap tracking-tight -mt-1" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                  Origami
                </h2>
              </div>
            )}
          </motion.div>

          {/* Collapse/Expand Button */}
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
              setIsMobileOpen(false);
            }}
            className={cn(
              'flex-shrink-0 flex items-center justify-center',
              'w-7 h-7 rounded-md',
              'transition-colors duration-200',
              'focus:outline-none',
              isLightMode
                ? 'hover:bg-emerald-500/10 text-[var(--brand-green)]/60 hover:text-[var(--brand-green)]'
                : 'hover:bg-emerald-500/10 text-emerald-400/60 hover:text-emerald-400',
            )}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            {isExpanded ? (
              <PanelLeftClose className="w-[18px] h-[18px]" />
            ) : (
              <PanelLeftOpen className="w-[18px] h-[18px]" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto overflow-x-hidden">
        <LayoutGroup>
          {menuItems.map((item, index) => {
            if (item.divider) {
              return isExpanded ? (
                <div key={`divider-${index}`} className="my-2 mx-2 h-px bg-border" />
              ) : (
                <div key={`divider-${index}`} className="my-2 mx-1 h-px bg-border" />
              );
            }
            const Icon = item.icon;
            const active = isActive(item.path);
            const hasChildren = item.children && item.children.length > 0;
            const isItemExpanded = expandedItems[item.path];

            return (
              <div key={item.path}>
                {/* Parent Item */}
                <div className="flex items-center relative">
                  <Button
                    onClick={() => {
                      if (!item.comingSoon) {
                        setLocation(item.path);
                        setIsMobileOpen(false);
                      }
                    }}
                    variant="ghost"
                    disabled={item.comingSoon}
                    title={
                      item.comingSoon
                        ? 'Coming Soon - This feature is not yet available'
                        : undefined
                    }
                    className={cn(
                      'flex-1 transition-colors duration-200 border-l-4',
                      isExpanded ? 'px-4 py-3 justify-start' : 'px-2 py-4 justify-center',
                      item.comingSoon
                        ? 'opacity-50 !cursor-not-allowed !pointer-events-auto'
                        : active
                          ? 'hover:bg-emerald-700 hover:text-white dark:hover:bg-white/20'
                          : item.hoverColor,
                      active
                        ? item.activeColor
                        : 'border-transparent text-foreground/80 hover:text-foreground'
                    )}
                  >
                    <Icon
                      className="flex-shrink-0"
                      style={{
                        width: isExpanded ? '20px' : '32px',
                        height: isExpanded ? '20px' : '32px',
                        marginRight: isExpanded ? '12px' : '0',
                      }}
                    />
                    {isExpanded && (
                      <>
                        <div className="flex flex-col items-start flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{item.label}</span>
                            {item.comingSoon && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-500/30">
                                Coming Soon
                              </span>
                            )}
                          </div>
                          {item.subtitle && (
                            <span className="text-xs opacity-70">{item.subtitle}</span>
                          )}
                        </div>
                        {/* Expand/Collapse Icon for Items with Children */}
                        {hasChildren && (
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleExpanded(item.path);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.stopPropagation();
                                toggleExpanded(item.path);
                              }
                            }}
                            className="p-1.5 rounded-md hover:bg-foreground/10 transition-colors ml-2 cursor-pointer"
                          >
                            <motion.div
                              animate={{ rotate: isItemExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2, ease: 'easeInOut' }}
                            >
                              <ChevronDown className="w-5 h-5" />
                            </motion.div>
                          </span>
                        )}
                      </>
                    )}
                  </Button>
                </div>

                {/* Child Items */}
                <AnimatePresence initial={false}>
                  {hasChildren && isItemExpanded && isExpanded && (
                    <motion.div
                      key={`children-${item.path}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.3 },
                      }}
                      className="ml-4 mt-1 border-l-2 border-border pl-2 overflow-hidden"
                    >
                      {item.children.map((child, index) => {
                        const ChildIcon = child.icon;
                        const childActive = isActive(child.path);
                        const childHasChildren = child.children && child.children.length > 0;
                        const isChildExpanded = expandedItems[child.path];

                        return (
                          <motion.div
                            key={child.path}
                            initial={{ opacity: 0, x: -20, y: -5 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            exit={{ opacity: 0, x: -20, y: -5 }}
                            transition={{
                              duration: 0.35,
                              delay: index * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="py-0.5"
                          >
                            <div className="flex items-center">
                              <Button
                                onClick={() => {
                                  setLocation(child.path);
                                  setIsMobileOpen(false);
                                }}
                                variant="ghost"
                                className={cn(
                                  'flex-1 justify-start transition-colors duration-200 border-l-2 text-sm',
                                  'px-3 py-2',
                                  childActive
                                    ? 'hover:bg-emerald-700 hover:text-white dark:hover:bg-white/20'
                                    : child.hoverColor,
                                  childActive
                                    ? child.activeColor
                                    : 'border-transparent text-foreground/70 hover:text-foreground'
                                )}
                              >
                                {ChildIcon ? (
                                  <ChildIcon
                                    className={cn('w-4 h-4 flex-shrink-0')}
                                    style={{ marginRight: '12px' }}
                                  />
                                ) : (
                                  <div
                                    className="w-4 h-4 flex-shrink-0"
                                    style={{ marginRight: '12px' }}
                                  />
                                )}
                                <span className="truncate flex-1 text-left">{child.label}</span>
                                {/* Nested expand/collapse icon */}
                                {childHasChildren && (
                                  <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleExpanded(child.path);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.stopPropagation();
                                        toggleExpanded(child.path);
                                      }
                                    }}
                                    className="p-1 rounded-md hover:bg-foreground/10 transition-colors ml-1 cursor-pointer"
                                  >
                                    <motion.div
                                      animate={{ rotate: isChildExpanded ? 180 : 0 }}
                                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                                    >
                                      <ChevronDown className="w-4 h-4" />
                                    </motion.div>
                                  </span>
                                )}
                              </Button>
                            </div>

                            {/* Nested grandchildren */}
                            <AnimatePresence initial={false}>
                              {childHasChildren && isChildExpanded && (
                                <motion.div
                                  key={`grandchildren-${child.path}`}
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{
                                    height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                                    opacity: { duration: 0.3 },
                                  }}
                                  className="ml-3 mt-1 border-l-2 border-border/50 pl-2 overflow-hidden"
                                >
                                  {child.children.map((grandchild, gIndex) => {
                                    const GrandchildIcon = grandchild.icon;
                                    const grandchildActive = isActive(grandchild.path);

                                    return (
                                      <motion.div
                                        key={grandchild.path}
                                        initial={{ opacity: 0, x: -20, y: -5 }}
                                        animate={{ opacity: 1, x: 0, y: 0 }}
                                        exit={{ opacity: 0, x: -20, y: -5 }}
                                        transition={{
                                          duration: 0.35,
                                          delay: gIndex * 0.06,
                                          ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="py-0.5"
                                      >
                                        <Button
                                          onClick={() => {
                                            setLocation(grandchild.path);
                                            setIsMobileOpen(false);
                                          }}
                                          variant="ghost"
                                          className={cn(
                                            'w-full justify-start transition-colors duration-200 border-l-2 text-xs',
                                            'px-2 py-1.5',
                                            grandchildActive
                                              ? 'hover:bg-emerald-700 hover:text-white dark:hover:bg-white/20'
                                              : grandchild.hoverColor,
                                            grandchildActive
                                              ? grandchild.activeColor
                                              : 'border-transparent text-foreground/60 hover:text-foreground'
                                          )}
                                        >
                                          {GrandchildIcon && (
                                            <GrandchildIcon
                                              className={cn('w-3 h-3 flex-shrink-0 mr-1.5')}
                                            />
                                          )}
                                          <span className="truncate">{grandchild.label}</span>
                                        </Button>
                                      </motion.div>
                                    );
                                  })}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </LayoutGroup>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-3">
        {isExpanded ? (
          <>
            <div className="flex items-center gap-3 pl-2">
              <button
                onClick={toggleTheme}
                className="relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 hover:scale-105 active:scale-95"
                style={{
                  background:
                    theme === 'dark'
                      ? 'linear-gradient(135deg, #0d4a3a 0%, #08312A 100%)'
                      : 'linear-gradient(135deg, var(--brand-green-hover) 0%, var(--brand-green) 100%)',
                }}
                aria-label="Toggle theme"
              >
                {/* Stars (visible in dark mode) */}
                {theme === 'dark' && (
                  <>
                    <span className="absolute top-1 left-1.5 w-1 h-1 bg-emerald-400 rounded-full opacity-80" />
                    <span className="absolute top-2.5 left-3 w-0.5 h-0.5 bg-emerald-300 rounded-full opacity-60" />
                    <span className="absolute bottom-1.5 left-2 w-0.5 h-0.5 bg-emerald-400 rounded-full opacity-70" />
                  </>
                )}
                {/* Dots (visible in light mode) */}
                {theme === 'light' && (
                  <>
                    <span className="absolute top-1.5 right-1.5 w-1 h-1 bg-white/50 rounded-full" />
                    <span className="absolute bottom-1.5 right-2.5 w-0.5 h-0.5 bg-white/40 rounded-full" />
                  </>
                )}
                {/* Sliding circle with icon */}
                <span
                  className="absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center shadow-md transition-all duration-300"
                  style={{
                    left: theme === 'dark' ? '1.75rem' : '0.125rem',
                    backgroundColor: theme === 'dark' ? '#34d399' : '#065F46',
                  }}
                >
                  {theme === 'dark' ? (
                    <Moon className="w-3.5 h-3.5 text-[#08312A]" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-white" />
                  )}
                </span>
              </button>
              <span className="text-sm font-medium text-foreground">
                {theme === 'dark' ? 'Dark Mode' : 'Green Mode'}
              </span>
            </div>
            <p className="text-xs text-left text-muted-foreground pl-2">
              Master AI Agents, One Fold at a Time
            </p>
          </>
        ) : (
          <div className="flex justify-center">
            <button
              onClick={toggleTheme}
              className={cn(
                'flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200',
                'border border-border hover:border-primary/50 hover:bg-foreground/5',
                'focus:outline-none focus:ring-2 focus:ring-primary/50',
                'hover:scale-105 active:scale-95'
              )}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-emerald-400" />
              ) : (
                <Sun className="w-5 h-5 text-[var(--brand-green)]" />
              )}
            </button>
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-3 left-3 z-50 lg:hidden w-11 h-11 rounded-xl shadow-md"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Desktop Side Menu */}
      <aside
        className={cn(
          'lg:flex flex-col bg-sidebar transition-all duration-300 h-screen sticky top-0 relative flex-shrink-0 overflow-x-hidden',
          isExpanded ? 'w-[220px] xl:w-[245px]' : 'w-20 xl:w-24',
          isHiddenByFullscreen ? 'hidden' : 'hidden lg:flex'
        )}
        style={{
          borderRight: '1px solid hsl(var(--sidebar-border))',
        }}
      >
        <MenuContent />
      </aside>

      {/* Mobile Side Menu */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-40 flex lg:hidden flex-col bg-sidebar border-r border-sidebar-border transition-transform duration-300 h-screen w-[75vw] max-w-[300px] shadow-2xl',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <MenuContent />
      </aside>
    </>
  );
}
