
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Metrics from './components/Metrics';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import ArchitectAssistant from './components/ArchitectAssistant';

const App: React.FC = () => {
  return (
    <div className="flex bg-[#0A0A0A] min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-0 md:ml-20">
        <Hero />
        <About />
        <Metrics />
        <Gallery />
        <Footer />
        <ArchitectAssistant />
      </main>
    </div>
  );
};

export default App;
