import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { experience } from '../data/portfolio';

const Journey = () => {
  return (
    <section
      id="experience"
      className="py-24 sm:py-28 bg-[#0D0D0D] border-b border-[rgba(148,163,184,0.15)]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeader
          index="04"
          label="Experience"
          title="Timeline and progression."
          subtitle="Education, freelance client work, and independent software engineering milestones."
        />

        <div className="border-t border-[rgba(148,163,184,0.15)] divide-y divide-[rgba(148,163,184,0.15)]">
          {experience.map((item, idx) => (
            <motion.div
              key={`${item.period}-${item.role}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group relative py-7 sm:py-8 px-3 -mx-3 rounded-sm hover:bg-[#111318]/60 transition-colors duration-200 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              {/* Date */}
              <div className="md:col-span-2 flex items-center gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[rgba(148,163,184,0.35)] group-hover:bg-[#F5F5F5] transition-colors shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-[#94A3B8] group-hover:text-[#F5F5F5] tracking-[0.12em] tabular-nums transition-colors">
                  {item.period}
                </span>
              </div>

              {/* Role & Company */}
              <div className="md:col-span-4">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-[#F5F5F5]">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm text-[#94A3B8]">{item.company}</p>
              </div>

              {/* Summary */}
              <div className="md:col-span-6">
                <p className="text-sm text-[#94A3B8] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
