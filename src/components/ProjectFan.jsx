import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ArrowUpRight, X } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { projects } from '../data/portfolio';

// Build strictly ONE card per unique project
const buildUniqueProjectPools = () => {
  const desk = [];
  const phone = [];

  for (const project of projects) {
    const card = {
      id: project.id,
      name: project.title,
      category: project.category,
      subtitle: project.subtitle,
      description: project.description,
      tech: project.tech,
      github: project.github,
      live: project.live,
      kind: project.isMobileShot ? 'phone' : 'desk',
      // Always use exactly ONE primary image per project
      src: project.images[0],
    };

    if (project.isMobileShot) {
      phone.push(card);
    } else {
      desk.push(card);
    }
  }

  return { desk, phone };
};

const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Symmetrical 7-slot non-overlapping fan:
// [edge desk] — [outer desk] — [phone] — [CENTER desk] — [phone] — [outer desk] — [edge desk]
// Strictly 5 unique desktop + 2 unique mobile projects (zero duplicates).
const createInitialHand = (desk, phone) => {
  const pick = (arr, id) => arr.find((c) => c.id === id);
  const used = new Set();

  const take = (card, fallbackPool) => {
    if (card && !used.has(card.id)) {
      used.add(card.id);
      return card;
    }
    const next = fallbackPool.find((c) => !used.has(c.id));
    if (next) {
      used.add(next.id);
      return next;
    }
    return null;
  };

  return [
    take(pick(desk, 'ankit-portfolio'), desk), // far-left peek
    take(pick(desk, 'taxsync'), desk), // left desk
    take(pick(phone, 'payzen'), phone), // left phone
    take(pick(desk, 'aiengage'), desk), // center hero desk
    take(pick(phone, 'astro'), phone), // right phone
    take(pick(desk, 'broadcastly'), desk), // right desk
    take(pick(desk, 'sonyvision'), desk), // far-right peek
  ].filter(Boolean);
};

// Shuffle a fresh hand of 5 unique desk + 2 unique mobile projects (never repeats a project in the same hand)
const dealRandomHand = (desk, phone) => {
  const d = shuffle(desk);
  const p = shuffle(phone);
  return [d[0], d[1], p[0], d[2], p[1], d[3], d[4]].filter(Boolean);
};

// Compute exact non-overlapping X positions, arc Y offsets, and rotations
const computeFanLayout = (hand, viewportWidth) => {
  let deskW = 340;
  let phoneW = 132;
  let gap = 34;

  if (viewportWidth < 640) {
    deskW = 220;
    phoneW = 92;
    gap = 18;
  } else if (viewportWidth < 1024) {
    deskW = 270;
    phoneW = 108;
    gap = 24;
  } else if (viewportWidth < 1280) {
    deskW = 305;
    phoneW = 120;
    gap = 28;
  }

  const widths = hand.map((c) => (c.kind === 'desk' ? deskW : phoneW));
  const mid = (hand.length - 1) / 2; // 3 for 7 cards

  // Place center card at x = 0, then march outward left & right with exact gap
  const positions = new Array(hand.length).fill(0);
  const midIdx = Math.floor(mid);

  for (let i = midIdx + 1; i < hand.length; i += 1) {
    positions[i] = positions[i - 1] + widths[i - 1] / 2 + gap + widths[i] / 2;
  }
  for (let i = midIdx - 1; i >= 0; i -= 1) {
    positions[i] = positions[i + 1] - widths[i + 1] / 2 - gap - widths[i] / 2;
  }

  return hand.map((_, i) => {
    const delta = i - midIdx; // -3 .. +3
    const absDelta = Math.abs(delta);
    const y = absDelta === 0 ? 0 : absDelta === 1 ? 8 : absDelta === 2 ? 26 : 54;
    const rotate = delta * 2.4;
    const zIndex = 30 - absDelta * 4;
    return {
      x: positions[i],
      y,
      rotate,
      zIndex,
      width: widths[i],
    };
  });
};

const ProjectFan = () => {
  const { desk, phone } = useMemo(() => buildUniqueProjectPools(), []);
  const [hand, setHand] = useState(() => createInitialHand(desk, phone));
  const [dealCount, setDealCount] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const [handOffsetX, setHandOffsetX] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const containerRef = useRef(null);

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const layout = useMemo(
    () => computeFanLayout(hand, viewportWidth),
    [hand, viewportWidth]
  );

  useEffect(() => {
    if (!selectedCard) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedCard]);

  const handleDealAgain = () => {
    setHoveredIndex(null);
    setHand(dealRandomHand(desk, phone));
    setDealCount((c) => c + 1);
  };

  const handlePointerMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    setHandOffsetX(-nx * 24);
  };

  const handlePointerLeave = () => {
    setHandOffsetX(0);
    setHoveredIndex(null);
  };

  // Gentle horizontal push amount when parting siblings around the hovered card
  const pushDistance =
    viewportWidth < 640 ? 14 : viewportWidth < 1024 ? 22 : viewportWidth < 1280 ? 30 : 38;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full overflow-hidden pt-12 pb-14 sm:pt-16 sm:pb-16"
    >
      {/* Subtle edge fades so far outer peeking cards dissolve smoothly into #080808 */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 lg:w-28 bg-gradient-to-r from-[#080808] to-transparent z-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 lg:w-28 bg-gradient-to-l from-[#080808] to-transparent z-40"
        aria-hidden="true"
      />

      {/* Fanned Cards Track */}
      <div
        className="relative mx-auto flex items-center justify-center h-[260px] sm:h-[310px] lg:h-[350px] transition-transform duration-500 ease-out"
        style={{ transform: `translateX(${handOffsetX}px)` }}
      >
        <AnimatePresence mode="popLayout">
          {hand.map((card, index) => {
            const slot = layout[index];
            const isHovered = hoveredIndex === index;
            const isDesk = card.kind === 'desk';

            // Part neighboring cards left/right away from the hovered card
            let pushX = 0;
            if (hoveredIndex !== null && index !== hoveredIndex) {
              const direction = index < hoveredIndex ? -1 : 1;
              const distance = Math.abs(index - hoveredIndex);
              pushX = direction * (distance === 1 ? pushDistance : pushDistance * 0.85);
            }

            return (
              <motion.button
                key={`${dealCount}-${card.id}`}
                type="button"
                initial={{
                  opacity: 0,
                  y: slot.y + 52,
                  x: slot.x * 0.65,
                  rotate: slot.rotate * 1.35,
                  scale: 0.92,
                }}
                animate={{
                  opacity: 1,
                  x: slot.x + pushX,
                  y: isHovered ? slot.y - 26 : slot.y,
                  rotate: isHovered ? 0 : slot.rotate,
                  scale: isHovered ? 1.06 : 1,
                }}
                exit={{
                  opacity: 0,
                  y: slot.y + 36,
                  scale: 0.92,
                  transition: { duration: 0.16 },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                  mass: 0.8,
                  delay: hoveredIndex !== null ? 0 : index * 0.035,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                onClick={() => setSelectedCard(card)}
                style={{
                  zIndex: isHovered ? 50 : slot.zIndex,
                  width: `${slot.width}px`,
                }}
                className={`absolute origin-bottom cursor-pointer group focus:outline-none ${
                  isDesk ? 'aspect-[16/10] rounded-xl' : 'aspect-[9/19] rounded-[20px]'
                }`}
                aria-label={`Preview ${card.name}`}
              >
                {/* Floating Pill Label Above Card on Hover */}
                <span
                  className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#111318] border border-[rgba(148,163,184,0.35)] text-[11px] font-medium text-[#F5F5F5] whitespace-nowrap shadow-xl transition-all duration-200 ${
                    isHovered
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-1.5'
                  }`}
                >
                  {card.name}
                </span>

                {/* Card Surface */}
                <div
                  className={`w-full h-full overflow-hidden border transition-colors duration-200 bg-[#0D0D0D] ${
                    isDesk ? 'rounded-xl' : 'rounded-[20px] p-1 bg-[#111318]'
                  } ${
                    isHovered
                      ? 'border-[rgba(148,163,184,0.58)] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.88)]'
                      : 'border-[rgba(148,163,184,0.2)] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.75)]'
                  }`}
                >
                  <img
                    src={card.src}
                    alt={`${card.name} preview`}
                    draggable={false}
                    className={`w-full h-full object-cover object-top ${
                      isDesk ? 'rounded-lg' : 'rounded-[15px]'
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Bottom Bar with "Deal again" */}
      <div className="relative z-40 max-w-6xl mx-auto px-6 sm:px-8 mt-6 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]/65 hidden sm:inline">
          Click any frame to inspect &mdash; {projects.length} unique projects in deck
        </span>
        <button
          type="button"
          onClick={handleDealAgain}
          className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111318] border border-[rgba(148,163,184,0.22)] hover:border-[rgba(148,163,184,0.48)] hover:bg-[#171a21] text-xs font-medium text-[#F5F5F5] shadow-lg transition-all duration-150 active:scale-95 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#94A3B8]" />
          <span>Deal again</span>
        </button>
      </div>

      {/* Quick Preview Modal on Card Click */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedCard(null)}
            className="fixed inset-0 z-50 bg-[#080808]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCard.name} project preview`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#111318] border border-[rgba(148,163,184,0.22)] rounded-sm overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(148,163,184,0.15)]">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                    {selectedCard.category}
                  </span>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#F5F5F5] truncate">
                    {selectedCard.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCard(null)}
                  className="p-2 text-[#94A3B8] hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Screenshot Preview */}
              <div className="bg-[#0D0D0D] flex items-center justify-center p-4 sm:p-6 max-h-[58vh] overflow-hidden border-b border-[rgba(148,163,184,0.15)]">
                <img
                  src={selectedCard.src}
                  alt={selectedCard.name}
                  className="max-h-[52vh] w-auto max-w-full object-contain rounded-sm border border-[rgba(148,163,184,0.15)]"
                />
              </div>

              {/* Details & Links */}
              <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5 max-w-xl">
                  {selectedCard.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-sm border border-[rgba(148,163,184,0.14)] bg-[#0D0D0D] font-mono text-[10px] text-[#94A3B8]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {selectedCard.github && (
                    <a
                      href={selectedCard.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-[rgba(148,163,184,0.22)] text-xs text-[#F5F5F5] hover:border-[rgba(148,163,184,0.5)] transition-colors"
                    >
                      <FiGithub className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {selectedCard.live && (
                    <a
                      href={selectedCard.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-sm bg-[#F5F5F5] text-[#080808] text-xs font-medium hover:bg-white transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectFan;
