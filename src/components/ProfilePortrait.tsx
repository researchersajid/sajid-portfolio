import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../content/portfolio';

interface ProfilePortraitProps {
  hasProfilePhoto: boolean;
  size: 'hero' | 'about' | 'contact';
}

const UPLOADED_PORTRAIT_PATH = '/assets/aistudio/md_sajedur_rahman_bd845a41.jpg';

export function ProfilePortrait({ hasProfilePhoto, size }: ProfilePortraitProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);
  const portraitSrc = hasProfilePhoto ? '/images/profile.jpg' : UPLOADED_PORTRAIT_PATH;
  const showImage = !imageFailed;

  const wrapperClasses =
    size === 'hero'
      ? 'w-64 h-64 sm:w-76 sm:h-76 p-4'
      : size === 'about'
        ? 'w-24 h-24 sm:w-28 sm:h-28 p-2'
        : 'w-16 h-16 p-1.5';

  const monogramClasses =
    size === 'hero' ? 'text-4xl sm:text-5xl' : size === 'about' ? 'text-2xl' : 'text-lg';

  return (
    <motion.div
      data-testid={`profile-portrait-${size}`}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className={`relative shrink-0 flex items-center justify-center rounded-full ${wrapperClasses}`}
    >
      {/* Subtle breathing ambient ring */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-full border border-blue-600/20 dark:border-blue-400/25 ${
          size === 'hero' ? 'animate-ring-breathe' : ''
        }`}
      />

      {/* Primary outer clockwise animated orbital ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 w-full h-full animate-orbit-slow"
        fill="none"
      >
        <defs>
          <linearGradient id={`orbitGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle
          cx="120"
          cy="120"
          r="116"
          stroke={`url(#orbitGrad-${size})`}
          strokeWidth={size === 'hero' ? '2.5' : '2'}
          strokeLinecap="round"
          strokeDasharray={size === 'hero' ? '145 55 42 55' : '120 70'}
        />
        {size === 'hero' && (
          <>
            <circle cx="120" cy="4" r="3.5" fill="#2563EB" />
            <circle cx="220" cy="178" r="2.8" fill="#10B981" />
          </>
        )}
      </svg>

      {/* Secondary counter-rotating precision dashed ring */}
      {size !== 'contact' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="pointer-events-none absolute inset-[6px] w-[calc(100%-12px)] h-[calc(100%-12px)] animate-orbit-reverse opacity-70"
          fill="none"
        >
          <circle
            cx="120"
            cy="120"
            r="115"
            stroke="currentColor"
            className="text-stone-400/60 dark:text-zinc-500/60"
            strokeWidth={size === 'hero' ? '1.35' : '1'}
            strokeDasharray="6 10"
          />
        </svg>
      )}

      {/* Circular portrait frame */}
      <div className="relative z-10 w-full h-full rounded-full overflow-hidden border-2 border-white dark:border-[#14161B] ring-1 ring-stone-200 dark:ring-zinc-700 bg-stone-100 dark:bg-[#14161B] flex items-center justify-center shadow-sm">
        {showImage ? (
          <img
            src={portraitSrc}
            alt={PROFILE.name}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="w-full h-full object-cover object-[50%_12%] dark:brightness-[0.95] dark:contrast-[1.03] transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div
            aria-label={`${PROFILE.name} portrait placeholder`}
            className="relative w-full h-full flex flex-col items-center justify-center select-none overflow-hidden"
          >
            <span
              className={`font-display font-semibold tracking-tight text-[#14161A] dark:text-white ${monogramClasses}`}
            >
              {PROFILE.initials}
            </span>
            {size === 'hero' && (
              <span className="mt-2 font-mono text-xs text-stone-500 dark:text-zinc-400">
                AI &amp; Software
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
