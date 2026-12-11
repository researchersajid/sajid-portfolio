import { useState } from 'react';
import { Briefcase, ShieldCheck, Wrench } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CYBER_SECURITY,
  SKILL_GROUPS,
  TRAININGS_AND_COURSES,
  WORK_EXPERIENCE,
} from '../content/portfolio';

export function CredentialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeDomainId, setActiveDomainId] = useState<string>('all');

  const visibleSkillGroups =
    activeDomainId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeDomainId);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-stone-200/80 dark:border-slate-700/80 bg-[#F7F5F0] dark:bg-[#161B26]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
        <div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
                04. Core Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141821] dark:text-white text-balance">
                Technical Skills
              </h2>
            </div>

            <div
              role="group"
              aria-label="Focus technical skill domain"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#232A3B] self-start"
            >
              <button
                type="button"
                aria-pressed={activeDomainId === 'all'}
                onClick={() => setActiveDomainId('all')}
                className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  activeDomainId === 'all'
                    ? 'text-[#141821] dark:text-white'
                    : 'text-stone-700 dark:text-slate-300 hover:text-[#141821] dark:hover:text-white'
                }`}
              >
                {activeDomainId === 'all' && (
                  <motion.span
                    layoutId="skillFilterActive"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#F2F5FA] dark:bg-[#161B26]"
                  />
                )}
                <span className="relative z-10">All Domains</span>
              </button>

              {SKILL_GROUPS.map((group) => {
                const isActive = activeDomainId === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveDomainId(group.id)}
                    className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'text-[#141821] dark:text-white'
                        : 'text-stone-700 dark:text-slate-300 hover:text-[#141821] dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skillFilterActive"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-md bg-[#F2F5FA] dark:bg-[#161B26]"
                      />
                    )}
                    <span className="relative z-10">{group.title}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`mt-8 rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#232A3B] overflow-hidden grid grid-cols-1 ${
              visibleSkillGroups.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'
            }`}
          >
            {visibleSkillGroups.map((group, groupIndex) => (
              <motion.div
                key={group.id}
                data-testid={`skill-group-${group.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.35,
                  delay: prefersReducedMotion ? 0 : groupIndex * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-6 sm:p-8 border-b border-stone-200 dark:border-slate-700 md:odd:border-r md:nth-last-[-n+2]:border-b-0 last:border-b-0 hover:bg-[#F7F9FD] dark:hover:bg-[#283044] transition-colors"
              >
                <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-stone-200 dark:border-slate-700">
                  <h3 className="font-display text-lg font-semibold text-[#141821] dark:text-white">
                    {group.title}
                  </h3>
                  {group.subtitle && (
                    <span className="text-xs font-mono text-stone-600 dark:text-slate-300">
                      {group.subtitle}
                    </span>
                  )}
                </div>

                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] font-medium text-[#141821] dark:text-slate-100">
                  {group.items.map((skill, skillIndex) => (
                    <motion.li
                      key={skill}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                      transition={{
                        duration: 0.25,
                        delay: prefersReducedMotion ? 0 : skillIndex * 0.025,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-start gap-2.5 leading-snug"
                    >
                      <span
                        aria-hidden="true"
                        className="text-blue-700 dark:text-blue-400 font-mono text-sm shrink-0"
                      >
                        ·
                      </span>
                      <span>{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#232A3B] p-6 sm:p-8 hover:border-stone-400 dark:hover:border-slate-500 transition-colors"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
              <Wrench className="w-4 h-4" />
              <span>Trainings &amp; Academic Coursework</span>
            </div>

            <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#141821] dark:text-white">
              {TRAININGS_AND_COURSES.training.title}
              <span className="ml-2 text-sm font-mono font-normal text-emerald-700 dark:text-emerald-400">
                ({TRAININGS_AND_COURSES.training.duration})
              </span>
            </h3>

            <p className="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-slate-200">
              {TRAININGS_AND_COURSES.training.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-stone-200 dark:border-slate-700">
              <h4 className="font-sans text-sm font-semibold text-[#141821] dark:text-white">
                University Courses with Hands-On Topics
              </h4>
              <p className="mt-2 text-[15px] leading-relaxed text-stone-700 dark:text-slate-200">
                {TRAININGS_AND_COURSES.coursework.join(' · ')}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#232A3B] p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-stone-400 dark:hover:border-slate-500 transition-colors overflow-hidden"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Cyber Security</span>
              </div>

              <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#141821] dark:text-white">
                Application &amp; Web Security Foundations
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-slate-200">
                {CYBER_SECURITY.description}
              </p>

              <p className="mt-3 text-xs sm:text-sm font-mono text-stone-700 dark:text-slate-300 leading-relaxed">
                {CYBER_SECURITY.topics.join(' · ')}
              </p>
            </div>

            <div className="pt-4 border-t border-emerald-200/80 dark:border-emerald-800/60 bg-[#EBF7F2] dark:bg-[#192F29] -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 px-6 py-4 sm:px-8 sm:py-5">
              <p className="text-xs font-mono text-emerald-800 dark:text-emerald-300">
                Security-Related Achievement
              </p>
              <p className="mt-1.5 text-[15px] font-semibold text-[#064E3B] dark:text-white">
                {CYBER_SECURITY.rankPlaceholder}
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          whileHover={prefersReducedMotion ? undefined : { y: -3 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#232A3B] p-6 sm:p-8 hover:border-stone-400 dark:hover:border-slate-500 transition-colors"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-stone-200 dark:border-slate-700">
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
              <Briefcase className="w-4 h-4" />
              <span>Work Experience</span>
            </div>
            <span className="text-xs sm:text-sm font-mono text-stone-700 dark:text-slate-300">
              {WORK_EXPERIENCE.period}
            </span>
          </div>

          <div className="mt-5 grid md:grid-cols-12 gap-4 items-baseline">
            <div className="md:col-span-5">
              <h3 className="font-display text-lg font-semibold text-[#141821] dark:text-white">
                {WORK_EXPERIENCE.role}
              </h3>
              <p className="mt-1 text-[15px] text-stone-700 dark:text-slate-200">
                {WORK_EXPERIENCE.company} · {WORK_EXPERIENCE.location}
              </p>
            </div>
            <p className="md:col-span-7 text-[15px] leading-relaxed text-stone-700 dark:text-slate-200">
              {WORK_EXPERIENCE.description}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
