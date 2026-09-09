import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { DepthElement } from '../components/DepthElement';
import { Network, Award, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import WorldMapLite from '../components/WorldMapLite';

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 relative overflow-hidden min-h-[75vh] flex items-center bg-primary">
        <DepthElement offset={20} className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-5 mix-blend-luminosity dark:mix-blend-lighten grayscale filter" />
        </DepthElement>
        <div className="absolute top-0 right-1/4 w-[40rem] h-[40rem] bg-[var(--accent)] opacity-[0.04] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <AnimatedSection className="max-w-5xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-bold tracking-[0.2em] uppercase mb-8 shadow-sm">
               <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
               Established 2018 • Noida Global Delivery HQ
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight leading-[1.1] mb-8 text-primary">
              Institutional educational infrastructure driven by <br/>
              <span className="font-serif italic font-normal text-[var(--accent)]">rigorous academic expertise.</span>
            </h1>
            <div className="max-w-3xl">
              <p className="text-lg sm:text-xl text-secondary leading-relaxed mb-10 font-normal">
                Vaidik Eduservices was founded with a singular purpose: to provide global education companies, publishers, universities, and EdTech platforms with accredited, scalable subject-matter expertise under guaranteed SLAs.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Metrics / Impact Ribbon */}
      <section className="py-20 px-6 bg-secondary border-y border-subtle overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
          {[
            { metric: "500+", label: "Clients Globally" },
            { metric: "400+", label: "In-House Subject SMEs" },
            { metric: "99.8%", label: "Accuracy Target" },
            { metric: "24/7", label: "Multi-Timezone Operations" },
          ].map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="flex flex-col items-center justify-center text-center p-6 rounded-3xl border border-transparent hover:border-subtle hover:bg-primary transition-all duration-300">
               <div className="text-4xl md:text-5xl font-serif font-bold text-[var(--accent)] mb-2 drop-shadow-sm">
                 {stat.metric}
               </div>
               <div className="text-xs uppercase tracking-[0.2em] font-bold text-secondary">{stat.label}</div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Institutional Philosophy Stack */}
      <section className="py-28 px-6 relative bg-primary">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="mb-20 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary leading-tight">
              A Paradigm Shift in <br className="hidden md:block" />
              <span className="font-serif italic font-normal text-[var(--accent)]">Educational Outsourcing.</span>
            </h2>
          </AnimatedSection>
          
          <div className="space-y-8">
            <AnimatedSection delay={0.1}>
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 bg-secondary rounded-[36px] p-8 md:p-12 lg:p-0 overflow-hidden border border-subtle group hover:border-[var(--accent)]/30 transition-colors">
                <div className="flex-1 lg:p-16 flex flex-col justify-center relative">
                  <div className="w-14 h-14 rounded-2xl bg-primary shadow-sm border border-subtle flex items-center justify-center text-[var(--accent)] mb-6">
                    <Network className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold mb-4 text-primary">Beyond Unvetted Gig Work</h3>
                  <p className="text-base text-secondary leading-relaxed font-normal">
                    We believe institutional learning materials require deep academic fidelity, not hasty crowd-work. We operate our own centralized delivery facility in Noida, India, where full-time Master&apos;s and Ph.D. domain specialists collaborate under double-blind peer review pipelines akin to academic publishing.
                  </p>
                </div>
                <div className="flex-1 lg:min-h-[420px] relative rounded-3xl lg:rounded-none overflow-hidden bg-[#0A2424]">
                  <img 
                    src="/images/vaidik-noida-campus.jpg" 
                    alt="Vaidik Noida Campus" 
                    className="absolute inset-0 w-full h-full object-cover filter brightness-95 group-hover:brightness-105 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-r lg:from-secondary to-transparent lg:w-32 opacity-0 lg:opacity-100" />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="flex flex-col lg:flex-row-reverse gap-8 lg:gap-0 bg-secondary rounded-[36px] p-8 md:p-12 lg:p-0 overflow-hidden border border-subtle group hover:border-[var(--accent)]/30 transition-colors">
                <div className="flex-1 lg:p-16 flex flex-col justify-center relative">
                  <div className="w-14 h-14 rounded-2xl bg-primary shadow-sm border border-subtle flex items-center justify-center text-[var(--accent)] mb-6">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold mb-4 text-primary">ISO 9001:2015 & WCAG 2.2 AAA</h3>
                  <p className="text-base text-secondary leading-relaxed font-normal">
                    Quality is not an afterthought. Every lesson module, assessment item bank, and e-learning simulation is authored to rigorous international standards. We perform tactile screen-reader tests with JAWS and NVDA, MathML alt-text validation, and generate formal VPAT documentation for enterprise procurement.
                  </p>
                </div>
                <div className="flex-1 lg:min-h-[420px] relative rounded-3xl lg:rounded-none overflow-hidden bg-[#0A2424]">
                  <img 
                    src="/images/vaidik-ai-pedagogy-lab.jpg" 
                    alt="Cognitive Evaluation Lab" 
                    className="absolute inset-0 w-full h-full object-cover filter brightness-95 group-hover:brightness-105 transition-all duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-l lg:from-secondary to-transparent lg:w-32 opacity-0 lg:opacity-100" />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Global Footprint */}
      <section className="py-24 px-6 bg-secondary border-t border-subtle relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <AnimatedSection>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--accent)] block mb-3">
                  Global Infrastructure
                </span>
                <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-primary mb-6">
                  Operating 24/7 from Noida Across Global Timezones.
                </h2>
                <p className="text-secondary text-sm sm:text-base leading-relaxed mb-8">
                  From North American school districts needing high-dosage tutoring during daytime hours to UK publishers and Australian university consortia, our operational shifts run continuously with zero service disruption.
                </p>
                <Link
                  to="/contact"
                  className="bg-[var(--text-primary)] text-[var(--bg-primary)] px-8 py-3.5 rounded-full text-xs font-bold tracking-wide hover:opacity-90 transition-opacity inline-flex items-center gap-2"
                >
                  <span>Connect with Delivery Desks</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 relative min-h-[380px] rounded-3xl bg-primary border border-subtle overflow-hidden shadow-sm">
              <WorldMapLite />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
