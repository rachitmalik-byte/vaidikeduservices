'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VaidikLogo, IconMenu, IconClose, IconSparkle, IconBolt } from '@/components/icons';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/courses', label: 'Services' },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact Us' },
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
      <header className={`floating-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="h-full px-5 md:px-7 flex items-center justify-between">
          {/* Logo with complete official lockup */}
          <Link href="/" className="flex items-center gap-2 group relative z-50">
            <VaidikLogo size={32} showText={true} />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/70 backdrop-blur-md px-2 py-1 rounded-full border border-brand-teal-500/10 shadow-xs">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all duration-300 ${
                    isActive 
                      ? 'bg-brand-teal-700 text-white shadow-xs' 
                      : 'text-brand-charcoal/70 hover:text-brand-teal-800 hover:bg-brand-teal-500/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA + Actions */}
          <div className="flex items-center gap-3">
            <div className="yellow-sticker hidden xl:inline-flex !py-1 !px-2.5 !text-[10px]">
              <IconSparkle size={11} color="#0A3D3D" />
              <span>2026 EDTECH LEADER</span>
            </div>

            <Link 
              href="/contact" 
              className="hidden lg:inline-flex text-xs font-bold text-brand-teal-800 hover:text-brand-teal-500 transition-colors px-2 py-1"
            >
              Client Portal
            </Link>

            <Link 
              href="/contact" 
              className="clay-yellow-button !py-2 !px-4 !text-xs !font-bold tracking-wide uppercase hidden sm:inline-flex"
            >
              <IconBolt size={13} color="#0A3D3D" />
              <span>Get Started</span>
            </Link>

            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden relative z-50 p-2 text-brand-teal-800 hover:bg-black/5 rounded-full transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-brand-teal-900/90 backdrop-blur-md md:hidden transition-all duration-500 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="h-full flex flex-col items-center justify-center gap-6">
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-2xl font-bold tracking-wide transition-all duration-300 ${
                  isActive ? 'text-brand-mint' : 'text-white/70 hover:text-white'
                } ${isMobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                style={{ 
                  fontFamily: 'var(--font-syne)',
                  transitionDelay: `${idx * 70}ms`
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={`btn-premium-primary mt-4 ${isMobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={{ transitionDelay: `${navLinks.length * 70}ms` }}
          >
            Get Started
          </Link>
        </nav>
      </div>
    </>
  );
}
