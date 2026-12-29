import { motion, useSpring, useScroll, useTransform } from 'motion/react';
import { useEffect } from 'react';

export function AnimatedBackground() {
  const mouseX = useSpring(0, { stiffness: 40, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 40, damping: 20 });

  const { scrollY } = useScroll();
  const parallaxYMain = useTransform(scrollY, [0, 1200], [0, -120]);
  const parallaxYGrid = useTransform(scrollY, [0, 1200], [0, -80]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[var(--bg-primary)] transition-colors duration-500">
      {/* Subtle architectural grid */}
      <motion.div
        className="absolute inset-x-0 w-full opacity-[0.04] dark:opacity-[0.03]"
        style={{
          height: '200vh',
          top: '-50vh',
          backgroundImage: `linear-gradient(to right, var(--text-primary) 1px, transparent 1px), linear-gradient(to bottom, var(--text-primary) 1px, transparent 1px)`,
          backgroundSize: '4.5rem 4.5rem',
          backgroundPosition: 'center',
          y: parallaxYGrid,
          willChange: 'transform',
        }}
      />

      {/* Interactive Teal Aura following pointer */}
      <motion.div
        className="absolute w-[75vw] h-[75vw] max-w-[760px] max-h-[760px] rounded-full blur-[120px] opacity-30 dark:opacity-20 transform-gpu"
        style={{
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 65%)',
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
      />

      {/* Ambient Vaidik Teal & Warm Yellow Gradients */}
      <motion.div
        className="absolute w-[55vw] h-[55vw] max-w-[560px] max-h-[560px] rounded-full blur-[120px] bg-[#2AA6A6]/15 dark:bg-[#2AA6A6]/10 transform-gpu"
        animate={{
          x: ['0%', '8%', '0%'],
          y: ['0%', '6%', '0%'],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{ right: '4%', top: '8%', willChange: 'transform' }}
      />

      <motion.div
        className="absolute w-[45vw] h-[45vw] max-w-[460px] max-h-[460px] rounded-full blur-[130px] bg-[#FFE600]/12 dark:bg-[#FFE600]/6 transform-gpu"
        animate={{
          x: ['0%', '-8%', '0%'],
          y: ['0%', '8%', '0%'],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{ left: '5%', bottom: '8%', y: parallaxYMain, willChange: 'transform' }}
      />

      {/* Soft edge fade */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[var(--bg-primary)] to-transparent opacity-80" />
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[var(--bg-primary)] to-transparent opacity-80" />
    </div>
  );
}
