import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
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
  FileText,
  AlertTriangle,
  Zap,
  Check
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ClientSlider } from '../components/ClientSlider';
import WorldMapLite from '../components/WorldMapLite';
import { StickyScrollShowcase } from '../components/StickyScrollShowcase';
import { ScopeEstimator } from '../components/ScopeEstimator';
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
    image: '/images/vaidik-tutoring-interactive.jpg'
  },
  {
    id: 'content',
    title: 'Educational Content Solutions',
    subtitle: 'Standards-Aligned Pedagogy & Question Banks',
    desc: 'Custom curriculum-aligned content engineering across US Common Core, NGSS, Texas TEKS, GCSE, and IB. Authored by certified domain educators with full rationales.',
    icon: BookMarked,
    metric: '99.8% Precision',
    tag: 'Curriculum Solutions',
    image: '/images/vaidik-curriculum-blueprint.jpg'
  },
  {
    id: 'instructional',
    title: 'Instructional Design & E-Learning',
    subtitle: 'ADDIE, SAM & Modern Learner Experience (LX)',
    desc: 'Transforming complex syllabi into dynamic, interactive digital modules in Storyline 360 & Captivate. SCORM 1.2, SCORM 2004 & xAPI compliant.',
    icon: Layers,
    metric: 'SCORM/xAPI Certified',
    tag: 'Courseware',
    image: '/images/vaidik-curriculum-studio.jpg'
  },
  {
    id: 'curriculum',
    title: 'Curriculum Development',
    subtitle: 'Scope-and-Sequence & Competency Pathways',
    desc: 'Comprehensive curriculum architecture from needs analysis to complete scope-and-sequence planning for school districts, colleges, and training enterprises.',
    icon: GraduationCap,
    metric: 'Full Standards Alignment',
    tag: 'Architecture',
    image: '/images/vaidik-curriculum-studio.jpg'
  },
  {
    id: 'assessment',
    title: 'Assessment Development',
    subtitle: 'Psychometrics & Item Response Theory (IRT)',
    desc: 'Item writing, item banking, and psychometric difficulty validation for formative, summative, and diagnostic testing architectures with calibrated distractor analysis.',
    icon: FileCheck2,
    metric: 'IRT Validated',
    tag: 'Assessment',
    image: '/images/vaidik-curriculum-blueprint.jpg'
  },
  {
    id: 'accessibility',
    title: 'Accessibility Remediation',
    subtitle: 'WCAG 2.1 & 2.2 AAA, ADA Section 508 & VPAT',
    desc: 'Ensuring all digital learning content is screen-reader navigable (JAWS/NVDA), accessible to assistive technologies, and fully compliant with international legal standards.',
    icon: Eye,
    metric: 'WCAG 2.2 AAA',
    tag: 'Compliance',
    image: '/images/vaidik-tutoring-interactive.jpg'
  },
  {
    id: 'ebook',
    title: 'E-Book Publishing Services',
    subtitle: 'EPUB3 Reflowable & Fixed, Typesetting & Prepress',
    desc: 'Digital composition, interactive media embedding, and conversion for publishers across Kindle, Apple Books, VitalSource, and Google Play.',
    icon: BookCopy,
    metric: 'EPUB3 / ONIX',
    tag: 'Publishing',
    image: '/images/vaidik-curriculum-studio.jpg'
  },
  {
    id: 'ai',
    title: 'AI Training Data Solutions',
    subtitle: 'Human-in-the-Loop RLHF & Cognitive Evaluation',
    desc: 'High-precision educational dataset annotation, domain prompt engineering, and LLM reasoning evaluation powered by 400+ Master\'s and Ph.D. subject specialists.',
    icon: Cpu,
    metric: '10M+ Tokens Labeled',
    tag: 'AI Intelligence',
    image: '/images/vaidik-ai-data-lab.jpg'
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
          1. HERO SECTION: CINEMATIC ASYMMETRIC ENTERPRISE HERO
      ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[95vh] flex flex-col justify-center px-6 sm:px-10 overflow-hidden pt-36 pb-24">
        
        {/* Subtle Background Glows */}
        <div className="hero-aura" />
        <div className="absolute top-1/3 -right-24 w-[500px] h-[500px] rounded-full bg-[#FFE600]/10 blur-[130px] pointer-events-none" />

        <div className="max-w-[1500px] w-full mx-auto relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* High-Contrast Canary Yellow Artifact Badge */}
              <motion.div 
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-xs font-black tracking-wider uppercase mb-8 shadow-md"
              >
                <Sparkles className="w-4 h-4 fill-current" />
                <span>Enterprise Educational Infrastructure • Founded 2018</span>
              </motion.div>

              {/* Bold Editorial Headline */}
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-sans font-extrabold tracking-tight text-primary leading-[1.08] mb-6">
                The Operational Backbone for <br />
                <span className="text-[#FFE600] italic font-serif">Global Curriculum</span> & High-Dosage Tutoring.
              </h1>

              <p className="text-base sm:text-xl text-secondary max-w-2xl leading-relaxed mb-8">
                Vaidik delivers accredited educational content, psychometric assessment banks, and 24/7 tutoring operations to EdTech scale-ups, school districts, and global publishers. Protected by ISO 9001:2015 and double-blind academic review.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <Link 
                  to="/contact"
                  className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-8 py-4 rounded-full text-sm font-black tracking-wide transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group"
                >
                  <span>Request Institutional Proposal</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link 
                  to="/services"
                  className="bg-secondary/90 backdrop-blur-md text-primary border border-subtle hover:border-[var(--accent)] px-8 py-4 rounded-full text-sm font-bold tracking-wide transition-all shadow-sm"
                >
                  Explore 8 Disciplines
                </Link>
              </div>

              {/* Live Metric Proof Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full pt-8 border-t border-subtle">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-primary font-serif">
                    <AnimatedCounter value={500} />+
                  </div>
                  <div className="text-xs text-secondary font-medium mt-1">Institutional Clients</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[#FFE600] font-serif">
                    <AnimatedCounter value={400} />+
                  </div>
                  <div className="text-xs text-secondary font-medium mt-1">Vetted Master/PhD SMEs</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-primary font-serif">
                    <AnimatedCounter value={2} />M+
                  </div>
                  <div className="text-xs text-secondary font-medium mt-1">Pages & Items Delivered</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[var(--accent)] font-serif">
                    99.4%
                  </div>
                  <div className="text-xs text-secondary font-medium mt-1">Contract SLA Uptime</div>
                </div>
              </div>

            </div>

            {/* Right Visual Showcase Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-[36px] overflow-hidden border border-subtle bg-secondary shadow-2xl group">
                
                {/* Visual Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src="/images/vaidik-tutoring-interactive.jpg" 
                    alt="High-Dosage Tutoring in Action"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-80" />
                </div>

                {/* Floating Telemetry Badges */}
                <div className="absolute top-4 left-4 z-20">
                  <div className="px-3.5 py-1.5 rounded-xl bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase shadow-lg flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#072626] animate-pulse" />
                    <span>Live Tutoring Pod</span>
                  </div>
                </div>

                <div className="absolute top-4 right-4 z-20">
                  <div className="px-3 py-1 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono">
                    +48% Learning Gain
                  </div>
                </div>

                {/* Card Lower Details */}
                <div className="p-6 relative z-10 -mt-8 bg-secondary/95 backdrop-blur-md rounded-b-[36px] border-t border-subtle">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary">Noida Global Operations Center</span>
                    <span className="text-[10px] font-mono text-[var(--accent)] font-bold">24/7 Pod Delivery</span>
                  </div>
                  <p className="text-xs text-secondary leading-relaxed">
                    Connecting school districts and EdTech platforms with dedicated subject specialists operating under double-blind peer inspection.
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. CLIENT LOGO MARQUEE SLIDER
      ────────────────────────────────────────────────────────── */}
      <ClientSlider />

      {/* ─────────────────────────────────────────────────────────
          3. EDITORIAL STORYTELLING: THE OUTSOURCING DILEMMA
      ────────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 sm:px-10 bg-secondary border-y border-subtle relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-6">
              <AnimatedSection>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFE600]/20 border border-[#FFE600]/40 text-[#072626] dark:text-[#FFE600] text-xs font-black uppercase tracking-wider mb-4">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>The Institutional Reality</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-6 leading-tight">
                  Why Educational Outsourcing Fails — And How Vaidik Fixes It.
                </h2>

                <p className="text-secondary text-sm sm:text-base leading-relaxed mb-6">
                  Every education company reaches a tipping point where internal authoring cannot scale, and unmanaged freelance platforms create template chaos, factual inaccuracies, and administrative burnout.
                </p>

                {/* Problem vs Solution Comparison Blocks */}
                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-2xl bg-primary border border-red-500/20 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-primary">The Unmanaged Freelance Trap</h4>
                      <p className="text-xs text-secondary mt-1">
                        High turnover, zero double-blind review, unpredictable subject mastery, and severe IP leakage risks.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-primary border border-[#FFE600]/40 flex items-start gap-3 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#FFE600] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-primary">The Vaidik Clean-Room Infrastructure</h4>
                      <p className="text-xs text-secondary mt-1">
                        400+ permanent Master’s and Ph.D. subject specialists at our Noida HQ operating under bilateral NDAs, double-blind peer verification, and 99.4% SLA adherence.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-[var(--accent)] transition-colors group"
                  >
                    <span>Read Our Institutional Governance Story</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Campus Atrium Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-subtle bg-primary shadow-2xl">
                <div className="aspect-[16/11] overflow-hidden">
                  <img 
                    src="/images/vaidik-collaborative-campus.jpg" 
                    alt="Vaidik Eduservices Noida Global Headquarters Atrium"
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Floating Campus Badge with Yellow Pill */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-secondary/95 backdrop-blur-md border border-subtle shadow-lg flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-primary flex items-center gap-2">
                      <span>Noida Delivery Operations Atrium</span>
                      <span className="w-2 h-2 rounded-full bg-[#FFE600]" />
                    </div>
                    <div className="text-[10px] text-secondary font-mono mt-0.5">
                      House No. C-183, Alpha-1, Greater Noida, UP • 24/7 Desks
                    </div>
                  </div>
                  <span className="text-xs font-black text-[#FFE600] font-mono">
                    EST. 2018
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. 8 SPECIALIZED DISCIPLINES (FLAGSHIP VISUAL SHOWCASE)
      ────────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 sm:px-10 bg-primary relative">
        <div className="max-w-[1440px] mx-auto">
          
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-3 shadow-sm">
              Full-Spectrum Delivery
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              8 Enterprise Educational Practices
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              Every practice is led by domain chairs, backed by documented SLAs, psychometric validation, and seamless LMS integration.
            </p>
          </AnimatedSection>

          {/* 3 Flagship Visual Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            
            {/* Flagship 1: Tutoring */}
            <div className="rounded-3xl border border-subtle bg-secondary overflow-hidden shadow-lg flex flex-col justify-between group hover:border-[#FFE600]/60 transition-all">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src="/images/vaidik-tutoring-interactive.jpg" 
                    alt="Online Tutoring Services" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[10px] font-black uppercase tracking-wider">
                    Flagship Practice
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-[var(--accent)] font-bold mb-1">
                    <span>1-on-1 & Small Group</span>
                    <span className="font-mono text-[#FFE600]">+48% Gain</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">Online Tutoring Services</h3>
                  <p className="text-xs text-secondary leading-relaxed mb-4">
                    High-Dosage Tutoring (HDT) intervention frameworks matched via psychometric diagnostics for school districts and higher education.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link 
                  to="/services?tab=tutoring"
                  className="w-full py-3 rounded-xl bg-primary border border-subtle hover:border-[#FFE600] text-xs font-bold text-primary flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Explore Tutoring Framework</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Flagship 2: Curriculum & E-Learning */}
            <div className="rounded-3xl border border-subtle bg-secondary overflow-hidden shadow-lg flex flex-col justify-between group hover:border-[#FFE600]/60 transition-all">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src="/images/vaidik-curriculum-studio.jpg" 
                    alt="Curriculum Development & Instructional Design" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[10px] font-black uppercase tracking-wider">
                    Courseware Architecture
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-[var(--accent)] font-bold mb-1">
                    <span>ADDIE / SAM / Bloom's</span>
                    <span className="font-mono text-[#FFE600]">SCORM/xAPI</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">Curriculum & Instructional Design</h3>
                  <p className="text-xs text-secondary leading-relaxed mb-4">
                    Complete syllabus blueprints, Storyline 360 interactive simulations, and competency pathways authored by certified educators.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link 
                  to="/services?tab=curriculum"
                  className="w-full py-3 rounded-xl bg-primary border border-subtle hover:border-[#FFE600] text-xs font-bold text-primary flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Explore Curriculum Architecture</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Flagship 3: AI Training Data */}
            <div className="rounded-3xl border border-subtle bg-secondary overflow-hidden shadow-lg flex flex-col justify-between group hover:border-[#FFE600]/60 transition-all">
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src="/images/vaidik-ai-data-lab.jpg" 
                    alt="AI Training Data & Cognitive Evaluation" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[10px] font-black uppercase tracking-wider">
                    Cognitive AI Lab
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-[var(--accent)] font-bold mb-1">
                    <span>Human-in-the-Loop RLHF</span>
                    <span className="font-mono text-[#FFE600]">10M+ Tokens</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">AI Training Data Solutions</h3>
                  <p className="text-xs text-secondary leading-relaxed mb-4">
                    Domain prompt engineering, multi-step math reasoning evaluation, and LLM alignment powered by 400+ domain specialists.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link 
                  to="/services?tab=ai"
                  className="w-full py-3 rounded-xl bg-primary border border-subtle hover:border-[#FFE600] text-xs font-bold text-primary flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Explore AI Data Framework</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

          {/* Remaining Disciplines Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {coreServices.slice(3).map((service) => (
              <TiltCard key={service.id} className="p-6 rounded-2xl border border-subtle bg-secondary flex flex-col justify-between hover:border-[#FFE600]/40 transition-all">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-[var(--accent)] mb-4">
                    <service.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-primary mb-1">{service.title}</h4>
                  <p className="text-[11px] text-secondary leading-relaxed mb-4">{service.desc.slice(0, 85)}...</p>
                </div>
                <div className="pt-3 border-t border-subtle flex items-center justify-between text-[11px]">
                  <span className="font-mono font-bold text-[#FFE600]">{service.metric}</span>
                  <Link to={`/services?tab=${service.id}`} className="text-[var(--accent)] font-bold hover:underline flex items-center">
                    <span>View</span>
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. PINNED STOP-SCROLL SHOWCASE (THE 4-STAGE DELIVERY PROTOCOL)
      ────────────────────────────────────────────────────────── */}
      <StickyScrollShowcase />

      {/* ─────────────────────────────────────────────────────────
          6. INTERACTIVE OPERATIONAL SCOPING ESTIMATOR
      ────────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 sm:px-10 bg-primary relative">
        <div className="max-w-5xl mx-auto">
          <ScopeEstimator />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          7. GLOBAL DELIVERY FOOTPRINT (WORLDMAPLITE WITH YELLOW BEACONS)
      ────────────────────────────────────────────────────────── */}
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
                  Our 24/7 delivery operations span North America, the United Kingdom, the Middle East, and APAC. Centrally headquartered in Noida, Uttar Pradesh, India, with 400+ full-time subject specialists operating around the clock.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-primary border border-subtle">
                    <div className="text-3xl font-extrabold text-[#FFE600] font-serif">150+</div>
                    <div className="text-xs text-secondary mt-1">US School Districts</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-primary border border-subtle">
                    <div className="text-3xl font-extrabold text-[#FFE600] font-serif">24/7</div>
                    <div className="text-xs text-secondary mt-1">Real-Time Support Desks</div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 relative min-h-[440px] rounded-3xl bg-primary border border-subtle overflow-hidden shadow-xl">
              <WorldMapLite />
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          8. STRATEGIC COMPARISON MATRIX
      ────────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 sm:px-10 bg-primary border-t border-subtle">
        <div className="max-w-[1440px] mx-auto">
          
          <AnimatedSection className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-3 shadow-sm">
              Procurement Analysis
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              Comparing Delivery Models
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              Why leading educational institutions partner with Vaidik dedicated pods over in-house hiring lag or unmanaged freelance platforms.
            </p>
          </AnimatedSection>

          <div className="overflow-x-auto rounded-3xl border border-subtle bg-secondary shadow-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-subtle bg-primary">
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-primary w-1/4">Evaluation Criteria</th>
                  <th className="p-5 text-xs font-black uppercase tracking-wider text-[#072626] bg-[#FFE600] w-1/3">
                    Vaidik Eduservices (Dedicated)
                  </th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">Internal In-House Team</th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">Freelancer Platforms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle text-xs sm:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-primary/50 transition-colors">
                    <td className="p-5 font-bold text-primary">{row.factor}</td>
                    <td className="p-5 font-medium text-primary bg-[#FFE600]/5">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FFE600] shrink-0 mt-0.5" />
                        <span className="font-semibold text-primary">{row.vaidik}</span>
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
          9. FREQUENTLY ASKED QUESTIONS
      ────────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 sm:px-10 bg-secondary border-t border-subtle">
        <div className="max-w-4xl mx-auto">
          
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-3 shadow-sm">
              Procurement Concierge
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-primary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-secondary text-sm">
              Everything procurement directors ask about our SLAs, quality assurance, and onboarding.
            </p>
          </AnimatedSection>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="rounded-2xl border border-subtle bg-primary overflow-hidden transition-colors">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-primary hover:text-[#FFE600] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#FFE600]' : ''}`} />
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
          10. PROPOSAL INTAKE CTA
      ────────────────────────────────────────────────────────── */}
      <section className="py-28 px-6 sm:px-10 bg-primary border-t border-subtle">
        <div className="max-w-5xl mx-auto text-center">
          <AnimatedSection>
            <div className="p-10 sm:p-16 rounded-[40px] bg-secondary border border-subtle shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-4 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Initiate Partnership</span>
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
                  Request an Institutional Consultation
                </h2>
                <p className="text-secondary text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                  Connect directly with our academic solutions architects. We audit your curriculum scope, standards alignment, and delivery timeline to provide a formal proposal within 48 business hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to="/contact"
                    className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-8 py-4 rounded-full text-sm font-black tracking-wide transition-all shadow-md flex items-center gap-2"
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
