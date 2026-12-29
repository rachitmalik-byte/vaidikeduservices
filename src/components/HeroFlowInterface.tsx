import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Video,
  BookOpen,
  Eye,
  Cpu,
  CheckCircle2,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface PreviewTab {
  id: string;
  label: string;
  icon: React.ElementType;
  image: string;
  imageAlt: string;
  badge: string;
  title: string;
  specLine: string;
  highlights: string[];
  linkTab: string;
}

const previewTabs: PreviewTab[] = [
  {
    id: 'tutoring',
    label: 'Managed Tutoring',
    icon: Video,
    image: '/images/vaidik-tutoring-interactive.jpg',
    imageAlt: 'High-dosage 1-on-1 academic tutoring session',
    badge: '24/7 Live Delivery',
    title: 'White-Label High-Dosage Tutoring',
    specLine: 'K–12, Higher Ed & SAT/ACT/GRE • FERPA Aligned',
    highlights: [
      'Tutor vetting & training on your curriculum',
      'Live session monitoring & QA auditing',
      '99.4% on-time session adherence',
    ],
    linkTab: 'tutoring',
  },
  {
    id: 'content',
    label: 'Content & Assessments',
    icon: BookOpen,
    image: '/images/vaidik-curriculum-studio.jpg',
    imageAlt: 'Standards-aligned curriculum and assessment authoring studio',
    badge: '100,000+ Assets',
    title: 'Standards-Aligned Content & Item Banks',
    specLine: 'Common Core, TEKS, NGSS, GCSE & IB • SCORM / QTI',
    highlights: [
      'Bloom’s & Webb’s DOK mapped question banks',
      'Step-by-step worked solutions & rubrics',
      'Multi-tier SME & editorial QA',
    ],
    linkTab: 'content',
  },
  {
    id: 'accessibility',
    label: 'Accessibility & EPUB3',
    icon: Eye,
    image: '/images/vaidik-curriculum-blueprint.jpg',
    imageAlt: 'Accessibility remediation and MathML tagging blueprint',
    badge: 'WCAG 2.2 AA/AAA',
    title: 'Born-Accessible Remediation & Publishing',
    specLine: 'Section 508, ADA Title II, PDF/UA & MathML',
    highlights: [
      'JAWS / NVDA screen-reader tested',
      'Reflowable & fixed-layout EPUB3 conversion',
      'Formal VPAT 2.4 compliance documentation',
    ],
    linkTab: 'accessibility',
  },
  {
    id: 'ai',
    label: 'AI Training Data',
    icon: Cpu,
    image: '/images/vaidik-ai-data-lab.jpg',
    imageAlt: 'Subject-matter expert AI data evaluation team',
    badge: 'Human-in-the-Loop',
    title: 'Domain SME Annotation & Model Evaluation',
    specLine: 'STEM Reasoning, RLHF Ranking & Hallucination Audits',
    highlights: [
      'Subject-qualified annotators across STEM & Humanities',
      'Step-by-step chain-of-thought verification',
      'Strict bilateral NDA & clean data delivery',
    ],
    linkTab: 'ai',
  },
];

export function HeroFlowInterface() {
  const [activeId, setActiveId] = useState<string>('tutoring');
  const current = previewTabs.find((t) => t.id === activeId) || previewTabs[0];

  return (
    <div className="w-full">
      <div className="rounded-[28px] border border-subtle bg-secondary shadow-2xl overflow-hidden">
        {/* Top Interactive Switcher */}
        <div className="p-2.5 border-b border-subtle bg-primary/60 flex flex-wrap items-center gap-1.5">
          {previewTabs.map((tab) => {
            const isActive = activeId === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFE600] text-[#072626] shadow-sm'
                    : 'text-secondary hover:text-primary hover:bg-secondary'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Frame + Overlay Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-primary">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              {/* Top-left yellow badge */}
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#072626] animate-pulse" />
                  <span>{current.badge}</span>
                </span>
              </div>

              {/* Bottom overlay info */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-[11px] font-mono text-[#FFE600] font-bold uppercase tracking-wider mb-1">
                  {current.specLine}
                </div>
                <h3 className="text-lg sm:text-xl font-bold leading-snug">
                  {current.title}
                </h3>
              </div>
            </div>

            {/* Crisp Spec Footer */}
            <div className="p-5 sm:p-6 bg-secondary">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                {current.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs text-primary font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FFE600] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3.5 border-t border-subtle flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-secondary font-medium">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                  <span>ISO 9001:2015 • Dedicated Noida Team</span>
                </span>
                <Link
                  to={`/services?tab=${current.linkTab}`}
                  className="inline-flex items-center gap-1 font-bold text-[var(--accent)] hover:underline"
                >
                  <span>Full Specifications</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
