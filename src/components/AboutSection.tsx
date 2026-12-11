import { useState } from 'react';
import { Award, ChevronDown, GraduationCap } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EDUCATION_TIMELINE, PROFILE } from '../content/portfolio';
import { ProfilePortrait } from './ProfilePortrait';

interface AboutSectionProps {
  hasProfilePhoto: boolean;
}

export function AboutSection({ hasProfilePhoto }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedEduId, setSelectedEduId] = useState<string>(EDUCATION_TIMELINE[0]?.id ?? 'bsc-bubt');

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-stone-200/80 dark:border-slate-700/80 bg-white dark:bg-[#1C2230]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
                01. Background
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141821] dark:text-white text-balance">
                About &amp; Academic Journey
              </h2>
            </div>

            <div className="flex items-center gap-5 pt-2">
              <ProfilePortrait hasProfilePhoto={hasProfilePhoto} size="about" />
              <div className="space-y-1.5">
                <h3 className="font-display text-lg font-semibold text-[#141821] dark:text-white">
                  {PROFILE.name}
                </h3>
                <p className="text-sm text-stone-700 dark:text-slate-300">{PROFILE.title}</p>
                <p className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    B.Sc. CSE (AI Major) ·{' '}
                    <span className="whitespace-nowrap">CGPA 3.91 / 4.00</span>
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-stone-700 dark:text-slate-300">
              {PROFILE.aboutNarrative.map((paragraph, idx) => (
                <motion.p
                  key={paragraph}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-stone-200 dark:border-slate-700">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#141821] dark:text-white">
                <GraduationCap className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                <span>Education Timeline</span>
              </div>
              <span className="text-xs text-stone-600 dark:text-slate-400">
                Select a milestone to inspect focus areas
              </span>
            </div>

            <ol className="relative ml-2.5 pl-6 border-l border-stone-200 dark:border-slate-700 divide-y divide-stone-200/80 dark:divide-slate-700/80">
              {EDUCATION_TIMELINE.map((item, index) => {
                const isSelected = selectedEduId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.35,
                      delay: prefersReducedMotion ? 0 : index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative"
                  >
                    {/* Rail node marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] top-7 w-2.5 h-2.5 rounded-full border-2 transition-colors ${
                        isSelected
                          ? 'bg-blue-700 dark:bg-blue-400 border-white dark:border-[#1C2230] ring-4 ring-blue-600/15'
                          : 'bg-stone-300 dark:bg-slate-600 border-white dark:border-[#1C2230]'
                      }`}
                    />

                    <motion.button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => setSelectedEduId(item.id)}
                      whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                      transition={{ duration: 0.16 }}
                      className="w-full text-left py-5 sm:py-6 transition-colors hover:bg-stone-50/80 dark:hover:bg-[#232A3B]/60 px-3 -mx-1 rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-stone-600 dark:text-slate-400">
                        <span className="font-mono font-medium text-blue-700 dark:text-blue-400">
                          0{index + 1}. {item.period}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                            {item.grade}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-stone-400 transition-transform duration-200 ${
                              isSelected ? 'rotate-180 text-blue-700 dark:text-blue-400' : ''
                            }`}
                          />
                        </div>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-[#141821] dark:text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm text-stone-700 dark:text-slate-300">
                        {item.institution}
                      </p>

                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-stone-200/70 dark:border-slate-700/80 space-y-1.5">
                              <p className="text-sm leading-relaxed text-stone-700 dark:text-slate-300">
                                {item.focusSummary}
                              </p>
                              {item.highlight && (
                                <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                                  {item.highlight}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </motion.li>
                );
              })}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
