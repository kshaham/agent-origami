import { motion } from 'framer-motion';
import GalleryScene from '@/components/gallery/GalleryScene';

export default function AgentGallery() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full"
    >
      <GalleryScene />
    </motion.div>
  );
}
