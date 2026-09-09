'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { IconArrowRight, IconCheck, IconAward, IconBolt } from '@/components/icons';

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
  id: string;
  category: Category;
  title: string;
  subtitle: string;
  description: string;
  frameworks: string[];
  deliverables: string[];
  specifications: string[];
  turnaround: string;
  badge?: string;
}

const services: DetailedService[] = [
  {
    id: 'tutoring',
    category: 'Online Tutoring',
    title: 'High-Dosage Tutoring (HDT) & Live Academic Delivery',
    subtitle: '1-on-1 and Micro-Group Remediation • K-12 through Higher Education',
    description: 'Bespoke diagnostic tutoring infrastructure deployed for school districts, university departments, and EdTech platforms. Tutors are rigorously vetted subject-matter specialists matched to student psychometric diagnostics.',
    frameworks: ['Common Core', 'Texas TEKS', 'UK GCSE/A-Levels', 'CBSE/ICSE', 'IB Diploma'],
    deliverables: ['Live Whiteboard Session Telemetry', 'Bi-Weekly Growth Diagnostics', 'LMS Gradebook API Sync'],
    specifications: [
      'High-Dosage Tutoring (HDT) model driving measurable academic velocity (1.5-2 grade levels annually)',
      'Advanced STEM, Calculus, Organic Chemistry, Physics, and Humanities coverage',
      '24/7 Asynchronous homework help with guaranteed 15-minute response SLAs',
      'White-label WebRTC API integration into proprietary school portals',
      'Continuous pedagogical audio-video quality auditing and background vetting',
    ],
    turnaround: 'Immediate cohort onboarding within 5 business days',
    badge: 'HIGH DEMAND',
  },
  {
    id: 'content',
    category: 'Content Development',
    title: 'Educational Content Solutions & Standards-Aligned Pedagogy',
    subtitle: 'Standards-Aligned Question Repositories & Solution Manuals',
    description: 'Custom educational content engineered directly from primary standards. We author comprehensive lesson modules, worked solutions, and Bloom\'s Taxonomy mapped question repositories with deep pedagogical rationales.',
    frameworks: ['NGSS', 'US Common Core', 'Bloom\'s Taxonomy', 'UK National Curriculum', 'AP/College Board'],
    deliverables: ['QTI 2.1 XML Repositories', 'Educator Facilitation Guides', 'LaTeX & JSON Solution Archives'],
    specifications: [
      'Bloom\'s Revised Taxonomy mapped question items with step-by-step verified explanations',
      'Curriculum cross-walking across US State Standards, UK GCSE, and A-Levels',
      'Passage-based reading comprehension and scenario problem authoring',
      'Multimedia scriptwriting for video lectures and interactive animations',
      'Double-blind peer review process ensuring 99.8% factual and pedagogical accuracy',
    ],
    turnaround: '1,000+ items per 10 business days on rolling batch schedules',
    badge: 'UNIVERSAL ACCREDITATION',
  },
  {
    id: 'instructional',
    category: 'Instructional Design',
    title: 'Instructional Design & E-Learning Engineering',
    subtitle: 'ADDIE, SAM & Modern Learner Experience (LX) Architecture',
    description: 'Transforming dense academic materials and corporate training manuals into engaging, interactive digital modules compatible with any modern enterprise LMS infrastructure.',
    frameworks: ['ADDIE Model', 'SAM Methodology', 'Gagné’s Nine Events', 'Merrill’s First Principles'],
    deliverables: ['SCORM 1.2/2004 Packages', 'xAPI (Tin Can) Telemetry', 'Storyline 360 Source Files'],
    specifications: [
      'Interactive e-learning module development in Articulate Storyline 360 & Captivate',
      'Branching scenario logic and simulated decision-tree assessments',
      'Gamified learning progressions with milestone achievement tracks',
      'Microlearning modular architecture engineered for mobile-first workforces',
      'Plug-and-play LMS configuration for Canvas, Blackboard, Moodle, and Brightspace',
    ],
    turnaround: 'Standard 45-minute interactive module in 15-20 business days',
    badge: 'SCORM & xAPI CERTIFIED',
  },
  {
    id: 'curriculum',
    category: 'Curriculum Development',
    title: 'Curriculum Development & Scope-and-Sequence Planning',
    subtitle: 'Competency Mapping & Institutional Learning Progression',
    description: 'End-to-end curriculum architecture from gap analysis to complete instructional scope-and-sequence planning for school districts, university departments, and corporate learning academies.',
    frameworks: ['Texas TEKS Adaptation', 'Competency-Based Education', 'Universal Design for Learning (UDL)'],
    deliverables: ['Scope & Sequence Matrices', 'Curriculum Crosswalk Blueprints', 'Master Pacing Calendars'],
    specifications: [
      'Vertical and horizontal alignment mapping across multi-year grade bands',
      'State-specific standard crosswalks and remediation gap analysis',
      'Rubric design, assessment matrices, educator facilitation guides, and pacing calendars',
      'Modular syllabus architectures easily adapted for semester or trimester formats',
      'Continuous audit cycles with annual standard updates',
    ],
    turnaround: 'Full semester framework scoped in 3-4 weeks',
  },
  {
    id: 'assessment',
    category: 'Assessment Development',
    title: 'Assessment Development & Psychometric Item Banking',
    subtitle: 'Item Writing, Item Response Theory (IRT) & Distractor Analysis',
    description: 'Item authoring, banking, and psychometric validation for formative, summative, and diagnostic testing architectures with calibrated difficulty indexing and distractor rationale.',
    frameworks: ['Item Response Theory (IRT)', 'Classical Test Theory (CTT)', 'Bloom\'s Cognitive Taxonomy'],
    deliverables: ['Calibrated Item Banks', 'Distractor Rationale Documents', 'Psychometric Reliability Reports'],
    specifications: [
      'Multiple-choice, passage-based, multi-step performance tasks, and interactive drag-and-drop items',
      'Item Response Theory (IRT) calibration, distractor plausibility analysis, and bias reviews',
      'Automated grading rubric formulation, scoring criteria, and exemplar student responses',
      'Zero IP leakage clean-room banking protocols for high-stakes examinations',
    ],
    turnaround: 'Rolling batches of 500 validated items per 2-week sprint',
    badge: 'PSYCHOMETRIC RIGOR',
  },
  {
    id: 'accessibility',
    category: 'Accessibility Services',
    title: 'Accessibility Remediation & Section 508 Verification',
    subtitle: 'WCAG 2.1 & 2.2 AAA Auditing, Screen Reader Optimization & VPAT',
    description: 'Comprehensive auditing and remediation services ensuring all digital educational assets are fully inclusive, screen-reader compatible, and legally compliant with US, UK, and European standards.',
    frameworks: ['WCAG 2.1 / 2.2 AAA', 'ADA Section 508', 'EN 301 549 (EU)', 'PDF/UA Standards'],
    deliverables: ['Remediated Assets (HTML/PDF/EPUB)', 'Formal VPAT 2.4 Reports', 'Screen Reader Audit Logs'],
    specifications: [
      'JAWS, NVDA, and Apple VoiceOver screen-reader code validation and semantic landmarking',
      'Complex STEM, chemical notation, and tactile graphic MathML alt-text authoring',
      'Synchronized closed captioning, audio descriptions, and verbatim academic transcripts',
      'VPAT (Voluntary Product Accessibility Template) authoring and legal certification',
    ],
    turnaround: 'Up to 500 asset pages or 20 video hours remediated per week',
    badge: 'WCAG 2.2 AAA AUDITED',
  },
  {
    id: 'ebook',
    category: 'E-Book Publishing',
    title: 'E-Book Publishing & Multi-Format Prepress Engineering',
    subtitle: 'EPUB3 Reflowable & Fixed, Typesetting & Interactive Media',
    description: 'Digital prepress, composition, and conversion for educational publishers and academic institutions seeking worldwide distribution across Kindle, Apple Books, VitalSource, and Google Play.',
    frameworks: ['IDPF EPUB 3.2', 'DAISY Accessible Audio', 'MathML 3.0', 'ONIX 3.0 Metadata'],
    deliverables: ['EPUB3 Master Files', 'Print-Ready PDF Masters', 'Multi-Platform Distribution Packages'],
    specifications: [
      'Reflowable and fixed-layout EPUB3 conversion with responsive typography and MathJax',
      'Interactive media embedding: audio read-aloud, video widgets, and interactive quizzes',
      'Typesetting, XML workflow transformation, and ONIX metadata structuring',
      'Pre-flight quality assurance across 20+ dedicated e-reader hardware profiles',
    ],
    turnaround: 'Standard 400-page academic monograph converted within 7-10 business days',
  },
  {
    id: 'ai',
    category: 'AI Data Solutions',
    title: 'Pedagogical AI Data Solutions & Human-in-the-Loop RLHF',
    subtitle: 'Domain Expert Annotation, Hallucination Audits & Reasoning Corpora',
    description: 'High-precision educational data annotation, domain prompt engineering, and LLM reasoning evaluation powered by our qualified network of 400+ Master\'s and Ph.D. subject matter specialists.',
    frameworks: ['RLHF Alignment', 'DPO Ranking', 'Taxonomy Categorization', 'Hallucination Auditing'],
    deliverables: ['Cleaned JSONL Corpora', 'Token-Level Annotations', 'Inter-Annotator Agreement Logs'],
    specifications: [
      'STEM, Humanities, and Multilingual dataset annotation with multi-step reasoning validation',
      'RLHF (Reinforcement Learning from Human Feedback) ranking and safety alignment',
      'Factual consistency auditing, pedagogical hallucination grading, and source attribution',
      'Custom educational taxonomies, rubric-based model evaluation, and prompt benchmark design',
    ],
    turnaround: '50,000+ verified prompt-response pairs per sprint',
    badge: 'ENTERPRISE AI',
  },
];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredServices = activeCategory === 'All'
    ? services
    : services.filter(s => s.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#FAFBF9] text-[#111827] pb-24">
      
      {/* ───────────────────────────────────────────────────────
          1. EDITORIAL HEADER BANNER
      ──────────────────────────────────────────────────────── */}
      <section className="relative border-b-architectural bg-white pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="editorial-kicker">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D5C5C]" />
                PRACTICE CATALOG // ENTERPRISE CAPABILITIES
              </span>
              <span className="editorial-badge-yellow">
                <IconAward size={12} />
                ISO 9001:2015 CERTIFIED
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif tracking-tight text-[#072626] leading-[1.12] mb-6">
              Enterprise educational practices & solutions.
            </h1>

            <p className="text-[#4B5563] text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
              We design, author, and deploy accredited curriculum infrastructure for school districts, university provosts, publishing consortia, and EdTech platforms globally.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#0D5C5C]">
              <span className="editorial-badge">8 Core Practice Areas</span>
              <span className="editorial-badge">400+ In-House SMEs</span>
              <span className="editorial-badge">99.4% SLA Adherence</span>
              <span className="editorial-badge">Clean-Room NDA Security</span>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. ARCHITECTURAL CATEGORY FILTER
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 pt-10 pb-6">
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none flex-nowrap md:flex-wrap">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0A3D3D] text-white border-[#0A3D3D]'
                    : 'bg-white text-[#4B5563] border-architectural hover:border-[#0A3D3D]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          3. ARCHITECTURAL SPECIFICATION CARDS GRID
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((service) => (
            <div 
              key={service.id} 
              id={service.id}
              className="bg-white border-architectural rounded-sm p-8 sm:p-10 flex flex-col justify-between shadow-sm transition-all hover:border-[#0A3D3D]"
            >
              <div>
                
                {/* Header Meta */}
                <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b-architectural">
                  <span className="text-xs font-bold text-[#0D5C5C] tracking-wider uppercase font-mono">
                    {service.category}
                  </span>
                  {service.badge && (
                    <span className="editorial-badge">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <h2 className="text-2xl sm:text-3xl font-normal font-serif text-[#072626] mb-2">
                  {service.title}
                </h2>
                <div className="text-xs font-semibold text-[#0D5C5C] mb-4">
                  {service.subtitle}
                </div>

                <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Governing Frameworks */}
                <div className="mb-6 p-4 rounded bg-[#FAFBF9] border-architectural">
                  <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#072626] block mb-2">
                    Governing Standards & Frameworks:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.frameworks.map((fw) => (
                      <span key={fw} className="text-[0.6875rem] font-medium px-2 py-0.5 rounded bg-white border-architectural text-[#374151]">
                        {fw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Operational Capabilities */}
                <div className="mb-6 space-y-2">
                  <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#072626] block mb-2">
                    Core Operational Capabilities:
                  </span>
                  {service.specifications.map((spec, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#374151]">
                      <IconCheck size={14} className="text-[#0D5C5C] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Card Footer Deliverable Specs */}
              <div className="pt-6 border-t-architectural space-y-4">
                <div className="p-3 bg-[#FAFBF9] border-architectural rounded text-xs">
                  <div className="font-semibold text-[#072626] mb-1">Standard Deliverables:</div>
                  <div className="text-[#4B5563]">{service.deliverables.join(' • ')}</div>
                  <div className="mt-2 text-[0.6875rem] text-[#0D5C5C] font-semibold">
                    Turnaround: {service.turnaround}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Link 
                    href="/contact"
                    className="btn-signal-yellow text-xs !py-2.5 !px-5"
                  >
                    <span>Request Proposal Scope</span>
                    <IconArrowRight size={14} />
                  </Link>

                  <span className="text-xs text-[#6B7280] font-mono">
                    REF: VAIDIK-{service.id.toUpperCase()}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          4. PROCUREMENT REASSURANCE BANNER
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-12">
        <div className="bg-[#0A3D3D] text-white p-8 sm:p-12 rounded border-architectural flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#FFE600] uppercase block mb-2">
              BESPOKE INSTITUTIONAL CONTRACTING
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal font-serif text-white mb-2">
              Require a custom multi-disciplinary delivery scope?
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Our academic solutions directors can structure blended service agreements combining High-Dosage Tutoring, question bank authoring, and accessibility remediation under a unified SLA.
            </p>
          </div>

          <Link 
            href="/contact"
            className="btn-signal-yellow shrink-0 text-sm"
          >
            <span>Consult Solutions Architect</span>
            <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

    </main>
  );
}
