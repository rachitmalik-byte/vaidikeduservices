import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileCheck2,
  Eye,
  Video,
  Cpu,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ArtifactTab {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  badge: string;
  leftTitle: string;
  leftItems: { label: string; value: string; highlight?: boolean }[];
  rightTitle: string;
  rightContent: React.ReactNode;
}

const artifacts: ArtifactTab[] = [
  {
    id: 'assessment',
    title: 'IRT Assessment Item',
    subtitle: 'Calibrated STEM question with distractor rationales',
    icon: FileCheck2,
    badge: 'DOK Level 3 • QTI 2.1',
    leftTitle: 'Pedagogical Metadata',
    leftItems: [
      { label: 'Standard', value: 'NGSS HS-PS2-1 / AP Physics' },
      { label: 'Taxonomy', value: 'Bloom’s: Analyze • Webb’s DOK 3' },
      { label: 'QA Protocol', value: '2-Stage SME + Editorial Review', highlight: true },
      { label: 'Export Format', value: 'QTI 2.1 XML / JSON / LaTeX' },
    ],
    rightTitle: 'Sample Deliverable Preview',
    rightContent: (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-primary border border-subtle">
          <div className="text-[11px] font-mono font-bold text-[var(--accent)] uppercase mb-1.5">
            Stem // Dynamics & Friction
          </div>
          <p className="text-sm font-medium text-primary leading-relaxed">
            A 4.0 kg block slides down a 30° incline with a kinetic friction coefficient of μ = 0.20. What is the magnitude of the block’s acceleration? (Use g = 9.8 m/s²)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#FFE600]/15 border border-[#FFE600] flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#FFE600] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-primary">A) 3.20 m/s² (Correct)</span>
              <p className="text-secondary mt-0.5">
                a = g(sin30° − μcos30°) = 9.8(0.5 − 0.173) = 3.20 m/s²
              </p>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-primary border border-subtle flex items-start gap-2">
            <XCircle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-primary">B) 4.90 m/s² (Distractor)</span>
              <p className="text-secondary mt-0.5">
                Diagnoses student omitting kinetic friction force entirely.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'accessibility',
    title: 'WCAG 2.2 Remediation',
    subtitle: 'PDF/UA structural tagging & MathML conversion',
    icon: Eye,
    badge: 'WCAG 2.2 AAA • VPAT 2.4',
    leftTitle: 'Compliance Audit Matrix',
    leftItems: [
      { label: 'Standards', value: 'WCAG 2.2 AA/AAA, Section 508' },
      { label: 'Screen Readers', value: 'JAWS, NVDA, VoiceOver Verified', highlight: true },
      { label: 'Validators', value: 'PAC 2024 & Ace by DAISY' },
      { label: 'Deliverables', value: 'PDF/UA, MathML, VPAT 2.4 Report' },
    ],
    rightTitle: 'Remediation Diff Preview',
    rightContent: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-primary border border-red-500/25">
          <div className="text-[11px] font-mono font-bold text-red-400 uppercase mb-2">
            Before // Raw Textbook PDF
          </div>
          <ul className="space-y-2 text-secondary">
            <li>• Un-tagged scanned image equations</li>
            <li>• Broken reading order across columns</li>
            <li>• Missing alt-text on 42 STEM diagrams</li>
            <li>• Contrast ratio 2.8:1 (Fails WCAG AA)</li>
          </ul>
        </div>
        <div className="p-4 rounded-xl bg-primary border border-[#FFE600]">
          <div className="text-[11px] font-mono font-bold text-[#FFE600] uppercase mb-2">
            After // Born-Accessible Output
          </div>
          <ul className="space-y-2 text-primary font-medium">
            <li>✓ Semantic MathML &lt;mfrac&gt; formula nodes</li>
            <li>✓ Strict H1–H6 & table header structure</li>
            <li>✓ Context-rich long descriptions authored</li>
            <li>✓ Verified 100% pass in PAC & NVDA</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 'tutoring',
    title: 'Managed Tutoring Pod',
    subtitle: 'Turnkey B2B tutoring ops & session QA',
    icon: Video,
    badge: '24/7 Operations • FERPA',
    leftTitle: 'Operational SLA Metrics',
    leftItems: [
      { label: 'Formats', value: '1-on-1 & Small-Group (HDT)' },
      { label: 'Subjects', value: 'K–12 STEM, ELA, AP, SAT/ACT/GRE' },
      { label: 'QA Auditing', value: 'Live Audio/Whiteboard Spot Checks', highlight: true },
      { label: 'Integration', value: 'White-Label WebRTC & LMS Sync' },
    ],
    rightTitle: 'Turnkey Delivery Lifecycle',
    rightContent: (
      <div className="space-y-3 text-xs">
        <div className="p-4 rounded-xl bg-primary border border-subtle flex items-center justify-between">
          <div>
            <div className="font-bold text-primary">1. Recruitment & Curriculum Training</div>
            <div className="text-secondary mt-0.5">Subject tutors vetted & certified on your exact pacing guide.</div>
          </div>
          <span className="px-2.5 py-1 rounded bg-[#FFE600] text-[#072626] font-mono font-bold">Day 1–5</span>
        </div>
        <div className="p-4 rounded-xl bg-primary border border-subtle flex items-center justify-between">
          <div>
            <div className="font-bold text-primary">2. 24/7 Traffic & Shift Orchestration</div>
            <div className="text-secondary mt-0.5">Dynamic roster coverage eliminating wait times during exam peaks.</div>
          </div>
          <span className="px-2.5 py-1 rounded bg-secondary border border-subtle text-[var(--accent)] font-mono font-bold">99.4% SLA</span>
        </div>
        <div className="p-4 rounded-xl bg-primary border border-subtle flex items-center justify-between">
          <div>
            <div className="font-bold text-primary">3. Session QA & Mastery Telemetry</div>
            <div className="text-secondary mt-0.5">Bi-weekly progress reports delivered to district or platform admins.</div>
          </div>
          <span className="px-2.5 py-1 rounded bg-secondary border border-subtle text-primary font-mono font-bold">Ongoing</span>
        </div>
      </div>
    ),
  },
  {
    id: 'ai',
    title: 'AI Reasoning QA',
    subtitle: 'Human-in-the-loop STEM evaluation & RLHF',
    icon: Cpu,
    badge: 'SME Annotated • NDA',
    leftTitle: 'Dataset Pipeline Specs',
    leftItems: [
      { label: 'Modalities', value: 'Text, Math/LaTeX, Image & Video' },
      { label: 'Workflows', value: 'RLHF Ranking, SFT, Rubric Grading', highlight: true },
      { label: 'Security', value: 'Bilateral NDA & Role-Based Access' },
      { label: 'Output', value: 'Validated JSONL / CSV Corpora' },
    ],
    rightTitle: 'Sample Evaluation Trace',
    rightContent: (
      <div className="space-y-3 text-xs">
        <div className="p-4 rounded-xl bg-primary border border-subtle">
          <div className="text-[11px] font-mono text-secondary mb-1">Model Candidate Output // Step 3</div>
          <div className="text-primary font-medium">
            “Integrating ∫ x·e^(x²) dx yields (1/2)e^(x²) ...” → <span className="text-[#FFE600] font-bold">Flagged: Missing constant of integration + C and boundary substitution check.</span>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-primary border border-[#FFE600]/60">
          <div className="text-[11px] font-mono text-[#FFE600] font-bold mb-1">SME Gold Rewrite & Preference Score</div>
          <div className="text-primary">
            Verified substitution u = x², du = 2x dx, with full pedagogical explanation and final answer (1/2)e^(x²) + C. Ranked 5/5 on mathematical rigor.
          </div>
        </div>
      </div>
    ),
  },
];

export function DeliverableShowcase() {
  const [activeId, setActiveId] = useState<string>('assessment');
  const current = artifacts.find((a) => a.id === activeId) || artifacts[0];

  return (
    <div className="rounded-3xl border border-subtle bg-secondary overflow-hidden shadow-xl">
      {/* Top Bar */}
      <div className="p-4 sm:p-6 border-b border-subtle bg-primary/50 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[10px] font-black uppercase tracking-wider mb-2">
            Work Sample Inspector
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-primary">
            Inspect Real B2B Deliverable Quality
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {artifacts.map((art) => {
            const isActive = activeId === art.id;
            const Icon = art.icon;
            return (
              <button
                key={art.id}
                onClick={() => setActiveId(art.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#FFE600] text-[#072626] border-[#FFE600] shadow-sm'
                    : 'bg-secondary text-primary border-subtle hover:border-[var(--accent)]/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{art.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Metadata */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  {current.leftTitle}
                </span>
                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded bg-primary border border-subtle text-primary">
                  {current.badge}
                </span>
              </div>

              <div className="space-y-2.5">
                {current.leftItems.map((item) => (
                  <div
                    key={item.label}
                    className={`p-3.5 rounded-xl bg-primary border ${
                      item.highlight ? 'border-[#FFE600]/60' : 'border-subtle'
                    } flex items-center justify-between gap-4 text-xs`}
                  >
                    <span className="text-secondary font-medium">{item.label}</span>
                    <span className="font-bold text-primary text-right">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs text-secondary">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                  <span>Custom pilot sample available in 48h</span>
                </span>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-[var(--accent)]"
                >
                  <span>Request Sample</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Preview */}
            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-secondary mb-3">
                {current.rightTitle}
              </div>
              {current.rightContent}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
