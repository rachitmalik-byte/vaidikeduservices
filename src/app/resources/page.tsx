'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ScrollReveal from '@/components/ui/ScrollReveal';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconPhone,
  IconMail,
  IconSparkle,
  IconBolt,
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
  clayClass: string;
  accent: string;
  featured?: boolean;
  takeaways: string[];
}

const resources: ResourceItem[] = [
  {
    id: 1,
    category: 'Whitepapers',
    title: 'High-Dosage Tutoring (HDT) at Scale: Operational Playbook for 2026',
    excerpt: 'A comprehensive pedagogical analysis of high-dosage tutoring models. Explores frequency mechanics, tutor diagnostic matching, and quantitative metrics proving how frequent 1-on-1 sessions reverse learning loss.',
    author: 'Dr. Ashish Garg',
    role: 'Founder & CEO, Vaidik',
    readingTime: '12 min read',
    date: 'August 2026',
    clayClass: 'clay-teal',
    accent: '#2AA6A6',
    featured: true,
    takeaways: [
      'Minimum 3 sessions weekly correlates with 0.35+ standard deviation gains',
      'Diagnostic pre-assessments reduce curriculum redundancy by 40%',
      'Integration of live collaborative whiteboard telemetry',
    ],
  },
  {
    id: 2,
    category: 'Guides',
    title: 'The WCAG 2.2 AAA Implementation Guide for Higher Education Platforms',
    excerpt: 'Actionable steps for universities and LMS architects to achieve ADA Section 508 and WCAG 2.2 compliance, covering MathML scientific notation and screen-reader optimizations.',
    author: 'Dr. Elena Rostova',
    role: 'Chief Academic Officer',
    readingTime: '9 min read',
    date: 'July 2026',
    clayClass: 'clay-ochre',
    accent: '#F4A261',
    takeaways: [
      'Focus areas: Accessible Authentication and Dragging Movements in WCAG 2.2',
      'Best practices for NVDA and JAWS screen reader semantic markup',
      'Standardized VPAT 2.4 documentation workflows',
    ],
  },
  {
    id: 3,
    category: 'Case Studies',
    title: 'Scaling 45,000 Concurrent Tutoring Hours for a US Public School District',
    excerpt: 'How Vaidik engineered an asynchronous doubt-clearing and scheduled live tutoring infrastructure to support 45,000 students across 38 middle and high schools.',
    author: 'Priya Sharma',
    role: 'Director of Tutoring Operations',
    readingTime: '14 min read',
    date: 'June 2026',
    clayClass: 'clay-terracotta',
    accent: '#E07A5F',
    takeaways: [
      '+48% faster concept mastery verified by standardized state assessments',
      '99.4% tutor attendance and zero cancelled sessions SLA',
      'Automated administrative escalation reporting',
    ],
  },
  {
    id: 4,
    category: 'Tools & Checklists',
    title: 'Bloom’s Taxonomy Assessment Alignment Matrix (XLSX & PDF)',
    excerpt: 'An interactive operational framework enabling curriculum directors to categorize question bank items across Remember, Understand, Apply, Analyze, Evaluate, and Create.',
    author: 'Curriculum Solutions Team',
    role: 'Vaidik Pedagogical Lab',
    readingTime: 'Download Toolkit',
    date: 'June 2026',
    clayClass: 'clay-navy',
    accent: '#0F172A',
    takeaways: [
      'Complete question stem bank for cognitive difficulty grading',
      'Formative vs. summative weighting formulas',
      'Item Response Theory (IRT) difficulty tracking sheet',
    ],
  },
  {
    id: 5,
    category: 'Whitepapers',
    title: 'Human-in-the-Loop AI: Eliminating Hallucinations in Educational LLMs',
    excerpt: 'Technical insights into educational dataset annotation, RLHF multi-turn ranking, and factual validation pipelines engineered to train enterprise learning models.',
    author: 'Marcus Vance',
    role: 'Head of AI Data Labs',
    readingTime: '11 min read',
    date: 'May 2026',
    clayClass: 'clay-mint',
    accent: '#7EDCCA',
    takeaways: [
      'Multi-tiered SME review minimizes mathematical errors in AI outputs',
      'Prompt-response pairing standards for higher education physics and calculus',
      'Clean-room data compliance protocols protecting IP',
    ],
  },
  {
    id: 6,
    category: 'Case Studies',
    title: 'Modernizing 120 E-Learning Modules to Storyline 360 & xAPI',
    excerpt: 'A leading corporate learning academy partnered with Vaidik to convert legacy Flash and static PDF training into branching interactive micro-learning modules.',
    author: 'Instructional Design Group',
    role: 'Vaidik Eduservices',
    readingTime: '10 min read',
    date: 'May 2026',
    clayClass: 'clay-teal',
    accent: '#2AA6A6',
    takeaways: [
      'Full SCORM 2004 4th Edition and xAPI statement tracking',
      '84% completion rate increase within 60 days of rollout',
      'Mobile-first responsive playback across iOS and Android LMS apps',
    ],
  },
  {
    id: 7,
    category: 'Guides',
    title: 'Texas TEKS & US Common Core Alignment: Cross-Mapping Best Practices',
    excerpt: 'A tactical handbook for academic publishers adapting educational catalogs to Texas state standards without rewriting entire textbooks from scratch.',
    author: 'Academic Publishing Desk',
    role: 'Vaidik Eduservices',
    readingTime: '8 min read',
    date: 'April 2026',
    clayClass: 'clay-ochre',
    accent: '#F4A261',
    takeaways: [
      'State-specific strand identification and correlation matrices',
      'Supplementation techniques for missing standard indicators',
      'Accelerating board approval cycles by 3.5 months',
    ],
  },
  {
    id: 8,
    category: 'Tools & Checklists',
    title: 'EPUB3 Pre-Flight Publishing & Layout Verification Checklist',
    excerpt: 'A rigorous 35-point technical inspection protocol verifying reflowable text, font licensing, MathJax rendering, and reader compatibility before retail distribution.',
    author: 'Digital Prepress Division',
    role: 'Vaidik Eduservices',
    readingTime: 'Download Checklist',
    date: 'March 2026',
    clayClass: 'clay-terracotta',
    accent: '#E07A5F',
    takeaways: [
      'IDPF EPUB3 validation commands and error code solutions',
      'Fixed-layout CSS specifications for illustrated children’s textbooks',
      'Amazon KDP and Apple Books metadata validation guides',
    ],
  },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoriesList: Category[] = ['All', 'Whitepapers', 'Case Studies', 'Guides', 'Tools & Checklists'];

  const filtered = resources.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredItem = resources.find((r) => r.featured) || resources[0];

  return (
    <main className="min-h-screen bg-[#F8FBFA] text-brand-charcoal pb-24 md:pb-32 overflow-x-hidden">
      
      {/* ───────────────────────────────────────────────────────
          1. RESOURCES HERO
      ──────────────────────────────────────────────────────── */}
      <section className="relative bg-brand-teal-900 pt-36 pb-20 md:pt-44 md:pb-24 text-white overflow-hidden">
        <div 
          className="absolute -top-20 right-0 w-[50vw] h-[50vw] rounded-full opacity-15 blur-[120px] pointer-events-none bg-brand-mint"
        />
        <div 
          className="absolute bottom-0 left-0 w-[40vw] h-[40vw] rounded-full opacity-10 blur-[100px] pointer-events-none bg-amber-400"
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="clay-badge clay-terracotta">
                Knowledge Repository & Research
              </span>
              <span className="yellow-sticker">
                <IconSparkle size={12} color="#0A3D3D" />
                <span>2026 RESEARCH EDITION</span>
              </span>
            </div>
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Pedagogical Insights & Industry Research
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed">
              Explore whitepapers, operational playbooks, case studies, and compliance toolkits crafted by our instructional architects and subject-matter leaders.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. FEATURED RESEARCH WHITEPAPER
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 -mt-8 relative z-20">
        <div className="clay-surface bg-white p-8 sm:p-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-4 flex-wrap">
                <span className="clay-badge clay-teal text-[10px]">
                  Featured Research
                </span>
                <span className="clay-yellow-badge !text-[9px] !py-0.5 !px-2.5">
                  <IconSparkle size={9} color="#0A3D3D" />
                  <span>EDITOR'S CHOICE</span>
                </span>
                <span className="text-xs font-bold text-brand-teal-700">
                  {featuredItem.date} • {featuredItem.readingTime}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-teal-900 mb-4" style={{ fontFamily: 'var(--font-syne)' }}>
                {featuredItem.title}
              </h2>

              <p className="text-sm text-brand-charcoal/80 leading-relaxed mb-6">
                {featuredItem.excerpt}
              </p>

              <div className="mb-6 p-4 rounded-xl bg-brand-cream/80 border border-brand-teal-500/15">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-900 block mb-2">
                  Key Research Findings:
                </span>
                <ul className="flex flex-col gap-2">
                  {featuredItem.takeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-brand-charcoal/80">
                      <IconCheck size={14} color="#2AA6A6" className="shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-teal-900 flex items-center justify-center text-white font-bold text-xs font-syne">
                  AG
                </div>
                <div>
                  <h4 className="font-bold text-xs text-brand-teal-900">{featuredItem.author}</h4>
                  <p className="text-[11px] text-brand-charcoal/60">{featuredItem.role}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 shrink-0">
              <Link
                href="/contact"
                className="clay-yellow-button yellow-halo text-xs !py-3.5 !px-8 text-center"
              >
                <IconBolt size={14} color="#0A3D3D" />
                <span>Download Full Whitepaper</span>
                <IconArrowRight size={14} />
              </Link>
              <span className="text-[11px] font-semibold text-center text-brand-charcoal/50">
                Peer-Reviewed by Academic Board
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          3. CATEGORIES & SEARCH BAR
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 pt-16 pb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categoriesList.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`clay-badge !py-2 !px-4 cursor-pointer transition-all duration-200 ${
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

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search research & tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full clay-surface !rounded-full py-2 px-4 text-xs font-medium text-brand-teal-900 placeholder:text-black/40 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          4. ARTICLES & CASE STUDIES GRID
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 60}>
              <div className="clay-surface p-7 flex flex-col justify-between h-full bg-white">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="clay-badge bg-white text-brand-teal-900 text-[10px]">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-bold text-brand-teal-700">
                      {item.readingTime}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-brand-teal-900 mb-2 leading-snug" style={{ fontFamily: 'var(--font-syne)' }}>
                    {item.title}
                  </h3>

                  <p className="text-xs text-brand-charcoal/70 leading-relaxed mb-6">
                    {item.excerpt}
                  </p>

                  <div className="mb-6 pt-3 border-t border-black/6">
                    <span className="text-[11px] font-bold text-brand-teal-900 block mb-2">
                      Key Highlights:
                    </span>
                    <ul className="flex flex-col gap-1.5">
                      {item.takeaways.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-[11px] text-brand-charcoal/80">
                          <IconCheck size={12} color="#2AA6A6" className="shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/8 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-brand-teal-900 block">{item.author}</span>
                    <span className="text-[10px] text-brand-charcoal/60">{item.role}</span>
                  </div>

                  <Link 
                    href="/contact"
                    className="clay-badge clay-teal !text-white text-[10px] !py-1 !px-3"
                  >
                    <span>Read More</span>
                    <IconArrowUpRight size={12} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          5. NEWSLETTER & LEAD CAPTURE
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 mt-16">
        <div className="clay-surface clay-navy p-10 md:p-14 text-white text-center lg:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-xl">
            <span className="clay-badge clay-ochre mb-3">
              Quarterly Academic Dispatch
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2 font-syne">
              Subscribe to the Vaidik Education Review
            </h3>
            <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
              Curated analyses on high-dosage tutoring benchmarks, WCAG 2.2 legal standards, and AI dataset engineering delivered straight to your inbox every quarter.
            </p>
          </div>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter institutional email..."
              className="px-5 py-3 rounded-full bg-white text-brand-teal-900 placeholder:text-black/40 text-xs font-semibold focus:outline-none min-w-[260px]"
            />
            <button className="clay-yellow-button text-xs !py-3 !px-6 cursor-pointer">
              <IconBolt size={14} color="#0A3D3D" />
              <span>Subscribe</span>
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
