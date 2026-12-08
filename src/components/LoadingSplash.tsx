import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO } from '../data/avenueData';
import { SmartImage } from './SmartImage';

interface LoadingSplashProps {
  visible: boolean;
}

export function LoadingSplash({ visible }: LoadingSplashProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0799AD] px-6 text-center"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="mb-4 rounded-2xl bg-[#0799AD] p-2 shadow-2xl ring-2 ring-[#FFCC27]/80">
              <SmartImage
                src={BUSINESS_INFO.logoPath}
                alt="Avenue Cafe Logo"
                loading="eager"
                className="h-28 w-28 object-contain sm:h-32 sm:w-32"
              />
            </div>
            <p className="font-display text-lg font-extrabold tracking-widest text-[#FFCC27]">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="mt-4 h-1 w-36 overflow-hidden rounded-full bg-[#056D7C]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="h-full w-1/2 rounded-full bg-[#FFCC27]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
