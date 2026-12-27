import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { techCategories } from '../data/portfolio';

const Skills = () => {
  return (
    <section
      id="stack"
      className="relative py-24 sm:py-28 bg-subtle-grid border-b border-[rgba(148,163,184,0.15)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-slate-soft" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeader
          index="02"
          label="Tech Stack"
          title="Tools and technologies I work with."
          subtitle="A focused stack across frontend interfaces, backend services, data storage, and commerce tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.15)]">
          {techCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group bg-[#0D0D0D] hover:bg-[#101216] transition-colors duration-200 p-7 sm:p-9 flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="font-mono text-[11px] text-[#94A3B8]/65 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="h-px w-4 bg-[rgba(148,163,184,0.2)]" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]/70 tabular-nums">
                      {String(category.items.length).padStart(2, '0')} items
                    </span>
                  </div>
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-[#F5F5F5]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-sm bg-[#111318] border border-[rgba(148,163,184,0.14)] font-mono text-xs text-[#F5F5F5]/90 hover:border-[rgba(148,163,184,0.42)] hover:text-white transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
