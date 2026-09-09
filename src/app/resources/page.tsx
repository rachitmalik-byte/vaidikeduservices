'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconAward,
} from '@/components/icons';

type Category = 'All' | 'Whitepapers' | 'Case Studies' | 'Guides' | 'Tools & Checklists';

interface ResourceItem {
  id: number;
  category: Exclude<Category, 'All'>;
  title: string;
  excerpt: string;
  author: string;
  role: string;
  readingTime: string;
  date: string;
  featured?: boolean;
  takeaways: string[];
}

const resources: ResourceItem[] = [
  {
    id: 1,
    category: 'Whitepapers',
    title: 'High-Dosage Tutoring (HDT) at Scale: Operational Playbook for Enterprise Deployments',
    excerpt: 'An exhaustive pedagogical analysis of high-dosage tutoring mechanics. Examines frequency models, diagnostic student matching, and quantitative benchmarks demonstrating how structured 1-on-1 sessions reverse learning loss.',
    author: 'Dr. Ashish Garg',
    role: 'Founder & CEO, Vaidik Eduservices',
    readingTime: '14 min read',
    date: 'August 2026',
    featured: true,
    takeaways: [
      'Minimum 3 sessions weekly correlates with 0.35+ standard deviation learning velocity gains',
      'Diagnostic pre-assessments reduce curriculum redundancy by 40%',
      'Integration of live collaborative whiteboard telemetry for institutional auditing',
    ],
  },
  {
    id: 2,
    category: 'Guides',
    title: 'The WCAG 2.2 AAA Implementation Guide for Higher Education & LMS Platforms',
    excerpt: 'Actionable engineering frameworks for universities and learning management architects to achieve ADA Section 508 and WCAG 2.2 compliance, covering complex MathML scientific notation and tactile graphics.',
    author: 'Dr. Elena Rostova',
    role: 'Principal Academic Director',
    readingTime: '10 min read',
    date: 'July 2026',
    takeaways: [
      'Focus areas: Accessible Authentication and Dragging Movements in WCAG 2.2',
      'Best practices for NVDA and JAWS screen reader semantic landmark authoring',
      'Standardized VPAT 2.4 documentation and continuous regression auditing',
    ],
  },
  {
    id: 3,
    category: 'Case Studies',
    title: 'Scaling 45,000 Concurrent Tutoring Hours Across a Metropolitan Public School District',
    excerpt: 'How Vaidik engineered an asynchronous doubt-clearing and scheduled live tutoring infrastructure to support 45,000 middle and high school students with zero attendance failure.',
    author: 'Priya Sharma',
    role: 'Director of Tutoring Operations',
    readingTime: '12 min read',
    date: 'June 2026',
    takeaways: [
      '+48% faster concept mastery verified by standardized state assessments',
      '99.4% tutor attendance and zero cancelled sessions SLA adherence',
      'Automated administrative escalation reporting for district supervisors',
    ],
  },
  {
    id: 4,
    category: 'Tools & Checklists',
    title: 'Bloom’s Taxonomy Assessment Alignment Matrix & Item Writing Protocol',
    excerpt: 'An interactive operational framework enabling curriculum directors and psychometricians to calibrate question bank items across Remember, Understand, Apply, Analyze, Evaluate, and Create.',
    author: 'Curriculum Solutions Team',
    role: 'Vaidik Pedagogical Lab',
    readingTime: 'Download Toolkit',
    date: 'June 2026',
    takeaways: [
      'Complete question stem taxonomy for cognitive difficulty grading',
      'Formative vs. summative item weighting formulas',
      'Item Response Theory (IRT) difficulty tracking matrices',
    ],
  },
  {
    id: 5,
    category: 'Whitepapers',
    title: 'Benchmarking Multi-Turn Academic Reasoning in Pedagogical Foundation Models',
    excerpt: 'Methodology and empirical error taxonomy from our Cognitive Evaluation Lab. Explores domain-expert RLHF ranking and step-by-step verification to mitigate hallucinations in advanced STEM AI tutors.',
    author: 'Marcus Vance',
    role: 'Head of Cognitive Evaluation & AI Data Lab',
    readingTime: '16 min read',
    date: 'May 2026',
    takeaways: [
      'Human-in-the-loop SME verification reduces graduate-level STEM hallucinations by 62%',
      'Multi-turn rubric formulation for mathematical and chemical notation',
      'Clean-room data provenance protocols preventing training set contamination',
    ],
  },
  {
    id: 6,
    category: 'Case Studies',
    title: 'Modernizing 1,200 Interactive E-Learning Modules to SCORM 2004 & xAPI Standards',
    excerpt: 'An enterprise transformation case study detailing how a Fortune 500 healthcare provider converted legacy Flash/PDF training assets into responsive, xAPI-enabled Storyline 360 courseware.',
    author: 'Elena Rostova',
    role: 'Principal Academic Director',
    readingTime: '11 min read',
    date: 'April 2026',
    takeaways: [
      'Zero-defect LMS certification across Canvas, Blackboard, and Cornerstone',
      'Microlearning modularization resulting in 73% higher employee completion rates',
      'Automated xAPI telemetry tracking individual competency progression',
    ],
  },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered = activeCategory === 'All'
    ? resources
    : resources.filter((r) => r.category === activeCategory);

  const featured = resources.find((r) => r.featured);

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
                KNOWLEDGE ARCHIVE // RESEARCH MONOGRAPHS & PLAYBOOKS
              </span>
              <span className="editorial-badge-yellow">
                <IconAward size={12} />
                PEER-REVIEWED METHODOLOGY
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif tracking-tight text-[#072626] leading-[1.12] mb-6">
              Pedagogical research & operational playbooks.
            </h1>

            <p className="text-[#4B5563] text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
              In-depth monographs, compliance standards, and empirical case studies authored by our academic directors, psychometricians, and cognitive scientists.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#0D5C5C]">
              <span className="editorial-badge">Whitepapers & Case Studies</span>
              <span className="editorial-badge">WCAG 2.2 Frameworks</span>
              <span className="editorial-badge">Bloom&apos;s Taxonomy Matrices</span>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. FEATURED RESEARCH SPOTLIGHT
      ──────────────────────────────────────────────────────── */}
      {featured && (
        <section className="max-w-[1320px] mx-auto px-6 lg:px-12 pt-12 pb-6">
          <div className="bg-[#0A3D3D] text-white rounded border-architectural p-8 sm:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[0.6875rem] font-bold tracking-widest text-[#FFE600] uppercase">
                    FEATURED MONOGRAPH // {featured.category.toUpperCase()}
                  </span>
                  <span className="text-xs text-white/60 font-mono">
                    {featured.readingTime} • {featured.date}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal font-serif text-white leading-tight mb-4">
                  {featured.title}
                </h2>

                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">
                  {featured.excerpt}
                </p>

                <div className="p-4 rounded bg-[#072626] border border-white/10 mb-6 space-y-2">
                  <div className="text-xs font-bold text-[#5CC9B5] uppercase tracking-wider">
                    Key Empirical Takeaways:
                  </div>
                  {featured.takeaways.map((t, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-white/90">
                      <IconCheck size={14} className="text-[#FFE600] shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-xs">
                    <span className="font-bold block text-white">{featured.author}</span>
                    <span className="text-white/60">{featured.role}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
                <Link 
                  href="/contact"
                  className="btn-signal-yellow text-xs !py-3 !px-6"
                >
                  <span>Request Full Monograph PDF</span>
                  <IconArrowUpRight size={14} />
                </Link>
                <span className="text-[0.6875rem] text-white/50 mt-2">
                  Complimentary for institutional leaders
                </span>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* ───────────────────────────────────────────────────────
          3. CATEGORY FILTER TABS
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 pt-10 pb-6">
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none flex-nowrap md:flex-wrap">
          {(['All', 'Whitepapers', 'Case Studies', 'Guides', 'Tools & Checklists'] as Category[]).map((cat) => {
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
          4. ARCHITECTURAL RESEARCH DOSSIER GRID
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div 
              key={item.id}
              className="bg-white border-architectural rounded p-8 flex flex-col justify-between shadow-sm hover:border-[#0A3D3D] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#6B7280] mb-3 pb-3 border-b-architectural">
                  <span className="font-bold text-[#0D5C5C] uppercase">{item.category}</span>
                  <span>{item.readingTime}</span>
                </div>

                <h3 className="text-xl font-normal font-serif text-[#072626] mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-[#4B5563] leading-relaxed mb-6">
                  {item.excerpt}
                </p>

                <div className="mb-6 p-3 bg-[#FAFBF9] border-architectural rounded space-y-1.5">
                  <div className="text-[0.625rem] font-bold uppercase tracking-wider text-[#072626]">
                    Core Findings:
                  </div>
                  {item.takeaways.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[0.6875rem] text-[#374151]">
                      <span className="w-1 h-1 rounded-full bg-[#0D5C5C] mt-1.5 shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t-architectural flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#072626]">{item.author}</div>
                  <div className="text-[0.6875rem] text-[#6B7280]">{item.date}</div>
                </div>

                <Link 
                  href="/contact"
                  className="text-xs font-bold text-[#0A3D3D] hover:text-[#0D5C5C] inline-flex items-center gap-1 group"
                >
                  <span>Request Copy</span>
                  <IconArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          5. RESEARCH CONSULTATION FOOTER
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 mt-12">
        <div className="bg-[#FAFBF9] border-architectural rounded p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="editorial-kicker mb-2">
              ACADEMIC COLLABORATION // RESEARCH LAB
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal font-serif text-[#072626] mb-2">
              Propose a collaborative research study or curriculum audit.
            </h3>
            <p className="text-[#4B5563] text-sm leading-relaxed">
              Our academic research division collaborates with university departments and foundation laboratories on psychometric research, accessibility compliance audits, and AI reasoning benchmarks.
            </p>
          </div>

          <Link 
            href="/contact"
            className="btn-consulting-primary shrink-0 text-xs"
          >
            <span>Contact Research Directorate</span>
            <IconArrowRight size={14} />
          </Link>
        </div>
      </section>

    </main>
  );
}
