import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Layers, Smartphone, Terminal } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import CornerStickmen from '../components/CornerStickmen';
import { highlights, siteMeta } from '../data/portfolio';

const capabilities = [
  {
    index: '01',
    icon: Layers,
    title: 'Full-Stack Architecture',
    detail:
      'End-to-end engineering from responsive React frontends to Node.js APIs, auth flows, and clean database design.',
  },
  {
    index: '02',
    icon: Smartphone,
    title: 'Cross-Platform Mobile',
    detail:
      'Fluid Android and iOS apps built with Flutter and React Native, complete with wallets, payments, and real-time views.',
  },
  {
    index: '03',
    icon: Terminal,
    title: 'Problem Solving & Delivery',
    detail:
      'Turning ambiguous requirements into fast, maintainable products and custom Shopify storefronts built to last.',
  },
];

const handleSpotlightMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const AnimatedMetric = ({ value, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const numericTarget = parseInt(value, 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');
  const [display, setDisplay] = useState(numericTarget);

  useEffect(() => {
    if (!isInView || numericTarget === 0) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let frame = 0;
    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * numericTarget));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, numericTarget]);

  return (
    <div
      ref={ref}
      onMouseMove={handleSpotlightMove}
      className="card-spotlight bg-[#0D0D0D] hover:bg-[#101217] transition-colors duration-200 px-7 py-8 sm:px-9 sm:py-10 flex flex-col justify-between gap-3"
    >
      <span className="relative z-10 text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#F5F5F5] tabular-nums">
        {display}
        <span className="text-[#94A3B8]">{suffix}</span>
      </span>
      <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
        {label}
      </span>
    </div>
  );
};

const About = () => {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-subtle-grid border-b border-[rgba(148,163,184,0.15)] overflow-x-clip"
    >
      {/* Subtle radial slate lighting echoing the Hero */}
      <div
        className="pointer-events-none absolute inset-0 bg-radial-slate-soft"
        aria-hidden="true"
      />

      {/* Architectural frame lines matching Hero */}
      <div
        className="pointer-events-none absolute inset-0 max-w-6xl mx-auto border-x border-[rgba(148,163,184,0.06)] hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeader
          index="01"
          label="About"
          title="Engineering with clarity and intent."
          subtitle="A sharp look at who I am, how I build, and what I bring to every project."
        />

        {/* Hairline Editorial Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative border border-[rgba(148,163,184,0.15)] bg-[rgba(148,163,184,0.15)] grid gap-px"
        >
          {/* Cute white stickmen vignette perched on the top-right corner */}
          <CornerStickmen className="hidden sm:block" />

          {/* Row 1: Primary Bio + Snapshot Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-px">
            {/* Bio Cell */}
            <div
              onMouseMove={handleSpotlightMove}
              className="lg:col-span-8 card-spotlight bg-[#0D0D0D] hover:bg-[#101217] transition-colors duration-200 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8"
            >
              <div className="relative z-10 space-y-5">
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  Introduction
                </span>
                <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-[1.28] text-[#F5F5F5] max-w-2xl">
                  I&apos;m {siteMeta.name} &mdash; a Full Stack &amp; Mobile Developer building digital products that feel crisp, fast, and reliable.
                </h3>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                  Currently pursuing a BCA first year at University Commerce College in Jaipur, I spend most of my time shipping real software across web platforms, Flutter and React Native apps, and custom Shopify storefronts. I favor simple architecture, strong fundamentals, and interfaces without clutter.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-2 pt-2">
                {['React & Next.js', 'Node.js & APIs', 'Flutter & React Native', 'Shopify Liquid'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-sm border border-[rgba(148,163,184,0.14)] bg-[#111318] font-mono text-[11px] text-[#94A3B8]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Identity / Snapshot Cell */}
            <div
              onMouseMove={handleSpotlightMove}
              className="lg:col-span-4 card-spotlight bg-[#111318] p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 pb-5 mb-5 border-b border-[rgba(148,163,184,0.14)]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                    Snapshot
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F5F5]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    Open
                  </span>
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]/70">
                      Base
                    </dt>
                    <dd className="text-[#F5F5F5] text-right">{siteMeta.location}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]/70">
                      Education
                    </dt>
                    <dd className="text-[#F5F5F5] text-right">BCA 1st Year</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]/70">
                      College
                    </dt>
                    <dd className="text-[#F5F5F5] text-right">University Commerce College</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]/70">
                      Focus
                    </dt>
                    <dd className="text-[#F5F5F5] text-right">Web, Mobile &amp; Shopify</dd>
                  </div>
                </dl>
              </div>

              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="relative z-10 group inline-flex items-center justify-between px-4 py-3 rounded-sm border border-[rgba(148,163,184,0.22)] bg-[#0D0D0D] text-xs font-medium text-[#F5F5F5] hover:border-[rgba(148,163,184,0.5)] transition-colors"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>

          {/* Row 2: 3 Large Animated Metric Cells */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px">
            {highlights.map((item) => (
              <AnimatedMetric key={item.label} value={item.value} label={item.label} />
            ))}
          </div>

          {/* Row 3: 3 Core Capability Cells */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  onMouseMove={handleSpotlightMove}
                  className="group card-spotlight bg-[#0D0D0D] hover:bg-[#101217] transition-colors duration-200 p-7 sm:p-8 flex flex-col gap-5"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[rgba(148,163,184,0.18)] bg-[#111318] text-[#94A3B8] group-hover:text-[#F5F5F5] group-hover:border-[rgba(148,163,184,0.38)] transition-colors">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8]/65 tabular-nums">
                      {cap.index}
                    </span>
                  </div>

                  <div className="relative z-10 space-y-2">
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-[#F5F5F5]">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
