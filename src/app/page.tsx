'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ui/ScrollReveal';
import {
  IconExpertInstructors,
  IconFlexibleLearning,
  IconCareerAdvancement,
  IconOnlineCourses,
  IconMentorship,
  IconSkills,
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconPhone,
  IconMail,
  IconLocation,
  IconSparkle,
  IconBolt,
  IconStarSolid,
  IconAward,
} from '@/components/icons';

/* ===== PARTNER LOGOS ===== */
const partnerLogos = [
  'https://polo-pecan-73837341.figma.site/_assets/v11/1e7b0e6fcc016cd28aec5c68990118b8c54c35a5.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/3eac03c183db2ae080d910159211c14843398b61.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/17705a4c0023a0e5a99154dfb10582adbbf4260b.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/0e5f442b09dc5c248e3e60d40a65505fb1887228.svg',
  'https://polo-pecan-73837341.figma.site/_assets/v11/63f99030ceb459e3c9ab9e429cfa2353491d3816.svg',
];

/* ===== HERO SHOWCASE DATA ===== */
type HeroTab = 'tutoring' | 'content' | 'ai';

interface TabConfig {
  pill: string;
  mentor: string;
  role: string;
  metric: string;
  metricLabel: string;
  progressTitle: string;
  progressPercent: number;
  highlightColor: string;
}

const tabConfigs: Record<HeroTab, TabConfig> = {
  tutoring: {
    pill: 'High-Dosage 1-on-1 Tutoring',
    mentor: 'Dr. Ashish Garg',
    role: 'Lead Academic Director',
    metric: '+48%',
    metricLabel: 'Learning Velocity',
    progressTitle: 'K-12 Diagnostic Pathway',
    progressPercent: 92,
    highlightColor: '#2AA6A6',
  },
  content: {
    pill: 'Instructional Design & E-Learning',
    mentor: 'Elena Rostova',
    role: 'Principal LX Designer',
    metric: '99.8%',
    metricLabel: 'Curriculum Accuracy',
    progressTitle: 'Interactive LMS Modules',
    progressPercent: 88,
    highlightColor: '#F59E0B',
  },
  ai: {
    pill: 'AI Data Solutions & Annotation',
    mentor: 'Marcus Vance',
    role: 'AI Training Operations Lead',
    metric: '10M+',
    metricLabel: 'Validated Data Tokens',
    progressTitle: 'Multi-Modal RLHF Quality',
    progressPercent: 96,
    highlightColor: '#0EA5E9',
  },
};

/* ===== SERVICES DATA ===== */
const coreServices = [
  {
    id: 'tutoring',
    title: 'Online Tutoring Services',
    subtitle: 'High-Dosage Tutoring (HDT) & Live Academic Delivery',
    description: 'Bespoke 1-on-1 and small group tutoring programs for K-12, higher education, and competitive exam preparation. Rigorously vetted tutors matched by pedagogical diagnostic assessments.',
    features: [
      'High-Dosage Tutoring (HDT) with verified learning gains',
      'STEM, Humanities, Test Prep (SAT/ACT/GRE/GMAT)',
      '24/7 Real-Time Doubt Clearing & Homework Help',
      'White-label classroom integration via WebRTC API',
    ],
    clayClass: 'clay-teal',
    accent: '#2AA6A6',
    deliverable: 'Live Interactive Sessions',
    badge: 'HIGH DEMAND',
  },
  {
    id: 'content',
    title: 'Educational Content Solutions',
    subtitle: 'Standards-Aligned Pedagogy & Question Banks',
    description: 'Custom curriculum-aligned content engineering across US Common Core, NGSS, Texas TEKS, UK GCSE, A-Levels, IB, and Indian CBSE boards. Developed by certified domain educators.',
    features: [
      'Blooms Taxonomy mapped question banks with step-by-step solutions',
      'Scenario-based problem sets and interactive simulations',
      'Textbook solution authoring and curriculum cross-mapping',
      'Multi-tiered peer-review QA ensuring 99.8% precision',
    ],
    clayClass: 'clay-ochre',
    accent: '#F4A261',
    deliverable: 'Custom Digital Courseware',
  },
  {
    id: 'instructional',
    title: 'Instructional Design Services',
    subtitle: 'ADDIE, SAM & Agile LX Modernization',
    description: 'Transform complex academic curricula and corporate training syllabi into dynamic, learner-centered digital modules compatible with any modern LMS framework.',
    features: [
      'Articulate Storyline 360, Rise, Adobe Captivate development',
      'SCORM 1.2, SCORM 2004, xAPI & cmi5 compliant packages',
      'Gamified learning pathways and branching scenario logic',
      'Microlearning bite-sized assets for mobile-first workforces',
    ],
    clayClass: 'clay-terracotta',
    accent: '#E07A5F',
    deliverable: 'LMS-Ready Modules',
  },
  {
    id: 'curriculum',
    title: 'Curriculum Development',
    subtitle: 'End-to-End Competency Mapping',
    description: 'Comprehensive curriculum architecture from learning gap analysis to full instructional scope-and-sequence planning for school districts, colleges, and training enterprises.',
    features: [
      'Competency-based learning progression architecture',
      'Texas TEKS, Common Core, and state-specific adaptation',
      'Rubric design, assessment matrices, and educator guides',
      'Continuous audit cycles with annual standard updates',
    ],
    clayClass: 'clay-navy',
    accent: '#0F172A',
    deliverable: 'Scope & Sequence Matrices',
  },
  {
    id: 'assessment',
    title: 'Assessment Development',
    subtitle: 'Psychometric Rigor & Item Analysis',
    description: 'Item writing, item banking, and psychometric validation for formative, summative, and diagnostic testing architectures with automated difficulty grading.',
    features: [
      'Multiple-choice, passage-based, and multi-step performance tasks',
      'Item Response Theory (IRT) and distractor analysis',
      'Automated grading rubric formulation and scoring guides',
      'Secure item-banking workflows with zero IP leakage',
    ],
    clayClass: 'clay-teal',
    accent: '#2AA6A6',
    deliverable: 'Validated Item Banks',
  },
  {
    id: 'accessibility',
    title: 'Accessibility Services',
    subtitle: 'WCAG 2.1/2.2 AAA & ADA Section 508',
    description: 'Comprehensive auditing and remediation services ensuring all educational content is inclusive, accessible to screen readers, and compliant with international legal standards.',
    features: [
      'JAWS, NVDA, and VoiceOver screen reader validation',
      'Alt-text and complex STEM/MathML tactile audio authoring',
      'Closed captioning, synchronized transcripts, and audio descriptions',
      'VPAT generation and compliance audit certification',
    ],
    clayClass: 'clay-mint',
    accent: '#7EDCCA',
    deliverable: 'VPAT & Remediated Assets',
    badge: 'WCAG 2.2 AAA',
  },
  {
    id: 'ebook',
    title: 'E-Book Publishing Services',
    subtitle: 'EPUB3, Fixed-Layout & Multi-Format Conversion',
    description: 'Digital prepress, composition, and conversion for educational publishers, authors, and academic institutions seeking global reach across Kindle, Apple Books, and Google Play.',
    features: [
      'Reflowable and fixed-layout EPUB3 conversion',
      'Interactive media embedding (audio, video, MathJax)',
      'Typesetting, cover design, and ISBN metadata structuring',
      'Pre-flight quality assurance for cross-device compatibility',
    ],
    clayClass: 'clay-ochre',
    accent: '#F4A261',
    deliverable: 'Cross-Platform Publications',
  },
  {
    id: 'ai',
    title: 'AI Data Solutions',
    subtitle: 'Human-in-the-Loop Dataset Annotation & RLHF',
    description: 'High-quality educational data annotation, domain-specific prompt engineering, and model evaluation powered by our qualified network of 400+ subject matter specialists.',
    features: [
      'STEM, Humanities, and Multilingual dataset annotation',
      'RLHF (Reinforcement Learning from Human Feedback) ranking',
      'Factual consistency auditing and hallucination grading',
      'Custom educational taxonomies and token-level labeling',
    ],
    clayClass: 'clay-navy',
    accent: '#0F172A',
    deliverable: 'Verified Training Corpora',
    badge: 'TRENDING AI',
  },
];

/* ===== OPERATIONAL PROCESS STEPS ===== */
const operationalSteps = [
  {
    step: '01',
    title: 'Diagnostic Needs Analysis',
    description: 'Our senior instructional architects conduct a deep pedagogical audit of your existing syllabus, target audience, LMS requirements, and state/national standards.',
    tag: 'Scoping & Alignment',
  },
  {
    step: '02',
    title: 'Pedagogical Framework Design',
    description: 'We draft blueprint storyboards, Bloom’s Taxonomy item matrices, and learner pathways with milestone prototypes for your curriculum review.',
    tag: 'Prototyping & Architecture',
  },
  {
    step: '03',
    title: 'SME Authoring & Double-Blind QA',
    description: 'Content is authored by vetted subject-matter experts and reviewed through a double-blind peer inspection pipeline, verifying academic precision and WCAG compliance.',
    tag: 'Production & Rigor',
  },
  {
    step: '04',
    title: 'Deployment & SLA Maintenance',
    description: 'Delivered in SCORM/xAPI packages, secure API endpoints, or direct LMS imports. Backed by dedicated project managers and 24/7 technical turnaround SLAs.',
    tag: 'Integration & Scale',
  },
];

/* ===== INDUSTRIES SERVED ===== */
const industries = [
  {
    title: 'K-12 School Districts',
    description: 'High-dosage tutoring intervention programs, state-standards aligned question banks, and remedial STEM content.',
    badge: 'K-12 Education',
    stat: '150+ Districts Supported',
  },
  {
    title: 'Universities & Colleges',
    description: 'Online degree program design, asynchronous lecture transcription, MathML accessibility, and LMS course migration.',
    badge: 'Higher Education',
    stat: '45+ Universities',
  },
  {
    title: 'EdTech Scale-Ups',
    description: 'Rapid content scaling, white-label live tutoring staffing, automated assessment pipelines, and API integrations.',
    badge: 'EdTech Platforms',
    stat: '80+ Tech Partners',
  },
  {
    title: 'Publishing Houses',
    description: 'Authoring solutions manuals, test banks, interactive EPUB3 eBooks, and supplementary pedagogical digital packages.',
    badge: 'Publishing',
    stat: '2M+ Pages Authored',
  },
  {
    title: 'Corporate Enterprises',
    description: 'Employee reskilling modules, compliance training, branching scenario e-learning, and executive talent assessment.',
    badge: 'Enterprise L&D',
    stat: '90+ Corporate Programs',
  },
  {
    title: 'AI & Machine Learning Labs',
    description: 'Subject-matter expert labeling, RLHF ranking, textbook OCR cleanup, and educational benchmark evaluation datasets.',
    badge: 'AI Training',
    stat: '10M+ Tokens Labeled',
  },
];

/* ===== COMPARISON MATRIX ===== */
const comparisonRows = [
  {
    criteria: 'Subject Matter Expertise',
    vaidik: '400+ Vetted Master & PhD SMEs',
    inHouse: 'Limited to local hires (slow recruiting)',
    freelancers: 'Unverified skills & unpredictable quality',
  },
  {
    criteria: 'Quality Assurance',
    vaidik: 'Double-blind peer review + WCAG 2.2 audit',
    inHouse: 'Requires expensive internal QA teams',
    freelancers: 'Zero systematic peer QA',
  },
  {
    criteria: 'Speed & Scalability',
    vaidik: 'Instant scaling to 50+ concurrent specialists',
    inHouse: 'Bottlenecked by hiring cycles',
    freelancers: 'High dropout rate & missed deadlines',
  },
  {
    criteria: 'Compliance & Security',
    vaidik: 'ISO 9001:2015, SOC 2, Strict NDA Protocols',
    inHouse: 'Full control but high compliance overhead',
    freelancers: 'High risk of IP leakage & data exposure',
  },
  {
    criteria: 'Cost Efficiency',
    vaidik: 'Up to 60% operational savings vs domestic',
    inHouse: 'High payroll, benefits, and tool overhead',
    freelancers: 'Hidden management cost and rework cycles',
  },
];

/* ===== FAQ DATA ===== */
const faqs = [
  {
    q: 'How does Vaidik ensure academic accuracy across specialized subjects?',
    a: 'Every educational asset passes through our three-tier QA matrix. First, an SME with at least a Master’s degree in that specific domain authors the content. Second, a senior peer reviewer validates the step-by-step logic and adherence to Bloom’s Taxonomy. Finally, our quality engineers verify formatting, standard compliance (TEKS, Common Core, GCSE), and technical standards.',
  },
  {
    q: 'Can your team integrate directly into our existing LMS or workflow?',
    a: 'Yes. We frequently deliver directly into Canvas, Blackboard, Moodle, Brightspace, and proprietary custom platforms. All e-learning modules are packaged in SCORM 1.2, SCORM 2004 4th Edition, xAPI (Tin Can), or cmi5 formats to ensure plug-and-play interoperability.',
  },
  {
    q: 'How does the High-Dosage Tutoring (HDT) model work for schools?',
    a: 'High-Dosage Tutoring consists of frequent, structured 1-on-1 or 1-to-3 tutor-student sessions held at least three times weekly during the regular academic calendar. We supply vetted subject tutors, diagnostic baseline assessments, session tracking dashboards, and bi-weekly progress reports delivered to school administrators.',
  },
  {
    q: 'What is your turnaround time for large-scale content projects?',
    a: 'Because we maintain an in-house core of 400+ subject specialists in our Noida delivery center operating across global timezones, we can scale rapidly. Turnaround times vary by scope, but standard question banks (1,000+ items) are typically delivered within 2 to 3 weeks with rolling batch deliveries.',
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

/* ===== HOME PAGE COMPONENT ===== */
export default function HomePage() {
  const [activeHeroTab, setActiveHeroTab] = useState<HeroTab>('tutoring');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeServiceFilter, setActiveServiceFilter] = useState('all');

  const currentTab = tabConfigs[activeHeroTab];

  const filteredServices = activeServiceFilter === 'all'
    ? coreServices
    : coreServices.filter(s => s.id === activeServiceFilter || activeServiceFilter === 'all');

  return (
    <main className="min-h-screen bg-[#F8FBFA] text-brand-charcoal overflow-x-hidden">
      
      {/* ───────────────────────────────────────────────────────
          1. HERO SECTION
      ──────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Ambient Glows */}
        <div 
          className="absolute -top-32 right-[-10%] w-[65vw] h-[65vw] max-w-[850px] max-h-[850px] rounded-full opacity-35 blur-[130px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #7EDCCA 0%, rgba(92,201,181,0.2) 60%, transparent 80%)' }}
        />
        <div 
          className="absolute top-1/2 left-[-15%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full opacity-25 blur-[120px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #2AA6A6 0%, rgba(13,92,92,0.15) 70%, transparent 80%)' }}
        />
        <div 
          className="absolute top-20 right-1/3 w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] rounded-full opacity-20 blur-[100px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #FDE68A 0%, transparent 70%)' }}
        />

        {/* Subtle Grid */}
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#0A3D3D 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Hero Copy */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Tactile Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="clay-badge clay-terracotta">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span>INNOVATE • EDUCATE • ELEVATE</span>
                </div>
                <div className="yellow-sticker">
                  <IconSparkle size={13} color="#0A3D3D" />
                  <span>TOP 1% EDTECH PARTNER</span>
                </div>
              </div>

              {/* Bold Editorial Headline */}
              <h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.08] mb-6 text-brand-teal-900"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                Learn Smarter,
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand-teal-900 via-brand-teal-700 to-brand-teal-900 bg-clip-text text-transparent">
                    Grow Faster.
                  </span>
                  <span className="absolute left-0 right-0 bottom-2 h-3.5 sm:h-4.5 bg-[#FFE600] -rotate-1 rounded-sm -z-0 opacity-90" />
                </span>
              </h1>

              {/* Deep Context Subtitle */}
              <p className="text-brand-charcoal/80 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-xl font-normal">
                Vaidik delivers bespoke educational solutions for global institutions, EdTech platforms, and publishers. From high-dosage 1-on-1 tutoring and curriculum mapping to WCAG 2.2 accessibility and AI dataset engineering.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
                <Link 
                  href="/courses" 
                  className="clay-yellow-button yellow-halo text-brand-teal-900 !py-3.5 !px-8 text-sm"
                >
                  <IconBolt size={16} color="#0A3D3D" />
                  <span>Explore Solutions</span>
                  <IconArrowRight size={16} />
                </Link>

                <Link 
                  href="/contact" 
                  className="clay-button bg-white text-brand-teal-900 !py-3.5 !px-8 text-sm hover:bg-brand-cream"
                >
                  <IconPhone size={15} color="#0A3D3D" />
                  <span>Request Consultation</span>
                </Link>
              </div>

              {/* Social Proof & Certifications */}
              <div className="pt-6 border-t border-black/8 w-full flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[
                      { bg: '#0A3D3D', text: 'AG' },
                      { bg: '#2AA6A6', text: 'ER' },
                      { bg: '#F4A261', text: 'MV' },
                      { bg: '#E07A5F', text: 'PS' },
                    ].map((av, idx) => (
                      <div 
                        key={idx}
                        className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-xs"
                        style={{ background: av.bg }}
                      >
                        {av.text}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center text-amber-500 text-xs font-bold tracking-tight">
                      <span>4.9 / 5.0 Rating</span>
                    </div>
                    <p className="text-xs text-brand-charcoal/60 font-medium">500+ Global Partner Institutions</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs font-bold text-brand-teal-800">
                  <span className="clay-badge bg-white text-brand-teal-900">ISO 9001:2015</span>
                  <span className="clay-badge bg-white text-brand-teal-900">WCAG 2.2 AAA</span>
                  <span className="clay-badge bg-white text-brand-teal-900">25+ Countries</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Showcase */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              
              {/* Floating Guarantee Sticker */}
              <div className="absolute -top-4 -left-3 sm:-left-5 yellow-sticker z-30 shadow-md">
                <IconBolt size={13} color="#0A3D3D" />
                <span>FAST 24H SLA</span>
              </div>

              {/* Tactile Frame Showcase */}
              <div className="clay-surface relative w-full p-4 bg-white">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-brand-teal-900 group">
                  <Image
                    src="/images/hero-student.png"
                    alt="Student working with Vaidik educational solutions"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-900/70 via-transparent to-transparent pointer-events-none" />

                  {/* Clay Top Badge */}
                  <div className="absolute top-4 left-4 clay-yellow-badge shadow-md">
                    <IconStarSolid size={12} color="#0A3D3D" />
                    <span>99.4% Student Success</span>
                  </div>

                  {/* Live Status Pill */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-2 bg-brand-teal-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span>{currentTab.pill}</span>
                    </div>
                  </div>
                </div>

                {/* Floating Widget 1: Lead Mentor */}
                <div className="absolute -top-5 -right-4 sm:-right-6 clay-surface p-3.5 bg-white max-w-[210px] animate-float-y">
                  <div className="flex items-center gap-2.5">
                    <div 
                      className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-xs shrink-0"
                      style={{ background: currentTab.highlightColor }}
                    >
                      {currentTab.mentor.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-teal-900 leading-tight">{currentTab.mentor}</p>
                      <p className="text-[10px] text-brand-charcoal/60">{currentTab.role}</p>
                    </div>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-black/5 flex items-center justify-between text-[11px]">
                    <span className="text-brand-charcoal/60 font-medium">{currentTab.metricLabel}</span>
                    <span className="font-bold text-emerald-600">{currentTab.metric}</span>
                  </div>
                </div>

                {/* Floating Widget 2: Completion Metric */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 clay-surface p-3.5 bg-white min-w-[220px] sm:min-w-[250px] animate-float-y" style={{ animationDelay: '2s' }}>
                  <div className="flex items-center justify-between text-xs font-bold text-brand-teal-900 mb-1.5">
                    <span>{currentTab.progressTitle}</span>
                    <span style={{ color: currentTab.highlightColor }}>{currentTab.progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-black/6 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-700"
                      style={{ 
                        width: `${currentTab.progressPercent}%`,
                        background: `linear-gradient(90deg, #2AA6A6, ${currentTab.highlightColor})` 
                      }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-brand-charcoal/60 font-medium">
                    <span>Quality Standard</span>
                    <span className="font-semibold text-brand-teal-800">ISO 9001 Certified</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Tab Switcher */}
              <div className="flex items-center gap-2 mt-8">
                {(['tutoring', 'content', 'ai'] as HeroTab[]).map((tab) => {
                  const isActive = activeHeroTab === tab;
                  const labels: Record<HeroTab, string> = {
                    tutoring: 'Tutoring',
                    content: 'Courseware',
                    ai: 'AI Data',
                  };
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveHeroTab(tab)}
                      className={`clay-badge !py-1.5 !px-4 transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'clay-navy !text-white'
                          : 'bg-white text-brand-teal-900 hover:bg-brand-cream'
                      }`}
                    >
                      {labels[tab]}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. CLIENT MARQUEE TICKER
      ──────────────────────────────────────────────────────── */}
      <section className="bg-brand-teal-900 py-8 relative overflow-hidden border-y border-brand-teal-700/40">
        <div className="max-w-[1200px] mx-auto px-6 mb-3 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-mint/70">
            Trusted by World-Class EdTech Enterprises & Academic Publishers
          </p>
        </div>
        <div className="marquee-container">
          <div className="marquee-content">
            {[...Array(4)].map((_, groupIdx) => (
              <React.Fragment key={groupIdx}>
                {partnerLogos.map((logo, logoIdx) => (
                  <img
                    key={`${groupIdx}-${logoIdx}`}
                    src={logo}
                    alt="Partner Company"
                    className="h-7 w-[120px] object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 invert"
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          3. VAIDIK BY THE NUMBERS (CLAY METRIC GRID)
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="clay-badge clay-terracotta mb-4">
                Proven Track Record
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                Scale That Speaks For Itself
              </h2>
              <p className="text-brand-charcoal/70 text-base md:text-lg mt-4">
                Since our founding in 2018 in Noida, India, Vaidik Eduservices has evolved into an international operational backbone for high-demand educational enterprises.
              </p>
            </div>
          </ScrollReveal>

          {/* 5 Clay Statistic Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 sm:gap-6">
            <ScrollReveal delay={50}>
              <div className="clay-surface clay-terracotta p-6 text-center flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold font-syne mb-1">500+</span>
                <span className="text-xs font-bold uppercase tracking-wider opacity-90">Clients Worldwide</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="clay-surface clay-yellow p-6 text-center flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold font-syne mb-1 text-brand-teal-900">10M+</span>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-900/90">Questions Answered</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="clay-surface clay-teal p-6 text-center flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold font-syne mb-1">400+</span>
                <span className="text-xs font-bold uppercase tracking-wider opacity-90">In-House SMEs</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="clay-surface clay-navy p-6 text-center flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold font-syne mb-1">25+</span>
                <span className="text-xs font-bold uppercase tracking-wider opacity-90">Countries Served</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={250}>
              <div className="clay-surface clay-mint p-6 text-center flex flex-col items-center justify-center col-span-2 md:col-span-1">
                <span className="text-3xl sm:text-4xl font-extrabold font-syne mb-1">99.4%</span>
                <span className="text-xs font-bold uppercase tracking-wider opacity-90">SLA Precision</span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          4. CORE SERVICES ECOSYSTEM (DETAILED BREAKDOWN)
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F4FAF9] relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-2xl">
                <span className="clay-badge clay-teal mb-4">
                  Full-Spectrum Capabilities
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                  Our Specialized Service Ecosystem
                </h2>
                <p className="text-brand-charcoal/70 text-base md:text-lg mt-3">
                  Modular B2B outsourcing solutions built to resolve capacity bottlenecks, accelerate turnaround times, and maintain impeccable pedagogical quality.
                </p>
              </div>

              <Link 
                href="/courses" 
                className="clay-button bg-white text-brand-teal-900 hover:bg-brand-cream text-xs font-bold shrink-0 self-start md:self-end"
              >
                <span>View Full Service Catalog</span>
                <IconArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          {/* 8 Detailed Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 50}>
                <div className="clay-surface p-7 flex flex-col justify-between h-full bg-white">
                  <div>
                    {/* Header with deliverable badge and optional yellow badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold tracking-wider uppercase text-brand-teal-700">
                          {service.deliverable}
                        </span>
                        {service.badge && (
                          <span className="clay-yellow-badge !text-[9px] !py-0.5 !px-2">
                            <IconSparkle size={9} color="#0A3D3D" />
                            <span>{service.badge}</span>
                          </span>
                        )}
                      </div>
                      <span 
                        className="w-3 h-3 rounded-full border border-black/20 shrink-0" 
                        style={{ background: service.accent }} 
                      />
                    </div>

                    <h3 className="text-xl font-bold text-brand-teal-900 mb-1" style={{ fontFamily: 'var(--font-syne)' }}>
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-teal-700/80 mb-4">
                      {service.subtitle}
                    </p>

                    <p className="text-xs text-brand-charcoal/70 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="flex flex-col gap-2.5 mb-8">
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs text-brand-charcoal/80">
                          <IconCheck size={14} color="#2AA6A6" className="shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-black/8 flex items-center justify-between">
                    <Link 
                      href="/contact" 
                      className="text-xs font-bold text-brand-teal-800 hover:text-brand-teal-500 inline-flex items-center gap-1 transition-colors"
                    >
                      <span>Request Proposal</span>
                      <IconArrowRight size={12} />
                    </Link>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black/40">
                      SLA Guaranteed
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          5. 4-STEP OPERATIONAL EXECUTION BLUEPRINT
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="clay-badge clay-ochre mb-4">
                Operational Framework
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                How We Deliver at Scale
              </h2>
              <p className="text-brand-charcoal/70 text-base md:text-lg mt-3">
                A seamless 4-stage pipeline that integrates directly with your team, guaranteeing zero onboarding friction and measurable academic rigor.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {operationalSteps.map((step, idx) => (
              <ScrollReveal key={step.step} delay={idx * 100}>
                <div className="clay-surface p-7 flex flex-col justify-between h-full bg-[#FAFDFC]">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl font-extrabold font-syne text-brand-teal-500">
                        {step.step}
                      </span>
                      <span className="clay-badge bg-white text-brand-teal-900 text-[10px]">
                        {step.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-brand-teal-900 mb-3" style={{ fontFamily: 'var(--font-syne)' }}>
                      {step.title}
                    </h3>

                    <p className="text-xs text-brand-charcoal/70 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-black/6 flex items-center gap-1.5 text-[11px] font-bold text-brand-teal-700">
                    <span>Phase Validated</span>
                    <IconCheck size={12} color="#2AA6A6" />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          6. THE VAIDIK QUALITY & COMPLIANCE MATRIX
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-brand-teal-900 text-white relative overflow-hidden">
        {/* Abstract Background Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 bg-brand-mint pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-10 bg-amber-400 pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="clay-badge bg-brand-teal-700 text-brand-mint border-brand-mint mb-4">
                Governance & Standards
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white" style={{ fontFamily: 'var(--font-syne)' }}>
                The Quality Assurance Matrix
              </h2>
              <p className="text-white/70 text-base md:text-lg mt-3">
                Every project at Vaidik complies with rigorous international academic benchmarks, software interoperability protocols, and strict legal data protections.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Pedagogical Accuracy',
                detail: 'Double-blind SME peer reviews ensure 99.8% step-by-step logic precision and rigorous Blooms Taxonomy mapping.',
                standard: 'Bloom’s Taxonomy Mapped',
              },
              {
                title: 'Accessibility Compliance',
                detail: 'Full audit and remediation covering WCAG 2.1/2.2 AA and AAA, ADA Section 508, MathML, and screen-reader testing.',
                standard: 'WCAG 2.2 AAA & VPAT',
              },
              {
                title: 'LMS Interoperability',
                detail: 'Certified packaging for SCORM 1.2/2004, xAPI, and cmi5, ensuring seamless integration into Canvas, Blackboard, and Moodle.',
                standard: 'SCORM & xAPI Verified',
              },
              {
                title: 'Enterprise Security & NDA',
                detail: 'ISO 9001:2015 certified quality systems with role-based data encryption, clean-room environments, and strict NDAs.',
                standard: 'ISO 9001:2015 Certified',
              },
            ].map((col, idx) => (
              <ScrollReveal key={col.title} delay={idx * 75}>
                <div className="clay-surface bg-brand-teal-800/80 p-6 border-brand-teal-500/30 text-white flex flex-col justify-between h-full">
                  <div>
                    <div className="clay-badge bg-brand-teal-900 text-brand-mint border-brand-teal-500 text-[10px] mb-4">
                      {col.standard}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'var(--font-syne)' }}>
                      {col.title}
                    </h3>
                    <p className="text-xs text-white/75 leading-relaxed">
                      {col.detail}
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-1.5 text-xs text-brand-mint font-semibold">
                    <IconCheck size={14} color="#7EDCCA" />
                    <span>Audit Ready</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          7. INDUSTRY SOLUTIONS GRID
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="clay-badge clay-terracotta mb-4">
                Tailored Engagements
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                Engineered for Your Industry
              </h2>
              <p className="text-brand-charcoal/70 text-base md:text-lg mt-3">
                Whether you are a public school district seeking high-dosage tutoring or an AI enterprise curating training corpora, we have custom delivery models.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind, idx) => (
              <ScrollReveal key={ind.title} delay={idx * 60}>
                <div className="clay-surface p-7 flex flex-col justify-between h-full bg-[#FAFDFC]">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="clay-badge bg-white text-brand-teal-900 text-[10px]">
                        {ind.badge}
                      </span>
                      <span className="text-xs font-bold text-brand-teal-700">
                        {ind.stat}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-brand-teal-900 mb-2" style={{ fontFamily: 'var(--font-syne)' }}>
                      {ind.title}
                    </h3>

                    <p className="text-xs text-brand-charcoal/75 leading-relaxed mb-6">
                      {ind.description}
                    </p>
                  </div>

                  <Link 
                    href="/contact" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal-700 hover:text-brand-teal-500 transition-colors pt-4 border-t border-black/6"
                  >
                    <span>Discuss Industry Strategy</span>
                    <IconArrowRight size={13} />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          8. OUTSOURCING COMPARISON MATRIX
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F4FAF9] relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="clay-badge clay-teal mb-4">
                Strategic Advantage
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                Why Leading EdTech Partners Choose Vaidik
              </h2>
              <p className="text-brand-charcoal/70 text-base md:text-lg mt-3">
                See how dedicated enterprise education outsourcing compares with the overhead of internal recruiting and the chaos of unmanaged freelancers.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="clay-surface bg-white overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-brand-teal-900/10 bg-brand-cream/60">
                    <th className="p-4 sm:p-5 font-extrabold text-brand-teal-900 uppercase tracking-wider text-[11px]">Evaluation Criteria</th>
                    <th className="p-4 sm:p-5 font-extrabold text-brand-teal-800 uppercase tracking-wider text-[11px] bg-brand-teal-500/10">Vaidik Eduservices</th>
                    <th className="p-4 sm:p-5 font-extrabold text-brand-charcoal/70 uppercase tracking-wider text-[11px]">In-House Hiring</th>
                    <th className="p-4 sm:p-5 font-extrabold text-brand-charcoal/70 uppercase tracking-wider text-[11px]">Freelance Marketplaces</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {comparisonRows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-black/[0.015] transition-colors">
                      <td className="p-4 sm:p-5 font-bold text-brand-teal-900">{row.criteria}</td>
                      <td className="p-4 sm:p-5 font-semibold text-brand-teal-800 bg-brand-teal-500/5">
                        <div className="flex items-center gap-1.5">
                          <IconCheck size={14} color="#2AA6A6" className="shrink-0" />
                          <span>{row.vaidik}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 text-brand-charcoal/70">{row.inHouse}</td>
                      <td className="p-4 sm:p-5 text-brand-charcoal/70">{row.freelancers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          9. TESTIMONIALS & LEADERSHIP ENDORSEMENTS
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="clay-badge clay-ochre mb-4">
                Client Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                Trusted by Global Decision-Makers
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: 'Vaidik completely elevated our e-learning infrastructure. Their curriculum design and accessibility remediation are unmatched in the EdTech industry.',
                name: 'Sarah Mitchell',
                role: 'Head of Learning Products',
                org: 'EduCloud Systems (USA)',
                badge: 'Curriculum & E-Learning',
              },
              {
                quote: 'The high-dosage tutoring framework developed by Vaidik produced an immediate 42% bump in student completion rates. Truly a world-class team.',
                name: 'James Chen',
                role: 'VP of Platform Development',
                org: 'LearnGate Global (UK)',
                badge: 'Online Tutoring Delivery',
              },
              {
                quote: 'Their AI training data annotation team delivers pristine, verified datasets ahead of schedule. A critical strategic partner for our machine learning division.',
                name: 'Priya Sharma',
                role: 'Principal AI Researcher',
                org: 'Aura Analytics (Singapore)',
                badge: 'AI Dataset Annotation',
              },
            ].map((t, idx) => (
              <ScrollReveal key={t.name} delay={idx * 100}>
                <div className="clay-surface p-8 flex flex-col justify-between h-full bg-[#FAFDFC]">
                  <div>
                    <span className="clay-badge bg-white text-brand-teal-900 text-[10px] mb-4">
                      {t.badge}
                    </span>
                    <p className="text-sm font-medium text-brand-teal-900 leading-relaxed mb-6 italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/6">
                    <h4 className="font-bold text-sm text-brand-teal-900">{t.name}</h4>
                    <p className="text-xs text-brand-charcoal/60">{t.role}</p>
                    <p className="text-xs text-brand-teal-700 font-semibold mt-0.5">{t.org}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          10. FREQUENTLY ASKED QUESTIONS (ACCORDION)
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F4FAF9] relative">
        <div className="max-w-[960px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="clay-badge clay-terracotta mb-4">
                Transparency & Clarity
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                Frequently Asked Questions
              </h2>
              <p className="text-brand-charcoal/70 text-base mt-3">
                Everything you need to know about partnering with Vaidik for educational content, online tutoring, and accessibility outsourcing.
              </p>
            </div>
          </ScrollReveal>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <ScrollReveal key={idx} delay={idx * 40}>
                  <div className="clay-surface bg-white overflow-hidden">
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer font-bold text-sm sm:text-base text-brand-teal-900"
                    >
                      <span>{faq.q}</span>
                      <span className="w-6 h-6 rounded-full border border-brand-teal-900/20 flex items-center justify-center text-xs shrink-0 font-extrabold">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed border-t border-black/5">
                        {faq.a}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          11. B2B ENTERPRISE CTA BANNER
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1200px] mx-auto px-6 pb-24 md:pb-32">
        <div className="clay-surface clay-navy p-10 md:p-16 text-center lg:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <span className="clay-badge clay-terracotta mb-4">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
              Ready to Scale Your Educational Platform?
            </h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              Connect directly with our senior educational solutions group in Noida, India. We will prepare a customized scope proposal, delivery timeline, and pilot assessment tailored to your organization.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-4 justify-center lg:justify-end shrink-0">
            <Link 
              href="/contact" 
              className="clay-yellow-button yellow-halo !py-3.5 !px-8 text-sm"
            >
              <IconBolt size={16} color="#0A3D3D" />
              <span>Schedule Discovery Call</span>
              <IconArrowRight size={16} />
            </Link>
            <Link 
              href="/courses" 
              className="clay-button bg-white text-brand-teal-900 hover:bg-brand-cream !py-3.5 !px-8 text-sm"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
