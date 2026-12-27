import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks, siteMeta } from '../data/portfolio';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      let current = '';

      for (const link of navLinks) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-[#080808]/92 backdrop-blur-md border-[rgba(148,163,184,0.16)]'
          : 'bg-[#080808]/75 backdrop-blur-sm border-[rgba(148,163,184,0.08)]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
        {/* Left: Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group text-sm sm:text-[15px] font-semibold tracking-[-0.02em] text-[#F5F5F5] hover:text-white transition-colors flex items-center gap-2.5"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-sm border border-[rgba(148,163,184,0.28)] bg-[#111318] font-mono text-[10px] font-medium text-[#F5F5F5] group-hover:border-[rgba(148,163,184,0.55)] transition-colors">
            {siteMeta.monogram}
          </span>
          <span>{siteMeta.name}</span>
        </a>

        {/* Right: Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'text-[#F5F5F5]'
                    : 'text-[#94A3B8] hover:text-[#F5F5F5]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navActiveIndicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[2px] h-px bg-[#F5F5F5]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-2 -mr-2 text-[#94A3B8] hover:text-[#F5F5F5] transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Subtle 1px scroll progress bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute bottom-[-1px] left-0 right-0 h-px bg-gradient-to-r from-[#94A3B8]/30 via-[#94A3B8] to-[#F5F5F5]/80 pointer-events-none"
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="md:hidden overflow-hidden border-t border-[rgba(148,163,184,0.15)] bg-[#0D0D0D]"
          >
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`py-3 text-sm border-b border-[rgba(148,163,184,0.08)] last:border-b-0 transition-colors ${
                      isActive
                        ? 'text-[#F5F5F5] font-medium'
                        : 'text-[#94A3B8] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
