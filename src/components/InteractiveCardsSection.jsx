import React from 'react';
import InfoCard from './InfoCard';

const cardData = [
    {
        title: 'Unified Platform',
        description: 'A fully integrated suite of payments products, ready to be deployed.'
    },
    {
        title: 'Designed for Developers',
        description: 'Robust, clean, and well-documented APIs that let you build your way.'
    },
    {
        title: 'Global Reach',
        description: 'Accept payments from anywhere in the world with a single integration.'
    }
];

const InteractiveCardsSection = () => {
    return (
        <section
            id="workflow"
            className="py-24 px-8 bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-16">
                    A platform for any workflow
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cardData.map((card, index) => (
                        <InfoCard key={index} title={card.title} description={card.description} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InteractiveCardsSection;