import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import InteractiveCardsSection from './components/InteractiveCardsSection';
import DataVisualizationSection from './components/DataVisualizationSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <main>
      <Header />
    	<HeroSection />
    	<FeaturesSection />
    	<InteractiveCardsSection />
    	<DataVisualizationSection />
      <CTASection />
    	<Footer />
  	</main>
  );
}

export default App;