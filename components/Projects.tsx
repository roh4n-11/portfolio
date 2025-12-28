'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Glassmorphism from './Glassmorphism';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ExternalLink, Github } from 'lucide-react';

/**
 * Projects Section with 3D tilt effect on hover and glass cards
 */
const Projects: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'A full-stack e-commerce solution with payment integration, admin dashboard, and real-time inventory management.',
      tech: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
      image: 'bg-gradient-to-br from-blue-500 to-purple-600',
      link: '#',
      github: '#',
    },
    {
      title: 'AI Content Generator',
      description:
        'An intelligent content creation tool powered by AI, featuring real-time collaboration and advanced analytics.',
      tech: ['React', 'OpenAI API', 'Node.js', 'MongoDB'],
      image: 'bg-gradient-to-br from-pink-500 to-rose-600',
      link: '#',
      github: '#',
    },
    {
      title: 'Task Management App',
      description:
        'A collaborative task management application with drag-and-drop, team workspaces, and progress tracking.',
      tech: ['React', 'Firebase', 'Material-UI', 'Redux'],
      image: 'bg-gradient-to-br from-green-500 to-emerald-600',
      link: '#',
      github: '#',
    },
    {
      title: 'Social Media Dashboard',
      description:
        'A comprehensive analytics dashboard for managing multiple social media accounts with insights and scheduling.',
      tech: ['Vue.js', 'Python', 'Django', 'Chart.js'],
      image: 'bg-gradient-to-br from-orange-500 to-red-600',
      link: '#',
      github: '#',
    },
    {
      title: 'Cryptocurrency Tracker',
      description:
        'Real-time cryptocurrency price tracking with portfolio management, alerts, and detailed market analysis.',
      tech: ['Next.js', 'WebSocket', 'TypeScript', 'TailwindCSS'],
      image: 'bg-gradient-to-br from-yellow-500 to-amber-600',
      link: '#',
      github: '#',
    },
    {
      title: 'Fitness App',
      description:
        'A comprehensive fitness tracking application with workout plans, nutrition tracking, and progress visualization.',
      tech: ['React Native', 'Firebase', 'GraphQL', 'Expo'],
      image: 'bg-gradient-to-br from-indigo-500 to-purple-600',
      link: '#',
      github: '#',
    },
  ];

  return (
    <section
      id="projects"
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
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            A collection of projects showcasing my skills and creativity
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                perspective: '1000px',
              }}
            >
              <motion.div
                animate={{
                  rotateY: hoveredIndex === index ? 5 : 0,
                  rotateX: hoveredIndex === index ? -5 : 0,
                  scale: hoveredIndex === index ? 1.05 : 1,
                }}
                transition={{ duration: 0.3 }}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <Glassmorphism intensity="strong" hover>
                  {/* Project Image */}
                  <div
                    className={`${project.image} h-48 rounded-xl mb-4 flex items-center justify-center text-white text-2xl font-bold`}
                  >
                    {project.title.charAt(0)}
                  </div>

                  {/* Project Info */}
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 glass rounded text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm glass px-4 py-2 rounded-lg hover:bg-white/20 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm glass px-4 py-2 rounded-lg hover:bg-white/20 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </motion.a>
                  </div>
                </Glassmorphism>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

