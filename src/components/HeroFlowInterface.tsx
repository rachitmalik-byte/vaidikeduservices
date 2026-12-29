import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Video,
  Eye,
  Cpu,
  CheckCircle2,
  ShieldCheck,
  FileCheck2,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface CapabilityStream {
  id: string;
  label: string;
  icon: React.ElementType;
  slaTag: string;
  tabTarget: string;
  input: {
    title: string;
    detail: string;
    standards: string;
  };
  process: {
    title: string;
    detail: string;
    qa: string;
  };
  output: {
    title: string;
    detail: string;
    format: string;
  };
  metrics: { label: string; value: string }[];
}

const streams: CapabilityStream[] = [
  {
    id: 'curriculum',
    label: 'Content & Curriculum',
    icon: BookOpen,
    slaTag: 'K–12, Higher Ed & Test Prep',
    tabTarget: 'content',
    input: {
      title: 'Syllabus & Standards Mapping',
      detail: 'Alignment to Common Core, TEKS, NGSS, GCSE, IB, and CBSE/ICSE.',
      standards: 'Bloom’s & Webb’s DOK',
    },
    process: {
      title: 'SME Authoring & Multi-Tier QA',
      detail: 'Subject specialists draft lessons, worked solutions, and calibrated test banks.',
      qa: '2-Stage Peer Review',
    },
    output: {
      title: 'LMS-Ready Digital Assets',
      detail: 'Interactive modules, instructor guides, and assessment repositories.',
      format: 'SCORM / xAPI / QTI',
    },
    metrics: [
      { label: 'Delivered Assets', value: '100,000+' },
      { label: 'Accuracy Benchmark', value: '99.8%' },
      { label: 'Batch Turnaround', value: '10–14 Days' },
    ],
  },
  {
    id: 'tutoring',
    label: 'Managed Tutoring',
    icon: Video,
    slaTag: '24/7 Turnkey B2B Operations',
    tabTarget: 'tutoring',
    input: {
      title: 'Curriculum & Cohort Roster',
      detail: 'High-Dosage Tutoring (HDT), homework help, and SAT/ACT/GRE prep.',
      standards: 'FERPA & COPPA Aligned',
    },
    process: {
      title: 'Vetted Tutors & Live QA',
      detail: 'Hiring, client-specific training, scheduling, and live session auditing.',
      qa: '24/7 Ops Desk',
    },
    output: {
      title: 'White-Label Session Delivery',
      detail: '1-on-1 or small-group sessions integrated into your portal with progress logs.',
      format: 'WebRTC / LMS Sync',
    },
    metrics: [
      { label: 'Coverage', value: '24/7 Global' },
      { label: 'Onboarding SLA', value: '5–7 Days' },
      { label: 'On-Time Adherence', value: '99.4%' },
    ],
  },
  {
    id: 'accessibility',
    label: 'Accessibility & Publishing',
    icon: Eye,
    slaTag: 'WCAG 2.2 AA/AAA & EPUB3',
    tabTarget: 'accessibility',
    input: {
      title: 'Legacy PDFs, Books & Courses',
      detail: 'Textbooks, STEM diagrams, lecture videos, and LMS modules.',
      standards: 'Section 508 & ADA',
    },
    process: {
      title: 'Remediation & Assistive Testing',
      detail: 'Structural tagging, MathML, alt-text authoring, and JAWS/NVDA verification.',
      qa: 'PAC & Ace by DAISY',
    },
    output: {
      title: 'Born-Accessible Deliverables',
      detail: 'Compliant PDF/UA files, reflowable/fixed EPUB3, captions, and VPATs.',
      format: 'PDF/UA / EPUB3 / VPAT',
    },
    metrics: [
      { label: 'Compliance Target', value: 'WCAG 2.2 AAA' },
      { label: 'Caption Accuracy', value: '99%+' },
      { label: 'Retail Formats', value: 'EPUB3 / ONIX' },
    ],
  },
  {
    id: 'ai',
    label: 'AI Training Data',
    icon: Cpu,
    slaTag: 'Human-in-the-Loop SMEs',
    tabTarget: 'ai',
    input: {
      title: 'Model Prompts & Rubrics',
      detail: 'STEM reasoning chains, textbook OCR cleanup, and domain evaluations.',
      standards: 'Bilateral NDA',
    },
    process: {
      title: 'Expert Annotation & RLHF',
      detail: 'Domain graduates verify step-by-step logic, rank outputs, and audit hallucinations.',
      qa: 'Inter-Annotator QA',
    },
    output: {
      title: 'Structured Training Corpora',
      detail: 'Clean, domain-verified datasets ready for fine-tuning and evaluation.',
      format: 'JSONL / CSV / XML',
    },
    metrics: [
      { label: 'Domains', value: 'STEM & Humanities' },
      { label: 'Review Protocol', value: 'Multi-Tier QA' },
      { label: 'Security', value: 'ISO 9001 & NDA' },
    ],
  },
];

export function HeroFlowInterface() {
  const [activeId, setActiveId] = useState<string>('curriculum');
  const current = streams.find((s) => s.id === activeId) || streams[0];

  return (
    <div className="w-full max-w-5xl mx-auto text-left">
      <div className="rounded-3xl p-2 sm:p-3 bg-secondary/90 backdrop-blur-xl border border-subtle shadow-[0_24px_70px_-20px_rgba(7,38,38,0.14)] dark:shadow-[0_24px_70px_-20px_rgba(0,0,0,0.6)]">
        
        {/* Top Bar: Service Selector Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 border-b border-subtle">
          <div className="flex flex-wrap items-center gap-1.5">
            {streams.map((stream) => {
              const isActive = activeId === stream.id;
              const Icon = stream.icon;
              return (
                <button
                  key={stream.id}
                  onClick={() => setActiveId(stream.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FFE600] text-[#072626] shadow-sm'
                      : 'text-secondary hover:text-primary hover:bg-primary/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{stream.label}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary border border-subtle text-[11px] font-semibold text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span>{current.slaTag}</span>
          </span>
        </div>

        {/* 3-Step B2B Delivery Flow */}
        <div className="p-5 sm:p-7 rounded-2xl bg-primary/70">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
                {/* Step 1 */}
                <div className="p-5 rounded-2xl bg-secondary border border-subtle flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-secondary">
                        01 // Scope & Standards
                      </span>
                      <span className="text-[10px] font-bold text-[var(--accent)] font-mono">
                        {current.input.standards}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-primary mb-1.5">
                      {current.input.title}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed">
                      {current.input.detail}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-subtle flex items-center gap-1.5 text-[11px] font-semibold text-secondary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    <span>Aligned to institutional specs</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-5 rounded-2xl bg-secondary border border-[#FFE600]/60 flex flex-col justify-between relative shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-secondary">
                        02 // Execution & QA
                      </span>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#FFE600] text-[#072626] font-mono">
                        {current.process.qa}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-primary mb-1.5">
                      {current.process.title}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed">
                      {current.process.detail}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-subtle flex items-center gap-1.5 text-[11px] font-semibold text-primary">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FFE600] shrink-0" />
                    <span>Dedicated Noida delivery team</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-5 rounded-2xl bg-secondary border border-subtle flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-secondary">
                        03 // Ready Output
                      </span>
                      <span className="text-[10px] font-bold text-[var(--accent)] font-mono">
                        {current.output.format}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-primary mb-1.5">
                      {current.output.title}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed">
                      {current.output.detail}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-subtle flex items-center gap-1.5 text-[11px] font-semibold text-secondary">
                    <FileCheck2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                    <span>Ready for platform deployment</span>
                  </div>
                </div>
              </div>

              {/* Bottom Metrics & Deep-Link Bar */}
              <div className="mt-5 pt-4 border-t border-subtle flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-6 text-xs">
                  {current.metrics.map((m) => (
                    <div key={m.label} className="flex items-center gap-2">
                      <span className="text-secondary">{m.label}:</span>
                      <span className="font-bold font-mono text-primary">{m.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/services?tab=${current.tabTarget}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] hover:underline"
                >
                  <span>View {current.label} Specs</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
