import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DepthParallaxImage from './DepthParallaxImage';

gsap.registerPlugin(ScrollTrigger);

const DepthSandwich = ({
  id,
  imageUrl,
  depthUrl,
  foregroundUrl,
  alt = 'Hero background scene',
  bgParallax = 16,
  textParallax = -14,
  fgParallax = 30,
  scrollBgY = 48,
  scrollTextY = -28,
  scrollFgY = 76,
  className = '',
  contentClassName = '',
  children,
}) => {
  const sectionRef = useRef(null);
  const bgLayerRef = useRef(null);
  const textLayerRef = useRef(null);
  const fgLayerRef = useRef(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Smooth pointer parallax at different speeds for bg, text, and foreground
      const bgX = gsap.quickTo(bgLayerRef.current, 'x', { duration: 1.0, ease: 'power3.out' });
      const bgY = gsap.quickTo(bgLayerRef.current, 'y', { duration: 1.0, ease: 'power3.out' });
      const textX = gsap.quickTo(textLayerRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
      const textY = gsap.quickTo(textLayerRef.current, 'y', { duration: 0.9, ease: 'power3.out' });
      const fgX = gsap.quickTo(fgLayerRef.current, 'x', { duration: 0.75, ease: 'power3.out' });
      const fgY = gsap.quickTo(fgLayerRef.current, 'y', { duration: 0.75, ease: 'power3.out' });

      const onPointerMove = (e) => {
        const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
        const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;

        bgX(-nx * bgParallax);
        bgY(-ny * (bgParallax * 0.55));
        textX(nx * textParallax);
        textY(ny * (textParallax * 0.45));
        fgX(-nx * fgParallax);
        fgY(-ny * (fgParallax * 0.5));
      };

      const onPointerLeave = () => {
        bgX(0);
        bgY(0);
        textX(0);
        textY(0);
        fgX(0);
        fgY(0);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);

      // Scroll-driven depth upgrade via ScrollTrigger scrub: true
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      scrollTl
        .to(bgLayerRef.current, { yPercent: scrollBgY / 8, ease: 'none' }, 0)
        .to(textLayerRef.current, { yPercent: scrollTextY / 4, ease: 'none' }, 0)
        .to(fgLayerRef.current, { yPercent: scrollFgY / 8, ease: 'none' }, 0);

      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerleave', onPointerLeave);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, [bgParallax, textParallax, fgParallax, scrollBgY, scrollTextY, scrollFgY]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Layer 1 (z-index: 1): 2.5D WebGL Depth-Map Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1 }}
        aria-hidden="true"
      >
        <div ref={bgLayerRef} className="w-full h-full scale-[1.06] will-change-transform">
          <DepthParallaxImage
            imageUrl={imageUrl}
            depthUrl={depthUrl}
            alt={alt}
            strength={0.032}
            scale={1.04}
            lerpFactor={0.06}
            scrollStrength={0.03}
            scrollRef={scrollProgressRef}
            className="w-full h-full"
          />
        </div>
        {/* Subtle grid + readability vignette over the dark scene */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.035) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 32% 45%, rgba(8,8,8,0.35), rgba(8,8,8,0.72) 75%, rgba(8,8,8,0.92) 100%)',
          }}
        />
      </div>

      {/* Layer 2 (z-index: 2): Headline & Foreground UI Content */}
      <div
        ref={textLayerRef}
        className={`relative will-change-transform ${contentClassName}`}
        style={{ zIndex: 2 }}
      >
        {children}
      </div>

      {/* Layer 3 (z-index: 3): Transparent Foreground Cutout (pointer-events: none) */}
      {foregroundUrl && (
        <div
          className="absolute inset-0 pointer-events-none select-none overflow-hidden"
          style={{ zIndex: 3 }}
          aria-hidden="true"
        >
          <div ref={fgLayerRef} className="w-full h-full scale-[1.06] will-change-transform">
            <img
              src={foregroundUrl}
              alt=""
              draggable={false}
              className="w-full h-full object-cover opacity-90"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default DepthSandwich;
