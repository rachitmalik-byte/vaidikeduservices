'use client';

import React, { useState, FormEvent } from 'react';
import {
  IconMail,
  IconPhone,
  IconLocation,
  IconLinkedIn,
  IconTwitter,
  IconArrowRight,
  IconCheck,
  IconAward,
} from '@/components/icons';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  message?: string;
}

const serviceOptions = [
  'High-Dosage Tutoring (HDT) Delivery',
  'Educational Content Solutions & Question Banks',
  'Instructional Design & E-Learning (SCORM/xAPI)',
  'Curriculum Scope-and-Sequence Planning',
  'Psychometric Assessment & Item Banking',
  'Digital Accessibility Remediation (WCAG 2.2 AAA / VPAT)',
  'E-Book Publishing (EPUB3 Conversion)',
  'Pedagogical AI Dataset Annotation (RLHF)',
  'Multi-Disciplinary Custom Scope',
];

const departments = [
  {
    name: 'Academic Solutions & RFP Desk',
    email: 'solutions@vaidikedu.com',
    desc: 'For new institutional partnerships, formal RFPs, custom curriculum proposals, and pilot scopes.',
    response: 'Within 4 Hours',
  },
  {
    name: 'Online Tutoring Operations Desk',
    email: 'tutoring@vaidikedu.com',
    desc: 'For school district administrators, tutor capacity scheduling, and WebRTC classroom API integrations.',
    response: 'Within 2 Hours',
  },
  {
    name: 'AI Data & Accessibility Lab',
    email: 'data-lab@vaidikedu.com',
    desc: 'For human-in-the-loop machine learning dataset pipelines, RLHF evaluation, and WCAG 2.2 AAA audits.',
    response: 'Within 4 Hours',
  },
  {
    name: 'Executive Office of the Founder',
    email: 'ashish@vaidikedu.com',
    desc: 'Direct confidential escalation to Founder & CEO Ashish Garg for enterprise strategic alliances.',
    response: 'Same Business Day',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: serviceOptions[0],
    timeline: 'Immediate / Within 30 Days',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Institutional email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid institutional email address';
    }
    if (!formData.company.trim()) errs.company = 'Institution or organization name is required';
    if (!formData.service) errs.service = 'Please select a primary practice of interest';
    if (!formData.message.trim()) errs.message = 'Please provide details regarding your scope or volume';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <main className="min-h-screen bg-[#FAFBF9] text-[#111827] pb-24">
      
      {/* ───────────────────────────────────────────────────────
          1. CONTACT HERO
      ──────────────────────────────────────────────────────── */}
      <section className="relative border-b-architectural bg-white pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="editorial-kicker">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D5C5C]" />
                PROCUREMENT CONSOLE // NOIDA GLOBAL HEADQUARTERS
              </span>
              <span className="editorial-badge-yellow">
                <IconAward size={12} />
                GUARANTEED 4-HOUR SLA
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif tracking-tight text-[#072626] leading-[1.12] mb-6">
              Initiate an institutional consultation.
            </h1>

            <p className="text-[#4B5563] text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
              Connect directly with our solutions architects and academic directors. We analyze your curriculum standards, staffing requirements, and timeline to deliver a comprehensive scoping proposal.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#0D5C5C]">
              <span className="editorial-badge">Bilateral NDA Executed Upon Request</span>
              <span className="editorial-badge">Principal Solutions Architect Review</span>
              <span className="editorial-badge">Transparent Per-Unit / Retainer Pricing</span>
            </div>
          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. MAIN FORM & HEADQUARTERS DOSSIER
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1320px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Intake Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border-architectural rounded p-8 sm:p-12 shadow-sm">
              <div className="mb-6 pb-4 border-b-architectural flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#0D5C5C] uppercase tracking-wider block">
                    DOSSIER // RFP SUBMISSION
                  </span>
                  <h2 className="text-2xl font-normal font-serif text-[#072626] mt-1">
                    Request an Institutional Proposal
                  </h2>
                </div>
                <span className="editorial-badge">CONFIDENTIAL</span>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#E8F7F5] border border-[#2AA6A6]/40 rounded text-center my-6">
                  <div className="w-12 h-12 rounded-full bg-[#0A3D3D] text-white flex items-center justify-center mx-auto mb-4">
                    <IconCheck size={24} />
                  </div>
                  <h3 className="text-2xl font-normal font-serif text-[#072626] mb-2">
                    Scoping Request Logged
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed max-w-md mx-auto mb-6">
                    Thank you. Your inquiry has been routed to our Senior Solutions Lead in Noida. You will receive an initial technical feasibility and scope outline within 4 business hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        service: serviceOptions[0],
                        timeline: 'Immediate / Within 30 Days',
                        message: '',
                      });
                    }}
                    className="btn-consulting-secondary text-xs"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-2">
                        Full Name & Academic Title *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Eleanor Vance"
                        className={`w-full p-3 rounded text-xs font-medium text-[#111827] bg-[#FAFBF9] border transition-colors focus:outline-none focus:border-[#0A3D3D] ${
                          errors.name ? 'border-red-500 bg-red-50/30' : 'border-architectural'
                        }`}
                      />
                      {errors.name && <p className="text-red-600 text-[11px] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-2">
                        Institutional Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.vance@university.edu"
                        className={`w-full p-3 rounded text-xs font-medium text-[#111827] bg-[#FAFBF9] border transition-colors focus:outline-none focus:border-[#0A3D3D] ${
                          errors.email ? 'border-red-500 bg-red-50/30' : 'border-architectural'
                        }`}
                      />
                      {errors.email && <p className="text-red-600 text-[11px] mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Phone & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-2">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full p-3 rounded text-xs font-medium text-[#111827] bg-[#FAFBF9] border-architectural focus:outline-none focus:border-[#0A3D3D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-2">
                        Institution / Company Name *
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="School District / Publishing House / EdTech"
                        className={`w-full p-3 rounded text-xs font-medium text-[#111827] bg-[#FAFBF9] border transition-colors focus:outline-none focus:border-[#0A3D3D] ${
                          errors.company ? 'border-red-500 bg-red-50/30' : 'border-architectural'
                        }`}
                      />
                      {errors.company && <p className="text-red-600 text-[11px] mt-1">{errors.company}</p>}
                    </div>
                  </div>

                  {/* Practice Area & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-2">
                        Practice of Primary Interest *
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full p-3 rounded text-xs font-medium text-[#111827] bg-[#FAFBF9] border-architectural focus:outline-none focus:border-[#0A3D3D]"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-2">
                        Anticipated Deployment Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full p-3 rounded text-xs font-medium text-[#111827] bg-[#FAFBF9] border-architectural focus:outline-none focus:border-[#0A3D3D]"
                      >
                        <option value="Immediate / Within 30 Days">Immediate / Within 30 Days</option>
                        <option value="Upcoming Academic Term (1-3 Months)">Upcoming Academic Term (1-3 Months)</option>
                        <option value="Long-Term RFP / Next Academic Year">Long-Term RFP / Next Academic Year</option>
                        <option value="Exploratory Pilot Project">Exploratory Pilot Project</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-bold text-[#072626] uppercase tracking-wider mb-2">
                      Project Scope & Volume Specifications *
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your grade levels, subjects, volume requirements (e.g. 5,000 items, 200 tutoring hours/week), or upcoming regulatory deadlines..."
                      className={`w-full p-3 rounded text-xs font-medium text-[#111827] bg-[#FAFBF9] border transition-colors focus:outline-none focus:border-[#0A3D3D] ${
                        errors.message ? 'border-red-500 bg-red-50/30' : 'border-architectural'
                      }`}
                    />
                    {errors.message && <p className="text-red-600 text-[11px] mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 btn-signal-yellow justify-center text-sm disabled:opacity-50"
                  >
                    <span>{loading ? 'Transmitting Scope...' : 'Submit Institutional Scope for Review'}</span>
                    <IconArrowRight size={16} />
                  </button>

                  <p className="text-center text-[0.6875rem] text-[#6B7280]">
                    Protected by bilateral NDA. Your technical specs are never shared with external parties.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Global Campus Dossier & Department Routing (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Headquarters Ledger */}
            <div className="bg-white border-architectural rounded p-8 shadow-sm">
              <span className="editorial-kicker mb-2">
                CAMPUS SPECIFICATION // NOIDA HQ
              </span>
              <h3 className="text-2xl font-normal font-serif text-[#072626] mb-6">
                Vaidik Global Headquarters
              </h3>

              <div className="space-y-4 text-xs text-[#374151]">
                <div className="flex items-start gap-3">
                  <IconLocation size={18} className="text-[#0D5C5C] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#072626]">Physical Address:</div>
                    <div>House No. C-183, Alpha-1</div>
                    <div>Greater Noida, Uttar Pradesh 201306, India</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IconPhone size={18} className="text-[#0D5C5C] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#072626]">Telephone Switchboard:</div>
                    <a href="tel:01204346727" className="hover:text-[#0A3D3D] font-mono">
                      0120-434-6727
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IconMail size={18} className="text-[#0D5C5C] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#072626]">General Institutional Inquiries:</div>
                    <a href="mailto:info@vaidikedu.com" className="hover:text-[#0A3D3D] font-mono">
                      info@vaidikedu.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t-architectural flex items-center gap-3">
                <span className="editorial-badge">24/7 Delivery Operations</span>
                <span className="editorial-badge">Clean-Room Clean Desk</span>
              </div>
            </div>

            {/* Department Escalation Routing */}
            <div className="bg-white border-architectural rounded p-8 shadow-sm">
              <span className="editorial-kicker mb-2">
                DEPARTMENT DESKS // ESCALATION
              </span>
              <h3 className="text-xl font-normal font-serif text-[#072626] mb-4">
                Direct Department Routing
              </h3>

              <div className="space-y-4 divide-y divide-[rgba(10,61,61,0.08)]">
                {departments.map((dept) => (
                  <div key={dept.name} className="pt-4 first:pt-0">
                    <div className="flex items-center justify-between text-xs font-bold text-[#072626] mb-1">
                      <span>{dept.name}</span>
                      <span className="text-[0.6875rem] font-semibold text-[#0D5C5C]">
                        {dept.response}
                      </span>
                    </div>
                    <a 
                      href={`mailto:${dept.email}`}
                      className="text-xs text-[#0D5C5C] font-mono hover:underline block mb-1"
                    >
                      {dept.email}
                    </a>
                    <p className="text-[0.6875rem] text-[#6B7280] leading-relaxed">
                      {dept.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
