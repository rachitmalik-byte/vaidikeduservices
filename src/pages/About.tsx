import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { DepthElement } from '../components/DepthElement';
import { Network, Award, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, Building2, Users, Globe2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import WorldMapLite from '../components/WorldMapLite';

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 sm:px-10 relative overflow-hidden min-h-[80vh] flex items-center bg-primary">
        <div className="absolute top-0 right-1/4 w-[40rem] h-[40rem] bg-[#FFE600] opacity-[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto w-full relative z-10">
          <AnimatedSection className="max-w-5xl">
            
            {/* High-Contrast Canary Yellow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-xs font-black tracking-wider uppercase mb-8 shadow-sm">
               <Sparkles className="w-3.5 h-3.5 fill-current" />
               <span>Established 2018 • Noida Global Delivery HQ</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight leading-[1.08] mb-8 text-primary">
              The Institutional Backbone for <br/>
              <span className="font-serif italic font-normal text-[#FFE600]">Rigorous Academic Infrastructure.</span>
            </h1>
            
            <div className="max-w-3xl">
              <p className="text-lg sm:text-xl text-secondary leading-relaxed mb-10 font-normal">
                Vaidik Eduservices was built to solve a critical flaw in global education: unvetted gig work and manual template chaos fail under enterprise scale. We provide publishers, school districts, and EdTech platforms with accredited, scalable subject-matter expertise under verified double-blind quality guarantees.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link 
                to="/contact"
                className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-8 py-4 rounded-full text-xs font-black tracking-wider uppercase transition-all shadow-md flex items-center gap-2 group"
              >
                <span>Initiate Partnership Scoping</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                to="/services"
                className="bg-secondary text-primary border border-subtle hover:border-[#FFE600] px-8 py-4 rounded-full text-xs font-bold tracking-wider uppercase transition-all"
              >
                Explore 8 Practices
              </Link>
            </div>

          </AnimatedSection>
        </div>
      </section>

      {/* Metrics / Impact Ribbon with Canary Yellow Highlights */}
      <section className="py-20 px-6 sm:px-10 bg-secondary border-y border-subtle overflow-hidden relative">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { metric: "500+", label: "Institutional Clients", sub: "Global Publishers & EdTech" },
            { metric: "400+", label: "Permanent In-House SMEs", sub: "Master’s & Ph.D. Level" },
            { metric: "99.8%", label: "Accuracy Target", sub: "Double-Blind Verified" },
            { metric: "24/7", label: "Multi-Timezone Operations", sub: "Noida Operations Center" },
          ].map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1} className="flex flex-col items-center justify-center text-center p-6 rounded-3xl bg-primary border border-subtle hover:border-[#FFE600]/50 transition-all shadow-sm">
               <div className="text-4xl md:text-5xl font-serif font-black text-[#FFE600] mb-2 drop-shadow-sm">
                 {stat.metric}
               </div>
               <div className="text-xs uppercase tracking-[0.2em] font-black text-primary">{stat.label}</div>
               <div className="text-[10px] text-secondary mt-1">{stat.sub}</div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Institutional Philosophy & Photographic Storytelling */}
      <section className="py-28 px-6 sm:px-10 relative bg-primary">
        <div className="max-w-[1440px] mx-auto">
          
          <AnimatedSection className="mb-20 text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3 shadow-sm">
              Our Core Architecture
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary leading-tight">
              A Paradigm Shift in <br className="hidden md:block" />
              <span className="font-serif italic font-normal text-[#FFE600]">Educational Delivery.</span>
            </h2>
          </AnimatedSection>
          
          <div className="space-y-12">
            
            {/* Story Card 1: Noida Delivery Center */}
            <AnimatedSection delay={0.1}>
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 bg-secondary rounded-[36px] overflow-hidden border border-subtle group hover:border-[#FFE600]/40 transition-colors shadow-lg">
                <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative">
                  <div className="w-14 h-14 rounded-2xl bg-primary shadow-sm border border-subtle flex items-center justify-center text-[#FFE600] mb-6">
                    <Building2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold mb-4 text-primary">
                    Centralized Operations in Noida, India
                  </h3>
                  <p className="text-sm sm:text-base text-secondary leading-relaxed font-normal mb-6">
                    Rather than coordinating fragmented contractors across disparate channels, we operate our centralized delivery headquarters in Greater Noida, Uttar Pradesh. Here, full-time domain educators, cognitive scientists, and curriculum designers collaborate under clean-room protocols and ISO 9001:2015 frameworks.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-bold text-primary">
                    <CheckCircle2 className="w-4 h-4 text-[#FFE600]" />
                    <span>House No. C-183, Alpha-1, Greater Noida, UP 201306</span>
                  </div>
                </div>
                <div className="flex-1 relative min-h-[380px] overflow-hidden">
                  <img 
                    src="/images/vaidik-collaborative-campus.jpg" 
                    alt="Vaidik Eduservices Noida Global Atrium" 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-xl bg-[#FFE600] text-[#072626] font-black text-xs uppercase tracking-wider shadow-md">
                    Global HQ Atrium
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Story Card 2: Double-Blind Academic Review */}
            <AnimatedSection delay={0.2}>
              <div className="flex flex-col lg:flex-row-reverse gap-8 lg:gap-0 bg-secondary rounded-[36px] overflow-hidden border border-subtle group hover:border-[#FFE600]/40 transition-colors shadow-lg">
                <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative">
                  <div className="w-14 h-14 rounded-2xl bg-primary shadow-sm border border-subtle flex items-center justify-center text-[#FFE600] mb-6">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold mb-4 text-primary">
                    Double-Blind Peer Review & WCAG 2.2 AAA
                  </h3>
                  <p className="text-sm sm:text-base text-secondary leading-relaxed font-normal mb-6">
                    Academic integrity requires verifiable oversight. Author identities are blinded from inspecting reviewers. A secondary senior faculty member audits every mathematical calculation, distractor justification, and reading level before any asset reaches the customer.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-bold text-primary">
                    <CheckCircle2 className="w-4 h-4 text-[#FFE600]" />
                    <span>Double-blind review protocol verifying 99.8% precision</span>
                  </div>
                </div>
                <div className="flex-1 relative min-h-[380px] overflow-hidden">
                  <img 
                    src="/images/vaidik-curriculum-studio.jpg" 
                    alt="Curriculum Development Studio" 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-xl bg-[#FFE600] text-[#072626] font-black text-xs uppercase tracking-wider shadow-md">
                    Pedagogical Blueprinting
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Story Card 3: AI Cognitive Evaluation Lab */}
            <AnimatedSection delay={0.3}>
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 bg-secondary rounded-[36px] overflow-hidden border border-subtle group hover:border-[#FFE600]/40 transition-colors shadow-lg">
                <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative">
                  <div className="w-14 h-14 rounded-2xl bg-primary shadow-sm border border-subtle flex items-center justify-center text-[#FFE600] mb-6">
                    <Network className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold mb-4 text-primary">
                    AI Training Data & Cognitive Alignment Lab
                  </h3>
                  <p className="text-sm sm:text-base text-secondary leading-relaxed font-normal mb-6">
                    As foundation models reshape education, Vaidik provides the essential human-in-the-loop intelligence. Our Master’s and Ph.D. annotators benchmark reasoning degradation, conduct adversarial probing, and score pairwise RLHF responses to ensure models teach accurately.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-bold text-primary">
                    <CheckCircle2 className="w-4 h-4 text-[#FFE600]" />
                    <span>Over 10,000,000 tokens labeled and benchmarked</span>
                  </div>
                </div>
                <div className="flex-1 relative min-h-[380px] overflow-hidden">
                  <img 
                    src="/images/vaidik-ai-data-lab.jpg" 
                    alt="AI Data Evaluation Cleanroom Lab" 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-xl bg-[#FFE600] text-[#072626] font-black text-xs uppercase tracking-wider shadow-md">
                    Cognitive AI Lab
                  </div>
                </div>
              </div>
            </AnimatedSection>

          </div>

        </div>
      </section>

      {/* Global Footprint with Yellow World Map */}
      <section className="py-28 px-6 sm:px-10 bg-secondary border-t border-subtle relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <AnimatedSection>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-4 shadow-sm">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>Global Operations Network</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-6">
                  Serving 25+ Countries from Noida Global HQ.
                </h2>
                <p className="text-secondary text-sm sm:text-base leading-relaxed mb-8">
                  Headquartered in Greater Noida, UP, India, with real-time academic delivery hubs supporting North America, the UK, UAE, and APAC.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFE600] text-[#072626] text-xs font-black uppercase tracking-wider hover:opacity-90 transition-all shadow-md"
                >
                  <span>Connect with Procurement</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 relative min-h-[440px] rounded-3xl bg-primary border border-subtle overflow-hidden shadow-xl">
              <WorldMapLite />
            </div>

          </div>
        </div>
      </section>

    </PageTransition>
  );
}
