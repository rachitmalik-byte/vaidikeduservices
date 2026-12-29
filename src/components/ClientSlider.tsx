import { motion } from 'motion/react';

const partners = [
  { name: 'Chegg', sector: 'EdTech Platform' },
  { name: 'Brainly', sector: 'Global Learning' },
  { name: 'Pearson', sector: 'Global Publisher' },
  { name: 'Scholastic', sector: 'K–12 Publishing' },
  { name: 'McGraw Hill', sector: 'Academic Content' },
  { name: 'Wiley', sector: 'Higher Education' },
  { name: "Byju's", sector: 'K–12 EdTech' },
  { name: 'Toppr', sector: 'Test Prep' },
  { name: 'S. Chand', sector: 'Publishing House' },
  { name: 'Vedantu', sector: 'Live Tutoring' },
];

export function ClientSlider() {
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-12 md:py-16 px-6 overflow-hidden bg-secondary border-y border-subtle relative">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFE600]" />
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Trusted by Global Publishers, EdTech Platforms & Institutions
          </p>
        </div>
        <p className="text-xs text-secondary font-medium">
          500+ B2B partnerships delivered across 25+ countries since 2018
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none" />

        <div className="flex">
          <motion.div
            className="flex gap-5 md:gap-7 items-center"
            animate={{ x: ['0%', '-33.333%'] }}
            transition={{ ease: 'linear', duration: 32, repeat: Infinity }}
          >
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 px-6 py-3.5 rounded-2xl bg-primary border border-subtle hover:border-[#FFE600]/60 transition-all flex items-center gap-3.5 group cursor-default"
              >
                <div className="w-2 h-2 rounded-full bg-[var(--accent)] group-hover:bg-[#FFE600] transition-colors" />
                <div>
                  <div className="font-serif font-bold text-lg md:text-xl tracking-tight text-primary leading-none">
                    {partner.name}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-secondary mt-1">
                    {partner.sector}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
