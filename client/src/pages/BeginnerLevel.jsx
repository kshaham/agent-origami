import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearch, useLocation } from 'wouter';
import GalleryScene from '@/components/gallery/GalleryScene';
import BeginnerWorkshop from '@/components/BeginnerWorkshop';
import { Button } from '@/components/ui/button';
import { Presentation, BookOpen } from 'lucide-react';

const viewModes = [
  { key: 'workshop', icon: BookOpen, label: 'Workshop' },
  { key: 'slideshow', icon: Presentation, label: 'Slideshow' },
];

export default function BeginnerLevel({ defaultView = 'workshop' }) {
  const [viewMode, setViewMode] = useState(defaultView);
  const search = useSearch();
  const [, setLocation] = useLocation();

  // Parse the slide parameter from URL — reactive to search changes
  const initialSlide = useMemo(() => {
    const params = new URLSearchParams(search);
    const slideParam = params.get('slide');
    return slideParam ? parseInt(slideParam, 10) : 0;
  }, [search]);

  // If URL has a slide param, switch to slideshow view
  useEffect(() => {
    if (search && search.includes('slide=')) {
      setViewMode('slideshow');
    }
  }, [search]);

  // Scroll to top on component mount (only if not returning to a specific slide)
  useEffect(() => {
    if (initialSlide === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [initialSlide]);

  const currentIndex = viewModes.findIndex((m) => m.key === viewMode);
  const nextMode = viewModes[(currentIndex + 1) % viewModes.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: [0.48, 0.15, 0.25, 0.96] }}
      className="w-full bg-background relative"
    >
      {/* Content Views */}
      <AnimatePresence mode="wait">
        {viewMode === 'workshop' ? (
          <motion.div
            key="workshop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <BeginnerWorkshop onViewChange={setViewMode} />
          </motion.div>
        ) : (
          <motion.div
            key="slideshow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <GalleryScene initialSlide={initialSlide} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
