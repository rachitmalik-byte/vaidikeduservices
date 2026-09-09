import React, { useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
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
    tag: 'Phase 01 // Diagnostic Scoping',
    title: 'Diagnostic Needs Analysis & Standards Alignment',
    lead: 'Before writing a single line of curriculum or assigning an SME, we dissect syllabus objectives, cohort demographics, and LMS specifications.',
    description: 'We audit regional standards (US Common Core, Texas TEKS, NGSS, UK GCSE, IB) and establish Bloom’s Taxonomy cognitive mastery rubrics. Every learning objective receives a verifiable psychometric index.',
    metrics: [
      { label: 'Standards Crosswalk', value: '100% Coverage' },
      { label: 'Scoping Turnaround', value: '48 Hours' }
    ],
    image: '/images/vaidik-curriculum-blueprint.jpg',
    imageAlt: 'Pedagogical blueprint and psychometric formula analysis',
    deliverables: ['Standards Alignment Matrix', 'Cognitive Taxonomy Blueprint', 'LMS Architecture Specs'],
    cert: 'ISO 9001:2015 Scoping Protocol'
  },
  {
    step: '02',
    tag: 'Phase 02 // Architectural Design',
    title: 'Modular Storyboarding & Instructional Architecture',
    lead: 'Our senior learning architects construct modular storyboards, branching scenarios, and formative diagnostic checkpoints.',
    description: 'Using ADDIE and rapid-prototyping SAM frameworks, instructional designers model interactive simulations, accessible MathML notation, and microlearning units before full production scaling.',
    metrics: [
      { label: 'Interactive Retention', value: '+48% Gain' },
      { label: 'Prototypes Validated', value: '100% Pilot Pass' }
    ],
    image: '/images/vaidik-curriculum-studio.jpg',
    imageAlt: 'Curriculum development studio and digital e-learning module authoring',
    deliverables: ['Wireframe Storyboards', 'Item Difficulty Calibration', 'Multimedia Asset Specs'],
    cert: 'SCORM 2004 & xAPI Compliant'
  },
  {
    step: '03',
    tag: 'Phase 03 // Precision Authoring',
    title: 'Double-Blind SME Authoring & Peer Review',
    lead: 'Content authored exclusively by dedicated Master’s and Ph.D. subject specialists, subjected to independent double-blind peer verification.',
    description: 'Author identity is blinded from the reviewer. A secondary senior academic inspects every step-by-step mathematical proof, distractor plausibility rationale, and factual citations to guarantee absolute academic rigor.',
    metrics: [
      { label: 'Domain SMEs', value: '400+ Vetted' },
      { label: 'Accuracy SLA', value: '99.8% Precision' }
    ],
    image: '/images/vaidik-tutoring-interactive.jpg',
    imageAlt: 'High-dosage academic tutoring and peer review session',
    deliverables: ['Double-Blind Review Logs', 'Calibrated Distractor Rationales', 'Zero-Defect Signoff'],
    cert: 'Clean-Room Double-Blind Review'
  },
  {
    step: '04',
    tag: 'Phase 04 // Enterprise Deployment',
    title: 'LMS Packaging, Cognitive AI Audit & 24/7 SLA',
    lead: 'Pre-packaged into your institutional environment under bilateral clean-room NDAs, continuous uptime monitoring, and SLA warranties.',
    description: 'We bundle into SCORM 1.2, SCORM 2004 4th Edition, xAPI, or cmi5 formats, alongside full WCAG 2.2 AAA accessibility audit reports and dedicated account director coverage across global timezones.',
    metrics: [
      { label: 'Deployment Latency', value: '< 24 Hours' },
      { label: 'SLA Adherence', value: '99.4% Verified' }
    ],
    image: '/images/vaidik-ai-data-lab.jpg',
    imageAlt: 'Cognitive AI evaluation laboratory and enterprise LMS packaging center',
    deliverables: ['SCORM/xAPI Deployment Bundles', 'WCAG 2.2 AAA Audit Certificate', 'Dedicated SLA Warranty'],
    cert: 'Bilateral Clean-Room NDA Guarantee'
  }
];

export function StickyScrollShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const stageIndex = Math.min(
      Math.floor(latest * stages.length),
      stages.length - 1
    );
    setActiveStage(stageIndex);
  });

  const current = stages[activeStage];

  return (
    <section 
      ref={containerRef} 
      className="relative bg-secondary border-y border-subtle min-h-[300vh]"
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 sm:px-10 overflow-hidden">
        
        {/* Background Ambient Glows */}
        <div className="absolute top-1/4 -right-40 w-96 h-96 rounded-full bg-[var(--accent)]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -left-40 w-96 h-96 rounded-full bg-[#FFE600]/10 blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] w-full mx-auto relative z-10">
          
          {/* Header Strip with Canary Yellow Artifact */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-subtle">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Delivery Protocol</span>
              </span>
              <span className="text-xs text-secondary font-mono tracking-wide hidden sm:inline-block">
                // PROVEN ZERO-DEFECT ARCHITECTURE
              </span>
            </div>

            {/* Step Navigation Dots */}
            <div className="flex items-center gap-2">
              {stages.map((stg, i) => (
                <button
                  key={stg.step}
                  onClick={() => setActiveStage(i)}
                  className={`h-2 transition-all duration-300 rounded-full ${
                    activeStage === i 
                      ? 'w-10 bg-[#FFE600] shadow-[0_0_12px_rgba(255,230,0,0.5)]' 
                      : 'w-2.5 bg-subtle hover:bg-secondary'
                  }`}
                  aria-label={`Jump to stage ${stg.step}`}
                />
              ))}
            </div>
          </div>

          {/* Main 2-Column Split: Interactive Story Left, Rich Visual Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Narrative Storytelling with Yellow Highlights */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl sm:text-5xl font-serif font-black text-[#FFE600] tracking-tight">
                  {current.step}
                </span>
                <div className="h-6 w-[1px] bg-subtle" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                  {current.tag}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-sans font-bold tracking-tight text-primary mb-4 leading-snug">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base font-medium text-primary mb-4 leading-relaxed">
                {current.lead}
              </p>

              <p className="text-xs sm:text-sm text-secondary mb-6 leading-relaxed">
                {current.description}
              </p>

              {/* Metrics Ribbon with Canary Yellow Highlights */}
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
                <span>Verified by {current.cert}</span>
              </div>

            </div>

            {/* Right Column: High-Fidelity Morphing Visual Artifact Card */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-subtle bg-primary shadow-2xl group">
                
                {/* Image Container with Smooth Transition */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-primary)]">
                  <motion.img 
                    key={current.image}
                    src={current.image} 
                    alt={current.imageAlt}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Floating Glass HUD Overlay with Canary Yellow Badge */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-3 py-1.5 rounded-xl bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase shadow-md flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#072626] animate-ping" />
                    <span>Live Milestone {current.step}</span>
                  </span>
                </div>

                {/* Bottom Spec Footer */}
                <div className="p-5 bg-secondary/95 backdrop-blur-md border-t border-subtle flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-primary">
                      {current.title.split('&')[0]}
                    </div>
                    <div className="text-[10px] text-secondary font-mono mt-0.5">
                      SLA Guaranteed // ISO 9001:2015 Audit
                    </div>
                  </div>

                  <Link 
                    to="/services"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent)] hover:text-primary transition-colors"
                  >
                    <span>View Specifications</span>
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
