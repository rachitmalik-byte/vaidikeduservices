'use client';

import React, { useState, FormEvent } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import {
  IconMail,
  IconPhone,
  IconLocation,
  IconLinkedIn,
  IconTwitter,
  IconArrowRight,
  IconCheck,
  IconSparkle,
  IconBolt,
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
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
}

const serviceOptions = [
  'Online Tutoring Services (High-Dosage)',
  'Educational Content Solutions & Question Banks',
  'Instructional Design & E-Learning (Storyline 360)',
  'Curriculum Development (Common Core / TEKS / GCSE)',
  'Assessment Development & Psychometrics',
  'Digital Accessibility Remediation (WCAG 2.2 / VPAT)',
  'E-Book Publishing (EPUB3 / Prepress)',
  'AI Training Data Solutions & RLHF Annotation',
  'Other Custom Academic Outsourcing',
];

const departments = [
  {
    name: 'Academic Solutions & RFP Desk',
    email: 'solutions@vaidikedu.com',
    desc: 'For new institutional partnerships, RFPs, custom curriculum proposals, and pilot scopes.',
    response: 'Within 4 Hours',
  },
  {
    name: 'Online Tutoring Operations',
    email: 'tutoring@vaidikedu.com',
    desc: 'For school district administrators, tutor capacity scheduling, and classroom API integrations.',
    response: 'Within 2 Hours',
  },
  {
    name: 'AI Data & Accessibility Lab',
    email: 'data-lab@vaidikedu.com',
    desc: 'For machine learning dataset annotation pipelines and WCAG 2.2 audit remediation.',
    response: 'Within 4 Hours',
  },
  {
    name: 'Executive & Founder Office',
    email: 'ashish@vaidikedu.com',
    desc: 'Direct escalation to Founder & CEO Ashish Garg for enterprise strategic alliances.',
    response: 'Same Business Day',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    timeline: 'Within 1 Month',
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
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.company.trim()) errs.company = 'Institution or company name is required';
    if (!formData.service) errs.service = 'Please select a primary service interest';
    if (!formData.message.trim()) errs.message = 'Please provide details about your project';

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
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-[#F8FBFA] text-brand-charcoal pb-24 md:pb-32 overflow-x-hidden">
      
      {/* ───────────────────────────────────────────────────────
          1. CONTACT HERO
      ──────────────────────────────────────────────────────── */}
      <section className="relative bg-brand-teal-900 pt-36 pb-20 md:pt-44 md:pb-24 text-white overflow-hidden">
        <div 
          className="absolute -top-20 right-0 w-[50vw] h-[50vw] rounded-full opacity-15 blur-[120px] pointer-events-none bg-brand-mint"
        />
        <div 
          className="absolute bottom-0 left-0 w-[40vw] h-[40vw] rounded-full opacity-10 blur-[100px] pointer-events-none bg-amber-400"
        />

        <div className="max-w-[1240px] mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="clay-badge clay-terracotta">
                Enterprise Consultation
              </span>
              <span className="yellow-sticker">
                <IconSparkle size={12} color="#0A3D3D" />
                <span>RAPID 4-HOUR SLA</span>
              </span>
            </div>
            <h1 
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Start Your Educational Partnership
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl leading-relaxed">
              Connect with our solutions architects at our Noida global headquarters. We will prepare a detailed operational feasibility review, delivery schedule, and pricing structure tailored to your institution.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-bold text-brand-mint">
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">24-Hour Scope Delivery</span>
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">Dedicated Project Lead</span>
              <span className="clay-badge bg-brand-teal-800 text-brand-mint border-brand-teal-500">Strict Mutual NDA Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          2. MAIN FORM & HEADQUARTERS GRID
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="clay-surface bg-white p-8 sm:p-12">
              <span className="clay-badge clay-teal text-[10px] mb-4">
                Inquiry & Scope Submission
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-teal-900 mb-2" style={{ fontFamily: 'var(--font-syne)' }}>
                Request an Institutional Proposal
              </h2>
              <p className="text-xs text-brand-charcoal/70 mb-8 leading-relaxed">
                Tell us about your learning platform, curriculum scale, or tutoring requirements. All submissions are covered by our standard non-disclosure policy.
              </p>

              {submitted ? (
                <div className="clay-surface clay-teal p-8 text-center text-white my-8">
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                    <IconCheck size={28} color="#FFFFFF" />
                  </div>
                  <h3 className="text-2xl font-bold font-syne mb-2">Proposal Request Received</h3>
                  <p className="text-xs text-white/90 leading-relaxed max-w-md mx-auto">
                    Thank you for reaching out. Our Senior Solutions Lead in Noida will review your requirements and follow up with a customized scope outline within 4 business hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', company: '', service: '', timeline: 'Within 1 Month', message: '' }); }}
                    className="clay-button bg-white text-brand-teal-900 text-xs font-bold mt-6"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-brand-teal-900 uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Jordan Bennett"
                        className={`w-full p-3.5 rounded-xl border text-xs font-medium text-brand-charcoal focus:outline-none transition-colors ${
                          errors.name ? 'border-red-500 bg-red-50/20' : 'border-black/15 bg-white focus:border-brand-teal-500'
                        }`}
                      />
                      {errors.name && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-brand-teal-900 uppercase tracking-wider mb-2">
                        Work / Institutional Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jordan@institution.edu"
                        className={`w-full p-3.5 rounded-xl border text-xs font-medium text-brand-charcoal focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500 bg-red-50/20' : 'border-black/15 bg-white focus:border-brand-teal-500'
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Company & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-brand-teal-900 uppercase tracking-wider mb-2">
                        Institution or Organization *
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Oxford Learning Systems"
                        className={`w-full p-3.5 rounded-xl border text-xs font-medium text-brand-charcoal focus:outline-none transition-colors ${
                          errors.company ? 'border-red-500 bg-red-50/20' : 'border-black/15 bg-white focus:border-brand-teal-500'
                        }`}
                      />
                      {errors.company && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.company}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-brand-teal-900 uppercase tracking-wider mb-2">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 019-2834"
                        className="w-full p-3.5 rounded-xl border border-black/15 bg-white text-xs font-medium text-brand-charcoal focus:outline-none focus:border-brand-teal-500"
                      />
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-brand-teal-900 uppercase tracking-wider mb-2">
                      Primary Service Requirement *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={`w-full p-3.5 rounded-xl border text-xs font-medium text-brand-charcoal focus:outline-none transition-colors ${
                        errors.service ? 'border-red-500 bg-red-50/20' : 'border-black/15 bg-white focus:border-brand-teal-500'
                      }`}
                    >
                      <option value="">Select Primary Domain...</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.service}</p>}
                  </div>

                  {/* Implementation Timeline */}
                  <div>
                    <label className="block text-xs font-bold text-brand-teal-900 uppercase tracking-wider mb-2">
                      Target Launch / Rollout Timeline
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['Immediate (1-2 wks)', 'Within 1 Month', 'Next Quarter', 'Exploring Feasibility'].map((time) => (
                        <button
                          type="button"
                          key={time}
                          onClick={() => setFormData({ ...formData, timeline: time })}
                          className={`p-2.5 rounded-xl border text-[11px] font-bold text-center transition-all cursor-pointer ${
                            formData.timeline === time
                              ? 'bg-brand-teal-800 text-white border-brand-teal-800 shadow-xs'
                              : 'bg-white text-brand-charcoal/70 border-black/10 hover:bg-brand-cream'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Scope Details */}
                  <div>
                    <label className="block text-xs font-bold text-brand-teal-900 uppercase tracking-wider mb-2">
                      Project Scope & Specifications *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe target grade bands, subject disciplines, estimated question count, LMS platforms, or any specific state standards..."
                      className={`w-full p-3.5 rounded-xl border text-xs font-medium text-brand-charcoal focus:outline-none transition-colors ${
                        errors.message ? 'border-red-500 bg-red-50/20' : 'border-black/15 bg-white focus:border-brand-teal-500'
                      }`}
                    />
                    {errors.message && <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="clay-yellow-button yellow-halo w-full sm:w-auto !py-3.5 !px-10 text-xs uppercase tracking-wider font-extrabold cursor-pointer"
                    >
                      {loading ? (
                        <span>Processing Request...</span>
                      ) : (
                        <>
                          <IconBolt size={15} color="#0A3D3D" />
                          <span>Transmit Proposal Request</span>
                          <IconArrowRight size={14} />
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

          {/* Right Column: Headquarters, Location & Response Matrix (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Global HQ Card */}
            <div className="clay-surface bg-white p-7">
              <span className="clay-badge clay-navy text-white text-[10px] mb-4">
                Operational Headquarters
              </span>
              <h3 className="text-xl font-bold text-brand-teal-900 mb-2" style={{ fontFamily: 'var(--font-syne)' }}>
                Vaidik Eduservices Private Limited
              </h3>
              <p className="text-xs text-brand-charcoal/70 leading-relaxed mb-6">
                Our main delivery campus is centrally located in Noida, Delhi NCR, India, operating 24 hours daily to maintain seamless coordination with partner institutions across timezones.
              </p>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-teal-500/10 flex items-center justify-center shrink-0">
                    <IconLocation size={14} color="#0A3D3D" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-teal-900 block">Registered Campus:</span>
                    <span className="text-brand-charcoal/75 leading-relaxed">
                      House No. C-183, Alpha-1, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh 201306, India
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-teal-500/10 flex items-center justify-center shrink-0">
                    <IconPhone size={14} color="#0A3D3D" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-teal-900 block">Direct Line:</span>
                    <a href="tel:01204346727" className="text-brand-teal-700 font-semibold hover:underline">
                      0120-434-6727 / +91-120-434-6727
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-teal-500/10 flex items-center justify-center shrink-0">
                    <IconMail size={14} color="#0A3D3D" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-teal-900 block">General Inquiries:</span>
                    <a href="mailto:info@vaidikedu.com" className="text-brand-teal-700 font-semibold hover:underline">
                      info@vaidikedu.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Escalation Matrix */}
            <div className="clay-surface clay-navy p-7 text-white">
              <span className="clay-badge clay-ochre text-brand-teal-900 text-[10px] mb-3">
                Direct Contact Matrix
              </span>
              <h4 className="text-lg font-bold font-syne mb-2">
                Specialized Department Desks
              </h4>
              <p className="text-xs text-white/80 leading-relaxed mb-6">
                Routing directly to specialized department leads accelerates technical scoping and non-disclosure execution.
              </p>

              <div className="space-y-4">
                {departments.map((dept) => (
                  <div key={dept.name} className="p-3.5 rounded-xl bg-white/10 border border-white/10">
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-brand-mint">{dept.name}</span>
                      <span className="clay-yellow-badge !text-[9px] !py-0.5 !px-2">
                        <IconBolt size={9} color="#0A3D3D" />
                        <span>{dept.response}</span>
                      </span>
                    </div>
                    <p className="text-[11px] text-white/75 leading-tight mb-2">{dept.desc}</p>
                    <a href={`mailto:${dept.email}`} className="text-xs font-semibold text-white underline hover:text-brand-mint">
                      {dept.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ───────────────────────────────────────────────────────
          3. OFFICE HOURS & TIMEZONE COVERAGE
      ──────────────────────────────────────────────────────── */}
      <section className="max-w-[1240px] mx-auto px-6 py-20">
        <div className="clay-surface bg-white p-8 sm:p-12 text-center max-w-3xl mx-auto">
          <span className="clay-badge clay-terracotta mb-4">
            Continuous Operational Coverage
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-brand-teal-900 mb-3" style={{ fontFamily: 'var(--font-syne)' }}>
            Serving Clients Across All Global Timezones
          </h3>
          <p className="text-xs sm:text-sm text-brand-charcoal/70 leading-relaxed mb-6">
            While our administrative office operates Monday through Friday from 9:00 AM to 7:00 PM IST, our dedicated tutoring and content production shifts maintain 24/7 continuous cycles covering US Eastern (EST), Pacific (PST), British Summer Time (BST), and Australian Eastern (AEST).
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-cream border border-brand-teal-500/20 text-xs font-bold text-brand-teal-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Delivery Operations Active Now</span>
          </div>
        </div>
      </section>

    </main>
  );
}
