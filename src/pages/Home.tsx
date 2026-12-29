import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { TiltCard } from '../components/TiltCard';
import {
  ArrowRight,
  Video,
  BookMarked,
  Layers,
  GraduationCap,
  FileCheck2,
  BookCopy,
  Eye,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Globe2,
  Lock,
  Award,
  FileCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ClientSlider } from '../components/ClientSlider';
import WorldMapLite from '../components/WorldMapLite';
import { StickyScrollShowcase } from '../components/StickyScrollShowcase';
import { ScopeEstimator } from '../components/ScopeEstimator';
import { HeroFlowInterface } from '../components/HeroFlowInterface';
import { SectorSolutions } from '../components/SectorSolutions';
import { useState } from 'react';

/* ===== CORE B2B SERVICES ===== */
const coreServices = [
  {
    id: 'tutoring',
    title: 'Online Tutoring Services',
    subtitle: '24/7 Managed & High-Dosage Tutoring',
    desc: 'Turnkey 1-on-1 and small-group tutoring across K–12, higher education, and SAT/ACT/GRE test prep—complete with tutor vetting, scheduling, and live QA.',
    icon: Video,
    metric: '24/7 Delivery',
  },
  {
    id: 'content',
    title: 'Educational Content Solutions',
    subtitle: 'Standards-Aligned Lessons & Question Banks',
    desc: 'Custom curriculum content, textbook solutions, and study guides aligned to US Common Core, TEKS, NGSS, UK GCSE, IB, and CBSE/ICSE.',
    icon: BookMarked,
    metric: '100,000+ Assets',
  },
  {
    id: 'instructional',
    title: 'Instructional Design & E-Learning',
    subtitle: 'ADDIE, SAM & Interactive Courseware',
    desc: 'Interactive digital courses authored in Storyline 360 and Captivate, packaged for seamless deployment in SCORM 1.2, SCORM 2004, and xAPI.',
    icon: Layers,
    metric: 'SCORM / xAPI',
  },
  {
    id: 'curriculum',
    title: 'Curriculum Development',
    subtitle: 'Scope-and-Sequence & Learning Pathways',
    desc: 'End-to-end curriculum mapping, pacing guides, and competency frameworks tailored for school districts, universities, and workforce academies.',
    icon: GraduationCap,
    metric: 'Full Alignment',
  },
  {
    id: 'assessment',
    title: 'Assessment Development',
    subtitle: 'Test Banks, Rubrics & Psychometrics',
    desc: 'Formative, summative, and diagnostic item writing mapped to Bloom’s Taxonomy and Webb’s DOK with verified distractor rationales.',
    icon: FileCheck2,
    metric: '99.8% QA Pass',
  },
  {
    id: 'accessibility',
    title: 'Accessibility Services',
    subtitle: 'WCAG 2.2 AA/AAA, Section 508 & VPAT',
    desc: 'PDF/UA remediation, semantic MathML, complex STEM alt-text, video captioning, and screen-reader testing (JAWS/NVDA) for full legal compliance.',
    icon: Eye,
    metric: 'WCAG 2.2 AAA',
  },
  {
    id: 'ebook',
    title: 'E-Book Publishing Services',
    subtitle: 'EPUB3 Reflowable & Fixed Layout',
    desc: 'Digital typesetting, interactive media embedding, and validated EPUB3/ONIX conversion for Kindle, Apple Books, and VitalSource.',
    icon: BookCopy,
    metric: 'EPUB3 / ONIX',
  },
  {
    id: 'ai',
    title: 'AI Training Data Solutions',
    subtitle: 'SME Annotation, Evaluation & RLHF',
    desc: 'Subject-matter expert text, image, and video labeling, multi-step STEM reasoning checks, and model evaluation under strict NDA.',
    icon: Cpu,
    metric: 'Multi-Tier QA',
  },
];

/* ===== TRUST & COMPLIANCE FACTORS (HURIX-STYLE DATA) ===== */
const trustPillars = [
  {
    icon: ShieldCheck,
    title: 'ISO 9001:2015 Certified',
    detail: 'Audited quality management workflows across every authoring, tutoring, and remediation project.',
  },
  {
    icon: Eye,
    title: 'WCAG 2.2 AA/AAA & Section 508',
    detail: 'Born-accessible courseware and PDF/UA remediation verified with PAC, Ace by DAISY, JAWS, and NVDA.',
  },
  {
    icon: FileCheck,
    title: 'LMS & Standards Interoperable',
    detail: 'Native delivery in SCORM 1.2/2004, xAPI, QTI 2.1/3.0, EPUB3, and MathML for Canvas, Moodle, and Blackboard.',
  },
  {
    icon: Lock,
    title: 'Bilateral NDA & Full IP Ownership',
    detail: '100% client-owned intellectual property with clean-room access controls and role-based data security.',
  },
];

/* ===== COMPARISON MATRIX ===== */
const comparisonRows = [
  {
    factor: 'Subject Matter Depth',
    vaidik: 'Dedicated subject specialists across K–12, Higher Ed, and STEM',
    inHouse: 'Constrained by local hiring bandwidth and headcount caps',
    freelance: 'Unverified credentials and inconsistent academic rigor',
  },
  {
    factor: 'Quality Assurance',
    vaidik: 'Multi-tier SME review, editorial QA, and WCAG 2.2 verification',
    inHouse: 'Requires building separate internal QA teams',
    freelance: 'No standardized peer review or compliance checks',
  },
  {
    factor: 'Turnaround & Scale',
    vaidik: 'Rapid pod scaling for 1,000+ items or 24/7 tutoring coverage',
    inHouse: '3–6 month recruiting and onboarding cycles',
    freelance: 'High attrition and missed project milestones',
  },
  {
    factor: 'IP Security & Compliance',
    vaidik: 'ISO 9001:2015 workflows, bilateral NDAs, full IP transfer',
    inHouse: 'High security with high fixed compliance overhead',
    freelance: 'Elevated risk of IP leakage and format errors',
  },
  {
    factor: 'Cost Predictability',
    vaidik: 'Transparent per-unit or dedicated-team pricing with SLA',
    inHouse: 'Fixed salaries, benefits, and software licensing overhead',
    freelance: 'Hidden rework and management overhead',
  },
];

/* ===== FAQS ===== */
const faqs = [
  {
    q: 'How does Vaidik ensure academic accuracy across specialized subjects?',
    a: 'Every deliverable goes through a structured multi-tier review: domain-qualified subject specialists author the content, senior reviewers validate pedagogical logic and alignment to your target standards (Common Core, TEKS, NGSS, GCSE, IB), and QA engineers check formatting and LMS compatibility.',
  },
  {
    q: 'Can your team deliver directly into our LMS or publishing workflow?',
    a: 'Yes. We package courseware and assessments in SCORM 1.2, SCORM 2004, xAPI, cmi5, QTI 2.1/3.0, EPUB3, and PDF/UA for seamless import into Canvas, Blackboard, Moodle, Brightspace, and proprietary platforms.',
  },
  {
    q: 'How does your B2B managed online tutoring model work?',
    a: 'We act as your white-label tutoring operations partner—handling tutor recruitment, training on your curriculum, scheduling, traffic management, live session monitoring, and 24/7 QA reviews so your team can scale without operational overhead.',
  },
  {
    q: 'What accessibility standards do your remediation services cover?',
    a: 'We remediate documents, e-books, and digital courses to WCAG 2.1/2.2 Level AA and AAA, ADA Title II, and Section 508, including structural tagging, MathML equations, alt-text, closed captions, and formal VPAT documentation.',
  },
  {
    q: 'How do you protect proprietary curriculum and client data?',
    a: 'All engagements operate under bilateral NDAs, ISO 9001:2015 quality controls, role-based access restrictions, and strict confidentiality agreements with 100% IP ownership transferred to the client.',
  },
];

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <PageTransition>
      {/* ─────────────────────────────────────────────────────────
          1. HERO SECTION: B2B POSITIONING + INTERACTIVE CAPABILITY FLOW
      ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-6 sm:px-10 overflow-hidden pt-32 pb-16">
        <div className="hero-aura" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[560px] h-[320px] rounded-full bg-[#FFE600]/8 blur-[140px] pointer-events-none" />

        <div className="max-w-[1440px] w-full mx-auto relative z-10 flex flex-col items-center text-center">
          {/* B2B Positioning Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/90 border border-subtle backdrop-blur-md text-xs font-semibold text-primary mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFE600]" />
            <span className="font-bold tracking-wider uppercase text-[11px]">
              B2B Education Outsourcing • Est. 2018 • Noida, India
            </span>
          </motion.div>

          {/* Direct, To-The-Point B2B Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl sm:text-6xl lg:text-[4.25rem] font-sans font-extrabold tracking-tight text-primary leading-[1.08] max-w-5xl mx-auto mb-5"
          >
            Scalable Content, Tutoring &{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              Digital Learning
            </span>{' '}
            for Education Leaders.
          </motion.h1>

          {/* Concise Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-base sm:text-lg text-secondary max-w-3xl mx-auto leading-relaxed font-normal mb-8"
          >
            Vaidik Eduservices partners with educational publishers, EdTech platforms, K–12 districts, universities, and corporate L&D teams to deliver curriculum, 24/7 tutoring, WCAG 2.2 accessibility, and AI training data.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-12"
          >
            <Link
              to="/contact"
              className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-8 py-3.5 rounded-full text-xs font-black tracking-wider uppercase transition-all shadow-md hover:shadow-lg flex items-center gap-2 group"
            >
              <span>Request a Proposal</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/services"
              className="bg-secondary/90 backdrop-blur-md text-primary border border-subtle hover:border-[var(--accent)] px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all shadow-sm"
            >
              Explore 8 Solutions
            </Link>
          </motion.div>

          {/* Interactive B2B Capability Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="w-full mb-10"
          >
            <HeroFlowInterface />
          </motion.div>

          {/* Authentic B2B Proof Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full max-w-4xl mx-auto pt-6 border-t border-subtle text-center">
            <div>
              <div className="text-xl sm:text-2xl font-black text-primary font-serif">
                <AnimatedCounter value={500} />+
              </div>
              <div className="text-[11px] text-secondary font-medium uppercase tracking-wider mt-0.5">
                Global B2B Clients
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-[#FFE600] font-serif">
                <AnimatedCounter value={100} />K+
              </div>
              <div className="text-[11px] text-secondary font-medium uppercase tracking-wider mt-0.5">
                Questions, Videos & Lessons
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-primary font-serif">
                <AnimatedCounter value={25} />+
              </div>
              <div className="text-[11px] text-secondary font-medium uppercase tracking-wider mt-0.5">
                Countries Served
              </div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-[var(--accent)] font-serif">
                99.4%
              </div>
              <div className="text-[11px] text-secondary font-medium uppercase tracking-wider mt-0.5">
                On-Time SLA Adherence
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          2. TRUSTED BY CLIENT MARQUEE
      ────────────────────────────────────────────────────────── */}
      <ClientSlider />

      {/* ─────────────────────────────────────────────────────────
          3. ENTERPRISE TRUST & COMPLIANCE ARCHITECTURE (HURIX-INSPIRED)
      ────────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 sm:px-10 bg-secondary border-b border-subtle">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
                Governance & Compliance
              </span>
              <h2 className="text-2xl sm:text-4xl font-sans font-bold tracking-tight text-primary">
                Built for Enterprise Procurement & Academic Rigor
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-secondary max-w-md leading-relaxed">
              Every project is governed by documented QA checkpoints, international accessibility standards, and strict intellectual property protection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-primary border border-subtle hover:border-[var(--accent)]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-secondary border border-subtle flex items-center justify-center text-[#FFE600] mb-4">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-primary mb-2">{pillar.title}</h3>
                  <p className="text-xs text-secondary leading-relaxed">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          4. SOLUTIONS BY SECTOR (HURIX-STYLE INTERACTIVE TABS)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
              Solutions by Sector
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
              Tailored Delivery for Every Education Segment
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              Select your sector to see exact deliverables, compliance standards, and operational outcomes.
            </p>
          </AnimatedSection>

          <SectorSolutions />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          5. 8 CORE B2B SERVICES
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-t border-subtle">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-3">
                Full-Spectrum Capabilities
              </span>
              <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-3">
                8 Specialized B2B Practices
              </h2>
              <p className="text-secondary text-sm sm:text-base leading-relaxed">
                Dedicated subject specialists, instructional designers, and accessibility engineers operating as an extension of your internal team.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-[var(--accent)] transition-colors shrink-0"
            >
              <span>View Full Service Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreServices.map((service) => (
              <TiltCard
                key={service.id}
                className="p-6 rounded-2xl border border-subtle bg-primary flex flex-col justify-between hover:border-[#FFE600]/60 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary border border-subtle flex items-center justify-center text-[var(--accent)]">
                      <service.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-secondary border border-subtle text-primary">
                      {service.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-primary mb-1">{service.title}</h3>
                  <p className="text-[11px] font-semibold text-[var(--accent)] mb-2.5">
                    {service.subtitle}
                  </p>
                  <p className="text-xs text-secondary leading-relaxed mb-5">{service.desc}</p>
                </div>

                <div className="pt-3 border-t border-subtle flex items-center justify-between">
                  <Link
                    to={`/services?tab=${service.id}`}
                    className="text-xs font-bold text-primary hover:text-[var(--accent)] flex items-center gap-1 group"
                  >
                    <span>Explore Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          6. PINNED STOP-SCROLL 4-STAGE DELIVERY PROTOCOL
      ────────────────────────────────────────────────────────── */}
      <StickyScrollShowcase />

      {/* ─────────────────────────────────────────────────────────
          7. INTERACTIVE PROJECT SCOPE ESTIMATOR
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary">
        <div className="max-w-5xl mx-auto">
          <ScopeEstimator />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          8. GLOBAL DELIVERY FOOTPRINT (WORLDMAPLITE)
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-t border-subtle relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <AnimatedSection>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black uppercase tracking-wider mb-4 shadow-sm">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>Global Delivery Network</span>
                </div>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-5">
                  Serving 25+ Countries from Noida, India.
                </h2>
                <p className="text-secondary text-sm sm:text-base leading-relaxed mb-8">
                  Headquartered at Sector 2, Noida, our 24/7 operations support publishers, school districts, and EdTech platforms across North America, the UK, Europe, the Middle East, and APAC.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-primary border border-subtle">
                    <div className="text-3xl font-extrabold text-[#FFE600] font-serif">2018</div>
                    <div className="text-xs text-secondary mt-1">Established in Noida</div>
                  </div>
                  <div className="p-5 rounded-2xl bg-primary border border-subtle">
                    <div className="text-3xl font-extrabold text-[#FFE600] font-serif">24/7</div>
                    <div className="text-xs text-secondary mt-1">Multi-Timezone Support</div>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-7 relative min-h-[420px] rounded-3xl bg-primary border border-subtle overflow-hidden shadow-lg">
              <WorldMapLite />
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          9. DELIVERY MODEL COMPARISON MATRIX
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary border-t border-subtle">
        <div className="max-w-[1440px] mx-auto">
          <AnimatedSection className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-3 shadow-sm">
              Procurement Comparison
            </span>
            <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-3">
              Vaidik Dedicated Pods vs. Alternatives
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed">
              How a managed B2B education partner compares to in-house hiring timelines and unmanaged freelance marketplaces.
            </p>
          </AnimatedSection>

          <div className="overflow-x-auto rounded-3xl border border-subtle bg-secondary shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-subtle bg-primary">
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-primary w-1/4">
                    Evaluation Criteria
                  </th>
                  <th className="p-5 text-xs font-black uppercase tracking-wider text-[#072626] bg-[#FFE600] w-1/3">
                    Vaidik Eduservices (Managed B2B)
                  </th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">
                    In-House Hiring
                  </th>
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-secondary w-1/5">
                    Freelance Marketplaces
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle text-xs sm:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-primary/50 transition-colors">
                    <td className="p-5 font-bold text-primary">{row.factor}</td>
                    <td className="p-5 font-medium text-primary bg-[#FFE600]/5">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FFE600] shrink-0 mt-0.5" />
                        <span className="font-semibold text-primary">{row.vaidik}</span>
                      </div>
                    </td>
                    <td className="p-5 text-secondary">{row.inHouse}</td>
                    <td className="p-5 text-secondary">{row.freelance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          10. FREQUENTLY ASKED QUESTIONS
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-secondary border-t border-subtle">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-3 shadow-sm">
              Procurement FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-primary mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-secondary text-sm">
              Key operational details on QA, LMS compatibility, tutoring operations, and IP security.
            </p>
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-subtle bg-primary overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-primary hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#FFE600]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-secondary leading-relaxed border-t border-subtle">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────
          11. PROPOSAL INTAKE CTA
      ────────────────────────────────────────────────────────── */}
      <section className="py-24 px-6 sm:px-10 bg-primary border-t border-subtle">
        <div className="max-w-5xl mx-auto text-center">
          <AnimatedSection>
            <div className="p-10 sm:p-16 rounded-[36px] bg-secondary border border-subtle shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-4 shadow-sm">
                  Start a Conversation
                </span>
                <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-primary mb-4">
                  Ready to Scale Your Educational Delivery?
                </h2>
                <p className="text-secondary text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mb-8">
                  Share your syllabus, volume targets, and delivery timeline. Our solutions team responds with a structured scope and sample plan within 48 business hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    to="/contact"
                    className="bg-[#FFE600] text-[#072626] hover:bg-[#FFE600]/90 px-8 py-4 rounded-full text-xs font-black tracking-wider uppercase transition-all shadow-md flex items-center gap-2"
                  >
                    <span>Request a Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="mailto:info@vaidikedu.com"
                    className="px-8 py-4 rounded-full text-xs font-bold tracking-wider uppercase text-primary border border-subtle hover:bg-primary transition-colors"
                  >
                    info@vaidikedu.com
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
