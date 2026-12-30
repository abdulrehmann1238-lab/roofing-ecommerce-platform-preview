import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 400 : 1850;
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#26352F] text-[#F7F6F2]"
        >
          <div className="flex flex-col items-center px-6 text-center">
            {/* Architectural Roofline SVG */}
            <svg
              width="120"
              height="52"
              viewBox="0 0 120 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-6"
              aria-hidden="true"
            >
              <motion.path
                d="M8 44L60 8L112 44"
                stroke="#A77C55"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              />
              <motion.path
                d="M28 44L60 22L92 44"
                stroke="#F7F6F2"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              />
            </svg>

            {/* Brand Wordmark */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-heading text-3xl font-bold tracking-[0.28em] text-[#F7F6F2] sm:text-4xl"
            >
              ROOFING
            </motion.div>

            {/* Thin Loading Indicator */}
            <div className="mt-6 h-[1.5px] w-48 overflow-hidden rounded-full bg-[#F7F6F2]/15">
              <motion.div
                className="h-full bg-[#A77C55]"
                initial={shouldReduceMotion ? { width: '100%' } : { width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: shouldReduceMotion ? 0.2 : 1.45, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="mt-4 text-xs font-medium tracking-[0.16em] text-[#F7F6F2]/70 uppercase"
            >
              A better roof. A smarter way.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
