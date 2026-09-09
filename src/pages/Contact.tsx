import { PageTransition } from '../components/PageTransition';
import { AnimatedSection } from '../components/AnimatedSection';
import { ArrowRight, CheckCircle2, Building2, Mail, Phone, MapPin, ShieldCheck, Clock } from 'lucide-react';
import { useState } from 'react';

const serviceOptions = [
  'Online Tutoring Services (High-Dosage)',
  'Educational Content Solutions & Question Banks',
  'Instructional Design & E-Learning (SCORM/xAPI)',
  'Curriculum Development & Standards Crosswalking',
  'Assessment Development & Psychometrics (IRT)',
  'Accessibility Remediation (WCAG 2.2 AAA / VPAT)',
  'E-Book Publishing (EPUB3 Conversion)',
  'AI Training Data Solutions & RLHF Annotation',
  'Custom Enterprise Outsourcing Scope',
];

const departments = [
  {
    name: 'Academic Solutions & RFP Desk',
    email: 'solutions@vaidikedu.com',
    desc: 'For new institutional partnerships, custom curriculum proposals, and pilot scopes.',
    response: 'Within 4 Hours',
  },
  {
    name: 'Online Tutoring Operations Desk',
    email: 'tutoring@vaidikedu.com',
    desc: 'For school district administrators, tutor capacity scheduling, and classroom APIs.',
    response: 'Within 2 Hours',
  },
  {
    name: 'AI Data & Accessibility Lab',
    email: 'data-lab@vaidikedu.com',
    desc: 'For machine learning dataset annotation pipelines and WCAG 2.2 AAA audits.',
    response: 'Within 4 Hours',
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: serviceOptions[0],
    timeline: 'Within 1 Month',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.trim()) {
      errs.email = 'Institutional email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!form.company.trim()) errs.company = 'Institution or organization name is required';
    if (!form.message.trim()) errs.message = 'Please provide details regarding your scope or volume';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 600);
  };

  return (
    <PageTransition>
      <section className="pt-36 pb-20 px-6 bg-primary min-h-[90vh] relative">
        <div className="max-w-7xl mx-auto">
          
          <AnimatedSection className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-subtle bg-secondary text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] mb-4">
              <Clock className="w-3.5 h-3.5" />
              <span>Guaranteed 4-Hour Response SLA</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-sans font-extrabold tracking-tight text-primary mb-4 leading-tight">
              Start Your Educational Partnership.
            </h1>
            <p className="text-secondary text-base sm:text-lg leading-relaxed">
              Connect with our solutions architects at our Noida global delivery headquarters. We evaluate your curriculum scope, volume requirements, and timeline under bilateral mutual NDA.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Form (7 cols) */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-12 rounded-[36px] bg-secondary border border-subtle shadow-sm">
                
                <div className="flex items-center justify-between pb-6 mb-8 border-b border-subtle">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">
                      Request an Institutional Proposal
                    </h2>
                    <p className="text-xs text-secondary mt-1">
                      All inquiries are protected by standard bilateral confidentiality.
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-[var(--accent)]/10 text-[var(--accent)] uppercase">
                    RFP Desk
                  </span>
                </div>

                {status === 'success' ? (
                  <div className="p-8 rounded-2xl bg-primary border border-subtle text-center my-6">
                    <div className="w-14 h-14 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-2">Proposal Request Received</h3>
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed max-w-md mx-auto mb-6">
                      Thank you. Your inquiry has been logged with our Academic Solutions Lead in Noida. You will receive an initial feasibility and scope outline within 4 business hours.
                    </p>
                    <button
                      onClick={() => {
                        setStatus('idle');
                        setForm({
                          name: '',
                          email: '',
                          phone: '',
                          company: '',
                          service: serviceOptions[0],
                          timeline: 'Within 1 Month',
                          message: '',
                        });
                      }}
                      className="px-6 py-2.5 rounded-full text-xs font-bold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Dr. Eleanor Vance"
                          className="w-full p-3.5 rounded-xl border border-subtle bg-primary text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)]"
                        />
                        {errors.name && <p className="text-red-500 text-[11px] mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                          Institutional Email *
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="e.vance@university.edu"
                          className="w-full p-3.5 rounded-xl border border-subtle bg-primary text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)]"
                        />
                        {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                          Institution / Company *
                        </label>
                        <input
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="School District / Publisher / EdTech"
                          className="w-full p-3.5 rounded-xl border border-subtle bg-primary text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)]"
                        />
                        {errors.company && <p className="text-red-500 text-[11px] mt-1">{errors.company}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                          Phone Number (Optional)
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+1 (555) 000-0000"
                          className="w-full p-3.5 rounded-xl border border-subtle bg-primary text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                          Practice of Interest *
                        </label>
                        <select
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full p-3.5 rounded-xl border border-subtle bg-primary text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)]"
                        >
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                          Estimated Timeline
                        </label>
                        <select
                          value={form.timeline}
                          onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                          className="w-full p-3.5 rounded-xl border border-subtle bg-primary text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)]"
                        >
                          <option value="Immediate / Within 30 Days">Immediate / Within 30 Days</option>
                          <option value="Upcoming Academic Term">Upcoming Academic Term</option>
                          <option value="Long-Term RFP / Next Academic Year">Long-Term RFP / Next Academic Year</option>
                          <option value="Exploratory Pilot">Exploratory Pilot</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                        Project Scope & Volume Requirements *
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Briefly outline your volume requirements, grade levels, or upcoming procurement deadline..."
                        className="w-full p-3.5 rounded-xl border border-subtle bg-primary text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)]"
                      />
                      {errors.message && <p className="text-red-500 text-[11px] mt-1">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-4 px-6 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-sm font-bold tracking-wide hover:opacity-90 transition-opacity shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <span>{status === 'submitting' ? 'Transmitting Scope...' : 'Submit Institutional Scope for Review'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

              </div>
            </div>

            {/* Right Column: Address & Department Desks (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Campus Address Card */}
              <div className="p-8 rounded-[36px] bg-secondary border border-subtle shadow-sm">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-xs font-bold text-[var(--accent)] mb-4">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Global Headquarters</span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4">
                  Vaidik Delivery Centers
                </h3>
                <div className="space-y-4 text-xs sm:text-sm text-secondary">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-primary">Operations Center:</div>
                      <div>A-47, Sector 2, Noida, Uttar Pradesh, India</div>
                      <div className="mt-1 font-bold text-primary">Registered Campus:</div>
                      <div>House No. C-183, Alpha-1, Greater Noida, UP 201306</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-subtle">
                    <Phone className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-primary">Telephone Switchboard:</div>
                      <a href="tel:01204346727" className="font-mono hover:text-[var(--accent)]">
                        0120-434-6727
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-subtle">
                    <Mail className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-primary">General Inquiries:</div>
                      <a href="mailto:info@vaidikedu.com" className="font-mono hover:text-[var(--accent)]">
                        info@vaidikedu.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Department Desks */}
              <div className="p-8 rounded-[36px] bg-secondary border border-subtle shadow-sm">
                <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-4">
                  Direct Department Routing
                </h4>
                <div className="space-y-4">
                  {departments.map((d) => (
                    <div key={d.name} className="p-4 rounded-2xl bg-primary border border-subtle">
                      <div className="flex items-center justify-between text-xs font-bold text-primary mb-1">
                        <span>{d.name}</span>
                        <span className="text-[10px] text-[var(--accent)]">{d.response}</span>
                      </div>
                      <a href={`mailto:${d.email}`} className="text-xs font-mono text-[var(--accent)] hover:underline block mb-1">
                        {d.email}
                      </a>
                      <p className="text-[11px] text-secondary leading-relaxed">{d.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>
    </PageTransition>
  );
}
