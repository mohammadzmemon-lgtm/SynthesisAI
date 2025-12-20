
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
  const [isEditMode, setIsEditMode] = useState(false);

  const toggleDemo = () => setIsDemoOpen(!isDemoOpen);
  const toggleEditMode = () => setIsEditMode(!isEditMode);

  return (
    <div className={`min-h-screen bg-[#020202] selection:bg-indigo-500/30 relative ${isEditMode ? 'cursor-edit' : ''}`}>
      {/* Background Particles layer */}
      <BackgroundParticles />
      
      {/* UI Content layer */}
      <div className="relative z-10">
        <Navbar onToggleEdit={toggleEditMode} isEditMode={isEditMode} />
        
        <main>
          <Hero onWatchAction={toggleDemo} isEditMode={isEditMode} />
          <Services isEditMode={isEditMode} />
          <Stats isEditMode={isEditMode} />
          <Testimonials isEditMode={isEditMode} />
          <Booking isEditMode={isEditMode} />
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
