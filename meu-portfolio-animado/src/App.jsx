// src/App.jsx

import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import InteractiveCardsSection from './components/InteractiveCardsSection';
import DataVisualizationSection from './components/DataVisualizationSection';
import Footer from './components/Footer.jsx';
import './App.css'; 

function App() {
  return (
    <main>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <InteractiveCardsSection />
      <DataVisualizationSection />
      <Footer />
    </main>
  );
}

export default App;