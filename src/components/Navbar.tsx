import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';
import { 
  ChevronDown, 
  Video, 
  FileText, 
  Star, 
  Search, 
  GraduationCap, 
  BookOpen, 
  HelpCircle, 
  Shield, 
  Users, 
  FileSearch,
  BookMarked,
  Sparkles,
  Layers,
  FileCheck2,
  Cpu,
  Eye,
  BookCopy,
  Menu,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinks = [
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services', isDropdown: true },
    { path: '/resources', label: 'Resources', isResourcesDropdown: true },
  ];

  const serviceLinks = [
    { icon: Video, title: 'Online Tutoring', desc: '1-on-1 and small-cohort high-dosage academic delivery', tab: 'tutoring' },
    { icon: BookMarked, title: 'Educational Content', desc: 'Standards-aligned curriculum & Bloom\'s Taxonomy question banks', tab: 'content' },
    { icon: Layers, title: 'Instructional Design', desc: 'ADDIE/SAM, Storyline 360, and interactive SCORM/xAPI modules', tab: 'instructional' },
    { icon: GraduationCap, title: 'Curriculum Development', desc: 'Scope-and-sequence planning & competency frameworks', tab: 'curriculum' },
    { icon: FileCheck2, title: 'Assessment Development', desc: 'Psychometric IRT item authoring & distractor analysis', tab: 'assessment' },
    { icon: BookCopy, title: 'E-Book Publishing', desc: 'Reflowable/fixed EPUB3 conversion & academic prepress', tab: 'ebook' },
    { icon: Eye, title: 'Accessibility Services', desc: 'WCAG 2.2 AAA audits, MathML & screen reader compliance', tab: 'accessibility' },
    { icon: Cpu, title: 'AI Data Solutions', desc: 'Human-in-the-loop RLHF annotation & hallucination audits', tab: 'ai' },
  ];

  const resourceLinks = [
    { icon: Shield, title: 'Data quality', desc: 'Rigorous validation for frontier AI models', tab: 'Data quality' },
    { icon: Users, title: 'Domain Experts', desc: 'Verified professionals across Medicine, Law, and more', tab: 'Domain Experts' },
    { icon: Search, title: 'Audience Finder', desc: 'Pinpoint exactly the demographic your project requires', tab: 'Audience Finder' },
    { icon: GraduationCap, title: 'Academic research', desc: 'Trusted by top universities for behavioral studies', tab: 'Academic research' },
    { icon: FileSearch, title: 'Managed Services', desc: 'Expert program managers handle data collection', tab: 'Managed Services' },
    { icon: BookOpen, title: 'Guides & Tutorials', desc: 'Step-by-step guides for creating and managing projects', tab: 'Guides & Tutorials' },
    { icon: FileText, title: 'Articles', desc: 'Expand your knowledge with insightful reads', tab: 'Articles' },
    { icon: HelpCircle, title: 'FAQ & Help', desc: 'Answers to common questions about platform mechanics', tab: 'FAQ & Help' },
    { icon: Star, title: 'Case studies', desc: 'Our showcase of customer success stories', path: '/resources/casestudy' }
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setResourcesOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  return (
    <header 
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out flex justify-center',
        scrolled ? 'pt-4 px-4' : 'pt-0 px-0'
      )}
    >
      <div 
        className={clsx(
          'transition-all duration-500 ease-out flex items-center justify-between relative overflow-visible',
          scrolled 
            ? 'w-full max-w-5xl bg-[var(--bg-glass)] backdrop-blur-lg border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.06)] shadow-sm rounded-full py-2.5 px-6 md:px-8' 
            : 'w-full max-w-7xl bg-transparent border-transparent py-6 px-6 md:px-8 rounded-none'
        )}
      >
        {/* Exact logo handling as specified: untouched, object-contain, sized to nav height */}
        <Link to="/" className="z-50 transition-opacity flex items-center gap-3"> 
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center h-11 relative group transition-all duration-300"> 
            <img 
              src="/vaidik-logo.png" 
              alt="Vaidik Eduservices" 
              className="h-full w-auto object-contain brightness-100 dark:brightness-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)]" 
            /> 
            <span className="font-sans font-extrabold text-sm tracking-widest text-[var(--text-primary)] hidden sm:inline-block ml-1">
              VAIDIK
            </span>
          </motion.div> 
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 relative">
          <Link
            to="/about"
            className={clsx(
              'text-[12px] font-semibold transition-colors relative px-2 py-1',
              location.pathname === '/about' ? 'text-primary font-bold' : 'text-secondary hover:text-primary'
            )}
          >
            About
          </Link>

          {/* Services Mega Menu Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services"
              className={clsx(
                'text-[12px] font-semibold transition-colors relative px-2 py-1 flex items-center gap-1',
                location.pathname === '/services' || servicesOpen ? 'text-primary font-bold' : 'text-secondary hover:text-primary'
              )}
            >
              Services
              <ChevronDown className={clsx("w-3 h-3 transition-transform duration-300", servicesOpen ? "rotate-180" : "")} />
            </Link>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full -left-48 mt-4 w-[780px] p-6 bg-white dark:bg-[#0A2424] rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.08)] z-50 grid grid-cols-2 gap-4"
                >
                  {serviceLinks.map((item, idx) => (
                    <Link
                      key={idx}
                      to={`/services?tab=${item.tab}`}
                      className="group flex flex-col gap-1.5 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-700 dark:text-gray-300 group-hover:bg-[var(--accent)] group-hover:text-white transition-colors shrink-0">
                          <item.icon className="w-5 h-5" />
                        </div>
                        <h4 className="text-sm font-semibold text-primary">{item.title}</h4>
                      </div>
                      <p className="text-xs text-secondary leading-relaxed pl-[3.25rem]">{item.desc}</p>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Resources Mega Menu Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <Link
              to="/resources"
              className={clsx(
                'text-[12px] font-semibold transition-colors relative px-2 py-1 flex items-center gap-1',
                location.pathname === '/resources' || resourcesOpen ? 'text-primary font-bold' : 'text-secondary hover:text-primary'
              )}
            >
              Resources
              <ChevronDown className={clsx("w-3 h-3 transition-transform duration-300", resourcesOpen ? "rotate-180" : "")} />
            </Link>
            
            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full -left-48 mt-4 w-[800px] p-6 bg-white dark:bg-[#0A2424] rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.08)] z-50 grid grid-cols-3 gap-6"
                >
                  {resourceLinks.map((item, idx) => {
                    const linkDest = item.path || `/resources?tab=${encodeURIComponent(item.tab || '')}`;
                    return (
                      <Link
                        key={idx}
                        to={linkDest}
                        className="group flex flex-col gap-2 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-700 dark:text-gray-300 group-hover:bg-[var(--accent)] group-hover:text-white transition-colors shrink-0">
                            <item.icon className="w-5 h-5" />
                          </div>
                          <h4 className="text-sm font-semibold text-primary">{item.title}</h4>
                        </div>
                        <p className="text-xs text-secondary leading-relaxed pl-[3.25rem]">{item.desc}</p>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* CTA Button & ThemeToggle */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <Link 
            to="/contact" 
            className="bg-[var(--text-primary)] text-[var(--bg-primary)] px-5 py-2.5 rounded-full text-[13px] font-bold tracking-wide hover:opacity-90 transition-opacity shadow-sm"
          >
            Request Proposal
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex md:hidden items-center gap-3 z-50">
          <ThemeToggle />
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-primary focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 mt-3 p-6 bg-white dark:bg-[#0A2424] rounded-3xl shadow-xl border border-[rgba(0,0,0,0.06)] dark:border-[rgba(255,255,255,0.08)] flex flex-col gap-4 md:hidden z-50"
            >
              <Link to="/about" className="text-base font-semibold text-primary py-2 border-b border-subtle">
                About Us
              </Link>
              <Link to="/services" className="text-base font-semibold text-primary py-2 border-b border-subtle">
                Services & Practices (8)
              </Link>
              <Link to="/resources" className="text-base font-semibold text-primary py-2 border-b border-subtle">
                Resources & Research
              </Link>
              <Link to="/resources/casestudy" className="text-base font-semibold text-primary py-2 border-b border-subtle">
                Case Studies
              </Link>
              <Link to="/contact" className="text-base font-semibold text-primary py-2">
                Contact & Proposals
              </Link>
              <Link 
                to="/contact" 
                className="w-full bg-[var(--text-primary)] text-[var(--bg-primary)] py-3 rounded-full text-center text-sm font-bold mt-2"
              >
                Request Proposal
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
