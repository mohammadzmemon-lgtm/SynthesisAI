
import React from 'react';
import { TESTIMONIALS } from '../constants';

interface TestimonialsProps {
  isEditMode: boolean;
}

const Testimonials: React.FC<TestimonialsProps> = ({ isEditMode }) => {
  return (
    <section className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto text-center">
        <p className="uppercase tracking-[0.5em] text-[10px] text-gray-500 mb-8 font-bold">TESTIMONIALS</p>
        <h2 
          contentEditable={isEditMode}
          suppressContentEditableWarning
          className="text-5xl md:text-7xl font-extrabold mb-32 italic uppercase text-white tracking-tighter"
        >
          WHAT OTHERS ARE SAYING
        </h2>
        
        <div className="grid md:grid-cols-3 gap-16">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="text-center relative group">
              <div className="relative inline-block mb-10">
                <img 
                  src={t.avatar} 
                  className="w-24 h-24 rounded-full mx-auto grayscale group-hover:grayscale-0 transition-all border-2 border-white/5 object-cover" 
                  alt={t.author} 
                />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-[10px] text-white shadow-lg shadow-purple-600/20">
                  ★
                </div>
              </div>
              <h4 
                contentEditable={isEditMode}
                suppressContentEditableWarning
                className="text-xl font-bold mb-6 italic text-white tracking-tight"
              >
                "{t.quote}"
              </h4>
              <p 
                contentEditable={isEditMode}
                suppressContentEditableWarning
                className="text-gray-500 text-[13px] mb-10 leading-relaxed italic font-medium"
              >
                "{t.content}"
              </p>
              <div className="mt-auto">
                <p 
                  contentEditable={isEditMode}
                  suppressContentEditableWarning
                  className="font-bold text-[11px] uppercase tracking-[0.3em] text-gray-400"
                >
                  {t.author}
                </p>
                <p 
                  contentEditable={isEditMode}
                  suppressContentEditableWarning
                  className="text-[9px] uppercase tracking-widest text-gray-600 mt-2 font-bold"
                >
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
