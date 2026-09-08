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
} from '@/components/icons';

/* ===== PARTNER LOGOS FOR TICKER ===== */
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

/* ===== VALUE PROPS & FEATURES ===== */
const valueProps = [
  {
    icon: IconExpertInstructors,
    title: 'Expert Instructors',
    description: 'Learn from seasoned educators, curriculum architects, and industry subject-matter authorities.',
    accent: '#2AA6A6',
    tag: 'Top 1% Educators',
  },
  {
    icon: IconFlexibleLearning,
    title: 'High-Dosage Learning',
    description: 'Frequent, structured tutoring and modular self-paced programs designed to maximize retention.',
    accent: '#F59E0B',
    tag: 'Proven HDT Model',
  },
  {
    icon: IconCareerAdvancement,
    title: 'Enterprise Scalability',
    description: 'Bespoke education frameworks that elevate organizations, train workforces, and accelerate career outcomes.',
    accent: '#0D5C5C',
    tag: 'ISO 9001 Certified',
  },
];

const features = [
  {
    icon: IconOnlineCourses,
    title: 'Custom Content & E-Learning',
    description: 'Comprehensive digital learning architectures engineered by certified instructional designers. Highly engaging, interactive, WCAG 2.2 compliant, and LMS-ready.',
    image: '/images/online-learning.png',
    points: ['Interactive scenario-based modules', 'Full LMS integration (SCORM/xAPI)', 'Curriculum-aligned question banks'],
  },
  {
    icon: IconMentorship,
    title: 'High-Dosage 1-on-1 Tutoring',
    description: 'Connect students with dedicated subject mentors. Our structured high-dosage model drives measurable academic improvements through targeted diagnostic loops.',
    image: '/images/expert-mentors.png',
    points: ['Rigorous tutor vetting & onboarding', 'Real-time diagnostic analytics', 'Flexible scheduling across timezones'],
  },
  {
    icon: IconSkills,
    title: 'AI Data & Accessibility Services',
    description: 'High-quality human-in-the-loop data annotation for machine learning models and rigorous WCAG 2.1/2.2 AAA digital accessibility remediation.',
    image: '/images/skill-development.png',
    points: ['Multi-modal dataset labeling (Text/Audio/Video)', 'ADA Section 508 & WCAG audits', 'Strict confidentiality & SLA standards'],
  },
];

const testimonials = [
  {
    quote: 'Vaidik completely elevated our e-learning infrastructure. Their curriculum design and accessibility remediation are unmatched in the EdTech industry.',
    name: 'Sarah Mitchell',
    role: 'Head of Learning Products',
    company: 'EduCloud Systems',
  },
  {
    quote: 'The high-dosage tutoring framework developed by Vaidik produced an immediate 42% bump in student completion rates. Truly a world-class team.',
    name: 'James Chen',
    role: 'VP of Platform Development',
    company: 'LearnGate Global',
  },
  {
    quote: 'Their AI training data annotation team delivers pristine, verified datasets ahead of schedule. A critical strategic partner for our machine learning division.',
    name: 'Priya Sharma',
    role: 'Principal AI Researcher',
    company: 'Aura Analytics',
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<HeroTab>('tutoring');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const currentTab = tabConfigs[activeTab];

  return (
    <main className="min-h-screen bg-[#F8FBFA] text-brand-charcoal overflow-x-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Soft Ambient Background Glows */}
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

        {/* Delicate Grid Texture */}
        <div 
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#0A3D3D 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Hero Narrative */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Status Pill Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase mb-6 bg-white/90 border border-brand-teal-500/20 shadow-xs backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-mint opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-teal-500" />
                </span>
                <span className="text-brand-teal-800">
                  Innovate • Educate • Elevate
                </span>
                <span className="hidden sm:inline text-black/20">|</span>
                <span className="hidden sm:inline text-brand-teal-700/80 font-semibold normal-case">
                  Next-Gen EdTech Outsourcing
                </span>
              </div>

              {/* Bold Headline */}
              <h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.08] mb-6 text-brand-teal-900"
                style={{ fontFamily: 'var(--font-syne)' }}
              >
                Learn Smarter,
                <br />
                <span className="bg-gradient-to-r from-brand-teal-800 via-brand-teal-500 to-brand-mint bg-clip-text text-transparent">
                  Grow Faster.
                </span>
              </h1>

              {/* High-Impact Description */}
              <p className="text-brand-charcoal/75 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-xl font-normal">
                Empowering learners, institutions, and global education enterprises with bespoke instructional design, high-dosage tutoring architectures, and verified AI training datasets.
              </p>

              {/* Action Button Row */}
              <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
                <div className="btn-border-wrap">
                  <Link 
                    href="/courses" 
                    className="btn-slide-hover !px-7 !py-3.5 !text-sm !font-bold"
                  >
                    <span>Explore Solutions</span>
                    <IconArrowRight size={18} />
                  </Link>
                </div>

                <Link 
                  href="/contact" 
                  className="btn-premium-secondary !px-7 !py-3.5 !text-sm !font-bold flex items-center gap-2"
                >
                  <IconPhone size={16} className="text-brand-teal-700" />
                  <span>Talk to an Expert</span>
                </Link>
              </div>

              {/* Trust Metrics & Social Proof */}
              <div className="pt-6 border-t border-black/8 w-full flex flex-wrap items-center justify-between gap-6">
                {/* Rating & Review */}
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[
                      { bg: '#0A3D3D', text: 'AG' },
                      { bg: '#2AA6A6', text: 'ER' },
                      { bg: '#5CC9B5', text: 'MV' },
                      { bg: '#0B1B3D', text: 'PS' },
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
                    <div className="flex items-center text-amber-400 text-sm tracking-tighter">
                      {'★'.repeat(5)}
                      <span className="text-xs font-bold text-brand-teal-900 ml-1.5">4.9/5</span>
                    </div>
                    <p className="text-xs text-brand-charcoal/60 font-medium">500+ Institutions Worldwide</p>
                  </div>
                </div>

                {/* Key Accreditations */}
                <div className="flex items-center gap-4 text-xs font-bold text-brand-teal-800/80">
                  <div className="flex items-center gap-1.5">
                    <IconCheck size={14} color="#2AA6A6" />
                    <span>ISO 9001:2015</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <IconCheck size={14} color="#2AA6A6" />
                    <span>WCAG 2.2 AAA</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <IconCheck size={14} color="#2AA6A6" />
                    <span>25+ Countries</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              {/* Outer Subtle Concentric Orbit Ring Graphic */}
              <div className="absolute w-[125%] h-[125%] -top-[12%] -left-[12%] rounded-full border border-brand-teal-500/15 animate-spin pointer-events-none" style={{ animationDuration: '60s' }}>
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-mint shadow-[0_0_12px_var(--vaidik-mint-400)]" />
                <span className="absolute bottom-4 left-1/4 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#F59E0B]" />
              </div>

              {/* Main Glassmorphic Showcase Enclosure */}
              <div className="relative w-full rounded-[2.25rem] p-3 sm:p-4 bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_-15px_rgba(10,61,61,0.12)]">
                {/* Visual Image Card */}
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3.5] sm:aspect-[4/3] bg-brand-teal-900 group">
                  <Image
                    src="/images/hero-student.png"
                    alt="Student studying online with Vaidik"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  {/* Subtle Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-900/60 via-transparent to-transparent pointer-events-none" />

                  {/* Top-Left Yellow Highlight Badge */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-400 text-brand-teal-900 shadow-md">
                    <span>★</span>
                    <span>99.4% Student Success</span>
                  </div>

                  {/* Bottom-Left Live Active Status Pill */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/90 text-xs">
                    <div className="flex items-center gap-2 bg-brand-teal-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="font-semibold">{currentTab.pill}</span>
                    </div>
                  </div>
                </div>

                {/* Floating Widget 1: Top-Right Mentor Card */}
                <div className="absolute -top-6 -right-4 sm:-right-6 bg-white/95 backdrop-blur-xl p-3.5 sm:p-4 rounded-2xl shadow-lg border border-black/6 max-w-[210px] animate-float-y">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-xs shrink-0"
                      style={{ background: currentTab.highlightColor }}
                    >
                      {currentTab.mentor.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-teal-900 leading-tight">{currentTab.mentor}</p>
                      <p className="text-[10px] text-brand-charcoal/60">{currentTab.role}</p>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-black/5 flex items-center justify-between text-[11px]">
                    <span className="text-brand-charcoal/60 font-medium">{currentTab.metricLabel}</span>
                    <span className="font-bold text-emerald-600">{currentTab.metric}</span>
                  </div>
                </div>

                {/* Floating Widget 2: Bottom-Left Interactive Progress Card */}
                <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white/95 backdrop-blur-xl p-3.5 sm:p-4 rounded-2xl shadow-lg border border-black/6 min-w-[230px] sm:min-w-[260px] animate-float-y" style={{ animationDelay: '2s' }}>
                  <div className="flex items-center justify-between text-xs font-bold text-brand-teal-900 mb-1.5">
                    <span>{currentTab.progressTitle}</span>
                    <span style={{ color: currentTab.highlightColor }}>{currentTab.progressPercent}%</span>
                  </div>
                  {/* Progress Track */}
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
                    <span>Quality Assured</span>
                    <span className="font-semibold text-brand-teal-800">Verified by Vaidik</span>
                  </div>
                </div>
              </div>

              {/* Interactive Domain Switcher Pill Under Card */}
              <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-md p-1.5 rounded-full border border-black/8 shadow-xs mt-10">
                {(['tutoring', 'content', 'ai'] as HeroTab[]).map((tab) => {
                  const isActive = activeTab === tab;
                  const labels: Record<HeroTab, string> = {
                    tutoring: 'Tutoring',
                    content: 'Courseware',
                    ai: 'AI Datasets',
                  };
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                        isActive
                          ? 'bg-brand-teal-800 text-white shadow-xs'
                          : 'text-brand-charcoal/70 hover:text-brand-teal-800 hover:bg-black/5'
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

      {/* ===== LOGO MARQUEE STRIP ===== */}
      <section className="bg-brand-teal-900 py-10 relative overflow-hidden border-y border-brand-teal-700/30">
        <div className="max-w-[1200px] mx-auto px-6 mb-4 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-mint/70">
            Trusted by universities, edtech enterprises & global institutions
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
                    alt="Partner Logo"
                    className="h-8 w-[130px] object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 invert"
                  />
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALUE PROPOSITIONS SECTION ===== */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold tracking-widest text-brand-teal-500 uppercase mb-3 block">
                Why Vaidik
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-teal-900 mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
                Education, Reimagined
              </h2>
              <p className="text-brand-charcoal/70 text-base md:text-lg">
                We combine deep educational expertise with modern engineering to deliver scalable programs that drive authentic learner success.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valueProps.map((prop, i) => (
              <ScrollReveal key={prop.title} delay={i * 100}>
                <div 
                  className={`premium-card p-8 md:p-10 flex flex-col justify-between h-full ${
                    i === 1 ? 'md:translate-y-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div 
                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                        style={{ background: `${prop.accent}15` }}
                      >
                        <prop.icon size={24} color={prop.accent} />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/4 text-brand-charcoal/70">
                        {prop.tag}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold tracking-tight mb-3 text-brand-teal-900" style={{ fontFamily: 'var(--font-syne)' }}>
                      {prop.title}
                    </h3>
                    
                    <p className="text-brand-charcoal/70 text-sm leading-relaxed">
                      {prop.description}
                    </p>
                  </div>
                  
                  <div className="mt-8 pt-4 border-t border-black/5">
                    <Link href="/courses" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-teal-500 hover:gap-2.5 transition-all">
                      Read Solutions
                      <IconArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DETAILED FEATURES SECTION ===== */}
      <section className="py-24 bg-[#F4FAF9] relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-bold tracking-widest text-brand-teal-500 uppercase mb-3 block">
                Comprehensive Offerings
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-teal-900 mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
                Architected for Modern Learning
              </h2>
            </div>
          </ScrollReveal>

          {features.map((feat, i) => (
            <ScrollReveal key={feat.title} delay={100}>
              <div 
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 last:mb-0 ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image panel */}
                <div className={`lg:col-span-6 relative ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative rounded-[2rem] overflow-hidden shadow-lg border border-black/5 aspect-[4/3] bg-brand-seafoam/25">
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Content panel */}
                <div className="lg:col-span-6">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 bg-brand-teal-500/10 text-brand-teal-500">
                    <feat.icon size={22} />
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-brand-teal-900 mb-4 font-syne">
                    {feat.title}
                  </h3>
                  
                  <p className="text-brand-charcoal/75 text-sm md:text-base leading-relaxed mb-6">
                    {feat.description}
                  </p>
                  
                  <ul className="flex flex-col gap-3 mb-8">
                    {feat.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-xs md:text-sm text-brand-charcoal/80">
                        <IconCheck size={15} color="#2AA6A6" className="shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link href="/courses" className="btn-premium-secondary !py-2.5 !px-6 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2">
                    <span>Explore Solution</span>
                    <IconArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1200px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold tracking-widest text-brand-teal-500 uppercase mb-3 block">
                Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-teal-900 mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
                Trusted by Leaders
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="max-w-3xl mx-auto premium-card p-10 md:p-14 text-center md:text-left">
              <span className="text-6xl font-serif text-brand-teal-500/20 block mb-2 select-none">&ldquo;</span>
              
              <p className="text-lg md:text-xl font-medium leading-relaxed text-brand-teal-900 mb-8" style={{ fontFamily: 'var(--font-syne)' }}>
                {testimonials[activeTestimonial].quote}
              </p>

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-6 border-t border-black/5">
                <div>
                  <h4 className="font-bold text-brand-teal-900 text-base">{testimonials[activeTestimonial].name}</h4>
                  <p className="text-xs text-brand-charcoal/60 mt-0.5">
                    {testimonials[activeTestimonial].role}, {testimonials[activeTestimonial].company}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 justify-center">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTestimonial(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeTestimonial === idx ? 'w-8 bg-brand-teal-700' : 'w-2.5 bg-brand-teal-500/20 hover:bg-brand-teal-500/40'
                      }`}
                      aria-label={`Testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== B2B CONTEXT CTA PANEL ===== */}
      <section className="max-w-[1200px] mx-auto px-6 pb-24 md:pb-32">
        <div 
          className="relative overflow-hidden rounded-[2.5rem] p-10 md:p-16 text-center lg:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10"
          style={{ background: 'linear-gradient(135deg, var(--vaidik-teal-900) 0%, var(--vaidik-teal-700) 100%)' }}
        >
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full blur-3xl opacity-15 bg-brand-mint" />
          <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full blur-3xl opacity-15 bg-brand-seafoam" />

          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
              Ready to Transform
              <br />
              Your Education Platform?
            </h2>
            <p className="text-white/70 text-sm md:text-base leading-relaxed">
              Partner with Vaidik to build world-class educational experiences. Let&apos;s discuss how we can engineer custom curricula, high-dosage tutoring workflows, or compliant accessibility remediation for your organization.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap gap-4 justify-center lg:justify-end shrink-0">
            <div className="btn-border-wrap">
              <Link href="/contact" className="btn-slide-hover !bg-white !text-brand-teal-900 hover:!text-white !py-3.5 !px-7">
                Get in Touch
                <IconArrowRight size={16} />
              </Link>
            </div>
            <Link href="/courses" className="btn-premium-secondary !bg-white/10 !border-white/10 !text-white hover:!bg-white/20 !py-3.5 !px-7">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
