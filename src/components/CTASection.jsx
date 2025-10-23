import React from 'react';
import { motion } from 'framer-motion';

const CTASection = () => {
  return (
    <section 
      id="cta"
      className="py-24 px-8 bg-gray-100 dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          Build better, faster, together.
        </motion.h2>
        
        <motion.p
          className="text-lg text-gray-700 dark:text-gray-300 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          Stop shipping code. Start shipping products. 
          Join high-performance teams using MyProduct today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
        >
          <a 
            href="#hero" 
            className="bg-black dark:bg-white text-white dark:text-black font-semibold py-3 px-8 rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-300 text-lg"
          >
            Get Started Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;