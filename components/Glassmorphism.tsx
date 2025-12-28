import React from 'react';
import { motion } from 'framer-motion';

interface GlassmorphismProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'light' | 'strong';
  hover?: boolean;
  delay?: number;
}

/**
 * Reusable Glassmorphism Component
 * Creates a glass-like effect with blur, transparency, and reflection
 */
const Glassmorphism: React.FC<GlassmorphismProps> = ({
  children,
  className = '',
  intensity = 'light',
  hover = false,
  delay = 0,
}) => {
  const glassClass = intensity === 'strong' ? 'glass-strong' : 'glass';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
      className={`${glassClass} reflection rounded-3xl p-8 ${hover ? 'liquid-hover premium-hover' : ''} ${className}`}
      whileHover={hover ? { scale: 1.03, y: -8 } : {}}
    >
      {children}
    </motion.div>
  );
};

export default Glassmorphism;

