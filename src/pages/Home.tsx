import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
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
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Globe2,
  Lock,
  FileCheck,
  Quote,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ClientSlider } from '../components/ClientSlider';
import WorldMapLite from '../components/WorldMapLite';
import { StickyScrollShowcase } from '../components/StickyScrollShowcase';
import { ScopeEstimator } from '../components/ScopeEstimator';
import { HeroFlowInterface } from '../components/HeroFlowInterface';
import { SectorSolutions } from '../components/SectorSolutions';
import { DeliverableShowcase } from '../components/DeliverableShowcase';
import { useState } from 'react';

/* ===== CORE B2B SERVICES ===== */
const coreServices = [
  {
    id: 'tutoring',
    title: 'Online Tutoring Services',
    subtitle: '24/7 Managed & High-Dosage Tutoring',
    desc: 'Turnkey 1-on-1 and small-group tutoring across K–12, higher education, and SAT/ACT/GRE test prep—complete with tutor vetting, scheduling, and live QA.',
    icon: Video,
    metric: '24/7 Delivery',
  },
  {
    id: 'content',
    title: 'Educational Content Solutions',
    subtitle: 'Standards-Aligned Lessons & Question Banks',
    desc: 'Custom curriculum content, textbook solutions, and study guides aligned to US Common Core, TEKS, NGSS, UK GCSE, IB, and CBSE/ICSE.',
    icon: BookMarked,
    metric: '100,000+ Assets',
  },
  {
    id: 'instructional',
    title: 'Instructional Design & E-Learning',
    subtitle: 'ADDIE, SAM & Interactive Courseware',
    desc: 'Interactive digital courses authored in Storyline 360 and Captivate, packaged for seamless deployment in SCORM 1.2, SCORM 2004, and xAPI.',
    icon: Layers,
    metric: 'SCORM / xAPI',
  },
  {
    id: 'curriculum',
    title: 'Curriculum Development',
    subtitle: 'Scope-and-Sequence & Learning Pathways',
    desc: 'End-to-end curriculum mapping, pacing guides, and competency frameworks tailored for school districts, universities, and workforce academies.',
    icon: GraduationCap,
    metric: 'Full Alignment',
  },
  {
    id: 'assessment',
    title: 'Assessment Development',
    subtitle: 'Test Banks, Rubrics & Psychometrics',
    desc: 'Formative, summative, and diagnostic item writing mapped to Bloom’s Taxonomy and Webb’s DOK with verified distractor rationales.',
    icon: FileCheck2,
    metric: '99.8% QA Pass',
  },
  {
    id: 'accessibility',
    title: 'Accessibility Services',
    subtitle: 'WCAG 2.2 AA/AAA, Section 508 & VPAT',
    desc: 'PDF/UA remediation, semantic MathML, complex STEM alt-text, video captioning, and screen-reader testing (JAWS/NVDA) for full legal compliance.',
    icon: Eye,
    metric: 'WCAG 2.2 AAA',
  },
  {
    id: 'ebook',
    title: 'E-Book Publishing Services',
    subtitle: 'EPUB3 Reflowable & Fixed Layout',
    desc: 'Digital typesetting, interactive media embedding, and validated EPUB3/ONIX conversion for Kindle, Apple Books, and VitalSource.',
    icon: BookCopy,
    metric: 'EPUB3 / ONIX',
  },
  {
    id: 'ai',
    title: 'AI Training Data Solutions',
    subtitle: 'SME Annotation, Evaluation & RLHF',
    desc: 'Subject-matter expert text, image, and video labeling, multi-step STEM reasoning checks, and model evaluation under strict NDA.',
    icon: Cpu,
    metric: 'Multi-Tier QA',
  },
];

/* ===== TRUST & COMPLIANCE FACTORS ===== */
const trustPillars = [
  {
    icon: ShieldCheck,
    title: 'ISO 9001:2015 Certified',
    detail: 'Audited quality management workflows across every authoring, tutoring, and remediation project.',
  },
  {
    icon: Eye,
    title: 'WCAG 2.2 AA/AAA & Section 508',
    detail: 'Born-accessible courseware and PDF/UA remediation verified with PAC, Ace by DAISY, JAWS, and NVDA.',
  },
  {
    icon: FileCheck,
    title: 'LMS & Standards Interoperable',
    detail: 'Native delivery in SCORM 1.2/2004, xAPI, QTI 2.1/3.0, EPUB3, and MathML for Canvas, Moodle, and Blackboard.',
  },
  {
    icon: Lock,
    title: 'Bilateral NDA & Full IP Ownership',
    detail: '100% client-owned intellectual property with clean-room access controls and role-based data security.',
  },
];

/* ===== PROVEN CASE OUTCOMES ===== */
const caseOutcomes = [
  {
    metric: '100,000+',
    unit: 'STEM Items & Video Solutions',
    sector: 'Global EdTech Platform',
    title: 'Scaling Standards-Aligned Question Banks Across K–12 & Higher Ed',
    summary:
      'Deployed dedicated STEM subject teams to author, peer-review, and format step-by-step worked solutions and calibrated test banks with 99.8% accuracy.',
    tags: ['Common Core / TEKS', 'LaTeX & QTI', '2-Tier QA'],
  },
  {
    metric: '24/7',
    unit: 'Turnkey Tutoring Operations',
    sector: 'K–12 Districts & Test Prep',
    title: 'White-Label High-Dosage & On-Demand Academic Support',
    summary:
      'Built and managed a multi-timezone tutoring roster covering Mathematics, Sciences, ELA, and SAT/ACT prep with live session QA and 99.4% schedule adherence.',
    tags: ['FERPA Aligned', 'Live QA Audits', 'WebRTC Ready'],
  },
  {
    metric: '50,000+',
    unit: 'Pages Remediated to WCAG 2.2',
    sector: 'Higher Ed & Publishing Houses',
    title: 'End-to-End PDF/UA, MathML & EPUB3 Accessibility Transformation',
    summary:
      'Converted legacy textbooks and university course packets into born-accessible digital editions verified against JAWS, NVDA, and VPAT 2.4 requirements.',
    tags: ['WCAG 2.2 AA/AAA', 'MathML', 'VPAT 2.4'],
  },
];

/* ===== TESTIMONIALS ===== */
const testimonials = [
  {
    quote:
      'Vaidik scaled our STEM question bank production from 500 to over 4,000 items per month without compromising distractor quality or LaTeX formatting.',
    role: 'VP of Content Operations',
    org: 'North American EdTech Platform',
  },
  {
    quote:
      'Their Noida tutoring operations team integrated directly into our district calendar, maintaining 99%+ session attendance across high-dosage math cohorts.',
    role: 'Director of Curriculum & Instruction',
    org: 'US K–12 School District Partner',
  },
  {
    quote:
      'Having a single partner handle EPUB3 conversion, MathML tagging, and formal VPAT verification cut our university press accessibility turnaround in half.',
    role: 'Managing Editor, Digital Publishing',
    org: 'Academic Publishing House (UK)',
  },
];

/* ===== COMPARISON MATRIX ===== */
const comparisonRows = [
  {
    factor: 'Subject Matter Depth',
    vaidik: 'Dedicated subject specialists across K–12, Higher Ed, and STEM',
    inHouse: 'Constrained by local hiring bandwidth and headcount caps',
    freelance: 'Unverified credentials and inconsistent academic rigor',
  },
  {
    factor: 'Quality Assurance',
    vaidik: 'Multi-tier SME review, editorial QA, and WCAG 2.2 verification',
    inHouse: 'Requires building separate internal QA teams',
    freelance: 'No standardized peer review or compliance checks',
  },
  {
    factor: 'Turnaround & Scale',
    vaidik: 'Rapid pod scaling for 1,000+ items or 24/7 tutoring coverage',
    inHouse: '3–6 month recruiting and onboarding cycles',
    freelance: 'High attrition and missed project milestones',
  },
  {
    factor: 'IP Security & Compliance',
    vaidik: 'ISO 9001:2015 workflows, bilateral NDAs, full IP transfer',
    inHouse: 'High security with high fixed compliance overhead',
    freelance: 'Elevated risk of IP leakage and format errors',
  },
  {
    factor: 'Cost Predictability',
    vaidik: 'Transparent per-unit or dedicated-team pricing with SLA',
    inHouse: 'Fixed salaries, benefits, and software licensing overhead',
    freelance: 'Hidden rework and management overhead',
  },
];

/* ===== FAQS ===== */
const faqs = [
  {
    q: 'How does Vaidik ensure academic accuracy across specialized subjects?',
    a: 'Every deliverable goes through a structured multi-tier review: domain-qualified subject specialists author the content, senior reviewers validate pedagogical logic and alignment to your target standards (Common Core, TEKS, NGSS, GCSE, IB), and QA engineers check formatting and LMS compatibility.',
  },
  {
    q: 'Can your team deliver directly into our LMS or publishing workflow?',
    a: 'Yes. We package courseware and assessments in SCORM 1.2, SCORM 2004, xAPI, cmi5, QTI 2.1/3.0, EPUB3, and PDF/UA for seamless import into Canvas, Blackboard, Moodle, Brightspace, and proprietary platforms.',
  },
  {
    q: 'How does your B2B managed online tutoring model work?',
    a: 'We act as your white-label tutoring operations partner—handling tutor recruitment, training on your curriculum, scheduling, traffic management, live session monitoring, and 24/7 QA reviews so your team can scale without operational overhead.',
  },
  {
    q: 'What accessibility standards do your remediation services cover?',
    a: 'We remediate documents, e-books, and digital courses to WCAG 2.1/2.2 Level AA and AAA, ADA Title II, and Section 508, including structural tagging, MathML equations, alt-text, closed captions, and formal VPAT documentation.',
  },
  {
    q: 'How do you protect proprietary curriculum and client data?',
    a: 'All engagements operate under bilateral NDAs, ISO 9001:2015 quality controls, role-based access restrictions, and strict confidentiality agreements with 100% IP ownership transferred to the client.',
  },
];

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <PageTransition>
      {/* ─────────────────────────────────────────────────────────
          1. SPLIT HERO: EXECUTIVE POSITIONING + INTERACTIVE STUDIO
      ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex flex-col justify-center px-6 sm:px-10 overflow-hidden pt-32 pb-20">
        <div className="hero-aura" />

        <div className="max-w-[1440px] w-full mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-start text-left">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-6 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-[#072626]" />
                <span>B2B Education Outsourcing • Est. 2018</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="text-4xl sm:text-5xl xl:text-[3.5rem] font-sans font-extrabold tracking-tight text-primary leading-[1.08] mb-5"
              >
                Scalable Content, Tutoring &{' '}
                <span className="font-serif italic font-normal text-[var(--accent)]">
                  Digital Learning
                </span>{' '}
                for Education Leaders.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-base sm:text-lg text-secondary leading-relaxed mb-8"
              >
                We partner with publishers, EdTech platforms, K–12 districts, universities, and corporate L&D teams to deliver curriculum, 24/7 tutoring, WCAG 2.2 accessibility, and AI training data.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3.5 mb-10"
              >
                <Link
                  to="/contact"
                  className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-7 py-3.5 rounded-full text-xs font-black tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center gap-2 group"
                >
                  <span>Request a Proposal</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#work-samples"
                  className="bg-secondary text-primary border border-subtle hover:border-[var(--accent)] px-7 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all shadow-sm"
                >
                  Inspect Work Samples
                </a>
              </motion.div>

              {/* Proof Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4 w-full pt-6 border-t border-subtle">
                <div>
                  <div className="text-2xl font-black text-primary font-serif">
                    <AnimatedCounter value={500} />+
                  </div>
                  <div className="text-[11px] text-secondary font-medium mt-0.5">
                    B2B Clients
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black text-[#FFE600] font-serif">
                    <AnimatedCounter value={100} />K+
                  </div>
                  <div className="text-[11px] text-secondary font-medium mt-0.5">
                    Assets Delivered
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black text-primary font-serif">
                    <AnimatedCounter value={25} />+
                  </div>
                  <div className="text-[11px] text-secondary font-medium mt-0.5">
                    Countries
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black text-[var(--accent)] font-serif">
                    99.4%
                  </div>
                  <div className="text-[11px] text-secondary font-medium mt-0.5">
                    On-Time SLA
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Interactive Visual Studio Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="lg:col-span-7"
            >
              <HeroFlowInterface />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. TRUSTED BY CLIENT MARQUEE
      ────────────────────────────────────────────────────────── */}
      <ClientSlider />

      {/* ─────────────────────────────────────────────────────────
          3. ENTERPRISE GOVERNANCE & COMPLIANCE PILLARS
      ────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 sm:px-10 bg-primary">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
                Governance & Compliance
              </span>
              <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-primary">
                Built for Enterprise Procurement & Academic Rigor
              </h2>
            </div>
            <p className="text-sm text-secondary max-w-md leading-relaxed">
              Documented QA checkpoints, international accessibility compliance, and strict intellectual property protection across every project.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-secondary border border-subtle hover:border-[var(--accent)]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-primary border border-subtle flex items-center justify-center text-[#FFE600] mb-4">
                  <pillar.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-primary mb-2">{pillar.title}</h3>
                <p className="text-sm text-secondary leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. INTERACTIVE WORK SAMPLE INSPECTOR
      ────────────────────────────────────────────────────────── */}
      <section id="work-samples" className="py-20 px-6 sm:px-10 bg-primary">
        <div className="max-w-[1440px] mx-auto">
          <DeliverableShowcase />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. SOLUTIONS BY SECTOR (HURIX-STYLE INTERACTIVE TABS)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-y border-subtle">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
              Solutions by Sector
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              Tailored Delivery for Every Education Segment
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              Select your organization type to view exact deliverables, standards alignment, and operational outcomes.
            </p>
          </AnimatedSection>

          <SectorSolutions />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          6. PROVEN B2B OUTCOMES / CASE IMPACT
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
                Proven Outcomes
              </span>
              <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary">
                Quantified Impact Across Global Programs
              </h2>
            </div>
            <Link
              to="/resources/casestudy"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-[var(--accent)] transition-colors shrink-0"
            >
              <span>Read All Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {caseOutcomes.map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-3xl bg-secondary border border-subtle hover:border-[#FFE600]/60 transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-5 mb-5 border-b border-subtle">
                    <div>
                      <div className="text-4xl font-serif font-black text-[#FFE600]">
                        {item.metric}
                      </div>
                      <div className="text-xs font-bold uppercase tracking-wider text-primary mt-1">
                        {item.unit}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-primary border border-subtle text-[var(--accent)]">
                      {item.sector}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-primary mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-subtle">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-primary border border-subtle text-[11px] font-mono font-semibold text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          7. 8 CORE B2B SERVICES
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-t border-subtle">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
                Full-Spectrum Capabilities
              </span>
              <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-3">
                8 Specialized B2B Practices
              </h2>
              <p className="text-secondary text-sm sm:text-base leading-relaxed">
                Dedicated subject specialists, instructional designers, and accessibility engineers operating as an extension of your internal team.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-[var(--accent)] transition-colors shrink-0"
            >
              <span>View Full Service Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreServices.map((service) => (
              <TiltCard
                key={service.id}
                className="p-6 rounded-2xl border border-subtle bg-primary flex flex-col justify-between hover:border-[#FFE600]/60 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-secondary border border-subtle flex items-center justify-center text-[var(--accent)]">
                      <service.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-secondary border border-subtle text-primary">
                      {service.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-primary mb-1">{service.title}</h3>
                  <p className="text-xs font-semibold text-[var(--accent)] mb-2.5">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed mb-5">{service.desc}</p>
                </div>

                <div className="pt-3 border-t border-subtle flex items-center justify-between">
                  <Link
                    to={`/services?tab=${service.id}`}
                    className="text-xs font-bold text-primary hover:text-[var(--accent)] flex items-center gap-1 group"
                  >
                    <span>Explore Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          8. PINNED STOP-SCROLL 4-STAGE DELIVERY PROTOCOL
      ────────────────────────────────────────────────────────── */}
      <StickyScrollShowcase />

      {/* ─────────────────────────────────────────────────────────
          9. INTERACTIVE PROJECT SCOPE ESTIMATOR
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary">
        <div className="max-w-5xl mx-auto">
          <ScopeEstimator />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          10. GLOBAL DELIVERY FOOTPRINT (WORLDMAPLITE)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-t border-subtle relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <AnimatedSection>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-4 shadow-sm">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>Global Delivery Network</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-5">
                  Serving 25+ Countries from Noida, India.
                </h2>
                <p className="text-secondary text-sm sm:text-base leading-relaxed mb-8">
                  Headquartered at A-47, Sector 2, Noida, our 24/7 operations support publishers, school districts, and EdTech platforms across North America, the UK, Europe, the Middle East, and APAC.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-primary border border-subtle">
                    <div className="text-3xl font-extrabold text-[#FFE600] font-serif">2018</div>
                    <div className="text-xs text-secondary mt-1">Established in Noida</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-primary border border-subtle">
                    <div className="text-3xl font-extrabold text-[#FFE600] font-serif">24/7</div>
                    <div className="text-xs text-secondary mt-1">Multi-Timezone Support</div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 relative min-h-[420px] rounded-3xl bg-primary border border-subtle overflow-hidden shadow-lg">
              <WorldMapLite />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          11. CLIENT TESTIMONIALS
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary border-t border-subtle">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
              Partner Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-primary">
              What Education Leaders Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.role}
                className="p-8 rounded-3xl bg-secondary border border-subtle flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-[#FFE600] mb-4" />
                  <p className="text-sm sm:text-base text-primary leading-relaxed font-medium mb-6">
                    “{t.quote}”
                  </p>
                </div>
                <div className="pt-4 border-t border-subtle">
                  <div className="text-xs font-bold text-primary">{t.role}</div>
                  <div className="text-xs text-secondary mt-0.5">{t.org}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          12. DELIVERY MODEL COMPARISON MATRIX
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-t border-subtle">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-3 shadow-sm">
              Procurement Comparison
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-3">
              Vaidik Dedicated Pods vs. Alternatives
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              How a managed B2B education partner compares to in-house hiring timelines and unmanaged freelance marketplaces.
            </p>
          </AnimatedSection>

          <div className="overflow-x-auto rounded-3xl border border-subtle bg-primary shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-subtle bg-secondary">
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-primary w-1/4">
                    Evaluation Criteria
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-wider text-[#072626] bg-[#FFE600] w-1/3">
                    Vaidik Eduservices (Managed B2B)
                  </th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">
                    In-House Hiring
                  </th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">
                    Freelance Marketplaces
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle text-xs sm:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-secondary/50 transition-colors">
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
          13. FREQUENTLY ASKED QUESTIONS
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary border-t border-subtle">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-3 shadow-sm">
              Procurement FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-primary mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-secondary text-sm">
              Key operational details on QA, LMS compatibility, tutoring operations, and IP security.
            </p>
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-subtle bg-secondary overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-primary hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#FFE600]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-secondary leading-relaxed border-t border-subtle">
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
          14. PROPOSAL INTAKE CTA
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-t border-subtle">
        <div className="max-w-5xl mx-auto text-center">
          <AnimatedSection>
            <div className="p-10 sm:p-16 rounded-[36px] bg-primary border border-subtle shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-4 shadow-sm">
                  Start a Conversation
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
                  Ready to Scale Your Educational Delivery?
                </h2>
                <p className="text-secondary text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                  Share your syllabus, volume targets, and delivery timeline. Our solutions team responds with a structured scope and sample plan within 48 business hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to="/contact"
                    className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-8 py-4 rounded-full text-xs font-black tracking-wider uppercase transition-all shadow-md flex items-center gap-2"
                  >
                    <span>Request a Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="mailto:info@vaidikedu.com"
                    className="px-8 py-4 rounded-full text-xs font-bold tracking-wider uppercase text-primary border border-subtle hover:bg-secondary transition-colors"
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
