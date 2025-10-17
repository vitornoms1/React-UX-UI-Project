import React from 'react';
import { motion } from 'framer-motion';

const InfoCard = ({ title, description }) => {
    return (
        <motion.div
            className="bg-white dark:bg-gray-800 p-8 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm text-left transition-colors duration-300"
            whileHover={{
                scale: 1.05,
                boxShadow: "0px 15px 30px -10px rgba(0, 0, 0, 0.1)"
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
        >
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{title}</h3>
            <p className="text-gray-600 dark:text-gray-300">
                {description}
            </p>
        </motion.div>
    );
};

export default InfoCard;