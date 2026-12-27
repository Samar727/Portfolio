import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  Maximize2,
  X,
} from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { projects } from '../data/portfolio';

const categories = ['All', 'Web', 'Mobile', 'Shopify'];

const ProjectLightbox = ({ project, slide, setSlide, onClose }) => {
  const hasMultiple = project.images.length > 1;

  const handlePrev = useCallback(() => {
    setSlide((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  }, [project.images.length, setSlide]);

  const handleNext = useCallback(() => {
    setSlide((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  }, [project.images.length, setSlide]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') handlePrev();
      if (hasMultiple && e.key === 'ArrowRight') handleNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, hasMultiple, handlePrev, handleNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot preview`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-6 sm:px-8 h-16 border-b border-[rgba(148,163,184,0.15)] shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-[#94A3B8] uppercase tracking-[0.12em]">
            {project.category}
          </span>
          <span className="text-[#94A3B8]/40">/</span>
          <h3 className="text-sm font-medium text-[#F5F5F5] truncate">
            {project.title}
          </h3>
          {hasMultiple && (
            <span className="font-mono text-xs text-[#94A3B8] tabular-nums ml-2">
              {String(slide + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[rgba(148,163,184,0.2)] text-xs font-mono uppercase tracking-[0.1em] text-[#94A3B8] hover:text-[#F5F5F5] hover:border-[rgba(148,163,184,0.45)] transition-colors cursor-pointer"
          aria-label="Close preview"
        >
          <span>Esc</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center p-6 sm:p-10 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous screenshot"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-[#111318] border border-[rgba(148,163,184,0.25)] text-[#F5F5F5] hover:border-[rgba(148,163,184,0.55)] transition-colors cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={project.images[slide]}
          alt={`${project.title} screenshot ${slide + 1}`}
          className="max-h-full max-w-full object-contain border border-[rgba(148,163,184,0.15)] bg-[#0D0D0D]"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next screenshot"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-[#111318] border border-[rgba(148,163,184,0.25)] text-[#F5F5F5] hover:border-[rgba(148,163,184,0.55)] transition-colors cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Dots for Multi-Image */}
      {hasMultiple && (
        <div
          className="h-14 border-t border-[rgba(148,163,184,0.12)] flex items-center justify-center gap-2 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {project.images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSlide(idx)}
              aria-label={`View screenshot ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                slide === idx
                  ? 'w-6 bg-[#F5F5F5]'
                  : 'w-1.5 bg-[#94A3B8]/40 hover:bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

const ProjectCard = ({ project, index, onOpenLightbox }) => {
  const [slide, setSlide] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const hasMultiple = project.images.length > 1;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setSlide((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setSlide((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className="group card-spotlight bg-[#111318] border border-[rgba(148,163,184,0.15)] hover:border-[rgba(148,163,184,0.34)] transition-colors duration-200 flex flex-col"
    >
      {/* Clean Screenshot Frame */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D0D0D] border-b border-[rgba(148,163,184,0.15)] cursor-zoom-in"
        onClick={() => onOpenLightbox(project, slide)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenLightbox(project, slide);
          }
        }}
        aria-label={`Inspect ${project.title} screenshot`}
      >
        <img
          src={project.images[slide]}
          alt={`${project.title} screenshot ${slide + 1}`}
          loading="lazy"
          className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
            project.isMobileShot ? 'object-contain py-3 px-4' : 'object-cover object-top'
          }`}
        />

        {/* Subtle expand icon cue */}
        <span
          className="absolute top-3 right-3 w-7 h-7 inline-flex items-center justify-center rounded-sm bg-[#080808]/80 border border-[rgba(148,163,184,0.2)] text-[#94A3B8] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          aria-hidden="true"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </span>

        {/* Subtle multi-image carousel controls (visible on mobile touch, hover on desktop) */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label={`Previous ${project.title} screenshot`}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-sm bg-[#080808]/85 border border-[rgba(148,163,184,0.25)] text-[#F5F5F5] sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:border-[rgba(148,163,184,0.55)] transition-all cursor-pointer z-10"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={`Next ${project.title} screenshot`}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-sm bg-[#080808]/85 border border-[rgba(148,163,184,0.25)] text-[#F5F5F5] sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:border-[rgba(148,163,184,0.55)] transition-all cursor-pointer z-10"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 inset-x-0 flex items-center justify-between px-3 pointer-events-none">
              <div className="flex items-center gap-1 pointer-events-auto">
                {project.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlide(idx);
                    }}
                    aria-label={`Go to ${project.title} screenshot ${idx + 1}`}
                    className={`h-1 rounded-full transition-all cursor-pointer ${
                      slide === idx
                        ? 'w-4 bg-[#F5F5F5]'
                        : 'w-1.5 bg-[#94A3B8]/50 hover:bg-[#F5F5F5]/80'
                    }`}
                  />
                ))}
              </div>

              <span className="px-2 py-0.5 rounded-sm bg-[#080808]/85 border border-[rgba(148,163,184,0.2)] font-mono text-[10px] text-[#94A3B8] tabular-nums">
                {slide + 1} / {project.images.length}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 sm:p-7 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-[#94A3B8]/70 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="h-px w-3 bg-[rgba(148,163,184,0.25)]" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                {project.category}
              </span>
            </div>
            <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
              {project.title}
            </h3>
          </div>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="mt-1 p-1.5 text-[#94A3B8] hover:text-[#F5F5F5] transition-colors"
            >
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>

        <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-sm border border-[rgba(148,163,184,0.14)] bg-[#0D0D0D] font-mono text-[11px] text-[#94A3B8]"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Optional expandable key features */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mb-6 pt-4 border-t border-[rgba(148,163,184,0.12)] space-y-2"
            >
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="text-xs text-[#94A3B8] flex items-start gap-2.5 leading-relaxed"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[#94A3B8] shrink-0" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* Footer links */}
        <div className="mt-auto pt-5 border-t border-[rgba(148,163,184,0.12)] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8] hover:text-[#F5F5F5] transition-colors cursor-pointer"
          >
            {expanded ? (
              <>
                <Minus className="w-3.5 h-3.5" />
                <span>Hide Details</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Details</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-[#F5F5F5] transition-colors"
              >
                <FiGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F5F5] hover:text-white transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#94A3B8]" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = projects.filter(
    (project) => filter === 'All' || project.category === filter
  );

  const handleOpenLightbox = (project, slide) => {
    setLightbox({ project, slide });
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-28 bg-[#080808] border-b border-[rgba(148,163,184,0.15)]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="03"
              label="Selected Projects"
              title="Work shipped to production."
              subtitle="A selection of web platforms, cross-platform mobile apps, and custom Shopify storefronts. Click any preview to inspect full size."
            />
          </div>

          {/* Minimal filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-6 border-b border-[rgba(148,163,184,0.15)] pb-2 self-start md:self-auto"
          >
            {categories.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`relative pb-2 -mb-[9px] text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active ? 'text-[#F5F5F5]' : 'text-[#94A3B8] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                  {active && (
                    <motion.span
                      layoutId="projectFilterUnderline"
                      className="absolute inset-x-0 bottom-0 h-px bg-[#F5F5F5]"
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onOpenLightbox={handleOpenLightbox}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <ProjectLightbox
            project={lightbox.project}
            slide={lightbox.slide}
            setSlide={(updater) =>
              setLightbox((prev) =>
                prev
                  ? {
                      ...prev,
                      slide:
                        typeof updater === 'function'
                          ? updater(prev.slide)
                          : updater,
                    }
                  : null
              )
            }
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
