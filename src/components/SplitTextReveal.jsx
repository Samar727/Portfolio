import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const SplitTextReveal = ({
  text,
  as: Tag = 'h1',
  className = '',
  delay = 0.08,
  stagger = 0.022,
  duration = 0.72,
  driftStrength = 14,
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const chars = el.querySelectorAll('[data-split-char]');

    if (prefersReduced) {
      gsap.set(chars, { opacity: 1, y: 0, clearProps: 'transform' });
      return;
    }

    const ctx = gsap.context(() => {
      // Stagger characters in on load with subtle upward fade
      gsap.fromTo(
        chars,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Smooth damped opposite-direction horizontal pointer drift via gsap.quickTo
      const quickX = gsap.quickTo(el, 'x', {
        duration: 0.9,
        ease: 'power3.out',
      });

      const handlePointerMove = (e) => {
        const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
        quickX(-nx * driftStrength);
      };

      const handlePointerLeave = () => {
        quickX(0);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);

      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerleave', handlePointerLeave);
      };
    }, containerRef);

    return () => ctx.revert();
  }, [delay, stagger, duration, driftStrength, text]);

  // Group into words so lines wrap cleanly without breaking inside words
  const words = text.split(' ');

  return (
    <Tag ref={containerRef} className={`${className} will-change-transform`}>
      {/* Screen-reader accessible copy */}
      <span className="visually-hidden">{text}</span>

      {/* Visual split characters hidden from screen readers */}
      <span aria-hidden="true" className="inline">
        {words.map((word, wordIdx) => (
          <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap mr-[0.26em] last:mr-0">
            {Array.from(word).map((char, charIdx) => (
              <span
                key={`${wordIdx}-${charIdx}`}
                data-split-char
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
};

export default SplitTextReveal;
