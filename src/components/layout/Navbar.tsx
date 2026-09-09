'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VaidikLogo, IconMenu, IconClose, IconArrowRight } from '@/components/icons';

const navLinks = [
  { href: '/', label: 'Overview' },
  { href: '/courses', label: 'Capabilities & Services' },
  { href: '/about', label: 'Institutional Profile' },
  { href: '/resources', label: 'Research & Standards' },
  { href: '/contact', label: 'Consultation & RFPs' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={`sticky top-0 w-full z-50 bg-[#FAFBF9]/95 backdrop-blur-md border-b transition-colors duration-200 ${
        isScrolled ? 'border-[#0A3D3D]/15 shadow-xs bg-[#FAFBF9]/98' : 'border-[#0A3D3D]/10'
      }`}>
        <div className="max-w-[1360px] mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Institutional Brand Lockup */}
          <Link href="/" className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-[#2AA6A6] focus-visible:outline-none rounded">
            <VaidikLogo size={32} showText={true} />
            <div className="hidden sm:block pl-3 border-l border-[#0A3D3D]/15">
              <span className="block text-[10px] font-bold tracking-widest text-[#0D5C5C] uppercase">
                EST. 2018 • NOIDA HQ
              </span>
              <span className="block text-[9px] font-medium text-[#111827]/60 tracking-wider">
                B2B Educational Outsourcing
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-semibold tracking-wider transition-colors py-1 relative focus-visible:ring-2 focus-visible:ring-[#2AA6A6] focus-visible:outline-none rounded ${
                    isActive 
                      ? 'text-[#0A3D3D] font-bold' 
                      : 'text-[#111827]/70 hover:text-[#0A3D3D]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#0A3D3D]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions & Procurement CTA */}
          <div className="flex items-center gap-4">
            <Link 
              href="/contact" 
              className="hidden xl:inline-flex text-xs font-medium text-[#111827]/70 hover:text-[#0A3D3D] transition-colors"
            >
              Client SLA Portal
            </Link>

            <Link 
              href="/contact" 
              className="btn-signal-yellow text-xs !py-2.5 !px-5 uppercase tracking-wider font-extrabold hidden sm:inline-flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#082020] focus-visible:outline-none"
            >
              <span>Request Consultation</span>
              <IconArrowRight size={13} />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-[#0A3D3D] hover:bg-black/5 rounded transition-colors focus-visible:ring-2 focus-visible:ring-[#2AA6A6] focus-visible:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div 
        className={`fixed inset-0 z-40 bg-[#072626]/95 backdrop-blur-md lg:hidden transition-all duration-300 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-full px-8 pt-24 pb-12 flex flex-col justify-between max-w-sm ml-auto bg-[#0A3D3D] text-white">
          <nav className="flex flex-col gap-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#7EDCCA]">
              Navigation
            </span>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-lg font-medium transition-colors ${
                    isActive ? 'text-[#FFE600] font-bold' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 border-t border-white/10 space-y-4">
            <p className="text-xs text-white/70 leading-relaxed">
              House No. C-183, Alpha-1, Greater Noida, UP 201306, India
            </p>
            <Link
              href="/contact"
              className="btn-signal-yellow w-full text-center block text-xs uppercase tracking-wider font-bold !py-3"
            >
              Request Consultation
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
