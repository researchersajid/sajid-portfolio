import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HERO_METRICS, HERO_PILLARS, PROFILE } from '../content/portfolio';
import { isSafeExternalUrl } from '../lib/contactSecurity';
import { AnimatedCounter } from './InteractivePrimitives';
import { ProfilePortrait } from './ProfilePortrait';

interface HeroSectionProps {
  hasProfilePhoto: boolean;
}

const MARQUEE_ITEMS = [
  'Computer Vision',
  'Medical Imaging',
  'Explainable AI',
  'Flutter Mobile Engineering',
  'Elsevier Data in Brief',
  'MedFusionNet Thesis',
  'Data Analytics',
];

export function HeroSection({ hasProfilePhoto }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activePillarId, setActivePillarId] = useState<string>(HERO_PILLARS[0]?.id ?? 'vision');
  const [pillarPaused, setPillarPaused] = useState<boolean>(false);

  useEffect(() => {
    if (prefersReducedMotion || pillarPaused || HERO_PILLARS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActivePillarId((prev) => {
        const currentIndex = HERO_PILLARS.findIndex((p) => p.id === prev);
        const nextIndex = (currentIndex + 1) % HERO_PILLARS.length;
        return HERO_PILLARS[nextIndex]?.id ?? prev;
      });
    }, 4800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, pillarPaused]);

  const activePillar =
    HERO_PILLARS.find((pillar) => pillar.id === activePillarId) ?? HERO_PILLARS[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.07,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="border-b border-stone-200/80 dark:border-slate-700/80 bg-[#F7F5F0] dark:bg-[#161B26] overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-10 sm:pt-14 sm:pb-14">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch"
        >
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <motion.p
                variants={itemVariants}
                className="text-sm font-medium text-blue-700 dark:text-blue-400"
              >
                {PROFILE.title}
                <span aria-hidden="true" className="mx-2 text-stone-400 dark:text-slate-500">
                  ·
                </span>
                <span className="text-stone-700 dark:text-slate-300">
                  Computer Vision &amp; Applied AI
                </span>
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-semibold tracking-[-0.03em] leading-[1.04] text-[#141821] dark:text-white text-balance"
              >
                {PROFILE.name}
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-4 text-lg sm:text-xl font-medium text-stone-800 dark:text-slate-200 text-balance"
              >
                {PROFILE.tagline}
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700 dark:text-slate-300"
              >
                {PROFILE.intro}
              </motion.p>

              <motion.div variants={itemVariants} className="mt-7 flex flex-wrap items-center gap-3">
                <motion.a
                  href="#research"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 shadow-sm"
                >
                  <span>Explore Research &amp; Projects</span>
                  <ArrowDownRight className="w-4 h-4" />
                </motion.a>

                <motion.a
                  href="#contact"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#232A3B] text-[#141821] dark:text-slate-100 hover:border-stone-500 dark:hover:border-slate-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Get in Touch</span>
                </motion.a>

                <div className="flex items-center gap-2 sm:ml-2">
                  {isSafeExternalUrl(PROFILE.githubUrl) && (
                    <motion.a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile of Md. Sajedur Rahman"
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#232A3B] text-stone-700 dark:text-slate-200 hover:border-stone-500 hover:text-[#141821] dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <Github className="w-4 h-4" />
                    </motion.a>
                  )}

                  {isSafeExternalUrl(PROFILE.linkedinUrl) && (
                    <motion.a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile of Md. Sajedur Rahman"
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#232A3B] text-stone-700 dark:text-slate-200 hover:border-stone-500 hover:text-[#141821] dark:hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <Linkedin className="w-4 h-4" />
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </div>

            {activePillar && (
              <motion.div
                variants={itemVariants}
                onMouseEnter={() => setPillarPaused(true)}
                onMouseLeave={() => setPillarPaused(false)}
                className="mt-10 pt-6 border-t border-stone-300/70 dark:border-slate-700/80"
              >
                <div
                  role="group"
                  aria-label="Select research or engineering focus"
                  className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-b border-stone-300/70 dark:border-slate-700/80 pb-2.5"
                >
                  {HERO_PILLARS.map((pillar, index) => {
                    const isActive = pillar.id === activePillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => {
                          setPillarPaused(true);
                          setActivePillarId(pillar.id);
                        }}
                        className={`relative pb-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                          isActive
                            ? 'text-[#141821] dark:text-white'
                            : 'text-stone-500 dark:text-slate-400 hover:text-[#141821] dark:hover:text-slate-200'
                        }`}
                      >
                        <span className="font-mono text-xs mr-1.5 text-blue-700 dark:text-blue-400">
                          0{index + 1}.
                        </span>
                        <span>{pillar.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="heroFocusUnderline"
                            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-blue-700 dark:bg-blue-400"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                  >
                    <div className="space-y-1 max-w-xl">
                      <h2 className="font-display text-base sm:text-lg font-semibold text-[#141821] dark:text-white">
                        {activePillar.headline}
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-700 dark:text-slate-300 leading-relaxed">
                        {activePillar.summary}
                      </p>
                    </div>

                    <a
                      href={activePillar.targetHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>{activePillar.highlightProject}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </div>

          {/* Harmonious Soft Mineral Slate-Blue Portrait Studio Pedestal */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="relative w-full overflow-hidden rounded-2xl border border-[#D4DFEE] dark:border-slate-700 bg-gradient-to-b from-[#FFFFFF] via-[#F2F6FC] to-[#E6EEF9] dark:from-[#232A3B] dark:via-[#1E2433] dark:to-[#1A202E] text-[#141821] dark:text-slate-100 p-6 sm:p-8 flex flex-col items-center justify-between gap-6 shadow-sm"
            >
              {/* Subtle soft sky-emerald glow behind circular portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.09),transparent_64%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.16),transparent_64%)]"
              />

              <div className="relative z-10 w-full flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-medium">B.Sc. CSE (AI Major)</span>
                <span className="font-mono text-slate-600 dark:text-slate-400">2022 – 2026</span>
              </div>

              <div className="relative z-10 py-2 flex items-center justify-center">
                <ProfilePortrait hasProfilePhoto={hasProfilePhoto} size="hero" />
              </div>

              <div className="relative z-10 w-full pt-4 border-t border-[#D4DFEE] dark:border-slate-700 flex items-center justify-between gap-4 text-xs text-slate-700 dark:text-slate-300">
                <span>AI &amp; Software Engineering · Researcher</span>
                <a
                  href="#about"
                  className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {HERO_METRICS.length > 0 && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Academic standing highlight"
            className="mt-10 pt-5 border-t border-stone-300/80 dark:border-slate-700/80"
          >
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
              >
                <div className="flex items-baseline gap-4">
                  <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141821] dark:text-white">
                    <AnimatedCounter
                      value={metric.value}
                      decimals={metric.decimals}
                      suffix={metric.suffix}
                    />
                  </div>
                  <span className="text-sm font-semibold text-stone-800 dark:text-slate-200">
                    {metric.label}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-slate-300">
                  {metric.context}
                </p>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Subtle kinetic marquee ribbon divider */}
      <div
        aria-hidden="true"
        className="border-t border-stone-300/70 dark:border-slate-700/80 bg-[#EDEBE4] dark:bg-[#1C2230] py-3 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 px-3">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center gap-6 whitespace-nowrap">
                  <span className="text-xs font-mono tracking-wide text-stone-700 dark:text-zinc-300">
                    {item}
                  </span>
                  <span className="text-blue-700 dark:text-blue-400 font-mono text-xs">·</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
