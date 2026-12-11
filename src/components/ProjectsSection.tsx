import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderGit2,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECT_ITEMS, type ProjectCategory, type ProjectItem } from '../content/portfolio';
import { isSafeExternalUrl } from '../lib/contactSecurity';
import {
  PROJECT_CATEGORIES,
  filterProjectsByCategory,
  getWrappedSlideIndex,
} from '../lib/portfolioUtils';
import type { DetailModalContent } from './DetailModal';

interface ProjectsSectionProps {
  onSelectDetail: (detail: DetailModalContent) => void;
}

function toModalContent(project: ProjectItem): DetailModalContent {
  return {
    kicker: project.category,
    title: project.title,
    subtitle: project.tech.join(' · '),
    body: project.summary,
    details: project.architectureDetails,
    highlights: project.highlights,
    links: project.githubUrl ? [{ label: 'View GitHub Repository', url: project.githubUrl }] : [],
  };
}

function BubtCoverPreview() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#D4DFEE] dark:border-slate-700 aspect-[16/10] bg-gradient-to-br from-[#F3F6FB] via-[#FFFFFF] to-[#E9EFF8] dark:from-[#1E2433] dark:via-[#232A3B] dark:to-[#19202E] p-5 flex items-center justify-center">
      <div className="w-full max-w-[17rem] rounded-lg border border-stone-200 dark:border-slate-600 bg-white dark:bg-[#161B26] p-4 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-slate-700 pb-2">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-700 dark:text-blue-400" />
            <span className="text-xs font-semibold text-[#141821] dark:text-white">
              BUBT Cover &amp; Lab Report
            </span>
          </div>
          <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">PDF</span>
        </div>
        <div className="text-center py-1 space-y-1">
          <p className="text-[11px] font-semibold tracking-tight text-blue-800 dark:text-blue-300">
            Bangladesh University of Business and Technology
          </p>
          <p className="text-[11px] text-stone-600 dark:text-slate-400">
            Assignment &amp; Lab Report Cover Sheet
          </p>
        </div>
        <div className="space-y-1.5 pt-1 border-t border-stone-200/80 dark:border-slate-700 text-[11px] text-stone-600 dark:text-slate-300 font-mono">
          <div className="flex justify-between">
            <span>Course Code</span>
            <span>CSE-400</span>
          </div>
          <div className="flex justify-between">
            <span>Export Format</span>
            <span className="text-blue-700 dark:text-blue-400">A4 Print-Ready</span>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-4 bottom-2.5 flex items-center justify-between text-xs font-mono text-stone-600 dark:text-slate-300">
        <span>Flutter · Dart · PDF Generation</span>
      </div>
    </div>
  );
}

function ProjectVisualPreview({
  project,
  prefersReducedMotion,
}: {
  project: ProjectItem;
  prefersReducedMotion: boolean | null;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 h-full">
      {project.imageUrl ? (
        <div className="group relative overflow-hidden rounded-xl border border-stone-200 dark:border-slate-700 aspect-[16/10] bg-stone-100 dark:bg-slate-800">
          <img
            src={project.imageUrl}
            alt={project.imageAlt ?? project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent"
          />
          <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-xs font-mono text-white">
            <span>{project.tech.join(' · ')}</span>
          </div>
        </div>
      ) : (
        <BubtCoverPreview />
      )}

      <div className="rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#1C2230] p-4 sm:p-5 space-y-2.5">
        {project.highlights.map((highlight, idx) => (
          <motion.div
            key={highlight}
            initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.28,
              delay: prefersReducedMotion ? 0 : idx * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex items-start gap-2.5 pb-2 border-b border-stone-200/70 dark:border-slate-700/80 last:border-b-0 last:pb-0"
          >
            <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
              0{idx + 1}.
            </span>
            <span className="text-xs sm:text-sm leading-snug text-stone-700 dark:text-slate-200">
              {highlight}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export function ProjectsSection({ onSelectDetail }: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const filteredProjects = filterProjectsByCategory(PROJECT_ITEMS, selectedCategory);
  const totalSlides = filteredProjects.length;
  const safeIndex = totalSlides > 0 ? Math.min(slideIndex, totalSlides - 1) : 0;
  const activeProject = filteredProjects[safeIndex] ?? filteredProjects[0];

  const handleCategoryChange = (category: ProjectCategory) => {
    setSelectedCategory(category);
    setDirection(1);
    setSlideIndex(0);
  };

  const stepSlide = (delta: number) => {
    if (totalSlides <= 1) return;
    setDirection(delta >= 0 ? 1 : -1);
    setSlideIndex((prev) => getWrappedSlideIndex(prev, delta, totalSlides));
  };

  const jumpToSlide = (targetIndex: number) => {
    if (targetIndex === safeIndex || targetIndex < 0 || targetIndex >= totalSlides) return;
    setDirection(targetIndex > safeIndex ? 1 : -1);
    setSlideIndex(targetIndex);
  };

  useEffect(() => {
    if (prefersReducedMotion || !isAutoPlaying || isHovered || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setSlideIndex((prev) => getWrappedSlideIndex(prev, 1, totalSlides));
    }, 5400);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isAutoPlaying, isHovered, totalSlides]);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-b border-stone-200/80 dark:border-slate-700/80 bg-white dark:bg-[#1C2230]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <p className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
              03. Engineering &amp; Mobile Apps
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141821] dark:text-white text-balance">
              Featured Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-slate-300">
              Applied Flutter mobile apps, RAG document pipelines, and intelligent summarization
              utilities built for practical real-world workflows.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-[#161B26] self-start"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'text-[#141821] dark:text-white'
                      : 'text-stone-600 dark:text-slate-400 hover:text-[#141821] dark:hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterActive"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-white dark:bg-[#232A3B] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {activeProject && (
          <div
            data-testid="projects-slider"
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured projects slider"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') {
                stepSlide(1);
              } else if (event.key === 'ArrowLeft') {
                stepSlide(-1);
              }
            }}
            className="mt-10 space-y-5"
          >
            {/* Slider controls bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs font-mono text-stone-600 dark:text-slate-300">
                <span data-testid="slider-counter" className="font-semibold text-[#141821] dark:text-white">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-stone-400 dark:text-slate-500">
                  ·
                </span>
                <span>{selectedCategory === 'All' ? 'All Featured Builds' : selectedCategory}</span>
              </div>

              <div className="flex items-center gap-2">
                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsAutoPlaying((prev) => !prev)}
                      aria-label={isAutoPlaying ? 'Pause project slider' : 'Play project slider'}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-[#232A3B] text-stone-700 dark:text-slate-200 hover:border-stone-400 dark:hover:border-slate-500 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => stepSlide(-1)}
                      aria-label="Previous project"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-[#232A3B] text-stone-700 dark:text-slate-200 hover:border-stone-400 dark:hover:border-slate-500 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => stepSlide(1)}
                      aria-label="Next project"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-[#232A3B] text-stone-700 dark:text-slate-200 hover:border-stone-400 dark:hover:border-slate-500 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Main Animated Spotlight Slide Stage */}
            <div className="relative overflow-hidden rounded-2xl border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-[#232A3B]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.article
                  key={`${selectedCategory}-${activeProject.id}`}
                  custom={direction}
                  variants={prefersReducedMotion ? undefined : SLIDE_VARIANTS}
                  initial={prefersReducedMotion ? { opacity: 1 } : 'enter'}
                  animate="center"
                  exit={prefersReducedMotion ? { opacity: 1 } : 'exit'}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
                >
                  <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-slate-400">
                        <span className="font-semibold text-blue-700 dark:text-blue-400">
                          {activeProject.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{activeProject.tech[0]}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141821] dark:text-white">
                        {activeProject.title}
                      </h3>

                      <p className="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-slate-200">
                        {activeProject.summary}
                      </p>

                      <p className="mt-4 text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                        {activeProject.architectureDetails}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-300/70 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectDetail(toModalContent(activeProject))}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm"
                      >
                        <Layers className="w-4 h-4" />
                        <span>Inspect Details</span>
                      </button>

                      {activeProject.githubUrl && isSafeExternalUrl(activeProject.githubUrl) && (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
                        >
                          <FolderGit2 className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <ProjectVisualPreview
                      project={activeProject}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </div>
                </motion.article>
              </AnimatePresence>

              {/* Auto-play progress bar */}
              {totalSlides > 1 && isAutoPlaying && !isHovered && !prefersReducedMotion && (
                <motion.div
                  key={`progress-${selectedCategory}-${safeIndex}`}
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5.4, ease: 'linear' }}
                  className="h-[2px] w-full origin-left bg-blue-700 dark:bg-blue-400"
                />
              )}
            </div>

            {/* Interactive Slide Selector Strip */}
            {totalSlides > 1 && (
              <div
                data-testid="projects-slider-strip"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
              >
                {filteredProjects.map((project, index) => {
                  const isCurrent = index === safeIndex;
                  return (
                    <motion.button
                      key={project.id}
                      type="button"
                      aria-current={isCurrent ? 'true' : undefined}
                      onClick={() => jumpToSlide(index)}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      transition={{ duration: 0.16 }}
                      className={`relative text-left rounded-xl border p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        isCurrent
                          ? 'border-blue-700/60 dark:border-blue-400/60 bg-white dark:bg-[#232A3B] shadow-xs'
                          : 'border-stone-200 dark:border-slate-700 bg-[#F7F5F0]/75 dark:bg-[#161B26] hover:border-stone-400 dark:hover:border-slate-500'
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="activeProjectThumbBar"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                          className="absolute inset-x-3 top-0 h-[2px] rounded-b bg-blue-700 dark:bg-blue-400"
                        />
                      )}
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span
                          className={
                            isCurrent
                              ? 'text-blue-700 dark:text-blue-400 font-semibold'
                              : 'text-stone-500 dark:text-slate-400'
                          }
                        >
                          0{index + 1}
                        </span>
                        <span className="text-stone-500 dark:text-slate-400 truncate">
                          {project.tech[0]}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#141821] dark:text-white line-clamp-1">
                        {project.title}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-slate-400 line-clamp-1">
                        {project.category}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
