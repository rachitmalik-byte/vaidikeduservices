import { PageTransition } from '../components/PageTransition';
import { AnimatedSection, AnimatedItem } from '../components/AnimatedSection';
import { DepthElement } from '../components/DepthElement';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { TiltCard } from '../components/TiltCard';
import { 
  ArrowRight, 
  Video, 
  BookMarked, 
  Layers, 
  GraduationCap, 
  FileCheck2, 
  BookCopy, 
  Eye, 
  Cpu, 
  ShieldCheck, 
  Award, 
  Clock, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  ChevronDown,
  Building2,
  Sparkles,
  School,
  Globe2,
  FileText
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ClientSlider } from '../components/ClientSlider';
import WorldMapLite from '../components/WorldMapLite';
import { useState } from 'react';

/* ===== CORE SERVICES DATA ===== */
const coreServices = [
  {
    id: 'tutoring',
    title: 'Online Tutoring Services',
    subtitle: 'High-Dosage Tutoring (HDT) & Live Academic Delivery',
    desc: 'Personalized 1-on-1 and small group academic tutoring across K-12, university subjects, and test preparation. Vetted tutors matched via psychometric diagnostics.',
    icon: Video,
    metric: '+48% Learning Gain',
    tag: 'Live Delivery',
  },
  {
    id: 'content',
    title: 'Educational Content Solutions',
    subtitle: 'Standards-Aligned Pedagogy & Question Banks',
    desc: 'Custom curriculum-aligned content engineering across US Common Core, NGSS, Texas TEKS, GCSE, and IB. Authored by certified domain educators with full rationales.',
    icon: BookMarked,
    metric: '99.8% Precision',
    tag: 'Curriculum Solutions',
  },
  {
    id: 'instructional',
    title: 'Instructional Design & E-Learning',
    subtitle: 'ADDIE, SAM & Modern Learner Experience (LX)',
    desc: 'Transforming complex syllabi into dynamic, interactive digital modules in Storyline 360 & Captivate. SCORM 1.2, SCORM 2004 & xAPI compliant.',
    icon: Layers,
    metric: 'SCORM/xAPI Certified',
    tag: 'Courseware',
  },
  {
    id: 'curriculum',
    title: 'Curriculum Development',
    subtitle: 'Scope-and-Sequence & Competency Pathways',
    desc: 'Comprehensive curriculum architecture from needs analysis to complete scope-and-sequence planning for school districts, colleges, and training enterprises.',
    icon: GraduationCap,
    metric: 'Full Standards Alignment',
    tag: 'Architecture',
  },
  {
    id: 'assessment',
    title: 'Assessment Development',
    subtitle: 'Psychometrics & Item Response Theory (IRT)',
    desc: 'Item writing, item banking, and psychometric difficulty validation for formative, summative, and diagnostic testing architectures with calibrated distractor analysis.',
    icon: FileCheck2,
    metric: 'IRT Validated',
    tag: 'Assessment',
  },
  {
    id: 'accessibility',
    title: 'Accessibility Remediation',
    subtitle: 'WCAG 2.1 & 2.2 AAA, ADA Section 508 & VPAT',
    desc: 'Ensuring all digital learning content is screen-reader navigable (JAWS/NVDA), accessible to assistive technologies, and fully compliant with international legal standards.',
    icon: Eye,
    metric: 'WCAG 2.2 AAA',
    tag: 'Compliance',
  },
  {
    id: 'ebook',
    title: 'E-Book Publishing Services',
    subtitle: 'EPUB3 Reflowable & Fixed, Typesetting & Prepress',
    desc: 'Digital composition, interactive media embedding, and conversion for publishers across Kindle, Apple Books, VitalSource, and Google Play.',
    icon: BookCopy,
    metric: 'EPUB3 / ONIX',
    tag: 'Publishing',
  },
  {
    id: 'ai',
    title: 'AI Training Data Solutions',
    subtitle: 'Human-in-the-Loop RLHF & Cognitive Evaluation',
    desc: 'High-precision educational dataset annotation, domain prompt engineering, and LLM reasoning evaluation powered by 400+ Master\'s and Ph.D. subject specialists.',
    icon: Cpu,
    metric: '10M+ Tokens Labeled',
    tag: 'AI Intelligence',
  },
];

/* ===== 4-STAGE PIPELINE ===== */
const pipelineStages = [
  {
    step: '01',
    phase: 'Scoping & Alignment',
    title: 'Diagnostic Needs Analysis',
    desc: 'Exhaustive pedagogical audit of target syllabus, student cohorts, LMS requirements, and regional standards before drafting specifications.',
  },
  {
    step: '02',
    phase: 'Prototyping & Architecture',
    title: 'Pedagogical Framework Design',
    desc: 'Authoring blueprint storyboards, Bloom\'s Taxonomy matrices, and pilot module prototypes for institutional stakeholder review.',
  },
  {
    step: '03',
    phase: 'Production & Rigor',
    title: 'Double-Blind SME Authoring & QA',
    desc: 'Authored exclusively by vetted domain specialists and reviewed through independent double-blind peer inspection, verifying 99.8% precision.',
  },
  {
    step: '04',
    phase: 'Integration & Scale',
    title: 'LMS Deployment & SLA Warranty',
    desc: 'Packaged into SCORM/xAPI bundles or direct API feeds, protected by bilateral clean-room NDAs and dedicated 24/7 project management.',
  },
];

/* ===== INDUSTRY VERTICALS ===== */
const verticals = [
  {
    title: 'K-12 School Districts',
    desc: 'High-dosage tutoring intervention programs, state-standards aligned question banks, and remedial STEM content.',
    icon: School,
    footprint: '150+ Districts Supported',
  },
  {
    title: 'Higher Education & Universities',
    desc: 'Online degree program design, asynchronous lecture transcription, MathML accessibility, and LMS course migration.',
    icon: GraduationCap,
    footprint: '45+ Universities',
  },
  {
    title: 'EdTech Scale-Ups & Platforms',
    desc: 'Rapid content scaling, white-label live tutoring staffing, automated assessment pipelines, and 24/7 homework help.',
    icon: Sparkles,
    footprint: '80+ Tech Partners',
  },
  {
    title: 'Publishing Houses',
    desc: 'Authoring solutions manuals, test banks, interactive EPUB3 eBooks, and instructor digital resource suites.',
    icon: BookCopy,
    footprint: '2M+ Pages Authored',
  },
  {
    title: 'Corporate Enterprises & L&D',
    desc: 'Employee upskilling modules, regulatory compliance training, branching scenario e-learning, and talent assessment.',
    icon: Building2,
    footprint: '90+ Enterprise Programs',
  },
  {
    title: 'AI & Foundation Model Labs',
    desc: 'Subject matter expert labeling, RLHF ranking, textbook OCR cleanup, and educational benchmark evaluation datasets.',
    icon: Cpu,
    footprint: '10M+ Tokens Verified',
  },
];

/* ===== COMPARISON MATRIX ===== */
const comparisonRows = [
  {
    factor: 'Subject Matter Specialization',
    vaidik: '400+ Vetted Master & PhD SMEs on dedicated assignment',
    inHouse: 'Severely limited by local recruiting geography',
    freelance: 'Unverified profiles & unpredictable quality',
  },
  {
    factor: 'Quality Assurance Protocol',
    vaidik: 'Double-blind peer review + WCAG 2.2 AAA audit',
    inHouse: 'Requires expensive internal review layers',
    freelance: 'Zero systematic peer review',
  },
  {
    factor: 'Speed to Scale & Turnaround',
    vaidik: 'Immediate deployment of 5 to 50+ specialists within 72h',
    inHouse: '3 to 6 month recruitment & onboarding cycle',
    freelance: 'High freelancer drop-out rates',
  },
  {
    factor: 'Compliance & IP Security',
    vaidik: 'Bilateral clean-room NDAs, ISO 9001:2015, full IP transfer',
    inHouse: 'Full control but high compliance overhead',
    freelance: 'High risk of IP leakage & unauthorized reuse',
  },
  {
    factor: 'Total Cost of Engagement',
    vaidik: 'Predictable per-unit or retainer model with up to 55% savings',
    inHouse: 'Heavy fixed salaries, benefits, and tool licenses',
    freelance: 'Hidden project management and rework overhead',
  },
];

/* ===== FAQS ===== */
const faqs = [
  {
    q: 'How does Vaidik ensure academic accuracy across specialized subjects?',
    a: 'Every educational asset passes through our three-tier QA matrix. First, an SME with at least a Master’s degree in that specific domain authors the content. Second, a senior peer reviewer validates the step-by-step logic and adherence to Bloom’s Taxonomy. Finally, our quality engineers verify formatting, standard compliance (TEKS, Common Core, GCSE), and technical standards.',
  },
  {
    q: 'Can your team integrate directly into our existing LMS or workflow?',
    a: 'Yes. We routinely deliver directly into Canvas, Blackboard, Moodle, Brightspace, and proprietary custom platforms. All e-learning modules are packaged in SCORM 1.2, SCORM 2004 4th Edition, xAPI (Tin Can), or cmi5 formats to ensure plug-and-play interoperability.',
  },
  {
    q: 'How does the High-Dosage Tutoring (HDT) model work for school districts?',
    a: 'High-Dosage Tutoring consists of frequent, structured 1-on-1 or 1-to-3 tutor-student sessions held at least three times weekly during the regular academic calendar. We supply vetted subject tutors, diagnostic baseline assessments, session tracking dashboards, and bi-weekly progress reports delivered to school administrators.',
  },
  {
    q: 'What is your turnaround time for large-scale content projects?',
    a: 'Because we maintain an in-house core of 400+ subject specialists in our Noida delivery center operating across global timezones, we scale rapidly. Standard question banks (1,000+ items) are typically delivered within 10 to 14 business days with rolling batch deliveries.',
  },
  {
    q: 'What accessibility standards do your remediation services meet?',
    a: 'We remediate content to full WCAG 2.1 and WCAG 2.2 AA and AAA compliance, as well as ADA Section 508. This includes screen-reader optimization for JAWS and NVDA, MathML authoring for scientific notation, closed captioning with 99%+ accuracy, and comprehensive VPAT documentation.',
  },
  {
    q: 'How do you protect our intellectual property and proprietary curriculum?',
    a: 'All engagements are protected by comprehensive bilateral NDAs. Our delivery center operates under ISO 9001:2015 quality frameworks with role-based access control, encrypted data transmission, and strict clean-room protocols for sensitive exam and proprietary training materials.',
  },
];

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <PageTransition>
      {/* ─────────────────────────────────────────────────────────
          1. HERO SECTION: STEMAITRAIN-STYLED FULL VIEWPORT
      ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex flex-col justify-center px-6 overflow-hidden pt-36 pb-20">
        
        {/* Abstract Background Visual */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
        >
          <img 
            src="/images/vaidik-hero-abstract.jpg" 
            alt="Intelligent Education Infrastructure" 
            className="w-full h-full object-cover object-center filter saturate-150 brightness-90 dark:brightness-75"
          />
        </motion.div>

        {/* Ambient Teal Aura */}
        <div className="hero-aura" />

        {/* Backdrop Tint */}
        <div className="absolute inset-0 bg-[var(--bg-primary)]/75 dark:bg-[var(--bg-primary)]/85 z-0 pointer-events-none" />

        <div className="max-w-[1500px] w-full mx-auto relative z-10 flex flex-col justify-center min-h-[60vh]">
          <AnimatedSection className="w-full flex flex-col items-center justify-center text-center">
            
            {/* Top Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-subtle bg-secondary/80 backdrop-blur-md text-xs font-bold tracking-[0.2em] uppercase text-[var(--accent)] mb-8 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>B2B Education Outsourcing • Founded 2018</span>
            </motion.div>

            {/* Proof Stats Centered */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-8 text-sm sm:text-base font-medium">
              <p className="text-primary">
                <span className="text-[var(--accent)] font-bold text-lg"><AnimatedCounter value={500} />+</span> Institutional Clients
              </p>
              <div className="w-1.5 h-1.5 rounded-full bg-secondary opacity-60 hidden sm:block" />
              <p className="text-secondary">
                <span className="text-primary font-bold text-lg"><AnimatedCounter value={400} />+</span> Subject Specialists
              </p>
              <div className="w-1.5 h-1.5 rounded-full bg-secondary opacity-60 hidden sm:block" />
              <p className="text-secondary">
                <span className="text-primary font-bold text-lg"><AnimatedCounter value={100} />K+</span> Assets Delivered
              </p>
            </div>

            {/* Bold Headline (Strictly NO personal names) */}
            <div className="relative z-10 w-full mb-8 flex flex-col items-center max-w-5xl">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-extrabold tracking-tight text-primary leading-[1.08] mb-6">
                The Operational Engine for <br />
                <span className="text-[var(--accent)] italic font-serif">Global Curriculum</span> & High-Dosage Tutoring.
              </h1>
              <p className="text-base sm:text-xl text-secondary max-w-3xl leading-relaxed font-normal">
                Vaidik delivers accredited educational infrastructure to EdTech platforms, publishing houses, school districts, and AI laboratories worldwide. ISO 9001:2015 certified delivery, double-blind peer review, and 99.4% SLA adherence.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 z-20">
              <Link 
                to="/contact"
                className="bg-[var(--text-primary)] text-[var(--bg-primary)] px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:opacity-90 transition-all shadow-md flex items-center gap-2 group"
              >
                <span>Request Institutional Proposal</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                to="/services"
                className="bg-secondary/90 backdrop-blur-md text-primary border border-subtle px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:bg-secondary transition-all shadow-sm"
              >
                Explore 8 Practice Areas
              </Link>
            </div>

          </AnimatedSection>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. CLIENT LOGO MARQUEE SLIDER
      ────────────────────────────────────────────────────────── */}
      <ClientSlider />

      {/* ─────────────────────────────────────────────────────────
          3. CORE 8 SERVICES (TILTCARD GRID)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 relative bg-primary">
        <div className="max-w-7xl mx-auto">
          
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-3">
              Full-Spectrum Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              8 Specialized Educational Disciplines
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              Every service is delivered under documented SLAs, dedicated project managers, and verifiable quality benchmarks.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreServices.map((service, idx) => (
              <AnimatedSection key={service.id} delay={idx * 0.05}>
                <TiltCard className="p-7 rounded-3xl border border-subtle bg-secondary flex flex-col justify-between h-full shadow-sm hover:border-[var(--accent)]/40 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-[var(--accent)] shadow-sm">
                        <service.icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)]">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-primary mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-[var(--accent)] mb-3">
                      {service.subtitle}
                    </p>
                    <p className="text-xs text-secondary leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-subtle flex items-center justify-between">
                    <span className="text-xs font-bold text-primary font-mono">
                      {service.metric}
                    </span>
                    <Link 
                      to={`/services?tab=${service.id}`}
                      className="text-xs font-semibold text-[var(--accent)] hover:underline flex items-center gap-1 group"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. 4-STAGE DELIVERY FRAMEWORK
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-secondary border-y border-subtle relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          <AnimatedSection className="max-w-3xl mb-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-3">
              Delivery Protocol // Zero-Defect Architecture
            </p>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              The 4-Stage Institutional Framework
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              From diagnostic scoping through double-blind peer inspection and LMS packaging, each project executes through a rigorous blueprint ledger.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pipelineStages.map((stage, i) => (
              <AnimatedSection key={stage.step} delay={i * 0.1}>
                <div className="p-7 rounded-3xl bg-primary border border-subtle flex flex-col justify-between h-full relative group hover:border-[var(--accent)]/50 transition-colors">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-3xl font-serif font-extrabold text-[var(--accent)]">
                        {stage.step}
                      </span>
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                        {stage.phase}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-primary mb-3">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-subtle flex items-center gap-2 text-[11px] font-semibold text-[var(--accent)]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Quality Milestone Review</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. GLOBAL DELIVERY FOOTPRINT (WORLDMAPLITE)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-primary relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <AnimatedSection>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-subtle bg-secondary text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-4">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>Global Operations Network</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-6">
                  Serving 25+ Countries from Noida Global HQ.
                </h2>
                <p className="text-secondary text-sm sm:text-base leading-relaxed mb-8">
                  Our 24/7 delivery operations span North America, the United Kingdom, the Middle East, and APAC. Centrally headquartered in Noida, Uttar Pradesh, India, with 400+ full-time subject specialists operating around the clock.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-secondary border border-subtle">
                    <div className="text-2xl font-extrabold text-primary font-serif">150+</div>
                    <div className="text-xs text-secondary mt-1">US School Districts</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-secondary border border-subtle">
                    <div className="text-2xl font-extrabold text-primary font-serif">24/7</div>
                    <div className="text-xs text-secondary mt-1">Real-Time Support Desks</div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 relative min-h-[420px] rounded-3xl bg-secondary border border-subtle overflow-hidden shadow-sm">
              <WorldMapLite />
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          6. INDUSTRY VERTICALS
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-secondary border-t border-subtle relative">
        <div className="max-w-7xl mx-auto">
          
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-3">
              Sector Specialization
            </p>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              Engineered for Institutional Verticals
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              Distinct delivery formats customized for K-12 districts, university provosts, EdTech platforms, and publishing houses.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verticals.map((vert, idx) => (
              <AnimatedSection key={vert.title} delay={idx * 0.08}>
                <div className="p-8 rounded-3xl bg-primary border border-subtle flex flex-col justify-between h-full shadow-sm hover:border-[var(--accent)]/40 transition-all">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center text-[var(--accent)] mb-6 shadow-sm">
                      <vert.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {vert.title}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed mb-6">
                      {vert.desc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-subtle text-xs font-semibold text-[var(--accent)]">
                    {vert.footprint}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          7. STRATEGIC COMPARISON MATRIX
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-primary border-t border-subtle">
        <div className="max-w-7xl mx-auto">
          
          <AnimatedSection className="max-w-3xl mb-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-3">
              Procurement Evaluation
            </p>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              Comparing Delivery Models
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              Why leading educational organizations choose Vaidik dedicated teams over in-house hiring lag or unmanaged freelance platforms.
            </p>
          </AnimatedSection>

          <div className="overflow-x-auto rounded-3xl border border-subtle bg-secondary shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-subtle bg-primary">
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-primary w-1/4">Evaluation Criteria</th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-[var(--accent)] bg-[var(--accent)]/10 w-1/3">Vaidik Eduservices (Dedicated)</th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">Internal In-House Team</th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">Freelancer Platforms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle text-xs sm:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-primary/50 transition-colors">
                    <td className="p-5 font-bold text-primary">{row.factor}</td>
                    <td className="p-5 font-medium text-primary bg-[var(--accent)]/5">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{row.vaidik}</span>
                      </div>
                    </td>
                    <td className="p-5 text-secondary">{row.inHouse}</td>
                    <td className="p-5 text-secondary">{row.freelance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          8. FREQUENTLY ASKED QUESTIONS
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-secondary border-t border-subtle">
        <div className="max-w-4xl mx-auto">
          
          <AnimatedSection className="text-center mb-16">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--accent)] mb-3">
              Procurement Concierge
            </p>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-primary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-secondary text-sm">
              Everything you need to know about our SLAs, quality assurance, and onboarding.
            </p>
          </AnimatedSection>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="rounded-2xl border border-subtle bg-primary overflow-hidden transition-colors">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-primary hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[var(--accent)]' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-secondary leading-relaxed border-t border-subtle">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          9. PROPOSAL INTAKE CTA
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-primary border-t border-subtle">
        <div className="max-w-5xl mx-auto text-center">
          <AnimatedSection>
            <div className="p-10 sm:p-16 rounded-[40px] bg-secondary border border-subtle shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[var(--accent)] block mb-3">
                  Initiate Partnership
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
                  Request an Institutional Consultation
                </h2>
                <p className="text-secondary text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                  Connect directly with our solutions architects. We evaluate your curriculum scope, grade levels, and delivery timeline to provide a detailed proposal within 48 business hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to="/contact"
                    className="bg-[var(--text-primary)] text-[var(--bg-primary)] px-8 py-4 rounded-full text-sm font-bold tracking-wide hover:opacity-90 transition-opacity shadow-md flex items-center gap-2"
                  >
                    <span>Begin Proposal Scoping</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="mailto:info@vaidikedu.com"
                    className="px-8 py-4 rounded-full text-sm font-bold tracking-wide text-primary border border-subtle hover:bg-primary transition-colors"
                  >
                    info@vaidikedu.com
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </PageTransition>
  );
}
