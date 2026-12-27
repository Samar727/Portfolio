import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { siteMeta } from '../data/portfolio';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteMeta.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteMeta.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-subtle-grid overflow-x-clip"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-slate" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs text-[#94A3B8] tracking-wider">05</span>
            <span className="h-px w-8 bg-[rgba(148,163,184,0.25)]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
              Contact
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-[#F5F5F5] leading-[1.08] max-w-3xl">
            Have a project in mind? Let&apos;s build something solid.
          </h2>

          <p className="mt-6 text-base text-[#94A3B8] max-w-xl leading-relaxed">
            Currently available for freelance projects, full-stack web builds, mobile apps, and developer roles.
          </p>

          {/* Direct Email Row */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${siteMeta.email}`}
              className="group inline-flex items-center gap-2.5 text-lg sm:text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5] border-b border-[rgba(148,163,184,0.35)] hover:border-[#F5F5F5] pb-1 transition-colors"
            >
              <span>{siteMeta.email}</span>
              <ArrowUpRight className="w-5 h-5 text-[#94A3B8] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[rgba(148,163,184,0.2)] bg-[#111318] font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8] hover:text-[#F5F5F5] hover:border-[rgba(148,163,184,0.4)] transition-colors cursor-pointer"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[#F5F5F5]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-12 pt-8 border-t border-[rgba(148,163,184,0.15)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-8">
              <a
                href={siteMeta.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#F5F5F5] transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href={siteMeta.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#F5F5F5] transition-colors"
              >
                <FiLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]/70">
              {siteMeta.location}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
