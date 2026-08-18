import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * PageTransition — Subtle page/screen transitions.
 * Fade + slight upward movement (8px), 300-500ms.
 * Not zoom, no rotation, no 3D flips.
 */

type PageTransitionProps = {
  children: ReactNode;
  className?: string;
};

export default function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}