// src/components/HeroSection.jsx

import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section 
      id="hero" 
      className="h-screen flex flex-col justify-center items-center text-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-3xl mx-auto px-4">
        <motion.h1
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          The new standard for modern software development
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          Linear is a better way to build products. It’s the tool high-performance teams use to plan, collaborate, and ship software with speed and quality.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <button 
            className="bg-black dark:bg-white text-white dark:text-black font-semibold py-3 px-8 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-300"
          >
            Get started
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;