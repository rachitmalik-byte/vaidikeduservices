'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  IconArrowRight,
  IconCheck,
  IconAward,
  IconLocation,
  IconPhone,
  IconMail,
} from '@/components/icons';

/* ===== MILESTONES DATA ===== */
const milestones = [
  {
    year: '2018',
    title: 'Founded in Noida, Uttar Pradesh, India',
    description: 'Ashish Garg founded Vaidik Eduservices in Greater Noida with an uncompromising focus: to provide global education companies and publishers with verified, high-precision academic outsourcing infrastructure.',
    badge: 'Inception',
  },
  {
    year: '2019',
    title: 'First 100+ Institutional Deployments',
    description: 'Launched our live high-dosage tutoring division and scaled curriculum content engineering, servicing premier EdTech platforms and US K-12 school curriculum providers.',
    badge: 'Growth Milestone',
  },
  {
    year: '2020',
    title: 'Digital-First Operational Resilience',
    description: 'During the global transition to remote education, scaled operations to 200+ partner institutions, delivering 24/7 asynchronous doubt-clearing and emergency digital courseware conversions.',
    badge: 'Scale',
  },
  {
    year: '2021',
    title: 'Establishment of AI Data & Cognitive Lab',
    description: 'Inaugurated our dedicated AI Data & Annotation division to provide human-in-the-loop evaluation and RLHF for educational foundation models, expanding across North America, Europe, and APAC.',
    badge: 'AI Lab',
  },
  {
    year: '2022',
    title: 'ISO 9001:2015 Certification & 400+ In-House SMEs',
    description: 'Codified our double-blind academic review protocols under ISO 9001:2015 quality standards, scaling our in-house network to over 400 specialized domain educators and research scholars.',
    badge: 'Accreditation',
  },
  {
    year: '2023',
    title: '500+ Clients across 25+ Countries',
    description: 'Surpassed 2 million total curriculum pages and questions authored, consolidating our reputation as the preferred educational outsourcing partner for premier publishers and university provosts.',
    badge: 'Global Footprint',
  },
  {
    year: '2024 - 2026',
    title: 'Next-Gen Multi-Modal Pedagogical AI & WCAG 2.2 AAA',
    description: 'Formalized advanced LLM reasoning evaluation pipelines, certified WCAG 2.2 AAA accessibility auditing frameworks, and integrated enterprise white-label live tutoring APIs.',
    badge: 'Current Era',
  },
];

/* ===== CORE INSTITUTIONAL PILLARS ===== */
const corePillars = [
  {
    num: '01',
    title: 'Pedagogical Fidelity',
    scope: 'Depth Over Superficiality',
    description: 'We reject generic content generation. Every curriculum asset, assessment item, and tutoring interaction is rooted in proven cognitive frameworks like Bloom’s Taxonomy and Item Response Theory.',
  },
  {
    num: '02',
    title: 'Universal Inclusivity',
    scope: 'WCAG 2.2 AAA & Universal Design',
    description: 'We hold that educational materials must be universally accessible. Every digital product is engineered to comply with strict screen-reader, MathML, and tactile graphics standards.',
  },
  {
    num: '03',
    title: 'Ironclad SLA Ownership',
    scope: 'Predictable Enterprise Delivery',
    description: 'We assume end-to-end accountability for turnaround speed, technical validity, and academic rigor. When deadlines are set, our 24/7 delivery operations ensure zero downtime.',
  },
  {
    num: '04',
    title: 'Academic Integrity & IP Protection',
    scope: 'Clean-Room Protocols & Bilateral NDAs',
    description: 'We treat institutional curriculum and proprietary assessments with absolute confidentiality. All IP transfers 100% to our client partners with zero residual claims.',
  },
];

/* ===== EXECUTIVE LEADERSHIP ===== */
const leadership = [
  {
    name: 'Ashish Garg',
    role: 'Founder & Chief Executive Officer',
    credentials: 'M.Tech, Education Technologist & Operations Strategist',
    bio: 'Founded Vaidik Eduservices in 2018 with a mission to bridge institutional educational demand with rigorous, scalable subject-matter expertise. Directs enterprise client relationships and long-term organizational expansion.',
  },
  {
    name: 'Dr. Elena Rostova',
    role: 'Principal Academic Director',
    credentials: 'Ph.D. Curriculum & Instruction, Certified ADDIE Specialist',
    bio: 'Oversees the instructional design, standards alignment, and double-blind peer review matrix across all K-12, Higher Ed, and state-standard curriculum deliveries.',
  },
  {
    name: 'Marcus Vance',
    role: 'Head of Cognitive Evaluation & AI Data Lab',
    credentials: 'M.S. Cognitive Science & Computational Linguistics',
    bio: 'Leads our 400+ SME annotation lab, structuring multi-turn reasoning evaluations, RLHF safety ranking, and educational benchmark datasets for leading AI research laboratories.',
  },
  {
    name: 'Priya Sharma',
    role: 'Director of High-Dosage Tutoring Operations',
    credentials: 'M.Ed. Pedagogical Measurement, 12+ Years EdTech Operations',
    bio: 'Manages our 24/7 live tutoring delivery network, diagnostic baseline assessment infrastructure, and school district administrative reporting integrations.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAFBF9] text-[#111827] pb-24">
      
      {/* ───────────────────────────────────────────────────────
          1. ABOUT HERO
      ──────────────────────────────────────────────────────── */}
      <section className="relative border-b-architectural bg-white pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="editorial-kicker">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D5C5C]" />
                INSTITUTIONAL PROFILE // ESTABLISHED 2018
              </span>
              <span className="editorial-badge-yellow">
                <IconAward size={12} />
                NOIDA GLOBAL HEADQUARTERS
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif tracking-tight text-[#072626] leading-[1.12] mb-6">
              Built on academic rigor, scalable expertise, and enterprise trust.
            </h1>

            <p className="text-[#4B5563] text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
              Since 2018, Vaidik Eduservices has served as the trusted operational engine behind premier publishers, universities, school districts, and EdTech platforms across 25+ countries.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#0D5C5C]">
              <span className="editorial-badge">400+ In-House Subject Specialists</span>
              <span className="editorial-badge">500+ Institutional Clients</span>
              <span className="editorial-badge">ISO 9001:2015 Certified</span>
              <span className="editorial-badge">WCAG 2.2 AAA Audited</span>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. THE VAIDIK STORY & CAMPUS ARCHITECTURE
      ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#FAFBF9] border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Embedded Bespoke Noida Campus Image */}
            <div className="lg:col-span-6">
              <div className="bg-white p-2 border-architectural rounded shadow-sm">
                <div className="relative aspect-[16/11] w-full bg-[#0A3D3D] overflow-hidden rounded-sm">
                  <Image 
                    src="/images/vaidik-noida-campus.jpg"
                    alt="Vaidik Corporate Educational Campus in Greater Noida, Uttar Pradesh, India"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072626]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FFE600] block mb-1">
                      GLOBAL HEADQUARTERS
                    </span>
                    <p className="text-xs text-white/90">
                      House No. C-183, Alpha-1, Greater Noida, Uttar Pradesh 201306, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Narrative Story */}
            <div className="lg:col-span-6 flex flex-col">
              <span className="editorial-kicker mb-2">
                ORIGIN & EVOLUTION // FOUNDED 2018
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-6">
                Bridging academic depth with global delivery scale.
              </h2>
              
              <div className="space-y-4 text-sm text-[#4B5563] leading-relaxed">
                <p>
                  Vaidik Eduservices was established in Noida, India, by Ashish Garg with a definitive insight: while global education organizations face mounting pressures to deliver specialized, accessible, and standards-aligned learning content at rapid cadence, finding and managing vetted subject matter specialists in-house is slow and prohibitively expensive.
                </p>
                <p>
                  Rather than functioning as an unvetted gig marketplace, Vaidik was built from the foundation as an accredited institutional outsourcing partner. We centralized hundreds of Master&apos;s and Ph.D. educators, instructional architects, and psychometricians under a rigorous, ISO 9001:2015 certified delivery center in Noida.
                </p>
                <p>
                  Today, our teams operate 24/7 across multiple time zones, executing high-dosage tutoring programs for US school districts, building interactive LMS courseware for higher education provosts, and annotating multi-modal training datasets for leading AI laboratories.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t-architectural grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-white border-architectural rounded">
                  <div className="text-2xl font-bold font-serif text-[#072626]">6+</div>
                  <div className="text-[0.6875rem] text-[#6B7280] uppercase mt-0.5">Years of Operation</div>
                </div>
                <div className="p-3 bg-white border-architectural rounded">
                  <div className="text-2xl font-bold font-serif text-[#072626]">25+</div>
                  <div className="text-[0.6875rem] text-[#6B7280] uppercase mt-0.5">Countries Served</div>
                </div>
                <div className="p-3 bg-white border-architectural rounded">
                  <div className="text-2xl font-bold font-serif text-[#072626]">98.6%</div>
                  <div className="text-[0.6875rem] text-[#6B7280] uppercase mt-0.5">SLA Renewal</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          3. HISTORICAL MILESTONES (ARCHITECTURAL LEDGER)
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b-architectural">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="editorial-kicker mb-2">
              CHRONOLOGY // 2018 TO PRESENT
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              A track record of continuous institutional growth.
            </h2>
            <p className="text-[#4B5563] text-base leading-relaxed">
              Key milestones across our expansion from a specialized Noida authoring center to a premier international education outsourcing partner.
            </p>
          </div>

          {/* Sequential Architectural Timeline Ledger */}
          <div className="border-l-2 border-[#0A3D3D] ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative group">
                {/* Marker Node */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0A3D3D] border-4 border-white shadow-sm" />

                <div className="bg-[#FAFBF9] border-architectural rounded p-6 sm:p-8 transition-colors hover:border-[#0A3D3D]">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="text-lg font-bold font-serif text-[#0A3D3D] tabular-nums">
                      {m.year}
                    </span>
                    <span className="editorial-badge">
                      {m.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-normal font-serif text-[#072626] mb-2">
                    {m.title}
                  </h3>

                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          4. AI PEDAGOGY LAB & COGNITIVE RESEARCH SPOTLIGHT
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAFBF9] border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 flex flex-col order-2 lg:order-1">
              <span className="editorial-kicker mb-2">
                ADVANCED CAPABILITIES // COGNITIVE LAB
              </span>
              <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-6">
                Human-in-the-loop pedagogical AI & model evaluation.
              </h2>
              <p className="text-[#4B5563] text-base leading-relaxed mb-6">
                Our Cognitive Evaluation Lab pairs Master&apos;s and Ph.D. domain specialists with computational linguists to audit, annotate, and evaluate large-scale educational AI models.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  'Multi-turn academic reasoning and problem-solving step validation',
                  'Factual hallucination grading across graduate-level STEM curricula',
                  'Rubric-based safety and pedagogical appropriateness alignment',
                  'Complete work-for-hire clean-room data security guarantees',
                ].map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#374151]">
                    <IconCheck size={16} className="text-[#0D5C5C] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <Link 
                href="/courses#ai" 
                className="btn-consulting-primary w-fit text-xs"
              >
                <span>Explore AI Practice Specifications</span>
                <IconArrowRight size={14} />
              </Link>
            </div>

            {/* Right: Embedded Bespoke AI Lab Image */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="bg-white p-2 border-architectural rounded shadow-sm">
                <div className="relative aspect-[16/11] w-full bg-[#0A3D3D] overflow-hidden rounded-sm">
                  <Image 
                    src="/images/vaidik-ai-pedagogy-lab.jpg"
                    alt="Vaidik AI Pedagogy & Cognitive Evaluation Lab in Noida"
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072626]/80 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FFE600] block mb-1">
                      COGNITIVE LAB NOIDA
                    </span>
                    <p className="text-xs text-white/90">
                      SME-driven RLHF annotation and semantic knowledge tree auditing.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          5. CORE INSTITUTIONAL PILLARS
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-2xl mb-16">
            <span className="editorial-kicker mb-2">
              GOVERNANCE PRINCIPLES // ETHICAL CHARTER
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              Institutional pillars guiding every engagement.
            </h2>
            <p className="text-[#4B5563] text-base leading-relaxed">
              Our culture is defined by accountability, academic truth, and uncompromising data protection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {corePillars.map((p) => (
              <div 
                key={p.num}
                className="bg-[#FAFBF9] border-architectural rounded p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-[#0D5C5C] mb-4">
                    PILLAR // {p.num}
                  </div>
                  <h3 className="text-xl font-normal font-serif text-[#072626] mb-1">
                    {p.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#0D5C5C] mb-4">
                    {p.scope}
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          6. EXECUTIVE LEADERSHIP DOSSIER
      ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAFBF9] border-b-architectural">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-2xl mb-16">
            <span className="editorial-kicker mb-2">
              GOVERNANCE LEADERSHIP // EXECUTIVE DIRECTORS
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-serif text-[#072626] leading-tight mb-4">
              Guided by experienced educational leaders.
            </h2>
            <p className="text-[#4B5563] text-base leading-relaxed">
              Our executive directors hold advanced degrees across educational technology, cognitive science, and operational engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((leader) => (
              <div 
                key={leader.name}
                className="p-8 bg-white border-architectural rounded shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-2xl font-normal font-serif text-[#072626] mb-1">
                    {leader.name}
                  </h3>
                  <div className="text-xs font-bold text-[#0D5C5C] uppercase tracking-wider mb-2">
                    {leader.role}
                  </div>
                  <div className="text-xs font-medium text-[#6B7280] mb-4 pb-4 border-b-architectural">
                    {leader.credentials}
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {leader.bio}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t-architectural flex items-center justify-between text-xs text-[#0A3D3D] font-semibold">
                  <span>Executive Office • Noida HQ</span>
                  <Link href="/contact" className="hover:underline">Contact Office →</Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          7. PROCUREMENT CTA
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-12">
        <div className="bg-[#0A3D3D] text-white p-8 sm:p-12 rounded border-architectural flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#FFE600] uppercase block mb-2">
              ESTABLISH PARTNERSHIP
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal font-serif text-white mb-2">
              Discuss your organization’s educational roadmap.
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Our solutions architects are available to review your curriculum objectives, staffing timelines, and technical requirements under mutual non-disclosure.
            </p>
          </div>

          <Link 
            href="/contact"
            className="btn-signal-yellow shrink-0 text-sm"
          >
            <span>Request Executive Consultation</span>
            <IconArrowRight size={16} />
          </Link>
        </div>
      </section>

    </main>
  );
}
