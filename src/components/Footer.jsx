import { ArrowUp } from 'lucide-react';
import { navLinks, siteMeta } from '../data/portfolio';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[rgba(148,163,184,0.15)] bg-[#080808]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-9 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-xs text-[#94A3B8]">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-sm border border-[rgba(148,163,184,0.22)] bg-[#111318] font-mono text-[9px] text-[#F5F5F5]">
            {siteMeta.monogram}
          </span>
          <span>
            &copy; {new Date().getFullYear()} {siteMeta.name}
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs text-[#94A3B8] hover:text-[#F5F5F5] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[rgba(148,163,184,0.18)] bg-[#0D0D0D] text-xs font-mono uppercase tracking-[0.1em] text-[#94A3B8] hover:text-[#F5F5F5] hover:border-[rgba(148,163,184,0.4)] transition-colors cursor-pointer"
          aria-label="Back to top"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
