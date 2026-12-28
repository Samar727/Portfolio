import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { siteMeta } from '../data/portfolio';
import SplitTextReveal from '../components/SplitTextReveal';
import SketchRewriteText from '../components/SketchRewriteText';
import ProjectFan from '../components/ProjectFan';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(glowRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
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

      {/* Hero Editorial Intro */}
      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 pt-16 pb-6 sm:pt-24 sm:pb-8 text-center flex flex-col items-center">
        {/* Minimal availability indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-sm border border-[rgba(148,163,184,0.18)] bg-[#0D0D0D]/90 mb-8"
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
          className="max-w-4xl text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.04em] leading-[1.04] text-[#F5F5F5]"
          delay={0.06}
          stagger={0.016}
          duration={0.64}
          driftStrength={8}
        />

        {/* Role & concise introduction */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-col items-center gap-3 max-w-xl"
        >
          <SketchRewriteText
            text={`${siteMeta.name} — ${siteMeta.role}`}
            className="font-mono text-xs uppercase tracking-[0.16em]"
          />
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Crafting fast web platforms, cross-platform mobile apps, and custom Shopify storefronts with clean architecture.
          </p>
        </motion.div>

        {/* Two CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#projects"
            onClick={(e) => handleScrollTo(e, 'projects')}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#F5F5F5] text-[#080808] text-sm font-medium hover:bg-white transition-all duration-150"
          >
            <span>View Projects</span>
            <ArrowDownRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-[rgba(148,163,184,0.25)] bg-[#0D0D0D] text-[#F5F5F5] text-sm font-medium hover:border-[rgba(148,163,184,0.5)] hover:bg-[#111318] transition-all duration-150"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-4 h-4 text-[#94A3B8] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#F5F5F5]" />
          </a>
        </motion.div>
      </div>

      {/* Full-Bleed Fanned Featured Projects Deck */}
      <ProjectFan />
    </section>
  );
};

export default Hero;
