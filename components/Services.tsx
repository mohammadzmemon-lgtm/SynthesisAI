
import React from 'react';
import { SERVICES } from '../constants';

interface ServicesProps {
  isEditMode: boolean;
}

const Services: React.FC<ServicesProps> = ({ isEditMode }) => {
  const scrollToBooking = () => {
    document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className="text-5xl md:text-7xl font-extrabold mb-6 italic uppercase tracking-tighter text-white"
        >
          MAXIMIZE EFFICIENCY
        </h2>
        <p 
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className="text-gray-500 max-w-lg mx-auto text-sm uppercase tracking-widest font-medium"
        >
          Every call Every lead Every time
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        {SERVICES.map((service, idx) => (
          <div key={idx} className="card-bg p-10 rounded-[2.5rem] hover:border-cyan-500/30 transition-all duration-500 group relative flex flex-col items-start">
            <div className="w-12 h-12 mb-10 flex items-center justify-center bg-white/5 rounded-xl text-xl group-hover:bg-cyan-500/10 transition-colors duration-500">
              <span className="group-hover:text-cyan-400 transition-colors">{service.icon}</span>
            </div>
            <h3 
              contentEditable={isEditMode}
              suppressContentEditableWarning
              className="text-2xl font-bold mb-6 tracking-tight text-white italic uppercase"
            >
              {service.title}
            </h3>
            <p 
              contentEditable={isEditMode}
              suppressContentEditableWarning
              className="text-gray-500 leading-relaxed text-[13px] font-medium"
            >
              {service.description}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button 
          onClick={scrollToBooking}
          className="px-12 py-5 rounded-full border border-cyan-500/30 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-cyan-500 hover:text-white transition-all text-cyan-400 shadow-xl shadow-cyan-500/5"
        >
          BOOK FREE DEMO
        </button>
      </div>
    </section>
  );
};

export default Services;
