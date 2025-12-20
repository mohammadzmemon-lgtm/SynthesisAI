
import React from 'react';
import { STATS } from '../constants';

interface StatsProps {
  isEditMode: boolean;
}

const Stats: React.FC<StatsProps> = ({ isEditMode }) => {
  return (
    <section className="py-32 border-y border-white/5 bg-black/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {STATS.map((stat, idx) => (
          <div key={idx} className="group flex flex-col items-center">
            <h2 
              contentEditable={isEditMode}
              suppressContentEditableWarning
              className="text-5xl md:text-6xl font-extrabold mb-4 text-white tracking-tighter group-hover:text-cyan-400 transition-colors"
            >
              {stat.value}
            </h2>
            <p 
              contentEditable={isEditMode}
              suppressContentEditableWarning
              className="text-gray-500 text-[10px] uppercase tracking-[0.3em] font-bold"
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
