'use client';

import React from 'react';
import Link from 'next/link';
import { VaidikLogo, IconLinkedIn, IconTwitter, IconMail, IconArrowRight } from '@/components/icons';

const footerLinks = {
  practices: [
    { label: 'High-Dosage Tutoring', href: '/courses#tutoring' },
    { label: 'Educational Content & Question Banks', href: '/courses#content' },
    { label: 'Instructional Design (SCORM/xAPI)', href: '/courses#instructional' },
    { label: 'Curriculum Development & Mapping', href: '/courses#curriculum' },
    { label: 'Assessment & Psychometrics', href: '/courses#assessment' },
    { label: 'Accessibility Remediation (WCAG 2.2)', href: '/courses#accessibility' },
    { label: 'E-Book Publishing (EPUB3)', href: '/courses#ebook' },
    { label: 'AI Data Solutions & RLHF', href: '/courses#ai' },
  ],
  company: [
    { label: 'Institutional Profile', href: '/about' },
    { label: 'History & Chronology', href: '/about' },
    { label: 'Cognitive Lab & Research', href: '/about' },
    { label: 'Noida Campus & Desks', href: '/contact' },
    { label: 'Careers & SME Network', href: '/contact' },
  ],
  resources: [
    { label: 'Research Monographs', href: '/resources' },
    { label: 'Operational Case Studies', href: '/resources' },
    { label: 'WCAG 2.2 Compliance Guide', href: '/resources' },
    { label: 'Bloom\'s Taxonomy Matrix', href: '/resources' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#072626] text-white border-t border-white/10 relative overflow-hidden">
      
      {/* Subtle Architectural Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#2AA6A6 1px, transparent 1px), linear-gradient(90deg, #2AA6A6 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-[1320px] mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top Procurement Prompt Strip */}
        <div className="py-12 border-b border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-xs font-bold text-[#FFE600] uppercase tracking-widest mb-1.5 font-mono">
              INSTITUTIONAL ENGAGEMENT // EST. 2018
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal font-serif text-white">
              Ready to scale your institutional learning capacity?
            </h3>
            <p className="text-white/70 text-sm mt-1 max-w-xl">
              Initiate a confidential scoping conversation with our academic directors. Scopes delivered within 48 business hours under bilateral NDA.
            </p>
          </div>

          <Link
            href="/contact"
            className="btn-signal-yellow text-sm shrink-0"
          >
            <span>Request Scoping Consultation</span>
            <IconArrowRight size={16} />
          </Link>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-16">
          
          {/* Brand & Accreditation Column (5 cols) */}
          <div className="lg:col-span-5 pr-0 lg:pr-8">
            <div className="flex items-center gap-3 mb-4">
              <VaidikLogo size={36} />
              <div>
                <span className="text-xl font-extrabold tracking-wider text-white leading-none font-serif block">
                  VAIDIK
                </span>
                <span className="text-[0.625rem] font-bold tracking-[0.14em] text-[#5CC9B5] uppercase block mt-0.5">
                  EDUSERVICES // EST. 2018
                </span>
              </div>
            </div>

            <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-6 max-w-sm">
              Accredited B2B educational outsourcing partner to publishers, universities, school districts, and EdTech platforms. 400+ vetted subject matter experts operating from our Noida global delivery center.
            </p>

            {/* Certifications Badge Row */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-[0.625rem] font-bold px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/80">
                ISO 9001:2015 CERTIFIED
              </span>
              <span className="text-[0.625rem] font-bold px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/80">
                WCAG 2.2 AAA AUDITED
              </span>
              <span className="text-[0.625rem] font-bold px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/80">
                CLEAN-ROOM NDA
              </span>
            </div>

            {/* Social / Contact Icons */}
            <div className="flex items-center gap-2.5">
              {[
                { icon: <IconLinkedIn size={16} />, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: <IconTwitter size={16} />, label: 'Twitter', href: 'https://twitter.com' },
                { icon: <IconMail size={16} />, label: 'Email', href: 'mailto:info@vaidikedu.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-8 h-8 rounded border border-white/10 text-white/70 hover:text-white hover:border-[#FFE600] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Practice Areas (4 cols) */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold text-[#5CC9B5] uppercase tracking-wider mb-4 font-mono">
              Core Practice Areas
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              {footerLinks.practices.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional & Resources (3 cols) */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h4 className="text-xs font-bold text-[#5CC9B5] uppercase tracking-wider mb-3 font-mono">
                Organization
              </h4>
              <ul className="flex flex-col gap-2 text-xs">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-[#5CC9B5] uppercase tracking-wider mb-3 font-mono">
                Knowledge & Standards
              </h4>
              <ul className="flex flex-col gap-2 text-xs">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Architectural Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} Vaidik Eduservices Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[0.6875rem]">
            <span>House No. C-183, Alpha-1, Greater Noida, UP 201306, India</span>
            <span>•</span>
            <span className="font-mono">Switchboard: 0120-434-6727</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
