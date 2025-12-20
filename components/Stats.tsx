
import React, { useState, useEffect, useRef } from 'react';
import { STATS } from '../constants';

interface AnimatedNumberProps {
  value: string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(value.replace(/[\d,.]/g, '0'));
  const nodeRef = useRef<HTMLHeadingElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          // Add a small delay for better visual impact
          setTimeout(() => setHasAnimated(true), 100);
        }
      },
      { threshold: 0 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    // improved parsing for numbers with commas, decimals, etc.
    const numericPart = value.replace(/[^\d.]/g, '');
    const target = parseFloat(numericPart);
    
    if (isNaN(target)) {
      setDisplayValue(value);
      return;
    }

    // Identify if there's a prefix or suffix
    const match = value.match(/([^\d,.]*)?([\d,.]+)?([^\d,.]*)?/);
    const prefix = match?.[1] || '';
    const suffix = match?.[3] || '';
    
    const isCommaFormatted = value.includes(',');
    const decimalsMatch = numericPart.split('.')[1];
    const decimals = decimalsMatch ? decimalsMatch.length : 0;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (easeOutExpo)
      const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const current = easedProgress * target;
      
      let formatted = current.toFixed(decimals);
      if (isCommaFormatted) {
        const parts = formatted.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        formatted = parts.join('.');
      }
      
      setDisplayValue(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, hasAnimated]);

  return (
    <h2 
      ref={nodeRef}
      className="text-5xl md:text-6xl font-extrabold mb-4 text-white tracking-tighter group-hover:text-cyan-400 transition-colors"
    >
      {displayValue}
    </h2>
  );
};

interface StatsProps {
}

const Stats: React.FC<StatsProps> = () => {
  return (
    <section className="py-32 border-y border-white/5 bg-black/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {STATS.map((stat, idx) => (
          <div key={idx} className="group flex flex-col items-center">
            <AnimatedNumber value={stat.value} />
            <p 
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
