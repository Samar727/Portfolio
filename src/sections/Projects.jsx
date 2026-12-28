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

const handleSpotlightMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

/* Minimal Fullscreen Lightbox Modal */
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
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} screenshot preview`}
      onClick={onClose}
    >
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
                slide === idx ? 'w-6 bg-[#F5F5F5]' : 'w-1.5 bg-[#94A3B8]/40 hover:bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

/* Reusable Action Row (Details / GitHub / Live Demo) */
const ProjectActions = ({ project, expanded, onToggleExpand }) => (
  <div className="mt-auto pt-5 border-t border-[rgba(148,163,184,0.12)] flex items-center justify-between gap-4">
    <button
      type="button"
      onClick={onToggleExpand}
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
);

/* Minimal Browser Chrome Frame for Web & Shopify Cards */
const BrowserFrame = ({ project, onOpenLightbox }) => (
  <div
    className="group/frame relative overflow-hidden rounded-t-sm border border-[rgba(148,163,184,0.18)] bg-[#080808] cursor-zoom-in"
    onClick={() => onOpenLightbox(project, 0)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onOpenLightbox(project, 0);
      }
    }}
    aria-label={`Inspect ${project.title} screenshot`}
  >
    {/* Minimal window chrome strip */}
    <div className="h-7 px-3 flex items-center justify-between border-b border-[rgba(148,163,184,0.12)] bg-[#0D0D0D]">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-[rgba(148,163,184,0.28)]" />
        <span className="w-2 h-2 rounded-full bg-[rgba(148,163,184,0.18)]" />
        <span className="w-2 h-2 rounded-full bg-[rgba(148,163,184,0.12)]" />
      </div>
      <span className="font-mono text-[10px] text-[#94A3B8]/60 truncate max-w-[60%]">
        {project.live ? project.live.replace(/^https?:\/\//, '').replace(/\/$/, '') : project.title.toLowerCase().replace(/\s+/g, '')}
      </span>
      <Maximize2 className="w-3 h-3 text-[#94A3B8]/50 group-hover/frame:text-[#F5F5F5] transition-colors" />
    </div>

    <div className="aspect-[16/10] overflow-hidden bg-[#0D0D0D]">
      <img
        src={project.images[0]}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/frame:scale-[1.035]"
      />
    </div>
  </div>
);

/* 1. Flagship Full-Width Horizontal Project Showcase */
const FlagshipProjectCard = ({ project, onOpenLightbox }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleSpotlightMove}
      className="group card-spotlight bg-[#0D0D0D] border border-[rgba(148,163,184,0.15)] hover:border-[rgba(148,163,184,0.3)] transition-colors duration-200 grid grid-cols-1 lg:grid-cols-12"
    >
      {/* Left: Large Browser Preview */}
      <div className="relative z-10 lg:col-span-7 p-6 sm:p-8 lg:p-10 bg-[#0A0B0E] border-b lg:border-b-0 lg:border-r border-[rgba(148,163,184,0.15)] flex items-center">
        <div className="w-full">
          <BrowserFrame project={project} onOpenLightbox={onOpenLightbox} />
        </div>
      </div>

      {/* Right: Editorial Details Panel */}
      <div className="relative z-10 lg:col-span-5 p-7 sm:p-9 lg:p-10 flex flex-col">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="px-2 py-0.5 rounded-sm bg-[#F5F5F5] text-[#080808] font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
              Featured
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
              {project.category}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#94A3B8]/65 tabular-nums">01</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F5]">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-[#94A3B8]/80">{project.subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-sm border border-[rgba(148,163,184,0.14)] bg-[#111318] font-mono text-[11px] text-[#94A3B8]"
            >
              {item}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mt-6 pt-4 border-t border-[rgba(148,163,184,0.12)] space-y-2"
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

        <div className="mt-8 lg:mt-auto">
          <ProjectActions
            project={project}
            expanded={expanded}
            onToggleExpand={() => setExpanded((p) => !p)}
          />
        </div>
      </div>
    </motion.article>
  );
};

/* 2. Standard Browser-Framed Web / Shopify Card */
const WebProjectCard = ({ project, index, onOpenLightbox }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleSpotlightMove}
      className="group card-spotlight bg-[#0D0D0D] hover:bg-[#101217] transition-colors duration-200 p-6 sm:p-7 flex flex-col"
    >
      <div className="relative z-10 mb-6">
        <BrowserFrame project={project} onOpenLightbox={onOpenLightbox} />
      </div>

      <div className="relative z-10 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[11px] text-[#94A3B8]/65 tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="h-px w-3 bg-[rgba(148,163,184,0.22)]" aria-hidden="true" />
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

        <div className="mt-4 mb-6 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-sm border border-[rgba(148,163,184,0.14)] bg-[#111318] font-mono text-[11px] text-[#94A3B8]"
            >
              {item}
            </span>
          ))}
        </div>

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

        <ProjectActions
          project={project}
          expanded={expanded}
          onToggleExpand={() => setExpanded((p) => !p)}
        />
      </div>
    </motion.article>
  );
};

/* 3. Dedicated Mobile Phone Bezel Stage Card */
const MobileProjectCard = ({ project, index, onOpenLightbox }) => {
  const [slide, setSlide] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const hasMultiple = project.images.length > 1;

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
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleSpotlightMove}
      className="group card-spotlight bg-[#0D0D0D] hover:bg-[#101217] transition-colors duration-200 flex flex-col"
    >
      {/* Phone Stage Area */}
      <div className="relative pt-10 pb-10 px-6 bg-[#0A0B0E] border-b border-[rgba(148,163,184,0.12)] flex flex-col items-center justify-center overflow-hidden">
        {/* Soft blurred ambient color glow behind the phone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 bottom-4 h-24 opacity-25 group-hover:opacity-45 transition-opacity duration-300"
          style={{
            maskImage: 'radial-gradient(ellipse 65% 80% at 50% 60%, black 0%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 80% at 50% 60%, black 0%, transparent 100%)',
          }}
        >
          <img
            src={project.images[slide]}
            alt=""
            draggable={false}
            style={{ filter: 'blur(24px) saturate(1.4)' }}
            className="w-full h-full object-cover select-none"
          />
        </div>

        {/* Minimal Phone Bezel */}
        <div
          className="relative z-10 w-[190px] sm:w-[205px] aspect-[9/19] rounded-[28px] p-1.5 bg-[#151820] border border-[rgba(148,163,184,0.28)] group-hover:border-[rgba(148,163,184,0.5)] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.9)] transition-all duration-300 group-hover:-translate-y-1 cursor-zoom-in"
          onClick={() => onOpenLightbox(project, slide)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenLightbox(project, slide);
            }
          }}
          aria-label={`Inspect ${project.title} screenshot ${slide + 1}`}
        >
          {/* Tiny speaker notch */}
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 h-3 rounded-full bg-[#080808] z-20"
          />

          <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#080808]">
            <img
              src={project.images[slide]}
              alt={`${project.title} screen ${slide + 1}`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* Subtle Carousel Arrows for Multi-Screen Apps */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label={`Previous ${project.title} screen`}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 inline-flex items-center justify-center rounded-sm bg-[#111318]/90 border border-[rgba(148,163,184,0.22)] text-[#F5F5F5] hover:border-[rgba(148,163,184,0.55)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label={`Next ${project.title} screen`}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 inline-flex items-center justify-center rounded-sm bg-[#111318]/90 border border-[rgba(148,163,184,0.22)] text-[#F5F5F5] hover:border-[rgba(148,163,184,0.55)] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="relative z-10 mt-5 flex items-center gap-1.5">
              {project.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlide(idx)}
                  aria-label={`Screen ${idx + 1}`}
                  className={`h-1 rounded-full transition-all cursor-pointer ${
                    slide === idx
                      ? 'w-5 bg-[#F5F5F5]'
                      : 'w-1.5 bg-[#94A3B8]/35 hover:bg-[#94A3B8]/70'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 sm:p-7 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
            {project.category}
          </span>
          {hasMultiple && (
            <span className="font-mono text-[10px] text-[#94A3B8]/65 tabular-nums">
              {project.images.length} screens
            </span>
          )}
        </div>

        <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-[#F5F5F5]">
          {project.title}
        </h3>

        <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="px-2 py-0.5 rounded-sm border border-[rgba(148,163,184,0.14)] bg-[#111318] font-mono text-[10px] text-[#94A3B8]"
            >
              {item}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mb-5 pt-4 border-t border-[rgba(148,163,184,0.12)] space-y-2"
            >
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="text-xs text-[#94A3B8] flex items-start gap-2 leading-relaxed"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[#94A3B8] shrink-0" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <ProjectActions
          project={project}
          expanded={expanded}
          onToggleExpand={() => setExpanded((p) => !p)}
        />
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const handleOpenLightbox = (project, slide) => {
    setLightbox({ project, slide });
  };

  const countFor = (cat) =>
    cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;

  // Grouped subsets for the curated "All" editorial showcase
  const flagship = projects[0]; // Broadcastly Web
  const mobileProjects = projects.filter((p) => p.category === 'Mobile');
  const secondaryWebAndShop = projects.filter(
    (p) => p.id !== flagship.id && p.category !== 'Mobile'
  );

  const filteredList = projects.filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-subtle-grid border-b border-[rgba(148,163,184,0.15)] overflow-x-clip"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-slate" aria-hidden="true" />

      {/* Architectural frame lines matching Hero, About, Stack */}
      <div
        className="pointer-events-none absolute inset-0 max-w-6xl mx-auto border-x border-[rgba(148,163,184,0.06)] hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        {/* Header + Filter Tabs with Live Counts */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-16">
          <div className="[&>div]:mb-0">
            <SectionHeader
              index="03"
              label="Selected Projects"
              title="Work shipped to production."
              subtitle="Flagship web platforms, mobile apps in interactive phone frames, and custom Shopify storefronts."
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-6 border-b border-[rgba(148,163,184,0.15)] pb-2.5 self-start md:self-auto"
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
                  className={`relative pb-2.5 -mb-[11px] inline-flex items-baseline gap-1.5 font-mono text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active ? 'text-[#F5F5F5]' : 'text-[#94A3B8] hover:text-[#F5F5F5]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-[10px] text-[#94A3B8]/60 tabular-nums">
                    {countFor(category)}
                  </span>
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

        {/* Curated Editorial Layout for "All" */}
        {filter === 'All' ? (
          <div className="space-y-12 sm:space-y-16">
            {/* 1. Flagship Full-Width Showcase */}
            <FlagshipProjectCard project={flagship} onOpenLightbox={handleOpenLightbox} />

            {/* 2. Dedicated Mobile App Studio Stage */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  Mobile Applications
                </span>
                <span className="h-px flex-1 max-w-[140px] sm:max-w-xs bg-[rgba(148,163,184,0.15)]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.15)]">
                {mobileProjects.map((project, idx) => (
                  <MobileProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onOpenLightbox={handleOpenLightbox}
                  />
                ))}
              </div>
            </div>

            {/* 3. Web Platforms & Shopify Storefronts Hairline Grid */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  Web Platforms &amp; E-Commerce
                </span>
                <span className="h-px flex-1 max-w-[140px] sm:max-w-xs bg-[rgba(148,163,184,0.15)]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.15)]">
                {secondaryWebAndShop.map((project, idx) => (
                  <WebProjectCard
                    key={project.id}
                    project={project}
                    index={idx + 1}
                    onOpenLightbox={handleOpenLightbox}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : filter === 'Mobile' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.15)]">
            {filteredList.map((project, idx) => (
              <MobileProjectCard
                key={project.id}
                project={project}
                index={idx}
                onOpenLightbox={handleOpenLightbox}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[rgba(148,163,184,0.15)] border border-[rgba(148,163,184,0.15)]">
            {filteredList.map((project, idx) => (
              <WebProjectCard
                key={project.id}
                project={project}
                index={idx}
                onOpenLightbox={handleOpenLightbox}
              />
            ))}
          </div>
        )}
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
                        typeof updater === 'function' ? updater(prev.slide) : updater,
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
