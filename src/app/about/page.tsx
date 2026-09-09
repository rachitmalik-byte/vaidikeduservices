'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ui/ScrollReveal';
import {
  IconArrowRight,
  IconCheck,
  IconPhone,
  IconMail,
  IconLocation,
  IconSparkle,
  IconBolt,
  IconAward,
} from '@/components/icons';

/* ===== MILESTONES DATA ===== */
const milestones = [
  {
    year: '2018',
    title: 'Founded in Noida, India',
    description: 'Ashish Garg founded Vaidik Eduservices in Noida, Uttar Pradesh, India, with a focused mission: to deliver rigorous, world-class educational content and tutoring operations to global enterprises.',
    badge: 'Foundation',
  },
  {
    year: '2019',
    title: 'First 100+ Institutional Clients',
    description: 'Launched our live high-dosage tutoring division and scaled educational content engineering, servicing premier EdTech platforms and US school curriculum providers.',
    badge: 'Rapid Expansion',
  },
  {
    year: '2020',
    title: 'Digital-First Operational Resilience',
    description: 'During the global shift to remote learning, scaled operations to 200+ clients, delivering 24/7 asynchronous doubt-clearing and emergency digital courseware conversions.',
    badge: 'Global Scale',
  },
  {
    year: '2021',
    title: 'AI Data Solutions & Global Outreach',
    description: 'Established the AI Data & Annotation division to provide human-in-the-loop validation for educational machine learning models, expanding across North America, Europe, and APAC.',
    badge: 'AI Innovation',
  },
  {
    year: '2022',
    title: 'ISO 9001:2015 Certification & 400+ SMEs',
    description: 'Formalized our double-blind academic review pipelines under ISO 9001:2015 quality standards, scaling our in-house network to over 400 specialized educators and researchers.',
    badge: 'Quality Standard',
  },
  {
    year: '2023',
    title: '500+ Clients across 25+ Countries',
    description: 'Surpassed 10 million total questions authored and answered, consolidating our reputation as the preferred educational outsourcing partner for premier publishers and universities.',
    badge: 'Enterprise Leader',
  },
  {
    year: '2024 - 2026',
    title: 'Next-Gen Multi-Modal Pedagogical AI',
    description: 'Launched advanced RLHF evaluation frameworks, WCAG 2.2 AAA accessibility certification, and enterprise-grade white-label live tutoring integration engines.',
    badge: 'Future Horizons',
  },
];

/* ===== CORE VALUES ===== */
const coreValues = [
  {
    title: 'Passionate',
    subtitle: 'Deep Pedagogical Dedication',
    clayClass: 'clay-terracotta',
    accent: '#E07A5F',
    description: 'We pour genuine enthusiasm into every lesson plan, simulation, and tutoring hour, treating our client’s educational mission as our own.',
  },
  {
    title: 'Respectful',
    subtitle: 'Empathy & Inclusivity',
    clayClass: 'clay-ochre',
    accent: '#F4A261',
    description: 'We listen intently, value diverse educational viewpoints, and champion universal accessibility (WCAG 2.2) so every learner thrives.',
  },
  {
    title: 'Ownership',
    subtitle: 'Accountability & SLA Rigor',
    clayClass: 'clay-teal',
    accent: '#2AA6A6',
    description: 'We take complete responsibility for turnaround speed, academic accuracy, and technical perfection without excuses or compromises.',
  },
  {
    title: 'Unified',
    subtitle: 'Cross-Functional Mastery',
    clayClass: 'clay-navy',
    accent: '#0F172A',
    description: 'Our instructional architects, subject specialists, and technology teams collaborate harmoniously to solve complex learning challenges.',
  },
  {
    title: 'Better Together',
    subtitle: 'Collaborative Partnership',
    clayClass: 'clay-mint',
    accent: '#7EDCCA',
    description: 'We operate not as a distant vendor, but as an integrated operational extension of our clients, driving mutual long-term success.',
  },
];

/* ===== LEADERSHIP & EXPERT DIRECTORS ===== */
const leadership = [
  {
    name: 'Ashish Garg',
    role: 'Founder & Chief Executive Officer',
    bio: 'Pioneered Vaidik Eduservices in 2018. Over a decade of leadership in educational technology, high-dosage tutoring architectures, and global operational scaling.',
    location: 'Noida, India',
    tag: 'Executive Leadership',
  },
  {
    name: 'Dr. Elena Rostova',
    role: 'Chief Academic Officer',
    bio: 'Doctorate in Curriculum & Instruction. Oversees our double-blind peer inspection pipeline, Bloom’s Taxonomy mapping, and pedagogical quality benchmarks.',
    location: 'Cambridge, UK',
    tag: 'Pedagogical Rigor',
  },
  {
    name: 'Marcus Vance',
    role: 'Head of AI Data & Learning Tech',
    bio: 'Leads our RLHF dataset engineering, multi-modal annotation workflows, and LMS interoperability systems across SCORM, xAPI, and cmi5 standards.',
    location: 'Austin, Texas',
    tag: 'Technology & AI',
  },
  {
    name: 'Priya Sharma',
    role: 'Director of Global Tutoring Operations',
    bio: 'Manages our 24/7 delivery center of 400+ educators, driving high-dosage tutoring diagnostics, student retention analytics, and tutor certification.',
    location: 'Noida, India',
    tag: 'Operations & SLAs',
  },
];

/* ===== COMPLIANCE & SECURITY PILLARS ===== */
const compliancePillars = [
  {
    title: 'ISO 9001:2015 Quality Frameworks',
    desc: 'Audited operational processes governing every content creation sprint, peer review milestone, and delivery package.',
  },
  {
    title: 'SOC 2 & FERPA Alignment',
    desc: 'Stringent data security policies protecting institutional syllabus data, learner identities, and assessment materials.',
  },
  {
    title: 'Comprehensive Bilateral NDAs',
    desc: 'Legally binding intellectual property guarantees ensuring all authored courseware belongs exclusively to our client.',
  },
  {
    title: 'Clean-Room Delivery Operations',
    desc: 'Physical and network isolation protocols for high-stakes test banking, proprietary examination prep, and pre-release curricula.',
  },
];

export default function AboutPage() {
  const [activeTimeline, setActiveTimeline] = useState(0);

  return (
    <main className="min-h-screen bg-[#F8FBFA] text-brand-charcoal overflow-x-hidden pb-24 md:pb-32">
      
      {/* ───────────────────────────────────────────────────────
          1. ABOUT HERO BANNER
      ──────────────────────────────────────────────────────── */}
      <section className="relative bg-brand-teal-900 pt-36 pb-20 md:pt-44 md:pb-28 text-white overflow-hidden">
        <div 
          className="absolute -top-24 right-0 w-[55vw] h-[55vw] rounded-full opacity-15 blur-[130px] pointer-events-none bg-brand-mint"
        />
        <div 
          className="absolute bottom-0 left-0 w-[45vw] h-[45vw] rounded-full opacity-10 blur-[100px] pointer-events-none bg-amber-400"
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="clay-badge clay-terracotta">
                Our Identity & Purpose
              </span>
              <span className="yellow-sticker">
                <IconSparkle size={12} color="#0A3D3D" />
                <span>FOUNDED IN NOIDA</span>
              </span>
            </div>
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Built on Passion, Driven by Purpose
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed">
              Founded in Noida, India in 2018, Vaidik Eduservices has grown from a specialized pedagogical team into an international outsourcing partner trusted by over 500 institutions across 25+ countries.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-brand-mint">
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">Founded 2018</span>
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">Noida HQ, India</span>
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">500+ Clients Worldwide</span>
              <span className="clay-yellow-badge !text-xs !py-1 !px-3">
                <IconAward size={13} color="#0A3D3D" />
                <span>400+ Subject Specialists</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. COMPANY FOUNDING NARRATIVE
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Detailed Story */}
            <div className="lg:col-span-7">
              <span className="clay-badge clay-teal mb-4">
                The Vaidik Story
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight mb-6" style={{ fontFamily: 'var(--font-syne)' }}>
                Bridging Knowledge, Technology, and Human Mentorship
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
                <p>
                  In 2018, <strong>Ashish Garg</strong> recognized a persistent vulnerability across the global education sector: institutions and EdTech platforms were scaling rapidly, but their internal capacity to author rigorous curriculum, deliver individualized tutoring, and maintain digital accessibility was constantly lagging.
                </p>
                <p>
                  Setting up our primary operations center in <strong>Noida, Uttar Pradesh, India</strong>, Vaidik was established not as a generic staffing agency, but as an elite academic solutions lab. We assembled credentialed teachers, instructional designers, psychometricians, and research scientists to form a cohesive, high-speed delivery pipeline.
                </p>
                <p>
                  Over the subsequent six years, that vision propelled our expansion across North America, the United Kingdom, Europe, and the Asia-Pacific region. Today, Vaidik is responsible for over 10 million authored questions, tens of thousands of tutoring hours monthly, and comprehensive accessibility compliance for world-leading learning portals.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-black/8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-teal-900 flex items-center justify-center text-white font-extrabold text-base font-syne">
                  AG
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-teal-900">Ashish Garg</h4>
                  <p className="text-xs text-brand-charcoal/60">Founder & CEO, Vaidik Eduservices</p>
                </div>
              </div>
            </div>

            {/* Right: Office Image & Highlights */}
            <div className="lg:col-span-5">
              <div className="clay-surface p-4 bg-white relative">
                {/* Floating Hub Sticker */}
                <div className="absolute -top-3 -right-3 z-20 yellow-sticker shadow-sm">
                  <IconBolt size={12} color="#0A3D3D" />
                  <span>HQ DELIVERY CENTER</span>
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-brand-teal-900">
                  <Image
                    src="/images/about-office.png"
                    alt="Vaidik Eduservices Headquarters in Noida"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-teal-900/60 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="clay-badge clay-terracotta text-[10px]">
                      Global Delivery Center • Noida, India
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-brand-cream/80 border border-brand-teal-500/15">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-teal-900 mb-1">
                    <span>Operational Capacity</span>
                    <span className="text-brand-teal-700">24/7 Global Delivery</span>
                  </div>
                  <p className="text-[11px] text-brand-charcoal/70">
                    House No. C-183, Alpha-1, Greater Noida, UP 201306, India
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          3. CORE VALUES (CLAY DYNAMIC CARDS)
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F4FAF9] relative">
        <div className="max-w-[1240px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="clay-badge clay-ochre mb-4">
                Our Guiding Principles
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                The Values That Power Our Team
              </h2>
              <p className="text-brand-charcoal/70 text-base mt-3">
                Every team member across our Noida delivery center and global network operates under five non-negotiable core commitments.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {coreValues.map((val, idx) => (
              <ScrollReveal key={val.title} delay={idx * 75}>
                <div className={`clay-surface ${val.clayClass} p-6 flex flex-col justify-between h-full`}>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-widest block mb-2 opacity-80">
                      Value 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold mb-1 font-syne">
                      {val.title}
                    </h3>
                    <p className="text-xs font-semibold mb-4 opacity-90">
                      {val.subtitle}
                    </p>
                    <p className="text-xs leading-relaxed opacity-95">
                      {val.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-black/10 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
                    <span>Living Our Standard</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          4. CHRONOLOGICAL MILESTONES TIMELINE
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1240px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="clay-badge clay-navy text-white mb-4">
                Journey of Innovation
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                Milestones That Define Us
              </h2>
              <p className="text-brand-charcoal/70 text-base mt-3">
                From our first tutoring classroom to multi-million question bank deployments, explore how Vaidik evolved year over year.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Timeline Selector Column */}
            <div className="md:col-span-4 flex flex-col gap-2.5">
              {milestones.map((m, idx) => {
                const isActive = activeTimeline === idx;
                return (
                  <button
                    key={m.year}
                    onClick={() => setActiveTimeline(idx)}
                    className={`clay-surface p-4 text-left flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      isActive
                        ? (m.year.includes('2024') ? 'clay-yellow !text-brand-teal-900 font-extrabold' : 'clay-teal !text-white')
                        : 'bg-white hover:bg-brand-cream text-brand-teal-900'
                    }`}
                  >
                    <div>
                      <span className="text-sm font-extrabold font-syne block">{m.year}</span>
                      <span className="text-xs font-semibold opacity-90">{m.title}</span>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {m.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Display */}
            <div className="md:col-span-8">
              <div className="clay-surface p-8 sm:p-12 bg-[#FAFDFC] h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    {milestones[activeTimeline].year.includes('2024') ? (
                      <span className="clay-yellow-badge">
                        <IconSparkle size={10} color="#0A3D3D" />
                        <span>{milestones[activeTimeline].badge}</span>
                      </span>
                    ) : (
                      <span className="clay-badge clay-terracotta">
                        {milestones[activeTimeline].badge}
                      </span>
                    )}
                    <span className="text-4xl font-extrabold font-syne text-brand-teal-500">
                      {milestones[activeTimeline].year}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-brand-teal-900 mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
                    {milestones[activeTimeline].title}
                  </h3>

                  <p className="text-base sm:text-lg text-brand-charcoal/80 leading-relaxed mb-8">
                    {milestones[activeTimeline].description}
                  </p>
                </div>

                <div className="pt-6 border-t border-black/8 flex items-center justify-between text-xs text-brand-teal-700 font-bold">
                  <span>Verified Operational Record</span>
                  <div className="flex items-center gap-1.5">
                    <IconCheck size={14} color="#2AA6A6" />
                    <span>ISO 9001 Audited</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          5. LEADERSHIP & SME DIRECTORS
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#F4FAF9] relative">
        <div className="max-w-[1240px] mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="clay-badge clay-terracotta mb-4">
                People Behind the Pedagogy
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-brand-teal-900 tracking-tight" style={{ fontFamily: 'var(--font-syne)' }}>
                Academic Leadership
              </h2>
              <p className="text-brand-charcoal/70 text-base mt-3">
                Seasoned educational administrators, instructional technologists, and operations executives steering our global delivery centers.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, idx) => (
              <ScrollReveal key={leader.name} delay={idx * 60}>
                <div className="clay-surface p-6 bg-white flex flex-col justify-between h-full">
                  <div>
                    <span className="clay-badge bg-brand-cream text-brand-teal-900 text-[10px] mb-4">
                      {leader.tag}
                    </span>

                    <h3 className="text-lg font-bold text-brand-teal-900 mb-1" style={{ fontFamily: 'var(--font-syne)' }}>
                      {leader.name}
                    </h3>
                    <p className="text-xs font-semibold text-brand-teal-700 mb-4">
                      {leader.role}
                    </p>

                    <p className="text-xs text-brand-charcoal/75 leading-relaxed mb-6">
                      {leader.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/6 flex items-center justify-between text-[11px] text-brand-charcoal/60">
                    <div className="flex items-center gap-1">
                      <IconLocation size={12} color="#0A3D3D" />
                      <span>{leader.location}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          6. GOVERNANCE, COMPLIANCE & CLEAN-ROOM PROTOCOLS
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 py-16">
        <div className="clay-surface clay-navy p-10 md:p-14 text-white">
          <div className="max-w-2xl mb-10">
            <span className="clay-badge clay-terracotta mb-4">
              Security & Compliance
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
              Institutional-Grade Governance
            </h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              When universities and publishers outsource their most vital academic assets, security and IP protection are non-negotiable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {compliancePillars.map((cp, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-white/10 border border-white/10 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm text-brand-mint mb-2">{cp.title}</h4>
                  <p className="text-xs text-white/80 leading-relaxed">{cp.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1 text-[10px] text-brand-mint font-semibold">
                  <IconCheck size={12} color="#7EDCCA" />
                  <span>Verified Standard</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          7. BOTTOM CTA
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 mt-8">
        <div className="clay-surface clay-teal p-10 md:p-14 text-center lg:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 text-white">
          <div className="max-w-xl">
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3 font-syne">
              Partner with an Industry Leader
            </h3>
            <p className="text-white/90 text-sm md:text-base">
              Discover how Vaidik Eduservices can scale your curriculum production, tutoring operations, or accessibility compliance.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-end shrink-0">
            <Link href="/contact" className="clay-yellow-button yellow-halo text-sm !py-3.5 !px-8">
              <IconBolt size={16} color="#0A3D3D" />
              <span>Contact Executive Team</span>
            </Link>
            <Link href="/courses" className="clay-button clay-navy text-white text-sm">
              <span>Explore Services</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
