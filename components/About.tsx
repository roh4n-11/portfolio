'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Glassmorphism from './Glassmorphism';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * About Section with profile image in glass capsule frame
 */
const About: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding px-4 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Crafting digital experiences with passion and precision
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image with Glass Frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glass Capsule Frame */}
              <div className="glass-strong rounded-full p-4 reflection">
                <div className="w-64 h-64 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-purple-600">
                  {/* Placeholder for profile image - replace with your image */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-6xl font-bold">
                    RM
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-20 h-20 glass rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 glass rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Glassmorphism intensity="strong" hover>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                I'm a passionate full-stack developer with a keen eye for design
                and a love for creating beautiful, functional digital experiences.
                With expertise in modern web technologies, I bring ideas to life
                through clean code and innovative solutions.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                My journey in tech has been driven by curiosity and a commitment
                to excellence. I specialize in building responsive, performant
                applications that not only look great but also deliver exceptional
                user experiences.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 glass rounded-full text-sm">
                  React & Next.js
                </span>
                <span className="px-4 py-2 glass rounded-full text-sm">
                  TypeScript
                </span>
                <span className="px-4 py-2 glass rounded-full text-sm">
                  UI/UX Design
                </span>
                <span className="px-4 py-2 glass rounded-full text-sm">
                  Problem Solving
                </span>
              </div>
            </Glassmorphism>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

