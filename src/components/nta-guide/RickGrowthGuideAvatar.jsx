import { motion, useReducedMotion } from 'framer-motion';
import { RICK_GUIDE_IMAGE_URL } from '@/config/brandAssets';

export default function RickGrowthGuideAvatar({
  guideMotion = 'idle',
  className = '',
  label = 'Your Digital Growth Guide',
  decorative = false,
}) {
  const reduceMotion = useReducedMotion();
  const motionByState = {
    hello: { y: [0, -7, 0], rotate: [0, -1.5, 0], transition: { duration: 1.1, repeat: 1 } },
    listening: { y: [0, -2, 0], transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } },
    explaining: { y: [0, -3, 0], scale: [1, 1.015, 1], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
    next_step: { x: [0, 4, 0], y: [0, -3, 0], transition: { duration: 0.75, repeat: 1 } },
    idle: { y: [0, -3, 0], transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } },
  };

  return (
    <div
      className={['relative overflow-visible', className].filter(Boolean).join(' ')}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      {!decorative && <span className="sr-only">{label}</span>}
      <motion.img
        src={RICK_GUIDE_IMAGE_URL}
        alt=""
        width={1920}
        height={1080}
        decoding="async"
        aria-hidden="true"
        animate={reduceMotion ? undefined : (motionByState[guideMotion] || motionByState.idle)}
        className="h-full w-full object-cover object-center drop-shadow-[0_14px_18px_rgba(0,0,0,0.38)]"
      />
    </div>
  );
}
