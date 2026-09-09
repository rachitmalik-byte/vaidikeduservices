import { motion } from 'motion/react';
import { useState } from 'react';

const nodes = [
  { 
    top: '32%', 
    left: '22%', 
    location: 'United States', 
    details: '150+ School Districts & AP/SAT Prep Delivery',
    isHQ: false 
  },
  { 
    top: '25%', 
    left: '49%', 
    location: 'United Kingdom', 
    details: 'GCSE, A-Level & University Courseware Hub',
    isHQ: false 
  },
  { 
    top: '40%', 
    left: '60%', 
    location: 'UAE & Middle East', 
    details: 'Bilingual STEM Curriculum & Tutoring Desks',
    isHQ: false 
  },
  { 
    top: '42%', 
    left: '68%', 
    location: 'Noida Global HQ (India)', 
    details: '400+ Vetted Master & PhD SMEs • 24/7 Operations Center',
    isHQ: true 
  },
  { 
    top: '72%', 
    left: '85%', 
    location: 'Australia & APAC', 
    details: 'Higher Ed & Vocational E-Learning Remediations',
    isHQ: false 
  },
  { 
    top: '30%', 
    left: '54%', 
    location: 'European Union', 
    details: 'EN 301 549 & Multilingual Accessibility Lab',
    isHQ: false 
  },
];

export default function WorldMapLite() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(3); // Default open Noida HQ

  return (
    <div className="absolute inset-0 w-full h-full">
      <img
        src="/world-map.svg"
        alt="Vaidik Global Delivery Footprint"
        loading="lazy"
        width="1200"
        height="600"
        className="w-full h-full object-cover select-none pointer-events-none opacity-20 dark:opacity-35 dark:invert-0 invert"
      />

      {nodes.map((node, index) => {
        const isHq = node.isHQ;
        return (
          <motion.div
            key={index}
            className="absolute"
            style={{ top: node.top, left: node.left }}
            initial={{ scale: 0.8, opacity: 0.6 }}
            animate={{ 
              scale: isHq ? [1, 1.4, 1] : [1, 1.25, 1], 
              opacity: [0.6, 1, 0.6] 
            }}
            transition={{ duration: isHq ? 2.2 : 3.2, repeat: Infinity, delay: index * 0.3 }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="relative group cursor-pointer -translate-x-1/2 -translate-y-1/2">
              
              {/* Main Glowing Pin */}
              <div 
                className={`rounded-full transition-all ${
                  isHq 
                    ? 'w-5 h-5 bg-[#FFE600] shadow-[0_0_25px_#FFE600] ring-4 ring-[#FFE600]/30' 
                    : 'w-3.5 h-3.5 bg-[var(--accent)] shadow-[0_0_18px_var(--accent)]'
                }`} 
              />
              
              {/* Radar Ping Animation */}
              <div 
                className={`absolute inset-0 rounded-full animate-ping opacity-60 ${
                  isHq ? 'bg-[#FFE600]' : 'bg-[var(--accent)]'
                }`} 
              />

              {/* Noida HQ Persistent Label */}
              {isHq && (
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#FFE600] text-[#072626] font-black text-[9px] tracking-wider uppercase shadow-md flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#072626] animate-pulse" />
                  <span>Global HQ • Noida</span>
                </div>
              )}

              {/* Floating Tooltip Window */}
              {hoveredIndex === index && !isHq && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 p-3.5 bg-neutral-950/95 dark:bg-black/95 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl pointer-events-none text-left z-30 transition-all duration-200">
                  <p className="text-xs font-bold text-white mb-0.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    <span>{node.location}</span>
                  </p>
                  <p className="text-[10px] text-neutral-300 leading-normal font-medium mt-1">
                    {node.details}
                  </p>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-neutral-950/95 dark:border-t-black/95" />
                </div>
              )}

            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
