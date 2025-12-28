'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Glassmorphism from './Glassmorphism';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  Code,
  Database,
  Cloud,
  Smartphone,
  Palette,
  Zap,
} from 'lucide-react';

/**
 * Skills Section with glass cards showcasing technical abilities
 */
const Skills: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend Development',
      skills: ['React', 'Next.js', 'TypeScript', 'TailwindCSS'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Database,
      title: 'Backend Development',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: ['AWS', 'Docker', 'CI/CD', 'Kubernetes'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      skills: ['React Native', 'Flutter', 'iOS', 'Android'],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Palette,
      title: 'Design Tools',
      skills: ['Figma', 'Adobe XD', 'Sketch', 'Framer'],
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Zap,
      title: 'Performance',
      skills: ['Optimization', 'SEO', 'Analytics', 'Testing'],
      color: 'from-yellow-500 to-amber-500',
    },
  ];

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight">
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Glassmorphism intensity="strong" hover>
                  <div className="flex items-center mb-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${category.color} mr-4`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 glass rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Glassmorphism>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

