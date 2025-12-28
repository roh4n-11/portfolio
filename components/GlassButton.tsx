import React from 'react';
import { motion } from 'framer-motion';

interface GlassButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary';
}

/**
 * Premium Glass Button Component
 * Features: Ripple effect, light refraction, and smooth animations
 */
const GlassButton: React.FC<GlassButtonProps> = ({
  children,
  onClick,
  className = '',
  type = 'button',
  variant = 'primary',
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={`glass-button ripple refraction ${
        variant === 'primary'
          ? 'bg-blue-500/20 text-blue-100'
          : 'bg-white/10 text-white'
      } ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default GlassButton;

