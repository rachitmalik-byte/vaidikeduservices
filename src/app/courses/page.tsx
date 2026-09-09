'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { IconArrowRight, IconCheck, IconPhone, IconSparkle, IconBolt, IconAward } from '@/components/icons';

const categories = [
  'All',
  'Online Tutoring',
  'Content Development',
  'Instructional Design',
  'Curriculum Development',
  'Assessment Development',
  'E-Book Publishing',
  'Accessibility Services',
  'AI Data Solutions',
] as const;

type Category = (typeof categories)[number];

interface DetailedService {
  id: number;
  category: Category;
  title: string;
  subtitle: string;
  description: string;
  frameworks: string[];
  deliverables: string[];
  features: string[];
  clayClass: string;
  accent: string;
  badge?: string;
  isHot?: boolean;
}

const services: DetailedService[] = [
  {
    id: 1,
    category: 'Online Tutoring',
    title: 'Online Tutoring Services',
    subtitle: 'High-Dosage Tutoring (HDT) & Live Academic Delivery',
    description: 'Personalized, structured 1-on-1 and small-cohort tutoring for K-12, university students, and competitive test prep. Built around data-driven diagnostics and certified mentor matching.',
    frameworks: ['Common Core', 'Texas TEKS', 'UK GCSE/A-Levels', 'CBSE/ICSE', 'IB Diploma'],
    deliverables: ['Live Session Recording Archives', 'Bi-Weekly Growth Analytics', 'Doubt-Clearing Chat SLA'],
    features: [
      'High-Dosage Tutoring (HDT) model driving measurable academic velocity',
      'STEM, Advanced Mathematics, Sciences, and Humanities coverage',
      '24/7 Asynchronous homework help and real-time doubt clearing',
      'White-label classroom integration with collaborative whiteboard tooling',
      'Continuous tutor performance tracking and audio-video quality auditing',
    ],
    clayClass: 'clay-teal',
    accent: '#2AA6A6',
    badge: 'POPULAR CHOICE',
    isHot: true,
  },
  {
    id: 2,
    category: 'Content Development',
    title: 'Educational Content Solutions',
    subtitle: 'Standards-Aligned Pedagogy & Question Banks',
    description: 'Custom educational content engineered from primary source standards. We create comprehensive lesson plans, interactive simulations, and Bloom’s Taxonomy mapped question repositories.',
    frameworks: ['NGSS', 'US Common Core', 'Blooms Taxonomy', 'UK National Curriculum', 'AP/College Board'],
    deliverables: ['Question Banks with Solutions', 'Educator Guides & Rubrics', 'Interactive Simulation Storyboards'],
    features: [
      'Custom question bank development with multi-step worked solutions',
      'Curriculum alignment across US State Standards, UK GCSE, and A-Levels',
      'Passage-based reading comprehension and scenario problem authoring',
      'Multimedia scriptwriting for video lectures and interactive animations',
      'Double-blind peer review process ensuring 99.8% factual and pedagogical accuracy',
    ],
    clayClass: 'clay-ochre',
    accent: '#F4A261',
  },
  {
    id: 3,
    category: 'Instructional Design',
    title: 'Instructional Designing Services',
    subtitle: 'ADDIE, SAM & Modern Learner Experience (LX)',
    description: 'Transforming dense academic materials and corporate training manuals into engaging, interactive e-learning programs compatible with any modern enterprise LMS infrastructure.',
    frameworks: ['ADDIE Model', 'SAM (Successive Approximation)', 'Gagné’s Nine Events', 'Merrill’s Principles'],
    deliverables: ['SCORM 1.2/2004 Packages', 'xAPI (Tin Can) Tracking', 'Storyline 360 Source Files'],
    features: [
      'Interactive e-learning module development in Storyline 360 & Captivate',
      'Branching scenario logic and simulated decision-tree assessments',
      'Gamified learning progressions with milestone achievement badges',
      'Microlearning bite-sized assets optimized for mobile and asynchronous completion',
      'Seamless LMS configuration for Canvas, Blackboard, Moodle, and Brightspace',
    ],
    clayClass: 'clay-terracotta',
    accent: '#E07A5F',
  },
  {
    id: 4,
    category: 'Curriculum Development',
    title: 'Curriculum Development',
    subtitle: 'Scope-and-Sequence & Competency Pathways',
    description: 'End-to-end curriculum mapping for school districts, higher education departments, and corporate learning academies seeking structured learning pathways.',
    frameworks: ['Texas TEKS Adaptation', 'Competency-Based Education', 'Universal Design for Learning (UDL)'],
    deliverables: ['Comprehensive Curriculum Maps', 'Syllabus Guides', 'Annual Standard Update Schedules'],
    features: [
      'Pedagogical needs assessment and learning gap identification',
      'Instructional scope-and-sequence matrix construction across grade bands',
      'K-12 and workforce readiness competency alignment',
      'Formative checkpoint integration and benchmark diagnostic design',
      'Annual review and state standard update maintenance programs',
    ],
    clayClass: 'clay-navy',
    accent: '#0F172A',
  },
  {
    id: 5,
    category: 'Assessment Development',
    title: 'Assessment Development',
    subtitle: 'Psychometric Item Writing & Diagnostic Engines',
    description: 'Rigorous assessment authoring, psychometric validation, and item difficulty calibration for standardized exams, classroom testing, and certification programs.',
    frameworks: ['Item Response Theory (IRT)', 'Classical Test Theory', 'Webb’s Depth of Knowledge (DOK)'],
    deliverables: ['Item Difficulty Metadata', 'Scoring Rubrics', 'Secure Item Banking Files'],
    features: [
      'Multiple-choice, fill-in, and multi-part open response item authoring',
      'Distractor analysis and cognitive load calibration',
      'DOK (Depth of Knowledge) Levels 1 through 4 item distribution',
      'Automated assessment rubric formulation and scoring guide preparation',
      'Secure, leak-proof item authoring workflows governed by strict NDAs',
    ],
    clayClass: 'clay-teal',
    accent: '#2AA6A6',
  },
  {
    id: 6,
    category: 'E-Book Publishing',
    title: 'E-Book Publishing Services',
    subtitle: 'EPUB3, Fixed-Layout & Multi-Format Prepress',
    description: 'Complete digital prepress, typesetting, and eBook conversion for educational publishers, universities, and academic authors seeking seamless cross-platform distribution.',
    frameworks: ['IDPF EPUB3 Standard', 'MOBI/Kindle Format 8', 'Accessible PDF (PDF/UA)'],
    deliverables: ['Validated EPUB3 Packages', 'Print-Ready Typeset Files', 'Cross-Device QA Reports'],
    features: [
      'Reflowable and complex fixed-layout conversion for STEM textbooks',
      'Interactive media embedding including MathJax, audio, and embedded quizzes',
      'Professional typography, cover artwork, and layout formatting',
      'ISBN registration, ONIX metadata structuring, and distribution support',
      'Multi-device QA auditing on Apple Books, Kindle, Kobo, and Google Play',
    ],
    clayClass: 'clay-ochre',
    accent: '#F4A261',
  },
  {
    id: 7,
    category: 'Accessibility Services',
    title: 'Accessibility Services',
    subtitle: 'WCAG 2.1/2.2 AAA & ADA Section 508 Auditing',
    description: 'Comprehensive digital accessibility audits and remediation services ensuring all online learning materials, documents, and media are accessible to learners with disabilities.',
    frameworks: ['WCAG 2.2 AAA', 'ADA Section 508', 'EN 301 549', 'MathML Standard'],
    deliverables: ['VPAT Documentation', 'Remediated Courseware', 'Accessibility Audit Certificate'],
    features: [
      'Screen reader testing using JAWS, NVDA, and Apple VoiceOver',
      'Alt-text and descriptive tactile narrative authoring for STEM graphics',
      'MathML scientific notation conversion for screen reader vocalization',
      'Closed captioning, synchronized transcripts, and audio description tracks',
      'Formal Voluntary Product Accessibility Template (VPAT) certification',
    ],
    clayClass: 'clay-mint',
    accent: '#7EDCCA',
    badge: 'WCAG 2.2 AAA',
    isHot: true,
  },
  {
    id: 8,
    category: 'AI Data Solutions',
    title: 'AI Data Solutions',
    subtitle: 'Human-in-the-Loop Dataset Annotation & RLHF',
    description: 'High-quality training data curation, subject-matter expert labeling, and model evaluation powered by our qualified network of 400+ educators and researchers.',
    frameworks: ['RLHF Pipeline', 'Custom Educational Taxonomy', 'Multi-Modal Annotation Standards'],
    deliverables: ['Verified Training Corpora', 'Hallucination Severity Scores', 'Prompt-Response Pair Sets'],
    features: [
      'Multi-modal data annotation covering text, mathematical formulas, and diagrams',
      'Reinforcement Learning from Human Feedback (RLHF) comparative scoring',
      'Model hallucination identification and educational accuracy grading',
      'Complex academic prompt engineering across higher education disciplines',
      'Strict clean-room data handling protocols with zero model training data leakage',
    ],
    clayClass: 'clay-navy',
    accent: '#0F172A',
    badge: 'TRENDING AI',
    isHot: true,
  },
];

/* ===== TOOLS & TECHNOLOGIES ===== */
const technologies = [
  { name: 'Articulate Storyline 360', role: 'Interactive E-Learning Authoring' },
  { name: 'Canvas & Blackboard LMS', role: 'Enterprise Course Architecture' },
  { name: 'Moodle & Brightspace', role: 'Open & Corporate LMS Deployments' },
  { name: 'SCORM 1.2, 2004 & xAPI', role: 'Standardized Course Packaging' },
  { name: 'MathML & LaTeX', role: 'Accessible Scientific Notation' },
  { name: 'Adobe Creative Cloud', role: 'Visual & Media Asset Production' },
  { name: 'JAWS & NVDA', role: 'Screen Reader Compliance Auditing' },
  { name: 'Python Annotation Pipelines', role: 'AI Data & NLP Preprocessing' },
];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredServices = activeCategory === 'All'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#F8FBFA] text-brand-charcoal pb-24 md:pb-32">
      
      {/* ───────────────────────────────────────────────────────
          1. HEADER BANNER
      ──────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-brand-teal-900 pt-36 pb-20 md:pt-44 md:pb-24 text-white">
        <div 
          className="absolute -top-24 right-0 w-[50vw] h-[50vw] rounded-full opacity-15 blur-[120px] pointer-events-none bg-brand-mint"
        />
        <div 
          className="absolute bottom-0 left-0 w-[40vw] h-[40vw] rounded-full opacity-10 blur-[100px] pointer-events-none bg-amber-400"
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="clay-badge clay-terracotta">
                B2B Educational Outsourcing
              </span>
              <span className="yellow-sticker">
                <IconSparkle size={12} color="#0A3D3D" />
                <span>TOP TIER DELIVERY</span>
              </span>
            </div>
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Enterprise Learning Services & Solutions
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed">
              We design, engineer, and support high-impact educational programs for universities, school districts, publishers, and EdTech platforms worldwide.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-brand-mint">
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">8 Core Domains</span>
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">400+ In-House SMEs</span>
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">99.4% SLA Adherence</span>
              <span className="clay-yellow-badge !text-xs !py-1 !px-3">
                <IconAward size={13} color="#0A3D3D" />
                <span>ISO 9001 Certified</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. CATEGORY FILTER TABS
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 pt-12 pb-6">
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none flex-nowrap md:flex-wrap md:justify-center">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`clay-badge !py-2 !px-4 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'clay-navy !text-white'
                    : 'bg-white text-brand-teal-900 hover:bg-brand-cream'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          3. COMPREHENSIVE SERVICE CARDS GRID
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 60}>
              <div className="clay-surface p-8 sm:p-10 flex flex-col justify-between h-full bg-white">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="clay-badge bg-white text-brand-teal-900 text-[10px]">
                        {service.category}
                      </span>
                      {service.badge && (
                        <span className="clay-yellow-badge !text-[9px] !py-0.5 !px-2">
                          <IconSparkle size={9} color="#0A3D3D" />
                          <span>{service.badge}</span>
                        </span>
                      )}
                    </div>
                    <span 
                      className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0" 
                      style={{ background: service.accent }} 
                    />
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold text-brand-teal-900 mb-1" style={{ fontFamily: 'var(--font-syne)' }}>
                    {service.title}
                  </h2>
                  <p className="text-xs font-bold text-brand-teal-700 mb-4 uppercase tracking-wider">
                    {service.subtitle}
                  </p>

                  <p className="text-sm text-brand-charcoal/75 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Frameworks & Standards */}
                  <div className="mb-6 p-4 rounded-xl bg-brand-cream/80 border border-brand-teal-500/15">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-900 block mb-2">
                      Governing Standards & Frameworks:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {service.frameworks.map((fw) => (
                        <span key={fw} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-black/10 text-brand-charcoal/80">
                          {fw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Feature Checkpoints */}
                  <div className="mb-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-900 block mb-3">
                      Core Operational Capabilities:
                    </span>
                    <ul className="flex flex-col gap-2.5">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-brand-charcoal/80 leading-relaxed">
                          <IconCheck size={14} color="#2AA6A6" className="shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverables */}
                  <div className="mb-8 pt-4 border-t border-black/8">
                    <span className="text-xs font-bold text-brand-teal-900 block mb-2">
                      Key Deliverables:
                    </span>
                    <div className="flex flex-wrap gap-2 text-[11px] text-brand-teal-800 font-medium">
                      {service.deliverables.map((del) => (
                        <span key={del} className="px-2.5 py-1 rounded-full bg-brand-teal-500/10 border border-brand-teal-500/20">
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-black/8 flex items-center justify-between">
                  <Link
                    href="/contact"
                    className={
                      service.isHot
                        ? "clay-yellow-button text-xs !py-2.5 !px-6"
                        : "clay-button clay-teal text-white text-xs !py-2.5 !px-6"
                    }
                  >
                    <span>Request Custom Scope</span>
                    <IconArrowRight size={13} />
                  </Link>

                  <span className="text-[11px] font-bold uppercase tracking-wider text-black/50">
                    SLA Guaranteed
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          4. TECHNOLOGY & LMS STACK
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 py-20">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="clay-badge clay-navy text-white mb-4">
              Technology Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
              Tools & Platforms We Master
            </h2>
            <p className="text-brand-charcoal/70 text-base mt-3">
              We leverage modern authoring software, interoperability packaging, and accessibility audit engines to integrate seamlessly into your learning ecosystem.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {technologies.map((t, idx) => (
            <ScrollReveal key={t.name} delay={idx * 50}>
              <div className="clay-surface p-5 bg-white text-center flex flex-col justify-center h-full">
                <h4 className="font-bold text-sm text-brand-teal-900 mb-1">{t.name}</h4>
                <p className="text-[11px] text-brand-charcoal/60">{t.role}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          5. ENTERPRISE SLA & GUARANTEES
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 py-16">
        <div className="clay-surface clay-navy p-10 md:p-14 text-white">
          <div className="max-w-3xl mb-10">
            <span className="clay-badge clay-terracotta mb-4">
              Enterprise Assurance
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
              Service Level Agreements (SLAs)
            </h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              We operate under formal SLAs guaranteeing academic rigor, timely delivery sprints, zero-defect quality thresholds, and bulletproof confidentiality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-white/90">
            <div className="p-5 rounded-xl bg-white/10 border border-white/10">
              <span className="font-bold text-brand-mint text-sm block mb-2">99.8% Academic Accuracy</span>
              <p className="leading-relaxed">Every question, module, and translation passes double-blind SME peer reviews before delivery to your curriculum lead.</p>
            </div>
            <div className="p-5 rounded-xl bg-white/10 border border-white/10">
              <span className="font-bold text-brand-mint text-sm block mb-2">24/7 Turnaround Capability</span>
              <p className="leading-relaxed">Our Noida delivery center operates round-the-clock across US, UK, and APAC business hours to satisfy emergency curriculum deadlines.</p>
            </div>
            <div className="p-5 rounded-xl bg-white/10 border border-white/10">
              <span className="font-bold text-brand-mint text-sm block mb-2">Clean-Room NDA Security</span>
              <p className="leading-relaxed">Your proprietary syllabus and assessment question banks remain fully secure under strict role-based access control and formal NDAs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          6. BOTTOM CTA
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 mt-12">
        <div className="clay-surface clay-teal p-10 md:p-14 text-center lg:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 text-white">
          <div className="max-w-xl">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3 font-syne">
              Need a Custom Education Solution?
            </h3>
            <p className="text-white/90 text-sm md:text-base">
              Get in touch with our solutions design group in Noida. We will prepare an initial scope evaluation, sample deliverables, and timeline estimate within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-end shrink-0">
            <Link href="/contact" className="clay-yellow-button yellow-halo text-sm !py-3.5 !px-8">
              <IconBolt size={16} color="#0A3D3D" />
              <span>Talk to Our Team</span>
            </Link>
            <Link href="/about" className="clay-button clay-navy text-white text-sm">
              <span>About Our Company</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
