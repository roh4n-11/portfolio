'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Glassmorphism from './Glassmorphism';
import GlassButton from './GlassButton';
import { ArrowDown, Sparkles } from 'lucide-react';

/**
 * Hero Section with full-screen gradient, floating glass cards, and particles
 */
const Hero: React.FC = () => {
  const particlesRef = useRef<HTMLDivElement>(null);

  // Create floating particles
  useEffect(() => {
    if (!particlesRef.current) return;

    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.width = `${Math.random() * 4 + 2}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 20}s`;
      particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
      particlesRef.current.appendChild(particle);
    }
  }, []);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Premium Gradient Background - Apple Style */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-black dark:via-slate-900 dark:to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-600/20 via-transparent to-transparent" />

      {/* Particles */}
      <div ref={particlesRef} className="particles" />

      {/* Premium Floating Glass Cards - Apple Style */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 glass-strong rounded-3xl premium-glow"
          animate={{
            y: [0, -40, 0],
            rotate: [0, 8, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-56 h-56 glass rounded-3xl"
          animate={{
            y: [0, 40, 0],
            rotate: [0, -8, 0],
            scale: [1, 1.03, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
            delay: 1.5,
          }}
        />
        <motion.div
          className="absolute top-1/2 right-20 w-40 h-40 glass rounded-2xl"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 12, 0],
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
            delay: 3,
          }}
        />
        <motion.div
          className="absolute top-1/3 left-1/4 w-24 h-24 glass rounded-xl"
          animate={{
            y: [0, 25, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
            delay: 2,
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ 
              rotate: [0, 15, -15, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
          >
            <Sparkles className="w-14 h-14 text-yellow-400 drop-shadow-2xl" />
          </motion.div>
          <motion.h1 
            className="text-7xl md:text-9xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent leading-none tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            Makwana Rohan
          </motion.h1>
          <motion.p
            className="text-xl md:text-3xl text-gray-300/90 mb-12 font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Full Stack Developer & Creative Designer
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <GlassButton onClick={scrollToAbout}>
              View My Work
            </GlassButton>
            <GlassButton variant="secondary" onClick={scrollToAbout}>
              Get In Touch
            </GlassButton>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6 text-white/60" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

