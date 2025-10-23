import React from 'react';
import AnimatedChart from './AnimatedChart';
import { motion } from 'framer-motion';

const DataVisualizationSection = () => {
  return (
    <section 
      id="analytics"
      className="py-24 px-8 bg-gray-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Visualize Your Progress
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-16">
          Track your team's performance with our intuitive and powerful analytics.
        </p>
        
        <motion.div
          className="w-full h-96 bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg transition-colors duration-300"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <AnimatedChart />
        </motion.div>
      </div>
    </section>
  );
};

export default DataVisualizationSection;