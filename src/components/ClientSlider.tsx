import { motion } from "motion/react";

const partners = [
  "Chegg",
  "Brainly",
  "Pearson",
  "Scholastic",
  "McGraw Hill",
  "Wiley",
  "Byju's",
  "Toppr",
  "S. Chand",
  "Vedantu",
];

export function ClientSlider() {
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="py-16 md:py-20 px-6 overflow-hidden bg-glass border-b border-subtle relative">
      <div className="max-w-[1600px] mx-auto text-center relative z-10 mb-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
          Institutional Trust & Partnerships
        </p>
        <h2 className="text-xl md:text-3xl font-sans font-medium tracking-tight text-primary">
          Trusted by Premier <span className="text-secondary italic">EdTech Platforms, Publishers & Districts</span>
        </h2>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="absolute top-0 left-0 w-24 md:w-48 h-full bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-24 md:w-48 h-full bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div className="flex">
          <motion.div
            className="flex gap-12 md:gap-24 items-center pl-12 md:pl-24"
            animate={{
              x: ["0%", "-33.333%"],
            }}
            transition={{
              ease: "linear",
              duration: 30,
              repeat: Infinity,
            }}
          >
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner}-${index}`}
                className="flex-shrink-0 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-default"
              >
                <span className="font-serif font-bold text-lg md:text-2xl tracking-tight text-[var(--text-primary)]">
                  {partner}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
