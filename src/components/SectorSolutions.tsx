import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  School,
  GraduationCap,
  BookOpen,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface SectorSpec {
  id: string;
  label: string;
  icon: React.ElementType;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  standards: string[];
  outcomeMetric: string;
  outcomeLabel: string;
}

const sectors: SectorSpec[] = [
  {
    id: 'k12',
    label: 'K–12 Districts & Schools',
    icon: School,
    headline: 'Standards-Aligned Curriculum & High-Dosage Tutoring',
    summary:
      'Support district learning recovery and classroom instruction with turnkey 1-on-1 / small-group tutoring and state-aligned STEM & ELA banks.',
    image: '/images/vaidik-tutoring-interactive.jpg',
    imageAlt: 'K-12 tutoring and instructional support',
    deliverables: [
      'High-Dosage Tutoring (HDT) intervention pods',
      'TEKS, Common Core & NGSS aligned question banks',
      'Remedial STEM & literacy lesson modules',
      'Bi-weekly student mastery progress reporting',
    ],
    standards: ['Common Core', 'Texas TEKS', 'NGSS', 'FERPA / COPPA'],
    outcomeMetric: '24/7',
    outcomeLabel: 'Managed tutoring & homework help coverage',
  },
  {
    id: 'publishers',
    label: 'Publishers & EdTechs',
    icon: BookOpen,
    headline: 'Rapid Content Scaling, Test Banks & EPUB3 Conversion',
    summary:
      'Accelerate editorial production cycles with dedicated SME teams authoring textbook solutions, interactive courseware, and accessible digital editions.',
    image: '/images/vaidik-curriculum-studio.jpg',
    imageAlt: 'Editorial curriculum and digital publishing studio',
    deliverables: [
      'Textbook solution manuals & instructor guides',
      'IRT-calibrated formative & summative item banks',
      'Reflowable & fixed-layout EPUB3 conversion',
      'Interactive Storyline 360 & Captivate modules',
    ],
    standards: ['EPUB3 / ONIX 3.0', 'QTI 2.1 / 3.0', 'SCORM 2004', 'Ace by DAISY'],
    outcomeMetric: '100,000+',
    outcomeLabel: 'Questions, videos & lesson plans delivered',
  },
  {
    id: 'highered',
    label: 'Higher Education',
    icon: GraduationCap,
    headline: 'Accessible Courseware, MathML & LMS Migration',
    summary:
      'Help universities modernize online degree programs while meeting ADA Title II, Section 508, and WCAG 2.2 AA/AAA digital accessibility mandates.',
    image: '/images/vaidik-curriculum-blueprint.jpg',
    imageAlt: 'Higher education courseware and accessibility remediation',
    deliverables: [
      'PDF/UA & STEM textbook accessibility remediation',
      'Semantic MathML & complex diagram alt-text',
      'Canvas, Blackboard & Moodle course migration',
      '99%+ accurate video captioning & VPAT reports',
    ],
    standards: ['WCAG 2.2 AA/AAA', 'Section 508', 'ADA Title II', 'VPAT 2.4'],
    outcomeMetric: '99.8%',
    outcomeLabel: 'QA accuracy across remediated assets',
  },
  {
    id: 'enterprise',
    label: 'Corporate L&D & AI Teams',
    icon: Building2,
    headline: 'Workforce Training & Subject-Expert AI Data',
    summary:
      'Deliver role-based corporate e-learning alongside domain-verified datasets, RLHF ranking, and reasoning audits for educational AI models.',
    image: '/images/vaidik-ai-data-lab.jpg',
    imageAlt: 'AI data evaluation and enterprise L&D solutions',
    deliverables: [
      'Custom compliance & onboarding e-learning',
      'Branching scenario simulations & assessments',
      'STEM & humanities RLHF / DPO dataset annotation',
      'Hallucination auditing & rubric-based evaluation',
    ],
    standards: ['SCORM / xAPI / cmi5', 'ISO 9001:2015', 'Bilateral NDA'],
    outcomeMetric: '500+',
    outcomeLabel: 'Global B2B organizations served since 2018',
  },
];

export function SectorSolutions() {
  const [activeId, setActiveId] = useState<string>('k12');
  const current = sectors.find((s) => s.id === activeId) || sectors[0];

  return (
    <div className="w-full">
      {/* Sector Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {sectors.map((sec) => {
          const isActive = activeId === sec.id;
          const Icon = sec.icon;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveId(sec.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                isActive
                  ? 'bg-[#FFE600] text-[#072626] border-[#FFE600] shadow-md'
                  : 'bg-secondary text-primary border-subtle hover:border-[var(--accent)]/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Sector Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl border border-subtle bg-secondary overflow-hidden shadow-lg"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Details */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <span className="px-3 py-1 rounded-full bg-primary border border-subtle text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    {current.label}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary">
                    <span className="text-lg text-[#FFE600] font-black">{current.outcomeMetric}</span>
                    <span className="text-secondary text-[11px] font-sans font-medium">
                      {current.outcomeLabel}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-sans font-bold text-primary mb-3">
                  {current.headline}
                </h3>
                <p className="text-sm text-secondary leading-relaxed mb-8 max-w-2xl">
                  {current.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {current.deliverables.map((item) => (
                    <div
                      key={item}
                      className="p-3.5 rounded-xl bg-primary border border-subtle flex items-start gap-2.5 text-xs font-medium text-primary"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#FFE600] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-subtle flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                  {current.standards.map((std) => (
                    <span
                      key={std}
                      className="px-2.5 py-1 rounded-md bg-primary border border-subtle text-[10px] font-mono font-bold text-secondary"
                    >
                      {std}
                    </span>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-[var(--accent)] transition-colors group"
                >
                  <span>Scope a Pilot</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-primary overflow-hidden">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[var(--bg-secondary)]/50 lg:via-transparent lg:to-transparent" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
