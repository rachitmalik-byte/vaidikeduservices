import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calculator, 
  Users, 
  Clock, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceOption {
  id: string;
  name: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultVal: number;
  smeMultiplier: number;
  turnaroundDays: (val: number) => number;
  savingsPct: number;
  specs: string[];
}

const serviceOptions: ServiceOption[] = [
  {
    id: 'tutoring',
    name: 'High-Dosage Tutoring',
    unit: 'Student Hours / Month',
    min: 100,
    max: 5000,
    step: 100,
    defaultVal: 600,
    smeMultiplier: 0.025, // ~1 tutor per 40 hours/mo
    turnaroundDays: () => 5, // Onboarded in 5 business days
    savingsPct: 52,
    specs: [
      '1-on-1 & small group cohorts',
      'Diagnostic baseline tracking',
      'Dedicated academic leads',
      '24/7 attendance & session telemetry'
    ]
  },
  {
    id: 'curriculum',
    name: 'Curriculum & E-Learning',
    unit: 'Instructional Modules / Units',
    min: 10,
    max: 200,
    step: 5,
    defaultVal: 35,
    smeMultiplier: 0.15,
    turnaroundDays: (val) => Math.max(7, Math.round(val * 0.4)),
    savingsPct: 48,
    specs: [
      'Bloom’s Taxonomy & Webb’s DOK aligned',
      'SCORM 2004 & xAPI packaged',
      'Interactive simulations & MathML',
      'Double-blind peer review signoff'
    ]
  },
  {
    id: 'assessment',
    name: 'Assessment Item Banks',
    unit: 'Calibrated Test Items',
    min: 250,
    max: 5000,
    step: 250,
    defaultVal: 1500,
    smeMultiplier: 0.006,
    turnaroundDays: (val) => Math.max(7, Math.round(val * 0.008)),
    savingsPct: 58,
    specs: [
      'Item Response Theory (IRT) difficulty index',
      'Exhaustive distractor rationales',
      'TEKS, Common Core & NGSS tagged',
      'Algorithmic parameterization'
    ]
  },
  {
    id: 'ai',
    name: 'AI & RLHF Training Data',
    unit: 'Evaluated Prompts / Tokens (k)',
    min: 20,
    max: 500,
    step: 20,
    defaultVal: 100,
    smeMultiplier: 0.04,
    turnaroundDays: (val) => Math.max(5, Math.round(val * 0.05)),
    savingsPct: 62,
    specs: [
      'Master’s & Ph.D. domain annotators',
      'Cognitive reasoning chain verification',
      'Clean-room NDA environment',
      'Inter-annotator agreement > 96%'
    ]
  }
];

export function ScopeEstimator() {
  const [selectedService, setSelectedService] = useState<ServiceOption>(serviceOptions[0]);
  const [volume, setVolume] = useState<number>(serviceOptions[0].defaultVal);

  const handleServiceChange = (service: ServiceOption) => {
    setSelectedService(service);
    setVolume(service.defaultVal);
  };

  const dedicatedSMEs = Math.max(2, Math.round(volume * selectedService.smeMultiplier));
  const turnaround = selectedService.turnaroundDays(volume);

  return (
    <div className="rounded-3xl border border-subtle bg-primary shadow-2xl p-6 sm:p-10 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FFE600]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[var(--accent)]/10 blur-3xl pointer-events-none" />

      {/* Header with Canary Yellow Pill */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFE600] text-[#072626] text-[11px] font-black tracking-wider uppercase mb-2 shadow-sm">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Operational Scoper</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-sans text-primary">
            Estimate Dedicated Capacity & Turnaround
          </h3>
          <p className="text-xs sm:text-sm text-secondary mt-1">
            Simulate dedicated SME team deployment, production timeline, and SLA parameters for your institution.
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-secondary border border-subtle text-right">
          <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">Estimated Savings</span>
          <span className="text-xl font-black text-[#FFE600] font-mono">~{selectedService.savingsPct}%</span>
          <span className="text-[10px] text-secondary block">vs US in-house hiring</span>
        </div>
      </div>

      {/* Service Selection Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-8">
        {serviceOptions.map((svc) => (
          <button
            key={svc.id}
            onClick={() => handleServiceChange(svc)}
            className={`p-3 sm:p-4 rounded-2xl text-left font-bold transition-all border ${
              selectedService.id === svc.id
                ? 'bg-[#FFE600] text-[#072626] border-[#FFE600] shadow-md scale-[1.02]'
                : 'bg-secondary text-primary border-subtle hover:border-[var(--accent)]/50'
            }`}
          >
            <div className="text-xs sm:text-sm">{svc.name}</div>
            <div className={`text-[10px] font-mono mt-1 ${selectedService.id === svc.id ? 'text-[#072626]/80' : 'text-secondary'}`}>
              Select practice
            </div>
          </button>
        ))}
      </div>

      {/* Slider Control Area */}
      <div className="p-6 rounded-2xl bg-secondary border border-subtle mb-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <label className="text-xs sm:text-sm font-bold text-primary">
            Target Project Volume ({selectedService.unit})
          </label>
          <div className="text-xl sm:text-2xl font-black font-mono text-[#FFE600] bg-primary px-4 py-1.5 rounded-xl border border-subtle">
            {volume.toLocaleString()} <span className="text-xs font-sans text-secondary font-medium">{selectedService.unit.split(' ')[0]}</span>
          </div>
        </div>

        <input 
          type="range"
          min={selectedService.min}
          max={selectedService.max}
          step={selectedService.step}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full h-2.5 bg-subtle rounded-lg appearance-none cursor-pointer accent-[#FFE600]"
        />

        <div className="flex items-center justify-between text-[11px] text-secondary font-mono mt-2">
          <span>Min: {selectedService.min.toLocaleString()}</span>
          <span>Max: {selectedService.max.toLocaleString()}</span>
        </div>
      </div>

      {/* Calculated Output Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        
        <div className="p-5 rounded-2xl bg-secondary border border-subtle">
          <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider mb-2">
            <Users className="w-4 h-4 text-[var(--accent)]" />
            <span>Dedicated SMEs</span>
          </div>
          <div className="text-3xl font-black font-mono text-primary">
            {dedicatedSMEs} <span className="text-xs font-sans text-secondary font-normal">Specialists</span>
          </div>
          <p className="text-[11px] text-secondary mt-1">
            Master’s/Ph.D. credentialed domain educators assigned exclusively.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-secondary border border-subtle">
          <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider mb-2">
            <Clock className="w-4 h-4 text-[#FFE600]" />
            <span>Turnaround SLA</span>
          </div>
          <div className="text-3xl font-black font-mono text-[#FFE600]">
            {turnaround} <span className="text-xs font-sans text-secondary font-normal">Business Days</span>
          </div>
          <p className="text-[11px] text-secondary mt-1">
            Rapid rollout with rolling milestone deliveries every 72 hours.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-secondary border border-subtle">
          <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4 text-[var(--accent)]" />
            <span>Quality Standard</span>
          </div>
          <div className="text-3xl font-black font-mono text-primary">
            99.8% <span className="text-xs font-sans text-secondary font-normal">Precision</span>
          </div>
          <p className="text-[11px] text-secondary mt-1">
            Protected by independent double-blind peer review and ISO 9001:2015.
          </p>
        </div>

      </div>

      {/* Included Specifications & CTA */}
      <div className="pt-6 border-t border-subtle flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {selectedService.specs.map((spec) => (
            <div key={spec} className="flex items-center gap-2 text-xs text-primary font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FFE600] shrink-0" />
              <span>{spec}</span>
            </div>
          ))}
        </div>

        <Link
          to={`/contact?service=${selectedService.id}&volume=${volume}`}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFE600] text-[#072626] font-black text-xs tracking-wider uppercase hover:opacity-95 transition-all shadow-md group"
        >
          <span>Request Proposal For This Scope</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

    </div>
  );
}
