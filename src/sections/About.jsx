import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { highlights } from '../data/portfolio';

const pillars = [
  {
    title: 'Full-Stack Architecture',
    detail: 'End-to-end engineering from responsive React frontends to Node.js APIs and database design.',
  },
  {
    title: 'Cross-Platform Mobile',
    detail: 'Building fluid mobile experiences with Flutter and React Native, complete with payment and auth flows.',
  },
  {
    title: 'Practical Problem Solving',
    detail: 'Shipping real products quickly with clean, maintainable code tailored to business goals.',
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-24 sm:py-28 bg-[#0D0D0D] border-b border-[rgba(148,163,184,0.15)]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeader
          index="01"
          label="About"
          title="Engineering with clarity and intent."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
        >
          {/* Left: Concise Bio */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-lg sm:text-xl text-[#F5F5F5] leading-relaxed font-normal">
              I&apos;m Samar Saini, a Full Stack Developer and BCA second-year student at University Commerce College, Jaipur.
            </p>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
              My work bridges reliable backend systems and minimal, usable interfaces across web platforms, Flutter and React Native mobile apps, and custom Shopify storefronts. I focus on turning ideas into shipped, maintainable software rather than chasing unnecessary complexity.
            </p>

            {/* Minimal stats row */}
            <div className="pt-8 mt-8 border-t border-[rgba(148,163,184,0.15)] grid grid-cols-3 gap-6">
              {highlights.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
                    {item.value}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Key Capabilities */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[rgba(148,163,184,0.15)] border-t border-b border-[rgba(148,163,184,0.15)]">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="py-5 first:pt-5 last:pb-5">
                <h3 className="text-sm font-medium text-[#F5F5F5] mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
