import React, { useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { CheckCircle2, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Stage {
  step: string;
  tag: string;
  title: string;
  lead: string;
  description: string;
  metrics: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  deliverables: string[];
  cert: string;
}

const stages: Stage[] = [
  {
    step: '01',
    tag: 'Stage 01 // Scoping & Standards Mapping',
    title: 'Curriculum Audit & Alignment Blueprint',
    lead: 'We begin by mapping your syllabus, grade bands, target standards, and LMS requirements before production starts.',
    description:
      'Every engagement is anchored to explicit regional frameworks—US Common Core, Texas TEKS, NGSS, UK GCSE/A-Level, or IB—with clear Bloom’s Taxonomy and Webb’s DOK targets.',
    metrics: [
      { label: 'Standards Crosswalk', value: '100% Mapped' },
      { label: 'Proposal Turnaround', value: '48 Hours' },
    ],
    image: '/images/vaidik-curriculum-blueprint.jpg',
    imageAlt: 'Curriculum blueprint and standards mapping analysis',
    deliverables: [
      'Standards Alignment Matrix',
      'Sample Pilot Deliverables',
      'LMS & Format Specification',
    ],
    cert: 'ISO 9001:2015 Scoping Process',
  },
  {
    step: '02',
    tag: 'Stage 02 // Instructional Architecture',
    title: 'Modular Storyboarding & Prototyping',
    lead: 'Instructional designers build structured storyboards, assessment blueprints, and interactive module prototypes.',
    description:
      'Using ADDIE and SAM workflows, we validate pacing, multimedia scripts, MathML rendering, and accessibility structure with your editorial stakeholders prior to scale.',
    metrics: [
      { label: 'Authoring Frameworks', value: 'ADDIE / SAM' },
      { label: 'Pilot Sign-off', value: 'Prior to Scale' },
    ],
    image: '/images/vaidik-curriculum-studio.jpg',
    imageAlt: 'Instructional design studio and module prototyping',
    deliverables: [
      'Approved Module Storyboards',
      'Assessment Difficulty Rubrics',
      'Accessibility Tagging Specs',
    ],
    cert: 'SCORM 2004 & xAPI Ready',
  },
  {
    step: '03',
    tag: 'Stage 03 // SME Authoring & Peer QA',
    title: 'Subject-Expert Production & Multi-Tier Review',
    lead: 'Qualified domain educators author content in dedicated Noida delivery pods, followed by independent editorial and technical QA.',
    description:
      'Every solution, test item, and lesson passes through subject-matter verification, distractor rationale checks, and editorial style validation to maintain 99.8% accuracy.',
    metrics: [
      { label: 'Assets Delivered', value: '100,000+' },
      { label: 'QA Accuracy Target', value: '99.8%' },
    ],
    image: '/images/vaidik-tutoring-interactive.jpg',
    imageAlt: 'Subject matter expert authoring and academic review',
    deliverables: [
      'Peer-Reviewed Lesson & Item Batches',
      'Step-by-Step Worked Rationales',
      'Editorial & Style Compliance Logs',
    ],
    cert: 'Multi-Tier Editorial QA',
  },
  {
    step: '04',
    tag: 'Stage 04 // Delivery & Ongoing Support',
    title: 'LMS Integration, Accessibility Audit & SLA',
    lead: 'Final assets are packaged for your LMS or publishing workflow with VPAT documentation and ongoing operational support.',
    description:
      'We deliver directly in SCORM 1.2/2004, xAPI, QTI, EPUB3, or PDF/UA, backed by bilateral NDAs, 24/7 project coordination, and 99.4% on-time SLA adherence.',
    metrics: [
      { label: 'On-Time SLA', value: '99.4%' },
      { label: 'Support Coverage', value: '24/7 Global' },
    ],
    image: '/images/vaidik-ai-data-lab.jpg',
    imageAlt: 'Digital learning QA and LMS integration team',
    deliverables: [
      'SCORM / xAPI / EPUB3 Packages',
      'WCAG 2.2 AA/AAA & VPAT Reports',
      'Dedicated Account Management',
    ],
    cert: 'Bilateral NDA & Full IP Transfer',
  },
];

export function StickyScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const stageIndex = Math.min(Math.floor(latest * stages.length), stages.length - 1);
    setActiveStage(stageIndex);
  });

  const current = stages[activeStage];

  return (
    <section ref={containerRef} className="relative bg-secondary border-y border-subtle min-h-[280vh]">
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 sm:px-10 overflow-hidden">
        <div className="max-w-[1440px] w-full mx-auto relative z-10">
          {/* Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-subtle">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase shadow-sm">
                <span>Delivery Workflow</span>
              </span>
              <span className="text-xs text-secondary font-mono tracking-wide hidden sm:inline-block">
                // 4-STAGE B2B PRODUCTION & QA
              </span>
            </div>

            {/* Step Navigation Dots */}
            <div className="flex items-center gap-2">
              {stages.map((stg, i) => (
                <button
                  key={stg.step}
                  onClick={() => setActiveStage(i)}
                  className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                    activeStage === i
                      ? 'w-10 bg-[#FFE600] shadow-[0_0_12px_rgba(255,230,0,0.45)]'
                      : 'w-2.5 bg-subtle hover:bg-secondary'
                  }`}
                  aria-label={`Jump to stage ${stg.step}`}
                />
              ))}
            </div>
          </div>

          {/* Main 2-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl sm:text-5xl font-serif font-black text-[#FFE600] tracking-tight">
                  {current.step}
                </span>
                <div className="h-6 w-[1px] bg-subtle" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                  {current.tag}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-sans font-bold tracking-tight text-primary mb-4 leading-snug">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base font-medium text-primary mb-3 leading-relaxed">
                {current.lead}
              </p>

              <p className="text-xs sm:text-sm text-secondary mb-6 leading-relaxed">
                {current.description}
              </p>

              {/* Metrics Ribbon */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-primary border border-subtle shadow-sm mb-6">
                {current.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-xl sm:text-2xl font-black text-[#FFE600] font-mono">
                      {m.value}
                    </div>
                    <div className="text-[11px] font-semibold text-secondary uppercase tracking-wider mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Deliverable Checkpoints */}
              <div className="space-y-2 mb-6">
                {current.deliverables.map((deliv) => (
                  <div key={deliv} className="flex items-center gap-2 text-xs font-medium text-primary">
                    <CheckCircle2 className="w-4 h-4 text-[#FFE600] shrink-0" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs text-secondary font-mono">
                <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
                <span>{current.cert}</span>
              </div>
            </div>

            {/* Right Column: Visual Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-subtle bg-primary shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-primary)]">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.imageAlt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/70 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="absolute top-4 right-4 z-20">
                  <span className="px-3 py-1.5 rounded-xl bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase shadow-md">
                    Stage {current.step} of 04
                  </span>
                </div>

                <div className="p-5 bg-secondary/95 backdrop-blur-md border-t border-subtle flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-primary">
                      {current.title}
                    </div>
                    <div className="text-[10px] text-secondary font-mono mt-0.5">
                      ISO 9001:2015 • Documented QA Gates
                    </div>
                  </div>

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] hover:text-primary transition-colors"
                  >
                    <span>Explore Services</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
