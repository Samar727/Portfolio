import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '../components/SectionHeader';
import { techCategories } from '../data/portfolio';

import iconReact from '../assets/icons/react.png';
import iconNextjs from '../assets/icons/nextjs.png';
import iconJavascript from '../assets/icons/javascript.png';
import iconTailwind from '../assets/icons/tailwindcss.png';
import iconHtml from '../assets/icons/html-light.png';
import iconCss from '../assets/icons/css-light.png';
import iconFlutter from '../assets/icons/flutter.png';
import iconNode from '../assets/icons/nodedotjs.png';
import iconExpress from '../assets/icons/express-dark.png';
import iconMongo from '../assets/icons/mongodb.png';
import iconFirebase from '../assets/icons/firebase.png';
import iconGit from '../assets/icons/git.png';
import iconGithub from '../assets/icons/github-light.png';
import iconFigma from '../assets/icons/figma.png';
import iconShopify from '../assets/icons/shopify.png';

gsap.registerPlugin(ScrollTrigger);

// Outward start offsets so the 4 cards begin visibly apart before snapping together
const startOffsets = [
  { x: -38, y: -26, rotate: -1.4 }, // Top-left: Frontend
  { x: 38, y: -26, rotate: 1.4 }, // Top-right: Backend
  { x: -38, y: 26, rotate: 1.1 }, // Bottom-left: Database
  { x: 38, y: 26, rotate: -1.1 }, // Bottom-right: Tools
];

// Curated background icon placements per category (kept subtle & balanced on hover)
const categoryIcons = {
  Frontend: [
    { src: iconReact, alt: 'React', pos: 'right-5 top-5 w-11 h-11 rotate-6', delay: '0ms' },
    { src: iconNextjs, alt: 'Next.js', pos: 'right-20 top-7 w-9 h-9 -rotate-6', delay: '35ms' },
    { src: iconTailwind, alt: 'Tailwind CSS', pos: 'right-7 top-20 w-10 h-10 -rotate-12', delay: '70ms' },
    { src: iconJavascript, alt: 'JavaScript', pos: 'right-24 bottom-5 w-9 h-9 rotate-6', delay: '105ms' },
    { src: iconFlutter, alt: 'Flutter', pos: 'right-6 bottom-5 w-10 h-10 rotate-12', delay: '140ms' },
    { src: iconHtml, alt: 'HTML', pos: 'right-40 top-6 w-8 h-8 -rotate-6', delay: '175ms' },
    { src: iconCss, alt: 'CSS', pos: 'right-40 bottom-6 w-8 h-8 rotate-6', delay: '210ms' },
  ],
  Backend: [
    { src: iconNode, alt: 'Node.js', pos: 'right-6 top-6 w-14 h-14 rotate-6', delay: '0ms' },
    { src: iconExpress, alt: 'Express.js', pos: 'right-24 bottom-6 w-14 h-14 -rotate-6', delay: '50ms' },
  ],
  Database: [
    { src: iconMongo, alt: 'MongoDB', pos: 'right-24 top-8 w-14 h-14 -rotate-6', delay: '0ms' },
    { src: iconFirebase, alt: 'Firebase', pos: 'right-6 bottom-6 w-14 h-14 rotate-6', delay: '50ms' },
  ],
  Tools: [
    { src: iconGit, alt: 'Git', pos: 'right-6 top-6 w-11 h-11 -rotate-6', delay: '0ms' },
    { src: iconGithub, alt: 'GitHub', pos: 'right-24 top-8 w-10 h-10 rotate-6', delay: '40ms' },
    { src: iconFigma, alt: 'Figma', pos: 'right-8 bottom-6 w-10 h-10 rotate-12', delay: '80ms' },
    { src: iconShopify, alt: 'Shopify', pos: 'right-24 bottom-6 w-11 h-11 -rotate-6', delay: '120ms' },
  ],
};

const Skills = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);
  const outerBorderRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);

      gsap.set(outerBorderRef.current, { opacity: 0 });

      cards.forEach((card, i) => {
        const offset = startOffsets[i] || { x: 0, y: 0, rotate: 0 };
        gsap.set(card, { x: offset.x, y: offset.y, rotate: offset.rotate });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: 'top 86%',
          end: 'center 52%',
          scrub: 0.8,
        },
      });

      tl.to(
        cards,
        {
          x: 0,
          y: 0,
          rotate: 0,
          duration: 0.85,
          ease: 'power2.out',
        },
        0
      );

      tl.to(
        outerBorderRef.current,
        {
          opacity: 1,
          duration: 0.2,
          ease: 'none',
        },
        0.72
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="relative py-24 sm:py-28 bg-subtle-grid border-b border-[rgba(148,163,184,0.15)] overflow-x-clip"
    >
      <div className="pointer-events-none absolute inset-0 bg-radial-slate-soft" aria-hidden="true" />

      {/* Architectural frame lines matching Hero & About */}
      <div
        className="pointer-events-none absolute inset-0 max-w-6xl mx-auto border-x border-[rgba(148,163,184,0.06)] hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8">
        <SectionHeader
          index="02"
          label="Tech Stack"
          title="Tools and technologies I work with."
          subtitle="A focused stack across frontend interfaces, backend services, data storage, and commerce tooling."
        />

        {/* Animated 2x2 Grid with Hover Icon Background Reveals */}
        <div ref={gridRef} className="relative">
          {/* Outer frame revealed once the 4 boxes attach */}
          <div
            ref={outerBorderRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px border border-[rgba(148,163,184,0.2)] z-20"
          />

          <div className="grid grid-cols-1 md:grid-cols-2">
            {techCategories.map((category, idx) => {
              const icons = categoryIcons[category.title] || [];

              return (
                <div
                  key={category.title}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="group relative overflow-hidden bg-[#0D0D0D] hover:bg-[#11141B] transition-colors duration-300 p-7 sm:p-9 flex flex-col gap-6 border border-[rgba(148,163,184,0.15)] -mt-px md:-ml-px will-change-transform"
                >
                  {/* Soft hover background tint */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        'radial-gradient(ellipse 75% 85% at 88% 50%, rgba(148,163,184,0.12) 0%, rgba(17,20,27,0.4) 52%, transparent 100%)',
                    }}
                  />

                  {/* Hover Icon Background Collage */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden select-none"
                    style={{
                      maskImage:
                        'linear-gradient(to left, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 38%, rgba(0,0,0,0.12) 72%, transparent 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to left, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 38%, rgba(0,0,0,0.12) 72%, transparent 100%)',
                    }}
                  >
                    {icons.map((icon) => (
                      <img
                        key={icon.alt}
                        src={icon.src}
                        alt=""
                        draggable={false}
                        style={{ transitionDelay: icon.delay }}
                        className={`absolute object-contain opacity-0 scale-75 translate-y-2 group-hover:opacity-[0.26] group-hover:scale-100 group-hover:translate-y-0 transition-all duration-300 ease-out ${icon.pos}`}
                      />
                    ))}
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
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

                  <div className="relative z-10 flex flex-wrap gap-2">
                    {category.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-sm bg-[#111318]/90 backdrop-blur-[2px] border border-[rgba(148,163,184,0.14)] font-mono text-xs text-[#F5F5F5]/90 hover:border-[rgba(148,163,184,0.45)] hover:text-white transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
