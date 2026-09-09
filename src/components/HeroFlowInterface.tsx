import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Video, 
  GraduationCap, 
  ShieldCheck, 
  Layers, 
  Activity,
  Zap,
  Globe2
} from 'lucide-react';

interface FlowStream {
  id: string;
  name: string;
  badge: string;
  icon: React.ElementType;
  source: { label: string; detail: string; tag: string };
  processor: { label: string; detail: string; metric: string };
  output: { label: string; detail: string; sla: string };
  liveTelemetry: { label: string; value: string }[];
}

const flowStreams: FlowStream[] = [
  {
    id: 'tutoring',
    name: 'Live Tutoring Flow',
    badge: 'Real-Time Academic Pods',
    icon: Video,
    source: {
      label: 'District Roster & Syllabus',
      detail: 'K-12 & Higher Ed Cohorts',
      tag: 'FERPA Compliant'
    },
    processor: {
      label: 'Diagnostic Match & Vetted SMEs',
      detail: '400+ Master/PhD Tutors in Noida HQ',
      metric: 'Double-Blind Review'
    },
    output: {
      label: 'Live WebRTC & Growth Dashboards',
      detail: '+48% Learning Gain Acceleration',
      sla: '99.4% Session SLA'
    },
    liveTelemetry: [
      { label: 'Active Pods', value: '184 Live' },
      { label: 'Avg Latency', value: '< 15ms' },
      { label: 'Mastery SLA', value: '99.8%' }
    ]
  },
  {
    id: 'curriculum',
    name: 'Curriculum Engine',
    badge: 'Standards-Aligned Architecture',
    icon: Layers,
    source: {
      label: 'State Learning Frameworks',
      detail: 'TEKS, Common Core, NGSS, GCSE',
      tag: 'Universal Crosswalk'
    },
    processor: {
      label: 'Instructional Storyboarding',
      detail: 'Bloom’s Taxonomy & Webb’s DOK-3',
      metric: 'ADDIE / SAM Protocol'
    },
    output: {
      label: 'SCORM / xAPI LMS Bundles',
      detail: 'Plug-and-play Canvas & Blackboard',
      sla: 'Zero-Defect Signoff'
    },
    liveTelemetry: [
      { label: 'Pages Authored', value: '2M+' },
      { label: 'Peer Review', value: 'Double-Blind' },
      { label: 'Format Pass', value: '100% SCORM' }
    ]
  },
  {
    id: 'ai',
    name: 'Cognitive AI Pipeline',
    badge: 'Human-in-the-Loop RLHF',
    icon: Cpu,
    source: {
      label: 'Foundation Model Benchmarks',
      detail: 'Frontier LLM Reasoning Prompts',
      tag: 'Clean-Room Protocol'
    },
    processor: {
      label: 'Doctoral Reasoning Audits',
      detail: 'Hallucination & Chain-of-Thought QA',
      metric: 'Pairwise DPO Ranking'
    },
    output: {
      label: 'Validated Gold-Standard JSONL',
      detail: 'Multi-Step Math & STEM Datasets',
      sla: '10M+ Tokens Verified'
    },
    liveTelemetry: [
      { label: 'Token Accuracy', value: '99.9%' },
      { label: 'Inter-SME Agreement', value: '> 96%' },
      { label: 'Data Security', value: 'SOC 2 Clean' }
    ]
  }
];

export function HeroFlowInterface() {
  const [activeTab, setActiveTab] = useState<string>('tutoring');
  const current = flowStreams.find(s => s.id === activeTab) || flowStreams[0];

  return (
    <div className="w-full max-w-5xl mx-auto">
      
      {/* Outer Floating Glass Container */}
      <div className="relative rounded-[32px] p-2 sm:p-3 bg-secondary/80 dark:bg-[#071F1F]/80 backdrop-blur-2xl border border-[rgba(0,0,0,0.08)] dark:border-[rgba(255,255,255,0.08)] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.15)] dark:shadow-[0_30px_90px_-20px_rgba(0,0,0,0.6)]">
        
        {/* Top Control Bar: Tabs & Live Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-subtle">
          
          {/* Stream Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-primary/80 border border-subtle">
            {flowStreams.map((stream) => {
              const isActive = activeTab === stream.id;
              const Icon = stream.icon;
              return (
                <button
                  key={stream.id}
                  onClick={() => setActiveTab(stream.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#FFE600] text-[#072626] shadow-sm scale-[1.02]'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{stream.name}</span>
                </button>
              );
            })}
          </div>

          {/* Live Engine Telemetry Ping */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/60 border border-subtle text-[11px] font-mono text-secondary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFE600] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFE600]" />
            </span>
            <span className="text-primary font-bold">{current.badge}</span>
            <span className="text-secondary/60">• Noida HQ</span>
          </div>

        </div>

        {/* Main Flow Canvas Area */}
        <div className="p-6 sm:p-8 relative overflow-hidden rounded-[26px] bg-primary/70 dark:bg-[#061818]/60">
          
          {/* Background Ambient Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[var(--accent)]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#FFE600]/10 rounded-full blur-3xl pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              
              {/* 3-Node Connected Flow Stream */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 relative">
                
                {/* Node 1: Input / Standards */}
                <div className="p-5 rounded-2xl bg-secondary/80 border border-subtle relative flex flex-col justify-between group hover:border-[var(--accent)]/40 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-primary text-secondary uppercase">
                        Stage 01 // Intake
                      </span>
                      <span className="text-[10px] font-bold text-[#FFE600] font-mono">
                        {current.source.tag}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-primary mb-1">
                      {current.source.label}
                    </h4>
                    <p className="text-xs text-secondary leading-relaxed">
                      {current.source.detail}
                    </p>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-subtle flex items-center gap-1.5 text-[11px] text-[var(--accent)] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Structured Input Spec</span>
                  </div>
                </div>

                {/* Node 2: Core Processing / Double-Blind Review */}
                <div className="p-5 rounded-2xl bg-secondary/90 border border-[#FFE600]/40 relative flex flex-col justify-between shadow-sm group hover:border-[#FFE600] transition-all">
                  
                  {/* Subtle top indicator */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#FFE600] text-[#072626] text-[9px] font-black uppercase tracking-wider shadow-sm">
                    Core Intelligence
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3 mt-1">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-primary text-secondary uppercase">
                        Stage 02 // Clean-Room
                      </span>
                      <span className="text-[10px] font-bold text-[var(--accent)] font-mono">
                        400+ SMEs
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-primary mb-1">
                      {current.processor.label}
                    </h4>
                    <p className="text-xs text-secondary leading-relaxed">
                      {current.processor.detail}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-subtle flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-primary flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#FFE600]" />
                      <span>{current.processor.metric}</span>
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFE600] animate-pulse" />
                  </div>
                </div>

                {/* Node 3: Output / SLA Delivery */}
                <div className="p-5 rounded-2xl bg-secondary/80 border border-subtle relative flex flex-col justify-between group hover:border-[var(--accent)]/40 transition-all">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-primary text-secondary uppercase">
                        Stage 03 // Delivery
                      </span>
                      <span className="text-[10px] font-bold text-[#FFE600] font-mono">
                        {current.output.sla}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-primary mb-1">
                      {current.output.label}
                    </h4>
                    <p className="text-xs text-secondary leading-relaxed">
                      {current.output.detail}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-subtle flex items-center gap-1.5 text-[11px] text-[var(--accent)] font-semibold">
                    <Activity className="w-3.5 h-3.5" />
                    <span>LMS & API Synchronized</span>
                  </div>
                </div>

              </div>

              {/* Bottom Live Metric Strip */}
              <div className="mt-6 pt-5 border-t border-subtle flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-6">
                  {current.liveTelemetry.map((t) => (
                    <div key={t.label} className="flex items-center gap-2">
                      <span className="text-secondary">{t.label}:</span>
                      <span className="font-bold text-primary">{t.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 text-[#FFE600] font-bold text-[11px] tracking-wide uppercase">
                  <span>Guaranteed Zero-Defect Architecture</span>
                  <Zap className="w-3 h-3 fill-current" />
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
