import React from 'react';
import { motion } from 'framer-motion';

const FeatureItem = ({ title, description, image, isReversed }) => {
    const flexDirection = isReversed ? 'md:flex-row-reverse' : 'md:flex-row';

    return (
        <motion.div
            className={`flex flex-col ${flexDirection} items-center gap-12`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="md:w-1/2">
                <h3 className="text-2xl font-semibold mb-4">{title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {description}
                </p>
            </div>
            <div className="md:w-1/2">
                <img
                    src={image}
                    alt={title}
                    className="rounded-lg shadow-xl w-full h-80 object-cover"
                />
            </div>
        </motion.div>
    );
};

export default FeatureItem;