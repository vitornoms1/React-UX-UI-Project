import React from 'react';
import FeatureItem from './FeatureItem';
import featureImage1 from '../assets/feature1.jpg';
import featureImage2 from '../assets/feature2.jpg';
import featureImage3 from '../assets/feature3.jpg';

const featuresData = [
    {
        title: 'A new standard for modern software development',
        description: 'Banish the chaos of conventional project management tools. Linear helps you and your team build, ship, and scale with ease.',
        image: featureImage1
    },
    {
        title: 'Designed for builders, by builders',
        description: 'From keyboard shortcuts to a command line interface, every part of Linear is engineered for speed and efficiency.',
        image: featureImage2
    },
    {
        title: 'Focus on the work that matters',
        description: 'Automate your workflows, set priorities, and get back to building high-quality software.',
        image: featureImage3
    },
];

const FeaturesSection = () => {
    return (
        <section
            id="features"
            className="py-24 px-8 bg-gray-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                    Finally, a workflow that works.
                </h2>
                <div className="space-y-20">
                    {featuresData.map((feature, index) => (
                        <FeatureItem
                            key={index}
                            title={feature.title}
                            description={feature.description}
                            image={feature.image}
                            isReversed={index % 2 !== 0}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;