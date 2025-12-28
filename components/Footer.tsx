'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Footer Component - Apple-style clean copyright bar
 */
const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.p
            className="text-sm text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            © {currentYear} Makwana Rohan. All rights reserved.
          </motion.p>
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a
              href="#home"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#home"
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors"
            >
              Terms of Service
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

