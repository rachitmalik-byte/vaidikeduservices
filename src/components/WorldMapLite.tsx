import { motion } from 'motion/react';
import { useState } from 'react';

const nodes = [
  { top: '32%', left: '22%', location: 'United States', details: '150+ School Districts & AP/SAT Prep Delivery' },
  { top: '25%', left: '49%', location: 'United Kingdom', details: 'GCSE, A-Level & University Courseware' },
  { top: '40%', left: '60%', location: 'UAE & Middle East', details: 'Bilingual STEM Curriculum & Tutoring Hub' },
  { top: '42%', left: '68%', location: 'Noida Global HQ (India)', details: '400+ Vetted Master & PhD SMEs • 24/7 Operations' },
  { top: '72%', left: '85%', location: 'Australia & APAC', details: 'Higher Ed & Vocational E-Learning Remediations' },
  { top: '30%', left: '54%', location: 'European Union', details: 'EN 301 549 & Multilingual Localization' },
];

export default function WorldMapLite() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="absolute inset-0 w-full h-full opacity-75">
      <img
        src="/world-map.svg"
        alt="Vaidik Global Delivery Footprint"
        loading="lazy"
        width="1200"
        height="600"
        className="w-full h-full object-cover select-none pointer-events-none opacity-25 dark:opacity-40 dark:invert-0 invert"
      />

      {nodes.map((node, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{ top: node.top, left: node.left }}
          initial={{ scale: 0.8, opacity: 0.5 }}
          animate={{ scale: [1, 1.35, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: index * 0.4 }}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className="relative group cursor-pointer">
            <div className="w-3.5 h-3.5 rounded-full bg-[var(--accent)] shadow-[0_0_18px_var(--accent)]" />
            <div className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-45" />

            {/* Floating Tooltip Window */}
            {hoveredIndex === index && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-52 p-3 bg-neutral-950/95 dark:bg-black/95 backdrop-blur-md border border-white/15 rounded-xl shadow-2xl pointer-events-none text-left z-30 transition-all duration-200">
                <p className="text-xs font-bold text-white mb-0.5">{node.location}</p>
                <p className="text-[10px] text-neutral-300 leading-normal font-medium">{node.details}</p>
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-neutral-950/95 dark:border-t-black/95" />
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
