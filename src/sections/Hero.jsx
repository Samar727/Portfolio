import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowDownRight, ArrowDown } from 'lucide-react';
import { siteMeta } from '../data/portfolio';
import SplitTextReveal from '../components/SplitTextReveal';

gsap.registerPlugin(ScrollTrigger);

const formatJaipurTime = () => {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return null;
  }
};

const Hero = () => {
  const [localTime, setLocalTime] = useState(formatJaipurTime);
  const sectionRef = useRef(null);
  const glowRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLocalTime(formatJaipurTime());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Subtle scroll-driven parallax drift on lighting & content
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      tl.to(glowRef.current, { yPercent: 22, ease: 'none' }, 0).to(
        contentRef.current,
        { yPercent: -8, opacity: 0.35, ease: 'none' },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-subtle-grid border-b border-[rgba(148,163,184,0.15)] overflow-x-clip"
    >
      {/* Very subtle radial slate lighting at top center */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 bg-radial-slate will-change-transform"
        aria-hidden="true"
      />

      {/* Subtle architectural frame lines */}
      <div
        className="pointer-events-none absolute inset-0 max-w-6xl mx-auto border-x border-[rgba(148,163,184,0.06)] hidden lg:block"
        aria-hidden="true"
      />

      <div
        ref={contentRef}
        className="relative max-w-6xl mx-auto px-6 sm:px-8 pt-24 pb-20 sm:pt-32 sm:pb-24 md:pt-36 md:pb-28 will-change-transform"
      >
        <div className="max-w-4xl">
          {/* Minimal availability indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm border border-[rgba(148,163,184,0.18)] bg-[#0D0D0D]/90 mb-10"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
              {siteMeta.availability}
            </span>
          </motion.div>

          {/* Split-Text Reveal Headline with GSAP Pointer Drift */}
          <SplitTextReveal
            text="Building Digital Experiences That Work."
            as="h1"
            className="text-4xl sm:text-6xl lg:text-[74px] font-semibold tracking-[-0.04em] leading-[1.03] text-[#F5F5F5]"
            delay={0.06}
            stagger={0.018}
            duration={0.68}
            driftStrength={10}
          />

          {/* Role & concise introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 max-w-xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
              {siteMeta.name} &mdash; {siteMeta.role}
            </p>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              Full stack and mobile developer crafting fast web platforms, cross-platform apps, and custom Shopify storefronts with clean architecture and restrained design.
            </p>
          </motion.div>

          {/* Two CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, 'projects')}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#F5F5F5] text-[#080808] text-sm font-medium hover:bg-white transition-all duration-150"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-sm border border-[rgba(148,163,184,0.25)] bg-[#0D0D0D] text-[#F5F5F5] text-sm font-medium hover:border-[rgba(148,163,184,0.5)] hover:bg-[#111318] transition-all duration-150"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-4 h-4 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#F5F5F5]" />
            </a>
          </motion.div>
        </div>

        {/* Bottom quiet metadata row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="mt-20 sm:mt-24 pt-8 border-t border-[rgba(148,163,184,0.12)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs items-end"
        >
          <div className="flex flex-col gap-1">
            <span className="font-mono uppercase tracking-[0.14em] text-[#94A3B8]/65">Focus</span>
            <span className="text-[#F5F5F5]">Web Apps, Mobile &amp; Shopify</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono uppercase tracking-[0.14em] text-[#94A3B8]/65">Base</span>
            <span className="text-[#F5F5F5] tabular-nums">
              {siteMeta.location}
              {localTime && (
                <span className="text-[#94A3B8] font-mono ml-2 text-[11px]">
                  {localTime} IST
                </span>
              )}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono uppercase tracking-[0.14em] text-[#94A3B8]/65">Education</span>
            <span className="text-[#F5F5F5]">{siteMeta.education}</span>
          </div>
          <div className="hidden lg:flex justify-end">
            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, 'about')}
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8] hover:text-[#F5F5F5] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
