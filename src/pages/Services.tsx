import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { TiltCard } from '../components/TiltCard';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Video, 
  BookMarked, 
  Layers, 
  GraduationCap, 
  FileCheck2, 
  BookCopy, 
  Eye, 
  Cpu, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
  Award
} from 'lucide-react';

interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  desc: string;
  frameworks: string[];
  deliverables: string[];
  specifications: string[];
  turnaround: string;
  subModules: { name: string; detail: string }[];
  complianceBadge: string;
}

const servicesData: ServiceDetail[] = [
  {
    id: 'tutoring',
    title: 'High-Dosage Tutoring (HDT) & Live Academic Delivery',
    subtitle: '1-on-1 and Small-Cohort Remediation • K-12 through Higher Education',
    category: 'Live Academic Delivery',
    desc: 'Bespoke diagnostic tutoring infrastructure deployed for school districts, university departments, and EdTech platforms. Vetted tutors matched via psychometric diagnostics to accelerate student learning velocity.',
    frameworks: ['Common Core', 'Texas TEKS', 'UK GCSE/A-Levels', 'CBSE/ICSE', 'IB Diploma'],
    deliverables: ['Live Whiteboard Session Telemetry', 'Bi-Weekly Growth Diagnostics', 'LMS Gradebook API Sync'],
    specifications: [
      'High-Dosage Tutoring (HDT) framework proven to accelerate learning gains by 1.5-2 grade levels annually',
      'Advanced STEM, Calculus, Organic Chemistry, Physics, and Humanities coverage',
      '24/7 Asynchronous homework help with guaranteed 15-minute response SLAs',
      'White-label WebRTC API integration into proprietary school or LMS portals',
      'Continuous pedagogical audio-video quality auditing and background vetting',
    ],
    turnaround: 'Immediate cohort onboarding within 5 business days',
    complianceBadge: 'FERPA & COPPA Compliant',
    subModules: [
      { name: '1-on-1 Intensive Remediation', detail: 'Targeted diagnostic tutoring addressing critical learning gaps in foundational mathematics and literacy.' },
      { name: 'Small-Cohort Interventions', detail: 'Micro-groups of 2-4 students synchronized with classroom pacing calendars and state assessments.' },
      { name: '24/7 Live Doubt Clearing', detail: 'On-demand real-time problem solving with interactive LaTeX equation rendering and whiteboard logs.' },
      { name: 'Test Prep Mastery', detail: 'Rigorous coaching for SAT, ACT, AP exams, GRE, GMAT, and international baccalaureate diplomas.' },
    ],
  },
  {
    id: 'content',
    title: 'Educational Content Solutions & Standards-Aligned Pedagogy',
    subtitle: 'Standards-Aligned Question Repositories & Solution Manuals',
    category: 'Curriculum & Pedagogy',
    desc: 'Custom educational content engineered directly from primary standards. We author comprehensive lesson modules, worked solutions, and Bloom\'s Taxonomy mapped question repositories with deep pedagogical rationales.',
    frameworks: ['NGSS', 'US Common Core', 'Bloom\'s Taxonomy', 'UK National Curriculum', 'AP/College Board'],
    deliverables: ['QTI 2.1 XML Repositories', 'Educator Facilitation Guides', 'LaTeX & JSON Solution Archives'],
    specifications: [
      'Bloom\'s Revised Taxonomy mapped question items with step-by-step verified explanations',
      'Curriculum cross-walking across US State Standards, UK GCSE, and A-Levels',
      'Passage-based reading comprehension and scenario problem authoring',
      'Multimedia scriptwriting for video lectures and interactive animations',
      'Double-blind peer review process ensuring 99.8% factual and pedagogical accuracy',
    ],
    turnaround: '1,000+ items per 10 business days on rolling batch schedules',
    complianceBadge: 'Universal Standards Alignment',
    subModules: [
      { name: 'Bloom\'s Taxonomy Item Banks', detail: 'Cognitive-level indexed question banks spanning Remember, Understand, Apply, Analyze, Evaluate, and Create.' },
      { name: 'Textbook Solutions Authoring', detail: 'Comprehensive solutions manuals with detailed conceptual breakdowns and pedagogical notes.' },
      { name: 'Real-World STEM Simulations', detail: 'Interactive case studies and applied laboratory scenarios bridging theoretical math and science.' },
      { name: 'Multilingual Curriculum Translation', detail: 'Accurate cross-language adaptation preserving mathematical rigor and cultural nuance.' },
    ],
  },
  {
    id: 'instructional',
    title: 'Instructional Design & E-Learning Engineering',
    subtitle: 'ADDIE, SAM & Modern Learner Experience (LX) Architecture',
    category: 'Interactive E-Learning',
    desc: 'Transforming complex academic syllabi and corporate training manuals into engaging, interactive digital modules compatible with any modern enterprise LMS infrastructure.',
    frameworks: ['ADDIE Model', 'SAM Methodology', 'Gagné’s Nine Events', 'Merrill’s First Principles'],
    deliverables: ['SCORM 1.2/2004 Packages', 'xAPI (Tin Can) Telemetry', 'Storyline 360 Source Files'],
    specifications: [
      'Interactive e-learning module development in Articulate Storyline 360 & Captivate',
      'Branching scenario logic and simulated decision-tree assessments',
      'Gamified learning progressions with milestone achievement tracks',
      'Microlearning modular architecture engineered for mobile-first workforces',
      'Plug-and-play LMS configuration for Canvas, Blackboard, Moodle, and Brightspace',
    ],
    turnaround: 'Standard 45-minute interactive module in 15-20 business days',
    complianceBadge: 'SCORM & xAPI Certified',
    subModules: [
      { name: 'Branching Decision Scenarios', detail: 'Complex decision-tree simulations allowing learners to navigate authentic professional scenarios.' },
      { name: 'Microlearning Architecture', detail: 'Bite-sized, modular 3-5 minute lessons optimized for high-retention mobile completion.' },
      { name: 'Gamified Skill Pathways', detail: 'Progressive competency unlocks, badge milestones, and interactive knowledge checkpoints.' },
      { name: 'LMS Platform Migration', detail: 'Bulk conversion and verification across Canvas, Blackboard, Moodle, and Cornerstone.' },
    ],
  },
  {
    id: 'curriculum',
    title: 'Curriculum Development & Scope-and-Sequence Planning',
    subtitle: 'Competency Mapping & Institutional Learning Progression',
    category: 'Curriculum Architecture',
    desc: 'End-to-end curriculum architecture from gap analysis to complete instructional scope-and-sequence planning for school districts, university departments, and corporate learning academies.',
    frameworks: ['Texas TEKS Adaptation', 'Competency-Based Education', 'Universal Design for Learning (UDL)'],
    deliverables: ['Scope & Sequence Matrices', 'Curriculum Crosswalk Blueprints', 'Master Pacing Calendars'],
    specifications: [
      'Vertical and horizontal alignment mapping across multi-year grade bands',
      'State-specific standard crosswalks and remediation gap analysis',
      'Rubric design, assessment matrices, educator facilitation guides, and pacing calendars',
      'Modular syllabus architectures easily adapted for semester or trimester formats',
      'Continuous audit cycles with annual standard updates',
    ],
    turnaround: 'Full semester framework scoped in 3-4 weeks',
    complianceBadge: 'Accredited Curriculum Design',
    subModules: [
      { name: 'Scope & Sequence Matrices', detail: 'Comprehensive vertical progression charts mapping skills from foundational through mastery levels.' },
      { name: 'State Standards Crosswalking', detail: 'Direct comparative cross-walking linking Common Core, TEKS, NGSS, and Cambridge standards.' },
      { name: 'Educator Master Facilitation Guides', detail: 'Exemplar lesson plans, classroom discussion prompts, and formative assessment pacing guides.' },
      { name: 'Remediation Pathway Design', detail: 'Targeted intervention frameworks built to recover lost instructional time for struggling cohorts.' },
    ],
  },
  {
    id: 'assessment',
    title: 'Assessment Development & Psychometric Item Banking',
    subtitle: 'Item Writing, Item Response Theory (IRT) & Distractor Analysis',
    category: 'Psychometrics & Testing',
    desc: 'Item authoring, banking, and psychometric validation for formative, summative, and diagnostic testing architectures with calibrated difficulty indexing and distractor rationale.',
    frameworks: ['Item Response Theory (IRT)', 'Classical Test Theory (CTT)', 'Bloom\'s Cognitive Taxonomy'],
    deliverables: ['Calibrated Item Banks', 'Distractor Rationale Documents', 'Psychometric Reliability Reports'],
    specifications: [
      'Multiple-choice, passage-based, multi-step performance tasks, and interactive drag-and-drop items',
      'Item Response Theory (IRT) calibration, distractor plausibility analysis, and bias reviews',
      'Automated grading rubric formulation, scoring criteria, and exemplar student responses',
      'Zero IP leakage clean-room banking protocols for high-stakes examinations',
    ],
    turnaround: 'Rolling batches of 500 validated items per 2-week sprint',
    complianceBadge: 'Psychometric Rigor',
    subModules: [
      { name: 'Psychometric Item Authoring', detail: 'Items written to precise difficulty parameters with multi-tiered plausible distractor rationales.' },
      { name: 'Item Response Theory Calibration', detail: 'Empirical discrimination (a), difficulty (b), and pseudo-guessing (c) parameter estimation.' },
      { name: 'Diagnostic Benchmark Suites', detail: 'Pre- and post-instruction diagnostic assessments that pinpoint exact prerequisite gaps.' },
      { name: 'Performance Rubrics & Scoring Guides', detail: 'Analytic and holistic rubrics with student exemplar anchors for reliable grader calibration.' },
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility Remediation & Section 508 Verification',
    subtitle: 'WCAG 2.1 & 2.2 AAA Auditing, Screen Reader Optimization & VPAT',
    category: 'Digital Accessibility',
    desc: 'Comprehensive auditing and remediation services ensuring all digital educational assets are fully inclusive, screen-reader compatible, and legally compliant with US, UK, and European standards.',
    frameworks: ['WCAG 2.1 / 2.2 AAA', 'ADA Section 508', 'EN 301 549 (EU)', 'PDF/UA Standards'],
    deliverables: ['Remediated Assets (HTML/PDF/EPUB)', 'Formal VPAT 2.4 Reports', 'Screen Reader Audit Logs'],
    specifications: [
      'JAWS, NVDA, and Apple VoiceOver screen-reader code validation and semantic landmarking',
      'Complex STEM, chemical notation, and tactile graphic MathML alt-text authoring',
      'Synchronized closed captioning, audio descriptions, and verbatim academic transcripts',
      'VPAT (Voluntary Product Accessibility Template) authoring and legal certification',
    ],
    turnaround: 'Up to 500 asset pages or 20 video hours remediated per week',
    complianceBadge: 'WCAG 2.2 AAA Verified',
    subModules: [
      { name: 'Screen Reader Optimization', detail: 'Semantic HTML markup, ARIA live regions, and hierarchical heading trees validated via JAWS and NVDA.' },
      { name: 'Tactile & MathML Authoring', detail: 'Complex mathematical equations, physics diagrams, and chemical structures converted into tactile audio MathML.' },
      { name: 'Video Captioning & Audio Description', detail: 'Time-synchronized 99.8% accurate closed captions and descriptive narration tracks.' },
      { name: 'Formal VPAT 2.4 Authoring', detail: 'Legally defensible Voluntary Product Accessibility Template reports for procurement compliance.' },
    ],
  },
  {
    id: 'ebook',
    title: 'E-Book Publishing & Multi-Format Prepress Engineering',
    subtitle: 'EPUB3 Reflowable & Fixed, Typesetting & Interactive Media',
    category: 'Publishing & Prepress',
    desc: 'Digital prepress, composition, and conversion for educational publishers and academic institutions seeking worldwide distribution across Kindle, Apple Books, VitalSource, and Google Play.',
    frameworks: ['IDPF EPUB 3.2', 'DAISY Accessible Audio', 'MathML 3.0', 'ONIX 3.0 Metadata'],
    deliverables: ['EPUB3 Master Files', 'Print-Ready PDF Masters', 'Multi-Platform Distribution Packages'],
    specifications: [
      'Reflowable and fixed-layout EPUB3 conversion with responsive typography and MathJax',
      'Interactive media embedding: audio read-aloud, video widgets, and interactive quizzes',
      'Typesetting, XML workflow transformation, and ONIX metadata structuring',
      'Pre-flight quality assurance across 20+ dedicated e-reader hardware profiles',
    ],
    turnaround: 'Standard 400-page academic monograph converted within 7-10 business days',
    complianceBadge: 'EPUB3 / ONIX Standard',
    subModules: [
      { name: 'Reflowable EPUB3 Conversion', detail: 'Fluid typographic layouts that adapt cleanly across mobile phones, tablets, and e-ink displays.' },
      { name: 'Fixed-Layout Interactive eBooks', detail: 'Pixel-perfect textbook layouts preserving multi-column charts, diagrams, and sidebars.' },
      { name: 'Academic Typesetting & Prepress', detail: 'LaTeX and InDesign composition producing flawless print-ready PDF signatures and digital proofs.' },
      { name: 'Distribution Metadata Structuring', detail: 'ONIX 3.0 feeds, ISBN registry alignment, and digital rights management (DRM) integration.' },
    ],
  },
  {
    id: 'ai',
    title: 'Pedagogical AI Data Solutions & Human-in-the-Loop RLHF',
    subtitle: 'Domain Expert Annotation, Hallucination Audits & Reasoning Corpora',
    category: 'Pedagogical AI',
    desc: 'High-precision educational data annotation, domain prompt engineering, and LLM reasoning evaluation powered by our qualified network of 400+ Master\'s and Ph.D. subject matter specialists.',
    frameworks: ['RLHF Alignment', 'DPO Ranking', 'Taxonomy Categorization', 'Hallucination Auditing'],
    deliverables: ['Cleaned JSONL Corpora', 'Token-Level Annotations', 'Inter-Annotator Agreement Logs'],
    specifications: [
      'STEM, Humanities, and Multilingual dataset annotation with multi-step reasoning validation',
      'RLHF (Reinforcement Learning from Human Feedback) ranking and safety alignment',
      'Factual consistency auditing, pedagogical hallucination grading, and source attribution',
      'Custom educational taxonomies, rubric-based model evaluation, and prompt benchmark design',
    ],
    turnaround: '50,000+ verified prompt-response pairs per sprint',
    complianceBadge: 'Clean-Room NDA & SOC 2 Aligned',
    subModules: [
      { name: 'Multi-Step Reasoning Verification', detail: 'Domain PhDs break down mathematical proofs and scientific chains of thought, identifying subtle reasoning fallacies.' },
      { name: 'Pairwise RLHF & DPO Ranking', detail: 'Comparative scoring of frontier model outputs based on clarity, pedagogical soundness, and factual precision.' },
      { name: 'Hallucination Auditing', detail: 'Adversarial probing testing models against novel benchmark datasets to uncover boundary degradation modes.' },
      { name: 'Multilingual Logic Localization', detail: 'Verifying that complex mathematical and scientific reasoning remains consistent across languages.' },
    ],
  },
];

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'tutoring';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && servicesData.some(s => s.id === tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const currentService = servicesData.find(s => s.id === activeTab) || servicesData[0];

  return (
    <PageTransition>
      {/* ─────────────────────────────────────────────────────────
          1. SERVICES HERO
      ────────────────────────────────────────────────────────── */}
      <section className="pt-36 pb-16 px-6 relative bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-subtle bg-secondary text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full-Spectrum Capabilities • 8 Specialized Disciplines</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-sans font-extrabold tracking-tight text-primary leading-tight mb-6">
              Institutional Learning Practices & Solutions.
            </h1>
            <p className="text-secondary text-base sm:text-lg leading-relaxed max-w-2xl">
              We design, author, and deploy accredited educational infrastructure for school districts, university provosts, publishers, and EdTech platforms globally.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. HORIZONTAL TAB SELECTOR (SUBPAGE SWITCHER)
      ────────────────────────────────────────────────────────── */}
      <section className="sticky top-20 z-30 px-6 py-4 bg-[var(--bg-glass)] backdrop-blur-lg border-y border-subtle">
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {servicesData.map((s) => {
            const isActive = activeTab === s.id;
            return (
              <button
                key={s.id}
                onClick={() => handleTabChange(s.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-sm'
                    : 'bg-secondary text-secondary hover:text-primary border border-subtle'
                }`}
              >
                {s.title.split('&')[0].trim()}
              </button>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          3. ACTIVE SUBPAGE DEEP-DIVE CONTENT
      ────────────────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-secondary relative">
        <div className="max-w-7xl mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentService.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-16"
            >
              
              {/* Main Subpage Card Header */}
              <div className="p-8 sm:p-12 rounded-[36px] bg-primary border border-subtle shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] uppercase tracking-wider">
                    {currentService.category}
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary border border-subtle text-primary">
                    {currentService.complianceBadge}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-3">
                  {currentService.title}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-[var(--accent)] mb-6">
                  {currentService.subtitle}
                </p>
                <p className="text-secondary text-base sm:text-lg leading-relaxed max-w-4xl mb-8">
                  {currentService.desc}
                </p>

                {/* Frameworks Bar */}
                <div className="pt-6 border-t border-subtle flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                    Governing Frameworks:
                  </span>
                  {currentService.frameworks.map((fw) => (
                    <span key={fw} className="text-xs font-semibold px-3 py-1 rounded-lg bg-secondary border border-subtle text-primary">
                      {fw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nested Modules ("Pages inside pages" breakdown) */}
              <div>
                <h3 className="text-2xl font-sans font-bold text-primary mb-8">
                  Core Operational Sub-Modules
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentService.subModules.map((mod, i) => (
                    <TiltCard key={i} className="p-8 rounded-3xl bg-primary border border-subtle shadow-sm">
                      <div className="flex items-start gap-3 mb-3">
                        <CheckCircle2 className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" />
                        <h4 className="text-lg font-bold text-primary">{mod.name}</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed pl-8">
                        {mod.detail}
                      </p>
                    </TiltCard>
                  ))}
                </div>
              </div>

              {/* Specifications & Deliverables Ledger */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                <div className="lg:col-span-7 p-8 rounded-3xl bg-primary border border-subtle">
                  <h4 className="text-lg font-bold text-primary mb-6">
                    Technical Specifications
                  </h4>
                  <div className="space-y-4">
                    {currentService.specifications.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-3 text-xs sm:text-sm text-secondary">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 p-8 rounded-3xl bg-primary border border-subtle flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-bold text-primary mb-4">
                      Deliverable & SLA Commitments
                    </h4>
                    <div className="space-y-4 text-xs sm:text-sm mb-6">
                      <div>
                        <div className="font-bold text-primary mb-1">Standard Deliverables:</div>
                        <div className="text-secondary">{currentService.deliverables.join(' • ')}</div>
                      </div>
                      <div className="pt-3 border-t border-subtle">
                        <div className="font-bold text-primary mb-1">Standard Turnaround:</div>
                        <div className="text-[var(--accent)] font-semibold">{currentService.turnaround}</div>
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="w-full py-3.5 px-6 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-center text-xs font-bold tracking-wide hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <span>Request Scoping for this Practice</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </section>

    </PageTransition>
  );
}
