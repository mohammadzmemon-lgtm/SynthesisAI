
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import SynthesisLiveDemo from './components/SynthesisLiveDemo';
import BackgroundParticles from './components/BackgroundParticles';

const App: React.FC = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const toggleDemo = () => setIsDemoOpen(!isDemoOpen);

  return (
    <div className={`min-h-screen bg-[#020202] selection:bg-indigo-500/30 relative`}>
      {/* Background Particles layer */}
      <BackgroundParticles />
      
      {/* UI Content layer */}
      <div className="relative z-10">
        <Navbar />
        
        <main>
          <Hero onWatchAction={toggleDemo} />
          <Services />
          <Stats />
          <Testimonials />
          <Booking />
        </main>

        <footer className="py-12 text-center text-gray-700 text-xs uppercase tracking-widest border-t border-white/5 bg-black/50 backdrop-blur-sm">
          &copy; {new Date().getFullYear()} SynthesisAI. Cognitive Intelligence.
        </footer>
      </div>

      {isDemoOpen && (
        <SynthesisLiveDemo onClose={toggleDemo} />
      )}
    </div>
  );
};

export default App;
