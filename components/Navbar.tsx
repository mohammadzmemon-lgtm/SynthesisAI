
import React from 'react';

interface NavbarProps {
}

const Navbar: React.FC<NavbarProps> = () => {
  const scrollToBooking = () => {
    document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-5 flex items-center justify-between backdrop-blur-xl bg-black/40 border-b border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-md bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-lg shadow-lg shadow-cyan-500/10">S</div>
        <span className="font-bold text-xl tracking-tight uppercase italic text-white">SynthesisAI</span>
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={scrollToBooking}
          className="px-6 py-2 rounded-full border border-cyan-500/30 text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-500 hover:text-white transition-all text-cyan-400"
        >
          Book Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
