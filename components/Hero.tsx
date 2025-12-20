import React from 'react';

interface HeroProps {
  onWatchAction: () => void;
  isEditMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ onWatchAction, isEditMode }) => {
  return (
    <section className="hero-gradient min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
      <div className="animate-fade-in relative z-10">
        <p 
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className={`uppercase tracking-[0.4em] text-[10px] mb-8 text-cyan-400 font-bold transition-all duration-300 ${
            isEditMode ? 'outline-dashed outline-1 outline-cyan-500/30 px-2 py-1 rounded' : ''
          }`}
        >
          THE FUTURE IS NOW
        </p>
        
        <div className="relative mb-16 flex flex-col items-center">
          <h1 
            contentEditable={isEditMode}
            suppressContentEditableWarning
            className={`text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.85] relative z-10 flex flex-col items-center ${
              isEditMode ? 'outline-dashed outline-2 outline-cyan-500/50 rounded-2xl p-4' : ''
            }`}
          >
            <span className="text-white">YOUR CLINIC,</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-400 to-blue-600 inline-block pb-2">
              BACKED BY AI&nbsp;
            </span>
          </h1>
        </div>
        
        <p 
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className={`text-gray-400 max-w-2xl text-xl mb-20 mx-auto leading-relaxed font-medium transition-all duration-300 ${
            isEditMode ? 'outline-dashed outline-1 outline-cyan-500/30 px-4 py-2 rounded-xl' : ''
          }`}
        >
          AI Systems That Capture, Qualify, and Convert Every Lead
        </p>
        
        <div className="w-16 h-px bg-white/10 mb-20 mx-auto"></div>

        <div className="flex flex-col items-center justify-center">
          <button 
            onClick={onWatchAction}
            className="accent-gradient group px-14 py-6 rounded-full font-bold text-white uppercase tracking-widest flex items-center gap-4 hover:scale-105 transition-all shadow-2xl shadow-cyan-500/30"
          >
            INITIALIZE S-AI <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>

        <div className="mt-36 opacity-30">
          <p className="uppercase tracking-[0.5em] text-[10px] text-gray-400 font-bold italic">SYNTHESIZED LOGIC // ABSOLUTE OUTPUT</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;