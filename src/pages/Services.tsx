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
  Award,
  FileText,
  ChevronRight
} from 'lucide-react';

interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  desc: string;
  image: string;
  imageAlt: string;
  frameworks: string[];
  deliverables: string[];
  specifications: string[];
  turnaround: string;
  metric: string;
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
    image: '/images/vaidik-tutoring-interactive.jpg',
    imageAlt: 'High-dosage academic tutoring session with tablet analytics',
    metric: '+48% Learning Gain',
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
    image: '/images/vaidik-curriculum-blueprint.jpg',
    imageAlt: 'Curriculum blueprint analysis and pedagogical mapping',
    metric: '99.8% Precision',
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
    image: '/images/vaidik-curriculum-studio.jpg',
    imageAlt: 'Instructional design and digital e-learning development',
    metric: 'SCORM/xAPI Certified',
    frameworks: ['ADDIE Model', 'SAM Methodology', 'Gagné’s Nine Events', 'Merrill’s First Principles'],
    deliverables: ['SCORM 1.2/2004 Packages', 'xAPI (Tin Can) Telemetry', 'Storyline 360 Source Files'],
    specifications: [
      'Interactive e-learning module development in Articulate Storyline 360 & Captivate',
      'Branching scenario logic and simulated decision-tree assessments',
      'Gamified learning progressions with milestone achievement tracks',
      'Microlearning modular architecture engineered for mobile-first workforces',
      'Plug-and-play LMS configuration for Canvas, Blackboard, Moodle, and Brightspace',
    ],
    turnaround: 'Turnkey interactive courses delivered in 3 to 5 weeks',
    complianceBadge: 'SCORM & xAPI Certified',
    subModules: [
      { name: 'Branching Simulation Design', detail: 'Real-world decision scenarios where learner choices alter the outcome with formative guidance.' },
      { name: 'Rapid E-Learning Prototyping', detail: 'Iterative design sprints delivering alpha prototypes for early stakeholder and learner feedback.' },
      { name: 'Microlearning Video Snippets', detail: 'High-retention 2-to-5 minute instructional videos with kinetic typography and vector motion.' },
      { name: 'LMS Conversion & Migration', detail: 'Porting legacy flash or static textbook content into responsive, cloud-hosted courseware.' },
    ],
  },
  {
    id: 'curriculum',
    title: 'Curriculum Architecture & Scope-and-Sequence Development',
    subtitle: 'K-12 State Frameworks, Higher Ed Degree Programs & Corporate Pathways',
    category: 'Curriculum Architecture',
    desc: 'Full-cycle curriculum mapping from baseline needs assessments to complete scope-and-sequence roadmaps for school districts, vocational colleges, and global academies.',
    image: '/images/vaidik-curriculum-studio.jpg',
    imageAlt: 'Curriculum architecture blueprints and planning',
    metric: 'Full Standards Alignment',
    frameworks: ['Understanding by Design (UbD)', 'Competency-Based Education (CBE)', 'Common Core'],
    deliverables: ['Scope & Sequence Master Matrices', 'Unit Pacing Guides', 'Formative Assessment Maps'],
    specifications: [
      'Backward design (Wiggins & McTighe) anchoring assessments to primary learning outcomes',
      'Vertical and horizontal curriculum articulation ensuring grade-to-grade conceptual progression',
      'Differentiation strategies for English Language Learners (ELL) and gifted cohorts',
      'Interdisciplinary STEM curriculum integrating science, math, and coding projects',
    ],
    turnaround: 'Full academic-year curriculum architecture in 6 to 8 weeks',
    complianceBadge: 'Accreditation Board Aligned',
    subModules: [
      { name: 'Scope & Sequence Engineering', detail: 'Detailed week-by-week instructional schedules mapping objectives, activities, and milestones.' },
      { name: 'Competency Rubric Authoring', detail: 'Granular assessment rubrics defining proficiency thresholds across cognitive domains.' },
      { name: 'Career & Technical (CTE) Pathways', detail: 'Workplace-aligned curricula developed in consultation with industry regulatory bodies.' },
      { name: 'Curriculum Gap Analysis', detail: 'Auditing existing district materials against updated state testing standards.' },
    ],
  },
  {
    id: 'assessment',
    title: 'Assessment Engineering, Psychometrics & Item Banking',
    subtitle: 'Formative, Summative & High-Stakes Diagnostic Item Authoring',
    category: 'Assessment & Psychometrics',
    desc: 'Item writing, item banking, and psychometric calibration for testing agencies, state assessments, and certification providers. Authored to Item Response Theory (IRT) rigor.',
    image: '/images/vaidik-curriculum-blueprint.jpg',
    imageAlt: 'Psychometric test development and item analysis',
    metric: 'IRT Validated',
    frameworks: ['Item Response Theory (IRT)', 'Classical Test Theory (CTT)', 'Webb’s DOK Levels 1-4'],
    deliverables: ['Calibrated Item Banks', 'Distractor Plausibility Analysis', 'QTI 2.2 / 3.0 Export'],
    specifications: [
      'Four-tier cognitive depth coverage (Webb’s Depth of Knowledge DOK 1 through DOK 4)',
      'Algorithmic question parameterization generating thousands of unique student variants',
      'Exhaustive distractor rationales explaining why incorrect answers represent specific student misconceptions',
      'Strict adherence to sensitivity, equity, and bias-free guidelines for standardized testing',
    ],
    turnaround: '2,500+ calibrated assessment items per calendar month',
    complianceBadge: 'Psychometrically Calibrated',
    subModules: [
      { name: 'Technology-Enhanced Items (TEIs)', detail: 'Drag-and-drop, graph plotting, equation authoring, and hot-spot interactive question types.' },
      { name: 'High-Stakes Certification Items', detail: 'Scenario-driven multiple-choice questions for medical, IT, legal, and financial certifications.' },
      { name: 'Diagnostic Benchmark Testing', detail: 'Adaptive testing item pools with pre-calibrated difficulty parameters (b-parameter).' },
      { name: 'Rubric-Scored Performance Tasks', detail: 'Complex multi-part tasks evaluating synthesis, essay arguments, and experimental design.' },
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility Remediation & Section 508 / WCAG Compliance',
    subtitle: 'WCAG 2.1 & 2.2 Level AA/AAA • VPAT Creation • Screen Reader Optimization',
    category: 'Universal Accessibility',
    desc: 'Transforming inaccessible educational PDFs, LMS modules, and digital textbooks into universally accessible assets readable by JAWS, NVDA, VoiceOver, and assistive tech.',
    image: '/images/vaidik-hero-abstract.jpg',
    imageAlt: 'Accessibility remediation and universal design',
    metric: 'WCAG 2.2 AAA',
    frameworks: ['WCAG 2.1 / 2.2 AA & AAA', 'ADA Title II & III', 'Section 508', 'EN 301 549'],
    deliverables: ['Remediated Accessible PDFs (PDF/UA)', 'Accessible MathML Code', 'VPAT 2.4 Reports'],
    specifications: [
      'Comprehensive structural tagging (Headings H1-H6, Reading Order, Table Header associations)',
      'Complex STEM image descriptions (tactile graphics, molecular structures, and charts)',
      'Native MathML encoding for assistive screen-reader formula pronunciation',
      'Human audit verification using NVDA and JAWS screen-reading software',
      'Formal Voluntary Product Accessibility Template (VPAT) certification for procurement',
    ],
    turnaround: 'Up to 5,000 pages remediated per week with 100% compliance warranty',
    complianceBadge: 'VPAT 2.4 & PDF/UA Certified',
    subModules: [
      { name: 'PDF/UA Document Remediation', detail: 'Transforming legacy textbook scans and syllabi into fully tagged, accessible PDFs.' },
      { name: 'MathML & Chemical Notation', detail: 'Converting scientific formulas into semantic MathML readable by screen readers.' },
      { name: 'Alt-Text & Long Descriptions', detail: 'Authoring context-rich descriptions for complex anatomical, geographic, and mathematical diagrams.' },
      { name: 'Audio Video Captions & Transcripts', detail: 'Synchronized closed captions (99%+ accuracy) and descriptive audio for multimedia lectures.' },
    ],
  },
  {
    id: 'ebook',
    title: 'E-Book Publishing, Typesetting & Digital Prepress',
    subtitle: 'EPUB3 Reflowable & Fixed Layout • Interactive Media • Academic Composition',
    category: 'Digital Publishing',
    desc: 'End-to-end digital publishing services for academic presses, trade publishers, and independent educational content providers across all major retail and institutional platforms.',
    image: '/images/vaidik-curriculum-studio.jpg',
    imageAlt: 'E-book publishing and digital typesetting',
    metric: 'EPUB3 / ONIX',
    frameworks: ['IDPF EPUB3 Specification', 'ONIX 3.0', 'MathML in EPUB', 'DAISY Standard'],
    deliverables: ['Validated EPUB3 Packages', 'Print-Ready PDF Signatures', 'MOBI/KF8 Distribution Files'],
    specifications: [
      'Reflowable and fixed-layout EPUB3 conversion with semantic HTML5 and CSS3 styling',
      'Embedded audio-video media, interactive self-tests, and pop-up footnotes',
      'Flawless mathematical typesetting utilizing LaTeX and MathML engines',
      'Strict compliance validation via EPUBCheck and Ace by DAISY accessibility checkers',
    ],
    turnaround: '25 to 50 titles formatted and validated per calendar month',
    complianceBadge: 'Ace by DAISY Validated',
    subModules: [
      { name: 'Interactive EPUB3 Conversion', detail: 'Rich digital books featuring embedded audio read-alouds, interactive quizzes, and animation.' },
      { name: 'Fixed-Layout Children & STEM Books', detail: 'Pixel-perfect layout preservation for heavily illustrated textbooks and graphic readers.' },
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
    image: '/images/vaidik-ai-data-lab.jpg',
    imageAlt: 'AI cognitive evaluation laboratory and benchmark auditing',
    metric: '10M+ Tokens Labeled',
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
      <section className="pt-36 pb-16 px-6 sm:px-10 relative bg-primary overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Full-Spectrum Capabilities • 8 Specialized Disciplines</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-sans font-extrabold tracking-tight text-primary leading-tight mb-6">
              Institutional Learning Practices & Solutions.
            </h1>
            <p className="text-secondary text-base sm:text-lg leading-relaxed max-w-2xl">
              We author, engineer, and deploy accredited educational infrastructure for school districts, university provosts, publishers, and EdTech platforms globally.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. HORIZONTAL TAB SELECTOR (SUBPAGE SWITCHER)
      ────────────────────────────────────────────────────────── */}
      <section className="sticky top-20 z-30 px-6 sm:px-10 py-4 bg-secondary/90 backdrop-blur-xl border-y border-subtle">
        <div className="max-w-[1440px] mx-auto flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {servicesData.map((s) => {
            const isActive = activeTab === s.id;
            return (
              <button
                key={s.id}
                onClick={() => handleTabChange(s.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-black transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#FFE600] text-[#072626] shadow-md scale-105'
                    : 'bg-primary text-primary hover:text-[#FFE600] border border-subtle'
                }`}
              >
                <span>{s.title.split('&')[0].trim()}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#072626]" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          3. ACTIVE SUBPAGE DEEP-DIVE CONTENT
      ────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 sm:px-10 bg-secondary relative">
        <div className="max-w-[1440px] mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentService.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="space-y-16"
            >
              
              {/* Main Subpage Card with Split Image & Narrative Header */}
              <div className="rounded-[36px] bg-primary border border-subtle shadow-xl overflow-hidden">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Specs */}
                  <div className="lg:col-span-7 p-8 sm:p-12">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] uppercase tracking-wider font-mono">
                        {currentService.category}
                      </span>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary border border-subtle text-primary">
                        {currentService.complianceBadge}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-4xl font-sans font-bold text-primary mb-3">
                      {currentService.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--accent)] mb-6">
                      {currentService.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-secondary leading-relaxed mb-8">
                      {currentService.desc}
                    </p>

                    {/* Turnaround Badge with Canary Yellow Accent */}
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-secondary border border-subtle text-xs font-semibold text-primary">
                      <Clock className="w-5 h-5 text-[#FFE600] shrink-0" />
                      <div>
                        <span className="font-bold text-primary">Production Turnaround: </span>
                        <span className="text-secondary">{currentService.turnaround}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Photographic Showcase */}
                  <div className="lg:col-span-5 relative h-full min-h-[340px] overflow-hidden bg-secondary">
                    <img 
                      src={currentService.image} 
                      alt={currentService.imageAlt}
                      className="w-full h-full object-cover min-h-[340px]" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[var(--bg-primary)]/80 lg:via-transparent lg:to-transparent" />
                    
                    <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-xl bg-[#FFE600] text-[#072626] font-black text-xs font-mono shadow-md">
                      {currentService.metric}
                    </div>
                  </div>

                </div>

              </div>

              {/* Sub-Modules Breakdown (Pages inside Pages) */}
              <div>
                <div className="mb-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFE600] mb-2 font-mono">
                    Modular Specializations // Sub-Capabilities
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-sans font-bold text-primary">
                    Core Architectural Sub-Modules
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentService.subModules.map((mod, i) => (
                    <div 
                      key={mod.name} 
                      className="p-8 rounded-3xl bg-primary border border-subtle hover:border-[#FFE600]/50 transition-all shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-mono font-bold text-[#FFE600]">
                            0{i + 1}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                        </div>
                        <h4 className="text-lg font-bold text-primary mb-3">
                          {mod.name}
                        </h4>
                        <p className="text-xs text-secondary leading-relaxed">
                          {mod.detail}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-subtle flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
                        <CheckCircle2 className="w-4 h-4 text-[#FFE600]" />
                        <span>SLA Covered Discipline</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications & Frameworks Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Specifications List */}
                <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-primary border border-subtle shadow-sm">
                  <h4 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#FFE600]" />
                    <span>Technical Quality Benchmarks</span>
                  </h4>
                  <div className="space-y-4">
                    {currentService.specifications.map((spec, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#FFE600] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-secondary leading-relaxed">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Frameworks & Deliverables */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Frameworks Pill Box */}
                  <div className="p-8 rounded-3xl bg-primary border border-subtle shadow-sm">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-secondary mb-4">
                      Governing Standards
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentService.frameworks.map((fw) => (
                        <span 
                          key={fw}
                          className="px-3 py-1.5 rounded-xl bg-secondary border border-subtle text-xs font-bold text-primary"
                        >
                          {fw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables Formats */}
                  <div className="p-8 rounded-3xl bg-primary border border-subtle shadow-sm">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-secondary mb-4">
                      Export Deliverables
                    </h4>
                    <div className="space-y-2">
                      {currentService.deliverables.map((deliv) => (
                        <div key={deliv} className="flex items-center gap-2 text-xs font-semibold text-primary">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FFE600]" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Action Banner with Canary Yellow CTA */}
              <div className="p-8 sm:p-12 rounded-3xl bg-primary border border-subtle shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="text-xl sm:text-2xl font-bold text-primary mb-1">
                    Ready to scope {currentService.title.split('&')[0]}?
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary">
                    Our academic leads review project specifications within 48 business hours.
                  </p>
                </div>
                <Link
                  to={`/contact?service=${currentService.id}`}
                  className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-8 py-4 rounded-full text-xs font-black tracking-wider uppercase transition-all shadow-md flex items-center gap-2 shrink-0 group"
                >
                  <span>Request Dedicated Proposal</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </section>

    </PageTransition>
  );
}
