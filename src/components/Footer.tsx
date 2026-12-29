import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-subtle bg-secondary py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-primary text-2xl tracking-tighter mb-4 flex items-center gap-2.5">
            <img src="/vaidik-logo.png" alt="Vaidik Logo" className="h-8 w-auto object-contain" />
            <span className="font-bold tracking-wider text-[var(--text-primary)]">VAIDIK</span>
            <span className="text-xs font-semibold text-[var(--accent)] tracking-[0.2em] uppercase">EDUSERVICES</span>
          </Link>
          <p className="text-secondary max-w-sm text-sm leading-relaxed mb-6">
            B2B education outsourcing partner for publishers, EdTech platforms, K–12 districts, universities, and corporate L&D teams worldwide.
          </p>
          <div className="flex flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider text-secondary">
            <span className="px-2.5 py-1 rounded bg-primary border border-subtle">ISO 9001:2015</span>
            <span className="px-2.5 py-1 rounded bg-primary border border-subtle">WCAG 2.2 AA/AAA</span>
            <span className="px-2.5 py-1 rounded bg-primary border border-subtle">SCORM / xAPI</span>
            <span className="px-2.5 py-1 rounded bg-primary border border-subtle">Section 508</span>
          </div>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary mb-4 opacity-70">Solutions</h4>
          <ul className="space-y-2.5 flex flex-col items-start text-sm">
            <li><Link to="/services?tab=tutoring" className="text-secondary hover:text-[var(--accent)] transition-colors">Online Tutoring</Link></li>
            <li><Link to="/services?tab=content" className="text-secondary hover:text-[var(--accent)] transition-colors">Content Solutions</Link></li>
            <li><Link to="/services?tab=instructional" className="text-secondary hover:text-[var(--accent)] transition-colors">Instructional Design</Link></li>
            <li><Link to="/services?tab=curriculum" className="text-secondary hover:text-[var(--accent)] transition-colors">Curriculum Development</Link></li>
            <li><Link to="/services?tab=assessment" className="text-secondary hover:text-[var(--accent)] transition-colors">Assessment Development</Link></li>
            <li><Link to="/services?tab=accessibility" className="text-secondary hover:text-[var(--accent)] transition-colors">Accessibility Services</Link></li>
            <li><Link to="/services?tab=ai" className="text-secondary hover:text-[var(--accent)] transition-colors">AI Data Solutions</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary mb-4 opacity-70">Company</h4>
          <ul className="space-y-2.5 flex flex-col items-start text-sm">
            <li><Link to="/about" className="text-secondary hover:text-[var(--accent)] transition-colors">About Us</Link></li>
            <li><Link to="/resources" className="text-secondary hover:text-[var(--accent)] transition-colors">Resources & Research</Link></li>
            <li><Link to="/resources/casestudy" className="text-secondary hover:text-[var(--accent)] transition-colors">Case Studies</Link></li>
            <li><Link to="/contact" className="text-secondary hover:text-[var(--accent)] transition-colors">Contact & Proposals</Link></li>
            <li><a href="mailto:info@vaidikedu.com" className="text-secondary hover:text-[var(--accent)] transition-colors">info@vaidikedu.com</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-subtle flex flex-col md:flex-row justify-between items-center text-[11px] font-medium text-secondary opacity-80 gap-4">
        <div>&copy; {new Date().getFullYear()} Vaidik Eduservices Pvt. Ltd. All rights reserved.</div>
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span>A-47, Sector 2, Noida, UP 201301</span>
          <span>•</span>
          <span>Tel: 0120-434-6727</span>
          <span>•</span>
          <span>info@vaidikedu.com</span>
        </div>
      </div>
    </footer>
  );
}
