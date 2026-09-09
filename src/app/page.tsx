'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconPhone,
  IconMail,
  IconLocation,
  IconAward,
  IconBolt,
  IconSparkle,
} from '@/components/icons';

/* ===== HERO SHOWCASE DATA ===== */
type HeroPractice = 'tutoring' | 'content' | 'ai';

interface PracticeConfig {
  kicker: string;
  director: string;
  qualification: string;
  metric: string;
  metricLabel: string;
  currentScope: string;
  completionRate: number;
  slaCommitment: string;
}

const practiceConfigs: Record<HeroPractice, PracticeConfig> = {
  tutoring: {
    kicker: 'PRACTICE 01 // HIGH-DOSAGE TUTORING',
    director: 'Dr. Ashish Garg',
    qualification: 'Founding Academic Director (Ph.D. Education & Mathematics)',
    metric: '+48%',
    metricLabel: 'Learning Velocity Gain',
    currentScope: 'Active K-12 Remedial & STEM Intervention Cohorts',
    completionRate: 98.4,
    slaCommitment: '< 15 min live substitute tutor dispatch SLA',
  },
  content: {
    kicker: 'PRACTICE 02 // CURRICULUM & INSTRUCTIONAL DESIGN',
    director: 'Elena Rostova',
    qualification: 'Principal LX Architect (M.Ed., Certified ADDIE Practitioner)',
    metric: '99.8%',
    metricLabel: 'Double-Blind QA Precision',
    currentScope: 'US Common Core, NGSS & Texas TEKS Courseware',
    completionRate: 99.2,
    slaCommitment: 'SCORM 1.2/2004 & xAPI zero-defect export guarantee',
  },
  ai: {
    kicker: 'PRACTICE 03 // PEDAGOGICAL AI & RLHF ANNOTATION',
    director: 'Marcus Vance',
    qualification: 'Head of Cognitive Evaluation & Human-in-the-Loop Labs',
    metric: '10M+',
    metricLabel: 'Validated Semantic Tokens',
    currentScope: 'Multi-Turn Academic Reasoning & Hallucination Audits',
    completionRate: 99.6,
    slaCommitment: 'Domain SME-verified prompt ranking with clean-room NDA',
  },
};

/* ===== 8 CORE ENTERPRISE PRACTICES ===== */
interface ServiceItem {
  id: string;
  index: string;
  category: 'tutoring' | 'content' | 'compliance' | 'ai';
  title: string;
  scope: string;
  description: string;
  specifications: string[];
  deliverables: string;
  turnaround: string;
  complianceBadge: string;
}

const enterpriseServices: ServiceItem[] = [
  {
    id: 'tutoring',
    index: '01',
    category: 'tutoring',
    title: 'High-Dosage Tutoring (HDT) & Live Academic Delivery',
    scope: '1-on-1 & Micro-Group Remediation • K-12 to University Level',
    description: 'Bespoke diagnostic tutoring infrastructure deployed for school districts and higher education platforms. Tutors are rigorously vetted subject-matter specialists matched to student psychometric diagnostics.',
    specifications: [
      'High-Dosage Tutoring (HDT) framework proven to accelerate learning gains by 1.5-2 grade levels annually',
      'STEM, Advanced Placement (AP), International Baccalaureate (IB), and Test Prep (SAT/ACT/GRE)',
      '24/7 On-Demand Doubt Clearing with live whiteboard and equation rendering',
      'White-label WebRTC API integration into proprietary school or LMS portals',
    ],
    deliverables: 'Live sessions, session logs, progress analytics, diagnostic growth reports',
    turnaround: 'Continuous 24/7 delivery with immediate substitute staffing',
    complianceBadge: 'FERPA & COPPA Compliant',
  },
  {
    id: 'content',
    index: '02',
    category: 'content',
    title: 'Educational Content Solutions & Standards-Aligned Pedagogy',
    scope: 'Question Banks • Solution Manuals • Bloom\'s Taxonomy Mapping',
    description: 'Custom curriculum-aligned content engineering across US Common Core, NGSS, Texas TEKS, UK GCSE, A-Levels, IB, and Indian CBSE boards. Authored by certified domain educators with full pedagogical rationales.',
    specifications: [
      'Bloom\'s Revised Taxonomy mapped question items with step-by-step verified explanations',
      'Scenario-based problem sets, real-world case studies, and interactive simulations',
      'Textbook solution manual authoring and continuous curriculum cross-mapping',
      'Multi-tiered peer inspection ensuring 99.8% factual and pedagogical precision',
    ],
    deliverables: 'QTI 2.1 XML, LaTeX source, JSON question repositories, Word/PDF formats',
    turnaround: '1,000+ items per 10 business days on rolling batch schedules',
    complianceBadge: 'Universal Standards Alignment',
  },
  {
    id: 'instructional',
    index: '03',
    category: 'content',
    title: 'Instructional Design & E-Learning Engineering',
    scope: 'ADDIE, SAM & Agile LX • LMS-Ready Courseware',
    description: 'Transform complex academic syllabi and enterprise corporate training manuals into dynamic, interactive, learner-centered digital modules compatible with any modern LMS framework.',
    specifications: [
      'Articulate Storyline 360, Rise, Adobe Captivate, and HTML5 responsive development',
      'SCORM 1.2, SCORM 2004 4th Edition, xAPI (Tin Can), and cmi5 interoperability',
      'Branching decision scenarios, gamified competency paths, and formative knowledge checks',
      'Microlearning modular architecture engineered for mobile-first professional workforces',
    ],
    deliverables: 'SCORM/xAPI packages, editable source files, course blueprints, storyboard scripts',
    turnaround: 'Standard 45-minute interactive module delivered in 15-20 business days',
    complianceBadge: 'SCORM & xAPI Certified',
  },
  {
    id: 'curriculum',
    index: '04',
    category: 'content',
    title: 'Curriculum Development & Scope-and-Sequence Architecture',
    scope: 'Institutional Gap Analysis • Competency Progression Frameworks',
    description: 'Comprehensive curriculum architecture from needs analysis to complete instructional scope-and-sequence planning for school districts, university consortia, and training organizations.',
    specifications: [
      'Competency-based learning progression architecture from foundational to mastery tiers',
      'State-specific standards cross-walking (TEKS, NGSS, Common Core, Cambridge International)',
      'Rubric design, assessment matrices, educator facilitation guides, and pacing calendars',
      'Annual curriculum audit and continuous alignment update cycles',
    ],
    deliverables: 'Scope & sequence matrices, educator master guides, student pathway roadmaps',
    turnaround: 'Full semester curriculum framework scoped within 3-4 weeks',
    complianceBadge: 'Accredited Curriculum Design',
  },
  {
    id: 'assessment',
    index: '05',
    category: 'compliance',
    title: 'Assessment Development & Psychometric Item Banking',
    scope: 'Item Writing • Item Response Theory (IRT) • Distractor Analysis',
    description: 'Item authoring, banking, and psychometric validation for formative, summative, and diagnostic testing architectures with calibrated difficulty indexing and distractor rationale.',
    specifications: [
      'Multiple-choice, passage-based, multi-step performance tasks, and interactive drag-and-drop items',
      'Item Response Theory (IRT) calibration, distractor plausibility analysis, and bias reviews',
      'Automated grading rubric formulation, scoring criteria, and exemplar student responses',
      'Zero IP leakage clean-room banking protocols for high-stakes examinations',
    ],
    deliverables: 'Calibrated item banks, metadata tags, answer rationales, psychometric summaries',
    turnaround: 'Rolling batches of 500 validated items per 2-week sprint',
    complianceBadge: 'Psychometric Rigor',
  },
  {
    id: 'accessibility',
    index: '06',
    category: 'compliance',
    title: 'Accessibility Remediation & Section 508 Verification',
    scope: 'WCAG 2.1 & 2.2 AAA Audits • Screen Reader Optimization • VPAT',
    description: 'Comprehensive auditing and remediation services ensuring all digital educational assets are fully inclusive, screen-reader compatible, and legally compliant with US, UK, and European standards.',
    specifications: [
      'JAWS, NVDA, and Apple VoiceOver screen-reader code validation and semantic landmarking',
      'Complex STEM, chemical notation, and tactile graphic MathML alt-text authoring',
      'Synchronized closed captioning, audio descriptions, and verbatim academic transcripts',
      'VPAT (Voluntary Product Accessibility Template) authoring and legal certification',
    ],
    deliverables: 'Remediated HTML5/PDF/ePub files, VPAT documentation, compliance audit logs',
    turnaround: 'Up to 500 asset pages or 20 video hours remediated per week',
    complianceBadge: 'WCAG 2.2 AAA Verified',
  },
  {
    id: 'ebook',
    index: '07',
    category: 'content',
    title: 'E-Book Publishing & Multi-Format Prepress Engineering',
    scope: 'EPUB3 Reflowable & Fixed • Interactive Media • Typesetting',
    description: 'Digital prepress, composition, and conversion for educational publishers and academic institutions seeking worldwide distribution across Kindle, Apple Books, VitalSource, and Google Play.',
    specifications: [
      'Reflowable and fixed-layout EPUB3 conversion with responsive typography and MathJax',
      'Interactive media embedding: audio read-aloud, video widgets, and interactive quizzes',
      'Typesetting, XML workflow transformation, and ONIX metadata structuring',
      'Pre-flight quality assurance across 20+ dedicated e-reader hardware profiles',
    ],
    deliverables: 'EPUB3, MOBI/KPF, print-ready PDF, interactive web-reader packages',
    turnaround: 'Standard 400-page academic monograph converted within 7-10 business days',
    complianceBadge: 'EPUB3 / ONIX Standard',
  },
  {
    id: 'ai',
    index: '08',
    category: 'ai',
    title: 'Pedagogical AI Data Annotation & Human-in-the-Loop RLHF',
    scope: 'RLHF Ranking • Hallucination Auditing • STEM Knowledge Corpora',
    description: 'High-precision educational data annotation, domain prompt engineering, and LLM reasoning evaluation powered by our qualified network of 400+ Master\'s and Ph.D. subject matter specialists.',
    specifications: [
      'STEM, Humanities, and Multilingual dataset annotation with multi-step reasoning validation',
      'RLHF (Reinforcement Learning from Human Feedback) ranking and safety alignment',
      'Factual consistency auditing, pedagogical hallucination grading, and source attribution',
      'Custom educational taxonomies, rubric-based model evaluation, and prompt benchmark design',
    ],
    deliverables: 'Cleaned JSONL corpora, token-level annotations, inter-annotator agreement metrics',
    turnaround: 'Scalable throughput of 50,000+ verified prompt-response pairs per sprint',
    complianceBadge: 'Clean-Room NDA & SOC 2 Aligned',
  },
];

/* ===== OPERATIONAL PIPELINE STEPS ===== */
const operationalPipeline = [
  {
    step: '01',
    phase: 'DIAGNOSTIC SCOPING',
    title: 'Pedagogical & Technical Audit',
    summary: 'Our academic architects conduct an exhaustive pedagogical audit of your syllabus, target learner personas, LMS architecture, and regional regulatory standards.',
    specs: ['Syllabus Gap Analysis', 'LMS Protocol Mapping (SCORM/xAPI)', 'Bloom\'s Taxonomy Baseline', 'SLA & Turnaround Formulation'],
  },
  {
    step: '02',
    phase: 'FRAMEWORK DESIGN',
    title: 'Pedagogical Blueprinting & Pilot Prototype',
    summary: 'We author comprehensive scope-and-sequence blueprints, item specification rubrics, and interactive module storyboards for stakeholder sign-off prior to volume rollout.',
    specs: ['Storyboard & Script Review', 'Psychometric Item Matrices', 'Interactive Widget Prototyping', 'Style Guide & Taxonomy Lock'],
  },
  {
    step: '03',
    phase: 'PRODUCTION & VERIFICATION',
    title: 'Double-Blind SME Authoring & QA Inspection',
    summary: 'Content is authored exclusively by vetted subject matter specialists (Master\'s/Ph.D.) and subjected to an independent double-blind peer inspection pipeline.',
    specs: ['SME Domain Authoring', 'Double-Blind Peer Review', 'WCAG 2.2 AAA Screen-Reader Check', 'Psychometric Distractor Calibration'],
  },
  {
    step: '04',
    phase: 'DEPLOYMENT & GOVERNANCE',
    title: 'LMS Packaging & SLA Maintenance',
    summary: 'Packaged into validated SCORM/xAPI bundles, API endpoints, or direct LMS imports. Governed by bilateral clean-room NDAs and 24/7 dedicated account oversight.',
    specs: ['LMS Validation & Push', 'Clean-Room NDA Attestation', '24/7 Urgent Turnaround Desk', 'Annual Standard Updates'],
  },
];

/* ===== INDUSTRY SECTOR DOSSIER ===== */
const industrySectors = [
  {
    code: 'SEC-01',
    title: 'K-12 School Districts',
    headline: 'Accelerating Remediation & State Standards Alignment',
    description: 'High-dosage tutoring intervention programs, state-standards aligned question banks (TEKS, Common Core), and remedial STEM content engineered to close achievement gaps.',
    deliverable: 'HDT Tutoring Cohorts, Question Banks, Diagnostic Progress Dashboards',
    footprint: '150+ Districts Supported Nationwide',
  },
  {
    code: 'SEC-02',
    title: 'Higher Education Institutions',
    headline: 'Asynchronous Courseware & Accessibility Compliance',
    description: 'Online degree program design, asynchronous lecture transcription, MathML accessibility remediation, and complete LMS course migration across Canvas, Blackboard, and Moodle.',
    deliverable: 'Accredited Courseware, VPAT Certification, MathML Accessible Assets',
    footprint: '45+ Universities & Colleges',
  },
  {
    code: 'SEC-03',
    title: 'EdTech Scale-Ups & Platforms',
    headline: 'High-Velocity Content Scaling & Live Tutoring APIs',
    description: 'White-label live tutoring staffing, automated assessment pipelines, real-time homework-help resolution, and scalable content production to support rapid subscriber expansion.',
    deliverable: 'WebRTC Tutoring APIs, 10,000+ Item Banks, 24/7 SME Support Desks',
    footprint: '80+ EdTech Partners Globally',
  },
  {
    code: 'SEC-04',
    title: 'Educational Publishers',
    headline: 'Prepress Composition, Solutions Manuals & EPUB3',
    description: 'Authoring complete textbook solution manuals, question banks, ancillary instructor guides, and multi-format EPUB3 fixed and reflowable eBook conversions.',
    deliverable: 'Instructor Manuals, EPUB3 Digital Editions, QTI Item Repositories',
    footprint: '2M+ Academic Pages Authored',
  },
  {
    code: 'SEC-05',
    title: 'Corporate Enterprises & L&D',
    headline: 'Workforce Upskilling & Interactive Compliance Learning',
    description: 'Microlearning modules, branching decision-making scenarios, regulatory compliance training, and executive skill assessment tailored for global workforces.',
    deliverable: 'SCORM/xAPI Interactive Modules, Knowledge Checks, Executive Analytics',
    footprint: '90+ Enterprise Programs Deployed',
  },
  {
    code: 'SEC-06',
    title: 'Pedagogical AI & Foundation Labs',
    headline: 'Human-in-the-Loop RLHF & Domain Knowledge Benchmarks',
    description: 'Vetted Master\'s and Ph.D. annotators providing multi-turn reasoning evaluation, STEM problem validation, hallucination grading, and clean-room training corpora generation.',
    deliverable: 'Token-Level Annotations, Safety Ranking Matrices, Domain Evaluation Sets',
    footprint: '10M+ Domain Tokens Labeled',
  },
];

/* ===== STRATEGIC COMPARISON MATRIX ===== */
const comparisonCriteria = [
  {
    factor: 'Subject Matter Specialization',
    vaidik: '400+ vetted Master\'s & Ph.D. SMEs across STEM, Humanities & Languages on dedicated assignment.',
    inHouse: 'Severely limited by geographic talent pool and high domestic recruiting lag.',
    freelance: 'Unverified self-reported resumes with high variance in pedagogical accuracy.',
  },
  {
    factor: 'Quality Assurance Protocol',
    vaidik: 'Mandatory double-blind peer review, psychometric difficulty calibration & WCAG 2.2 AAA audit.',
    inHouse: 'Requires expensive internal review teams that create operational bottlenecks.',
    freelance: 'Zero systematic peer QA; responsibility falls entirely on internal staff.',
  },
  {
    factor: 'Speed to Scale & Throughput',
    vaidik: 'Immediate deployment of 5 to 50+ specialized SMEs within 48-72 business hours.',
    inHouse: '3 to 6 month recruitment, onboarding, and benefit provisioning cycle.',
    freelance: 'High freelancer drop-out rate and unpredictable delivery timelines.',
  },
  {
    factor: 'Compliance & IP Protection',
    vaidik: 'Strict bilateral clean-room NDAs, ISO 9001:2015 certified delivery center, full work-for-hire IP transfer.',
    inHouse: 'Full control but high legal and HR overhead.',
    freelance: 'High risk of intellectual property leakage and unauthorized data reuse.',
  },
  {
    factor: 'Total Cost of Engagement',
    vaidik: 'Predictable per-unit or fixed-retainer model with up to 55-60% operational savings.',
    inHouse: 'Heavy fixed costs: full-time salaries, benefits, office space, and software seats.',
    freelance: 'Hidden project management overhead and costly rework cycles.',
  },
];

/* ===== INSTITUTIONAL ENDORSEMENTS ===== */
const endorsements = [
  {
    quote: 'Vaidik\'s high-dosage tutoring team integrated directly into our student portal within two weeks. Their pedagogical rigor and diagnostic reporting have helped over 14,000 of our students achieve measurable gains in high-school algebra.',
    author: 'Dr. Katherine Reynolds',
    title: 'Associate Superintendent of Curriculum & Instruction',
    institution: 'Metropolitan Public School District',
    focus: 'High-Dosage Tutoring Delivery',
  },
  {
    quote: 'Converting our flagship medical textbook catalog into accessible EPUB3 with complex MathML and audio descriptions was a massive technical undertaking. Vaidik delivered 1,800 complex figures with zero accessibility defects on our first audit.',
    author: 'Arthur Vance',
    title: 'Vice President of Digital Publishing Operations',
    institution: 'Leading Academic Press Consortium',
    focus: 'WCAG 2.2 AAA & EPUB3 Conversion',
  },
  {
    quote: 'When evaluating LLM reasoning across graduate-level physics and organic chemistry, off-the-shelf crowd workers fail. Vaidik\'s Ph.D. subject matter specialists provided the depth, precision, and rubric consistency our foundation model required.',
    author: 'Siddharth Mehta',
    title: 'Head of AI Alignment & Data Operations',
    institution: 'Frontier AI Research Laboratory',
    focus: 'RLHF & Pedagogical Dataset Engineering',
  },
];

/* ===== FREQUENTLY ASKED QUESTIONS ===== */
const enterpriseFaqs = [
  {
    q: 'How does Vaidik guarantee academic accuracy across advanced, specialized domains?',
    a: 'Every educational asset passes through our documented three-tier quality assurance matrix. First, an SME holding a Master\'s or Ph.D. in that exact domain authors the material. Second, a senior peer reviewer conducts an independent double-blind review verifying logical precision and Bloom\'s Taxonomy mapping. Third, quality engineers verify technical standards (formatting, MathML, QTI, or SCORM packaging).',
  },
  {
    q: 'Can your team deliver directly into our LMS or custom platform?',
    a: 'Yes. We routinely deliver into Canvas, Blackboard, Moodle, Brightspace, and proprietary custom platforms. All e-learning modules are packaged and validated in SCORM 1.2, SCORM 2004 4th Edition, xAPI (Tin Can), or cmi5 formats to ensure plug-and-play interoperability.',
  },
  {
    q: 'How does the High-Dosage Tutoring (HDT) intervention model function for school districts?',
    a: 'High-Dosage Tutoring consists of frequent, structured 1-on-1 or 1-to-3 tutor-student sessions held at least three times weekly during the regular academic calendar. We supply vetted subject tutors, diagnostic baseline assessments, session tracking dashboards, and bi-weekly progress reports delivered to school administrators.',
  },
  {
    q: 'What is your turnaround SLA for large-scale content projects?',
    a: 'Because we maintain an in-house core of 400+ subject specialists in our Noida delivery center operating across global timezones, we scale rapidly. Standard question banks (1,000+ items with complete solutions) are typically delivered within 10 to 14 business days via rolling batch schedules.',
  },
  {
    q: 'What accessibility standards do your remediation services comply with?',
    a: 'We remediate content to full WCAG 2.1 and WCAG 2.2 AA and AAA standards, as well as US ADA Section 508. This includes screen-reader optimization for JAWS, NVDA, and VoiceOver, MathML authoring for scientific notation, closed captioning with 99%+ accuracy, and comprehensive VPAT documentation.',
  },
  {
    q: 'How do you safeguard our intellectual property and proprietary curriculum?',
    a: 'All engagements are governed by comprehensive bilateral NDAs. Our delivery center operates under ISO 9001:2015 certified quality frameworks with role-based access control, encrypted transmission, clean-room workstation policies, and complete work-for-hire assignment transferring 100% of IP rights to your institution upon delivery.',
  },
];

/* ===== MAIN HOMEPAGE COMPONENT ===== */
export default function HomePage() {
  const [activePractice, setActivePractice] = useState<HeroPractice>('tutoring');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const practice = practiceConfigs[activePractice];

  const filteredServices = activeCategory === 'all'
    ? enterpriseServices
    : enterpriseServices.filter(s => s.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#FAFBF9] text-[#111827] overflow-x-hidden">

      {/* ─────────────────────────────────────────────────────────
          1. HERO SECTION: ASYMMETRIC ARCHITECTURAL LAYOUT
      ────────────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b-architectural">
        {/* Architectural Grid Background */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#0A3D3D 1px, transparent 1px), linear-gradient(90deg, #0A3D3D 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />

        <div className="max-w-[1320px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Authoritative Editorial Copy */}
            <div className="lg:col-span-7 flex flex-col items-start">
              
              {/* Institutional Kicker */}
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="editorial-kicker">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0D5C5C]" />
                  EST. 2018 // NOIDA GLOBAL DELIVERY CENTER
                </span>
                <span className="editorial-badge-yellow">
                  <IconAward size={12} />
                  ISO 9001:2015 CERTIFIED
                </span>
              </div>

              {/* Dignified Serif Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-tight text-[#072626] font-serif leading-[1.12] mb-6">
                The operational backbone for{' '}
                <span className="italic-accent text-[#0D5C5C]">global curriculum</span>, high-dosage tutoring, and{' '}
                <span className="italic-accent text-[#0D5C5C]">pedagogical AI</span>.
              </h1>

              {/* Subtitle with Enterprise Tone */}
              <p className="text-[#4B5563] text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl font-normal">
                Vaidik delivers accredited educational infrastructure to EdTech platforms, publishing houses, school districts, and AI labs worldwide. 400+ vetted subject matter experts, double-blind peer review, and 99.4% SLA adherence.
              </p>

              {/* Procurement CTAs */}
              <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
                <Link 
                  href="/contact" 
                  className="btn-signal-yellow"
                >
                  <span>Request Scoping Consultation</span>
                  <IconArrowRight size={16} />
                </Link>

                <a 
                  href="#services" 
                  className="btn-consulting-secondary"
                >
                  <span>Explore 8 Practice Areas</span>
                </a>
              </div>

              {/* Live Institutional SLA Bar */}
              <div className="w-full pt-6 border-t-architectural grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                <div>
                  <div className="text-2xl font-bold text-[#072626] font-serif tabular-nums">400+</div>
                  <div className="text-xs text-[#4B5563] font-medium uppercase tracking-wider mt-0.5">Vetted SMEs</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#072626] font-serif tabular-nums">24/7</div>
                  <div className="text-xs text-[#4B5563] font-medium uppercase tracking-wider mt-0.5">Noida Center</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#072626] font-serif tabular-nums">99.8%</div>
                  <div className="text-xs text-[#4B5563] font-medium uppercase tracking-wider mt-0.5">QA Precision</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#072626] font-serif tabular-nums">WCAG 2.2</div>
                  <div className="text-xs text-[#4B5563] font-medium uppercase tracking-wider mt-0.5">AAA Audited</div>
                </div>
              </div>

            </div>

            {/* Right Column: Architectural Visual Frame & Practice Dossier */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="bg-white border-architectural rounded-sm shadow-sm overflow-hidden">
                
                {/* Visual Header Ledger */}
                <div className="px-4 py-3 bg-[#F4F6F3] border-b-architectural flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0A3D3D] tracking-wider uppercase">
                    Delivery Dossier // Academic Leadership
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-medium text-[#0D5C5C]">
                    <span className="w-2 h-2 rounded-full bg-[#2AA6A6] animate-pulse" />
                    LIVE FACILITY
                  </span>
                </div>

                {/* Bespoke Image Asset */}
                <div className="relative aspect-[16/11] w-full bg-[#0A3D3D]">
                  <Image 
                    src="/images/vaidik-hero-academic.jpg" 
                    alt="Vaidik Academic Leadership & Curriculum Architects in modern pavilion" 
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072626]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-xs font-medium text-white/90">
                      Vaidik Academic Operations Center • Sector 62, Noida, India
                    </p>
                  </div>
                </div>

                {/* Practice Switcher Tabs */}
                <div className="p-4 border-b-architectural bg-white">
                  <div className="flex items-center gap-1.5 p-1 bg-[#F4F6F3] rounded border-architectural">
                    {(['tutoring', 'content', 'ai'] as HeroPractice[]).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActivePractice(tab)}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded transition-all ${
                          activePractice === tab
                            ? 'bg-[#0A3D3D] text-white shadow-sm'
                            : 'text-[#4B5563] hover:text-[#0A3D3D]'
                        }`}
                      >
                        {tab === 'tutoring' ? 'Tutoring' : tab === 'content' ? 'Curriculum' : 'AI Lab'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Practice Detail Dossier */}
                <div className="p-5 bg-white space-y-4">
                  <div>
                    <div className="text-[0.6875rem] font-bold tracking-wider text-[#0D5C5C] uppercase mb-1">
                      {practice.kicker}
                    </div>
                    <div className="font-serif text-lg font-semibold text-[#072626]">
                      {practice.director}
                    </div>
                    <div className="text-xs text-[#4B5563]">
                      {practice.qualification}
                    </div>
                  </div>

                  {/* Highlight Metric Ledger */}
                  <div className="p-3 bg-[#FAFBF9] border-architectural rounded flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-[#0A3D3D] font-serif tabular-nums">
                        {practice.metric}
                      </div>
                      <div className="text-xs text-[#4B5563] font-medium">
                        {practice.metricLabel}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-[#0D5C5C] tabular-nums">
                        {practice.completionRate}% SLA Adherence
                      </div>
                      <div className="text-[0.6875rem] text-[#6B7280]">
                        Rolling 90-Day Metric
                      </div>
                    </div>
                  </div>

                  {/* Operational Commitment */}
                  <div className="pt-2 text-xs text-[#374151] flex items-start gap-2">
                    <span className="text-[#0D5C5C] font-bold">SLA:</span>
                    <span>{practice.slaCommitment}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          2. INSTITUTIONAL CLIENT ROSTER & ACCREDITATION
      ────────────────────────────────────────────────────────── */}
      <section className="py-12 bg-white border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D5C5C]">
                Institutional Trust
              </p>
              <h2 className="text-lg font-semibold text-[#072626] font-serif">
                Trusted by Leading EdTech Platforms, Global Publishers & School Districts
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="editorial-badge">SOC 2 Type II Aligned</span>
              <span className="editorial-badge">ISO 9001:2015</span>
              <span className="editorial-badge">WCAG 2.2 AAA</span>
            </div>
          </div>

          {/* Clean Editorial Partner Names Ticker / Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center text-center">
            {[
              { name: 'Chegg', desc: 'SME Subject Solutions' },
              { name: 'Brainly', desc: 'Live Academic Delivery' },
              { name: 'Pearson', desc: 'Curriculum & Item Banks' },
              { name: 'Scholastic', desc: 'EPUB3 & Prepress' },
              { name: 'McGraw Hill', desc: 'Accessibility Remediation' },
              { name: 'Wiley', desc: 'Instructional Design' },
            ].map((partner) => (
              <div 
                key={partner.name}
                className="p-4 rounded border-architectural bg-[#FAFBF9] flex flex-col items-center justify-center text-center transition-colors hover:border-[#0A3D3D]"
              >
                <span className="text-lg font-bold font-serif text-[#0A3D3D] tracking-tight">
                  {partner.name}
                </span>
                <span className="text-[0.6875rem] text-[#6B7280] mt-0.5">
                  {partner.desc}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          3. INSTITUTIONAL SCALE & CAPACITY LEDGER
      ────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#FAFBF9] border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-3xl mb-14">
            <span className="editorial-kicker mb-2">
              CAPACITY LEDGER // ESTABLISHED 2018
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              Institutional capacity designed for enterprise procurement.
            </h2>
            <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed">
              Procurement teams choose Vaidik when single-freelancer marketplaces cannot meet rigorous SLAs, or when building internal instructional teams creates unsustainable payroll drag.
            </p>
          </div>

          {/* 4-Column Architectural Ledger */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-architectural bg-white divide-y lg:divide-y-0 lg:divide-x divide-[rgba(10,61,61,0.12)] shadow-sm">
            
            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D5C5C] mb-2">
                  CLIENT PARTNERSHIPS
                </div>
                <div className="text-4xl sm:text-5xl font-normal font-serif text-[#072626] tabular-nums mb-3">
                  500+
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Active B2B contracts across university systems, state-level school districts, and global educational publishers.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t-architectural text-xs text-[#0D5C5C] font-semibold">
                98.6% Contract Renewal Rate
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D5C5C] mb-2">
                  SUBJECT SPECIALISTS
                </div>
                <div className="text-4xl sm:text-5xl font-normal font-serif text-[#072626] tabular-nums mb-3">
                  400+
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Full-time Master&apos;s and Ph.D. subject matter experts stationed at our Noida facility spanning STEM, Humanities, and Languages.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t-architectural text-xs text-[#0D5C5C] font-semibold">
                Double-Blind Peer Review SLA
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D5C5C] mb-2">
                  CURRICULUM DELIVERED
                </div>
                <div className="text-4xl sm:text-5xl font-normal font-serif text-[#072626] tabular-nums mb-3">
                  2M+
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Academic pages, interactive LMS modules, and psychometrically validated item banks authored and certified.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t-architectural text-xs text-[#0D5C5C] font-semibold">
                99.8% Factual Precision
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0D5C5C] mb-2">
                  GLOBAL REACH
                </div>
                <div className="text-4xl sm:text-5xl font-normal font-serif text-[#072626] tabular-nums mb-3">
                  25+
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Jurisdictions served across North America, United Kingdom, European Union, Middle East, and Asia-Pacific.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t-architectural text-xs text-[#0D5C5C] font-semibold">
                24/7 Multi-Timezone Delivery
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          4. CORE 8 PRACTICE AREAS (ARCHITECTURAL CATALOG)
      ────────────────────────────────────────────────────────── */}
      <section id="services" className="py-24 bg-white border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <span className="editorial-kicker mb-2">
                PRACTICE CATALOG // 8 SPECIALIZED DISCIPLINES
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
                Full-spectrum educational capability with documented delivery SLAs.
              </h2>
              <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed">
                Every service is governed by specialized technical specifications, dedicated project managers, and verifiable quality benchmarks.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Practices (8)' },
                { id: 'tutoring', label: 'Tutoring Delivery' },
                { id: 'content', label: 'Curriculum & Content' },
                { id: 'compliance', label: 'Assessment & Accessibility' },
                { id: 'ai', label: 'AI Data Solutions' },
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded border transition-colors ${
                    activeCategory === category.id
                      ? 'bg-[#0A3D3D] text-white border-[#0A3D3D]'
                      : 'bg-white text-[#4B5563] border-architectural hover:border-[#0A3D3D]'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Differentiated Practice Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredServices.map((service) => (
              <div 
                key={service.id}
                className="bg-[#FAFBF9] border-architectural rounded-sm p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#0A3D3D] hover:shadow-md"
              >
                <div>
                  
                  {/* Card Index & Badge */}
                  <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b-architectural">
                    <span className="text-xs font-bold text-[#0D5C5C] tracking-wider uppercase font-mono">
                      INDEX // {service.index}
                    </span>
                    <span className="editorial-badge">
                      {service.complianceBadge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-2xl font-normal font-serif text-[#072626] mb-2">
                    {service.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#0D5C5C] mb-4">
                    {service.scope}
                  </div>

                  {/* Narrative Description */}
                  <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Technical Specifications Ledger */}
                  <div className="space-y-2 mb-6 pt-4 border-t-architectural">
                    <div className="text-[0.6875rem] font-bold text-[#072626] uppercase tracking-wider mb-2">
                      Technical Scope & Frameworks:
                    </div>
                    {service.specifications.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2.5 text-xs text-[#374151]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2AA6A6] mt-1.5 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Footer Delivery Metadata & Action */}
                <div className="pt-6 border-t-architectural space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[#6B7280] block text-[0.6875rem] uppercase">Deliverable Format</span>
                      <span className="font-semibold text-[#072626]">{service.deliverables}</span>
                    </div>
                    <div>
                      <span className="text-[#6B7280] block text-[0.6875rem] uppercase">Standard Turnaround</span>
                      <span className="font-semibold text-[#072626]">{service.turnaround}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <Link 
                      href={`/courses#${service.id}`}
                      className="text-xs font-bold text-[#0A3D3D] hover:text-[#0D5C5C] inline-flex items-center gap-1 group"
                    >
                      <span>Review Specification Details</span>
                      <IconArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link 
                      href="/contact"
                      className="text-xs font-bold px-3 py-1.5 bg-white border border-[#0A3D3D] text-[#0A3D3D] rounded hover:bg-[#0A3D3D] hover:text-white transition-colors"
                    >
                      Scope Practice
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          5. DELIVERY PIPELINE: ARCHITECTURAL BLUEPRINT LEDGER
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#072626] text-white relative overflow-hidden">
        {/* Subtle grid background on dark */}
        <div 
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#2AA6A6 1px, transparent 1px), linear-gradient(90deg, #2AA6A6 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="max-w-[1320px] mx-auto px-6 lg:px-12 relative z-10">
          
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-bold tracking-widest text-[#5CC9B5] uppercase block mb-2">
              METHODOLOGY // ZERO-DEFECT PROTOCOL
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-white leading-tight mb-4">
              The 4-stage institutional delivery framework.
            </h2>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed">
              Every courseware bundle, tutoring deployment, and AI training corpus executes through an architectural blueprint ledger before final delivery.
            </p>
          </div>

          {/* Sequential Architectural Pipeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {operationalPipeline.map((step) => (
              <div 
                key={step.step}
                className="p-6 bg-[#0A3D3D]/60 border border-white/10 rounded flex flex-col justify-between backdrop-blur-sm transition-all hover:border-[#5CC9B5]/40"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold font-serif text-[#FFE600] tabular-nums">
                      {step.step}
                    </span>
                    <span className="text-[0.625rem] font-bold tracking-wider uppercase text-white/50 px-2 py-0.5 border border-white/10 rounded">
                      {step.phase}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold font-serif text-white mb-3">
                    {step.title}
                  </h3>

                  <p className="text-xs text-white/70 leading-relaxed mb-6">
                    {step.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-1.5">
                  <div className="text-[0.625rem] font-bold text-[#5CC9B5] uppercase tracking-wider mb-1.5">
                    Milestone Checks:
                  </div>
                  {step.specs.map((item, i) => (
                    <div key={i} className="text-[0.6875rem] text-white/80 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#5CC9B5]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>

          {/* Pipeline Reassurance Bar */}
          <div className="mt-12 p-6 rounded bg-[#0A3D3D] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFE600]" />
              <span className="text-sm font-semibold text-white">
                All production is governed by bilateral Non-Disclosure Agreements and clean-room security.
              </span>
            </div>
            <Link 
              href="/contact"
              className="text-xs font-bold px-4 py-2 bg-[#FFE600] text-[#072626] rounded hover:bg-[#FFF033] transition-colors shrink-0"
            >
              Request Scoping Call
            </Link>
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          6. GOVERNANCE, COMPLIANCE & PEDAGOGICAL BLUEPRINT
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAFBF9] border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Bespoke Macro Blueprint Image */}
            <div className="lg:col-span-6">
              <div className="bg-white p-2 border-architectural rounded shadow-sm">
                <div className="relative aspect-[4/3] w-full bg-[#0A3D3D] overflow-hidden rounded-sm">
                  <Image 
                    src="/images/vaidik-curriculum-blueprint.jpg"
                    alt="Pedagogical blueprint, Bloom's Taxonomy matrices, and psychometric formulas on architect desk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072626]/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-bold tracking-wider uppercase text-[#FFE600] block mb-1">
                      SPECIFICATION ARCHIVE
                    </span>
                    <p className="text-xs text-white/90">
                      Bloom’s Revised Taxonomy alignment matrices & psychometric item difficulty formulas.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Institutional Standards Ledger */}
            <div className="lg:col-span-6 flex flex-col">
              <span className="editorial-kicker mb-2">
                GOVERNANCE DOSSIER // COMPLIANCE ARCHITECTURE
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-6">
                Engineered to satisfy the most stringent institutional procurement standards.
              </h2>
              <p className="text-[#4B5563] text-base leading-relaxed mb-8">
                We design and audit our workflows to meet the legal, regulatory, and pedagogical requirements demanded by school boards, provosts, and compliance committees.
              </p>

              {/* Compliance Badges Ledger */}
              <div className="space-y-4">
                
                <div className="p-4 bg-white border-architectural rounded flex items-start gap-4">
                  <div className="w-8 h-8 rounded bg-[#F4F6F3] border-architectural flex items-center justify-center shrink-0 text-[#0A3D3D] font-bold text-xs">
                    01
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#072626] flex items-center gap-2">
                      <span>ISO 9001:2015 Quality Management</span>
                      <span className="editorial-badge">CERTIFIED</span>
                    </div>
                    <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                      Continuous auditing of authoring protocols, version control, and multi-tier peer review pipelines for verifiable accuracy.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white border-architectural rounded flex items-start gap-4">
                  <div className="w-8 h-8 rounded bg-[#F4F6F3] border-architectural flex items-center justify-center shrink-0 text-[#0A3D3D] font-bold text-xs">
                    02
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#072626] flex items-center gap-2">
                      <span>WCAG 2.2 Level AAA & ADA Section 508</span>
                      <span className="editorial-badge">AUDITED</span>
                    </div>
                    <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                      Screen reader validation across JAWS, NVDA, and VoiceOver. MathML tactical authoring and formal VPAT generation.
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white border-architectural rounded flex items-start gap-4">
                  <div className="w-8 h-8 rounded bg-[#F4F6F3] border-architectural flex items-center justify-center shrink-0 text-[#0A3D3D] font-bold text-xs">
                    03
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#072626] flex items-center gap-2">
                      <span>Strict Clean-Room NDA & Complete IP Transfer</span>
                      <span className="editorial-badge-yellow">GUARANTEE</span>
                    </div>
                    <p className="text-xs text-[#4B5563] mt-1 leading-relaxed">
                      All intellectual property created during engagements transfers 100% to the client upon milestone delivery, backed by enforceable bilateral NDAs.
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          7. INDUSTRY VERTICALS: TAILORED CONTRACT DELIVERABLES
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-3xl mb-16">
            <span className="editorial-kicker mb-2">
              SECTOR PROFILES // PROCUREMENT SPECS
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              Tailored educational capabilities for each institutional vertical.
            </h2>
            <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed">
              We understand the distinct operational and regulatory drivers across school districts, universities, tech scale-ups, and publishing houses.
            </p>
          </div>

          {/* 6 Industry Dossier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industrySectors.map((sector) => (
              <div 
                key={sector.code}
                className="bg-[#FAFBF9] border-architectural rounded p-6 flex flex-col justify-between hover:border-[#0A3D3D] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-bold text-[#0D5C5C]">
                      {sector.code}
                    </span>
                    <span className="text-[0.6875rem] font-semibold text-[#6B7280]">
                      {sector.footprint}
                    </span>
                  </div>

                  <h3 className="text-xl font-normal font-serif text-[#072626] mb-1">
                    {sector.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#0D5C5C] mb-4">
                    {sector.headline}
                  </div>

                  <p className="text-xs text-[#4B5563] leading-relaxed mb-6">
                    {sector.description}
                  </p>
                </div>

                <div className="pt-4 border-t-architectural">
                  <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#6B7280] block mb-1">
                    Primary Deliverable:
                  </span>
                  <span className="text-xs font-semibold text-[#072626]">
                    {sector.deliverable}
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          8. STRATEGIC COMPARISON MATRIX (PROCUREMENT LEDGER)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAFBF9] border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-3xl mb-14">
            <span className="editorial-kicker mb-2">
              STRATEGIC EVALUATION // PROCUREMENT ANALYSIS
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              Comparing Vaidik against alternative sourcing models.
            </h2>
            <p className="text-[#4B5563] text-base sm:text-lg leading-relaxed">
              An objective evaluation of capacity, compliance, and total cost of ownership across educational service models.
            </p>
          </div>

          {/* Clean Typographic Comparison Ledger */}
          <div className="overflow-x-auto border-architectural rounded bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-architectural bg-[#F4F6F3]">
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-[#072626] w-1/4">
                    Evaluation Criteria
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-[#0A3D3D] bg-[#E8F7F5] border-x-architectural w-1/3">
                    Vaidik Eduservices (Dedicated Team)
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-[#6B7280] w-1/5">
                    Internal In-House Hiring
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-[#6B7280] w-1/5">
                    Unmanaged Freelance Platforms
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(10,61,61,0.12)] text-xs sm:text-sm">
                {comparisonCriteria.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#FAFBF9]/50 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-[#072626]">
                      {row.factor}
                    </td>
                    <td className="p-4 sm:p-5 font-medium text-[#0A3D3D] bg-[#E8F7F5]/40 border-x-architectural">
                      <div className="flex items-start gap-2">
                        <IconCheck size={16} className="text-[#0D5C5C] shrink-0 mt-0.5" />
                        <span>{row.vaidik}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-[#4B5563]">
                      {row.inHouse}
                    </td>
                    <td className="p-4 sm:p-5 text-[#6B7280]">
                      {row.freelance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          9. INSTITUTIONAL ENDORSEMENTS
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-2xl mb-14">
            <span className="editorial-kicker mb-2">
              CLIENT TESTIMONIALS // EXECUTIVE ENDORSEMENTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              Validated by educational leaders and procurement executives.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {endorsements.map((t, idx) => (
              <div 
                key={idx}
                className="p-8 rounded border-architectural bg-[#FAFBF9] flex flex-col justify-between"
              >
                <div>
                  <div className="text-[0.6875rem] font-bold tracking-wider uppercase text-[#0D5C5C] mb-4 pb-2 border-b-architectural">
                    {t.focus}
                  </div>
                  <blockquote className="font-serif text-base sm:text-lg text-[#1F2937] leading-relaxed italic mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-4 border-t-architectural">
                  <div className="font-bold text-sm text-[#072626]">
                    {t.author}
                  </div>
                  <div className="text-xs text-[#4B5563]">
                    {t.title}
                  </div>
                  <div className="text-xs font-semibold text-[#0D5C5C] mt-0.5">
                    {t.institution}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────
          10. PROCUREMENT FREQUENTLY ASKED QUESTIONS
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAFBF9] border-b-architectural">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="editorial-kicker mb-2">
              PROCUREMENT CONCIERGE // FAQS
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              Frequently asked procurement questions.
            </h2>
            <p className="text-[#4B5563] text-base leading-relaxed">
              Key operational, contractual, and technical answers for institutional decision-makers.
            </p>
          </div>

          {/* Accordion List */}
          <div className="divide-y divide-[rgba(10,61,61,0.12)] border-architectural bg-white rounded shadow-sm">
            {enterpriseFaqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="transition-colors">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4 font-serif text-lg font-medium text-[#072626] hover:text-[#0D5C5C]"
                  >
                    <span>{faq.q}</span>
                    <span className="text-xl font-mono text-[#0D5C5C] shrink-0 font-normal">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-[#4B5563] leading-relaxed border-t border-[rgba(10,61,61,0.06)]">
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
          11. PROCUREMENT CONSULTATION CONSOLE (CTA)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0A3D3D] text-white relative">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6">
              <span className="text-xs font-bold tracking-widest text-[#FFE600] uppercase block mb-3">
                COMMENCE SCOPING // BILATERAL NDA INCLUDED
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal font-serif text-white leading-tight mb-6">
                Initiate your institutional consultation.
              </h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-8">
                Speak directly with an academic director and solutions architect. We analyze your syllabus, volume requirements, and timeline to provide a detailed technical proposal within 48 business hours.
              </p>

              <div className="space-y-4 text-xs text-white/70">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFE600]" />
                  <span>Direct response from Principal Solutions Architects within 4 business hours</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFE600]" />
                  <span>Clean-room NDA executed prior to curriculum review</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFE600]" />
                  <span>Transparent per-unit and monthly retainer procurement models</span>
                </div>
              </div>
            </div>

            {/* Procurement Intake Console Form */}
            <div className="lg:col-span-6 bg-white text-[#111827] p-8 rounded shadow-xl border-architectural">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you. A Vaidik Principal Academic Architect will contact you within 4 business hours.');
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-1.5">
                    Full Name & Title
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Dr. Eleanor Vance, VP Curriculum"
                    className="w-full px-3.5 py-2.5 text-sm border-architectural rounded bg-[#FAFBF9] focus:outline-none focus:border-[#0A3D3D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-1.5">
                      Work Email
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="name@institution.edu"
                      className="w-full px-3.5 py-2.5 text-sm border-architectural rounded bg-[#FAFBF9] focus:outline-none focus:border-[#0A3D3D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-1.5">
                      Institution / Company
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="University / Publisher / EdTech"
                      className="w-full px-3.5 py-2.5 text-sm border-architectural rounded bg-[#FAFBF9] focus:outline-none focus:border-[#0A3D3D]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-1.5">
                    Practice Area of Primary Interest
                  </label>
                  <select className="w-full px-3.5 py-2.5 text-sm border-architectural rounded bg-[#FAFBF9] focus:outline-none focus:border-[#0A3D3D]">
                    <option>High-Dosage Tutoring (HDT) Delivery</option>
                    <option>Educational Content & Question Banking</option>
                    <option>Instructional Design (SCORM / xAPI)</option>
                    <option>Curriculum Scope & Sequence Architecture</option>
                    <option>Psychometric Assessment & Item Authoring</option>
                    <option>Accessibility Remediation (WCAG 2.2 AAA)</option>
                    <option>E-Book Publishing (EPUB3 Conversion)</option>
                    <option>Pedagogical AI Dataset Annotation (RLHF)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-1.5">
                    Estimated Scope & Timeline
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="Briefly outline your volume requirements, grade levels, or upcoming procurement deadline..."
                    className="w-full px-3.5 py-2.5 text-sm border-architectural rounded bg-[#FAFBF9] focus:outline-none focus:border-[#0A3D3D]"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 px-6 btn-signal-yellow justify-center text-sm"
                >
                  <span>Submit Scoping Request</span>
                  <IconArrowRight size={16} />
                </button>

                <div className="text-center text-[0.6875rem] text-[#6B7280] pt-1">
                  Confidentiality guaranteed. We never share institutional inquiries.
                </div>
              </form>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
