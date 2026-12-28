import { useState, useEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';

/**
 * Interactive white monochrome SVG stickmen perched on the top-right corner of a box:
 * - Default ('hanging'): rescuer braced on top ledge holding dangling friend's hand.
 * - Click ('pulling' -> 'celebrating' -> 'sitting'): pulls friend safely onto the ledge,
 *   both jump & celebrate with sparkles, then sit happily together on the ledge forever.
 */
const CornerStickmen = ({ className = '' }) => {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState('hanging'); // 'hanging' | 'pulling' | 'celebrating' | 'sitting'

  useEffect(() => {
    if (phase === 'pulling') {
      const t = setTimeout(() => setPhase('celebrating'), 850);
      return () => clearTimeout(t);
    }
    if (phase === 'celebrating') {
      const t = setTimeout(() => setPhase('sitting'), 2600);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [phase]);

  const handleRescue = () => {
    if (phase === 'hanging') {
      setPhase('pulling');
    }
  };

  return (
    <button
      type="button"
      onClick={handleRescue}
      aria-label={
        phase === 'hanging'
          ? 'Click to pull up and save the falling stickman'
          : 'Both stickmen are safe on the ledge'
      }
      title={phase === 'hanging' ? 'Click to save!' : 'Safe & chilling'}
      className={`group absolute -top-[42px] -right-[26px] z-30 w-[96px] h-[112px] ${
        phase === 'hanging' ? 'cursor-pointer' : 'cursor-default'
      } focus:outline-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 96 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        {/* Coordinates:
            Card top edge sits at y = 42
            Card right edge sits at x = 70
            Exact corner vertex is (70, 42)
        */}

        <AnimatePresence mode="wait">
          {phase === 'celebrating' ? (
            /* CELEBRATING STATE: Both standing happily on top of the ledge jumping with arms raised! */
            <motion.g
              key="celebrating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              {/* Tiny white celebration sparkles */}
              {[
                { x: 20, y: 8, d: 0 },
                { x: 38, y: 3, d: 0.12 },
                { x: 56, y: 7, d: 0.24 },
                { x: 11, y: 20, d: 0.18 },
                { x: 64, y: 18, d: 0.08 },
              ].map((s, i) => (
                <motion.g
                  key={i}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    prefersReduced
                      ? { scale: 1, opacity: 0.9 }
                      : {
                          scale: [0, 1.15, 0],
                          opacity: [0, 1, 0],
                          y: [2, -4, -7],
                        }
                  }
                  transition={{
                    duration: 1.0,
                    delay: s.d,
                    repeat: Infinity,
                    repeatDelay: 0.2,
                  }}
                >
                  <path
                    d={`M ${s.x} ${s.y - 3} L ${s.x} ${s.y + 3} M ${s.x - 3} ${s.y} L ${s.x + 3} ${s.y}`}
                    stroke="#F5F5F5"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </motion.g>
              ))}

              {/* Stickman 1 (Left) jumping happily */}
              <motion.g
                animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle cx="28" cy="14" r="5.2" stroke="#F5F5F5" strokeWidth="2" fill="#080808" />
                <circle cx="26.3" cy="13.2" r="0.75" fill="#F5F5F5" />
                <circle cx="29.7" cy="13.2" r="0.75" fill="#F5F5F5" />
                {/* Smile */}
                <path d="M 26 15.6 Q 28 17.5 30 15.6" stroke="#F5F5F5" strokeWidth="1.1" strokeLinecap="round" fill="none" />
                {/* Torso (shoulder -> hip) */}
                <path d="M 28 19.5 L 28 31" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
                {/* Both arms raised high! */}
                <path d="M 28 22 L 21 15 L 19 9" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 28 22 L 35 15 L 37 9" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                {/* Both legs from hip */}
                <path d="M 28 31 L 23 36 L 22 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 28 31 L 33 36 L 34 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </motion.g>

              {/* Stickman 2 (Right) jumping happily slightly out of phase */}
              <motion.g
                animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 0.55, delay: 0.14, repeat: Infinity, ease: 'easeInOut' }}
              >
                <circle cx="52" cy="14" r="5.2" stroke="#F5F5F5" strokeWidth="2" fill="#080808" />
                <circle cx="50.3" cy="13.2" r="0.75" fill="#F5F5F5" />
                <circle cx="53.7" cy="13.2" r="0.75" fill="#F5F5F5" />
                {/* Smile */}
                <path d="M 50 15.6 Q 52 17.5 54 15.6" stroke="#F5F5F5" strokeWidth="1.1" strokeLinecap="round" fill="none" />
                {/* Torso (shoulder -> hip) */}
                <path d="M 52 19.5 L 52 31" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
                {/* Both arms raised high! */}
                <path d="M 52 22 L 45 15 L 43 9" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 52 22 L 59 15 L 61 9" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                {/* Both legs from hip */}
                <path d="M 52 31 L 47 36 L 46 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 52 31 L 57 36 L 58 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </motion.g>
            </motion.g>
          ) : phase === 'sitting' ? (
            /* SITTING STATE: Both chilling happily side-by-side on the ledge with feet dangling! */
            <motion.g
              key="sitting"
              initial={{ opacity: 0, y: -3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Stickman 1 (Left) sitting peacefully */}
              <g>
                <circle cx="30" cy="24" r="5.1" stroke="#F5F5F5" strokeWidth="2" fill="#080808" />
                <circle cx="28.3" cy="23.2" r="0.7" fill="#F5F5F5" />
                <circle cx="31.7" cy="23.2" r="0.7" fill="#F5F5F5" />
                <path d="M 28.2 25.6 Q 30 27.3 31.8 25.6" stroke="#F5F5F5" strokeWidth="1.1" strokeLinecap="round" fill="none" />
                {/* Torso resting upright down to ledge hip (30, 41) */}
                <path d="M 30 29.2 L 30 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
                {/* Arms resting casually on ledge / buddy's side */}
                <path d="M 30 33 L 24 38 L 22 41" stroke="#F5F5F5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 30 33 L 36 37 L 39 39" stroke="#F5F5F5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                {/* Legs dangling peacefully over the top edge */}
                <path d="M 30 41 L 28 50" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
                <path d="M 30 41 L 34 50" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Stickman 2 (Right) sitting safely right next to him */}
              <g>
                <circle cx="51" cy="24" r="5.1" stroke="#F5F5F5" strokeWidth="2" fill="#080808" />
                <circle cx="49.3" cy="23.2" r="0.7" fill="#F5F5F5" />
                <circle cx="52.7" cy="23.2" r="0.7" fill="#F5F5F5" />
                <path d="M 49.2 25.6 Q 51 27.3 52.8 25.6" stroke="#F5F5F5" strokeWidth="1.1" strokeLinecap="round" fill="none" />
                {/* Torso resting upright down to ledge hip (51, 41) */}
                <path d="M 51 29.2 L 51 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
                {/* Arms resting casually */}
                <path d="M 51 33 L 45 37 L 42 39" stroke="#F5F5F5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M 51 33 L 57 38 L 59 41" stroke="#F5F5F5" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                {/* Legs dangling peacefully over the top edge */}
                <path d="M 51 41 L 48 50" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
                <path d="M 51 41 L 54 50" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />
              </g>
            </motion.g>
          ) : (
            /* HANGING & PULLING STATES: Proper anatomically clean stickmen */
            <motion.g
              key="rescue"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Stickman 1: Rescuer braced firmly on top ledge */}
              <motion.g
                animate={
                  phase === 'pulling'
                    ? { x: -10, y: -1 }
                    : prefersReduced
                      ? undefined
                      : { y: [0, 0.7, 0] }
                }
                transition={
                  phase === 'pulling'
                    ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                {/* Head */}
                <circle cx="48" cy="14" r="5.2" stroke="#F5F5F5" strokeWidth="2" fill="#080808" />
                {/* Concerned eyes looking down toward corner */}
                <circle cx="49.7" cy="13.8" r="0.75" fill="#F5F5F5" />
                <circle cx="51.7" cy="14.7" r="0.75" fill="#F5F5F5" />

                {/* Torso: Shoulder (45, 20) -> Hip (36, 30) leaning forward */}
                <path
                  d="M 45 19.5 L 36 30"
                  stroke="#F5F5F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Back Leg from HIP (36, 30) braced solidly left */}
                <path
                  d="M 36 30 L 28 35 L 25 41"
                  stroke="#F5F5F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M 25 41 L 28.5 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />

                {/* Front Leg from HIP (36, 30) knee bent forward */}
                <path
                  d="M 36 30 L 44 33 L 43 41"
                  stroke="#F5F5F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M 43 41 L 47 41" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />

                {/* Left Arm from SHOULDER (45, 19.5) bracing palm down on top ledge */}
                <path
                  d="M 44 21 L 52 31 L 55 41"
                  stroke="#F5F5F5"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Right Arm from SHOULDER (45, 19.5) reaching over corner to grip friend */}
                <motion.path
                  animate={{
                    d:
                      phase === 'pulling'
                        ? 'M 45 20 L 58 23 L 62 29'
                        : 'M 45 20 L 61 28 L 73 45',
                  }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  stroke="#F5F5F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Tiny effort sweat drop */}
                {phase === 'hanging' && (
                  <motion.path
                    d="M 39 9 Q 37.6 12 39 13.1 Q 40.4 12 39 9 Z"
                    fill="#94A3B8"
                    animate={
                      prefersReduced
                        ? undefined
                        : { opacity: [0, 0.85, 0], y: [-1, 3, 5] }
                    }
                    transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </motion.g>

              {/* Stickman 2: Hanging off the right edge, gets pulled smoothly onto the ledge on click */}
              <motion.g
                style={{ transformOrigin: '73px 45px' }}
                animate={
                  phase === 'pulling'
                    ? { x: -20, y: -33, rotate: 0 }
                    : prefersReduced
                      ? { x: 0, y: 0, rotate: 0 }
                      : { x: 0, y: 0, rotate: [-4.5, 5.5, -4.5] }
                }
                transition={
                  phase === 'pulling'
                    ? { duration: 0.78, ease: [0.22, 1, 0.36, 1] }
                    : { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                {/* Clasped hand dot */}
                <circle cx="73" cy="45" r="2.1" fill="#F5F5F5" />

                {/* Arm reaching up to clasped hand */}
                <path
                  d="M 73 45 L 74 61"
                  stroke="#F5F5F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Other arm waving lightly for help */}
                <motion.path
                  d="M 76 63 L 85 57 L 88 50"
                  stroke="#F5F5F5"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  animate={
                    prefersReduced || phase === 'pulling'
                      ? undefined
                      : {
                          d: [
                            'M 76 63 L 85 57 L 88 50',
                            'M 76 63 L 86 60 L 90 55',
                            'M 76 63 L 85 57 L 88 50',
                          ],
                        }
                  }
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Head */}
                <circle cx="80" cy="59" r="5" stroke="#F5F5F5" strokeWidth="2" fill="#080808" />
                {/* Cute startled face */}
                <circle cx="78.5" cy="58" r="0.75" fill="#F5F5F5" />
                <circle cx="81.5" cy="58" r="0.75" fill="#F5F5F5" />
                <circle cx="80" cy="61" r="0.9" stroke="#F5F5F5" strokeWidth="0.9" fill="none" />

                {/* Torso: Shoulder (75, 63) -> Hip (77, 79) */}
                <path d="M 75 63 L 77 79" stroke="#F5F5F5" strokeWidth="2" strokeLinecap="round" />

                {/* Both legs from Hip (77, 79) */}
                <path
                  d="M 77 79 L 73 89 L 71 97"
                  stroke="#F5F5F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <motion.path
                  d="M 77 79 L 83 88 L 86 95"
                  stroke="#F5F5F5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  animate={
                    prefersReduced || phase === 'pulling'
                      ? undefined
                      : {
                          d: [
                            'M 77 79 L 83 88 L 86 95',
                            'M 77 79 L 84 86 L 89 92',
                            'M 77 79 L 83 88 L 86 95',
                          ],
                        }
                  }
                  transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.g>
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
    </button>
  );
};

export default CornerStickmen;
