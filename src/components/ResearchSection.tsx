import { useState } from 'react';
import { ArrowUpRight, BookOpen, Eye, Layers, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { RESEARCH_ITEMS, type ResearchItem } from '../content/portfolio';
import { isSafeExternalUrl } from '../lib/contactSecurity';
import type { DetailModalContent } from './DetailModal';

interface ResearchSectionProps {
  onSelectDetail: (detail: DetailModalContent) => void;
}

function toModalContent(item: ResearchItem): DetailModalContent {
  return {
    kicker: `${item.status} · ${item.role}`,
    title: item.title,
    subtitle: item.venue,
    body: item.summary,
    details: item.methodology,
    highlights: item.metrics,
    links: item.links,
  };
}

export function ResearchSection({ onSelectDetail }: ResearchSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [thesisMode, setThesisMode] = useState<'gradcam' | 'architecture'>('gradcam');
  const [heatmapIntensity, setHeatmapIntensity] = useState<number>(78);

  return (
    <section
      id="research"
      className="py-16 sm:py-24 border-b border-stone-200/80 dark:border-slate-700/80 bg-[#F7F5F0] dark:bg-[#161B26]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
            02. Academic Output &amp; Benchmarks
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141821] dark:text-white text-balance">
            Research &amp; Publications
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-slate-300">
            Peer-reviewed agricultural computer vision datasets, mobile inference engineering, and
            multi-view thoracic radiograph classification.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {RESEARCH_ITEMS.map((item, index) => {
            const isFeaturedThesis = item.id === 'medfusionnet';
            const isTopCardWithImage = !isFeaturedThesis && Boolean(item.imageUrl);

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#232A3B] hover:border-stone-400 dark:hover:border-slate-500 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors shadow-xs ${
                  isFeaturedThesis ? 'lg:col-span-2' : ''
                }`}
              >
                <div className={isFeaturedThesis ? 'grid lg:grid-cols-12 gap-8 items-center' : ''}>
                  <div className={isFeaturedThesis ? 'lg:col-span-7' : ''}>
                    {/* Subject-matched photographic banner for MangoClassify-12 & MangoFusionNet */}
                    {isTopCardWithImage && item.imageUrl && (
                      <div className="relative mb-5 overflow-hidden rounded-xl border border-stone-200 dark:border-slate-700 aspect-[16/9] bg-stone-100 dark:bg-slate-800">
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt ?? item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent"
                        />
                        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3 text-white">
                          <div>
                            <p className="text-xs font-mono font-semibold text-emerald-300">
                              {item.id === 'mangoclassify-12'
                                ? '12 Cultivars · 3,900 Samples'
                                : 'Flutter Mobile · Real-Time Inference'}
                            </p>
                            <p className="text-xs text-slate-100">
                              {item.id === 'mangoclassify-12'
                                ? 'Agricultural Computer Vision Benchmark'
                                : 'End-to-End Cultivar Recognition'}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-slate-400">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {item.status}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.venue}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#141821] dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-slate-300">
                      {item.summary}
                    </p>

                    {/* Light harmonious Mineral Slate-Blue pipeline bar for MangoFusionNet */}
                    {item.id === 'mangofusionnet' && (
                      <div className="mt-5 rounded-xl border border-[#D4DFEE] dark:border-slate-700 bg-[#F2F5FA] dark:bg-[#1C2230] p-4 grid grid-cols-3 gap-2.5 text-xs">
                        <div className="rounded-lg bg-white dark:bg-[#232A3B] border border-[#DDE6F3] dark:border-slate-700 p-2.5">
                          <span className="font-mono text-blue-700 dark:text-blue-400 font-semibold">
                            01.
                          </span>
                          <p className="mt-0.5 font-medium text-[#141821] dark:text-white">
                            Image Capture
                          </p>
                        </div>
                        <div className="rounded-lg bg-white dark:bg-[#232A3B] border border-[#DDE6F3] dark:border-slate-700 p-2.5">
                          <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                            02.
                          </span>
                          <p className="mt-0.5 font-medium text-[#141821] dark:text-white">
                            REST Inference
                          </p>
                        </div>
                        <div className="rounded-lg bg-white dark:bg-[#232A3B] border border-[#DDE6F3] dark:border-slate-700 p-2.5">
                          <span className="font-mono text-blue-700 dark:text-blue-400 font-semibold">
                            03.
                          </span>
                          <p className="mt-0.5 font-medium text-[#141821] dark:text-white">
                            Cultivar Match
                          </p>
                        </div>
                      </div>
                    )}

                    {isFeaturedThesis && (
                      <div className="mt-5 pt-4 border-t border-stone-200/80 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-stone-600 dark:text-slate-400">
                            Inspect Plate:
                          </span>
                          <div
                            role="group"
                            aria-label="Inspect MedFusionNet visualization mode"
                            className="inline-flex items-center gap-1 p-1 rounded-lg border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-[#161B26]"
                          >
                            <button
                              type="button"
                              aria-pressed={thesisMode === 'gradcam'}
                              onClick={() => setThesisMode('gradcam')}
                              className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                thesisMode === 'gradcam'
                                  ? 'text-[#141821] dark:text-white'
                                  : 'text-stone-600 dark:text-slate-400 hover:text-[#141821] dark:hover:text-slate-200'
                              }`}
                            >
                              {thesisMode === 'gradcam' && (
                                <motion.span
                                  layoutId="thesisViewMode"
                                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                  className="absolute inset-0 rounded-md bg-white dark:bg-[#232A3B] shadow-xs"
                                />
                              )}
                              <Eye className="relative z-10 w-3.5 h-3.5" />
                              <span className="relative z-10">Grad-CAM View</span>
                            </button>

                            <button
                              type="button"
                              aria-pressed={thesisMode === 'architecture'}
                              onClick={() => setThesisMode('architecture')}
                              className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                                thesisMode === 'architecture'
                                  ? 'text-[#141821] dark:text-white'
                                  : 'text-stone-600 dark:text-slate-400 hover:text-[#141821] dark:hover:text-slate-200'
                              }`}
                            >
                              {thesisMode === 'architecture' && (
                                <motion.span
                                  layoutId="thesisViewMode"
                                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                  className="absolute inset-0 rounded-md bg-white dark:bg-[#232A3B] shadow-xs"
                                />
                              )}
                              <Layers className="relative z-10 w-3.5 h-3.5" />
                              <span className="relative z-10">Fusion Pipeline</span>
                            </button>
                          </div>
                        </div>

                        {thesisMode === 'gradcam' && (
                          <label className="flex items-center gap-2.5 text-xs text-stone-700 dark:text-slate-300">
                            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                            <span className="whitespace-nowrap">Attention Focus</span>
                            <input
                              type="range"
                              min={20}
                              max={100}
                              value={heatmapIntensity}
                              onChange={(event) => setHeatmapIntensity(Number(event.target.value))}
                              aria-label="Adjust Grad-CAM attention overlay intensity"
                              className="w-24 accent-blue-700 dark:accent-blue-400 cursor-pointer"
                            />
                            <span className="font-mono text-xs w-8 text-right">
                              {heatmapIntensity}%
                            </span>
                          </label>
                        )}
                      </div>
                    )}

                    <p className="mt-4 text-xs font-mono text-stone-600 dark:text-slate-400 leading-relaxed">
                      {item.metrics.join(' · ')}
                    </p>
                  </div>

                  {isFeaturedThesis && item.imageUrl && (
                    <div className="lg:col-span-5">
                      <AnimatePresence mode="wait">
                        {thesisMode === 'gradcam' ? (
                          <motion.div
                            key="gradcam"
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.24 }}
                            className="relative overflow-hidden rounded-xl border border-stone-200 dark:border-slate-700 bg-slate-900 aspect-[16/10]"
                          >
                            <img
                              src={item.imageUrl}
                              alt={item.imageAlt ?? item.title}
                              referrerPolicy="no-referrer"
                              style={{
                                filter: `contrast(${0.88 + (heatmapIntensity / 100) * 0.28}) saturate(${0.5 + (heatmapIntensity / 100) * 0.75})`,
                              }}
                              className="w-full h-full object-cover transition-[filter] duration-150"
                            />
                            <div
                              aria-hidden="true"
                              style={{ opacity: (heatmapIntensity / 100) * 0.45 }}
                              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_36%_46%,rgba(16,185,129,0.55),rgba(37,99,235,0.22)_42%,transparent_70%)] transition-opacity duration-150"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-scan-sweep"
                            />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="architecture"
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.24 }}
                            className="rounded-xl border border-[#D4DFEE] dark:border-slate-700 bg-[#F2F5FA] dark:bg-[#1C2230] p-5 aspect-[16/10] flex flex-col justify-between"
                          >
                            <div className="flex items-center justify-between text-xs font-mono text-blue-700 dark:text-blue-400">
                              <span>Swin-Transformer Multi-View</span>
                              <span>XAI Verified</span>
                            </div>
                            <div className="space-y-2.5 text-xs text-stone-700 dark:text-slate-300">
                              <div className="flex items-center justify-between border-b border-stone-300/70 dark:border-slate-700 pb-2">
                                <span>Backbone</span>
                                <span className="font-mono font-semibold text-[#141821] dark:text-white">
                                  Multi-View Swin-T
                                </span>
                              </div>
                              <div className="flex items-center justify-between border-b border-stone-300/70 dark:border-slate-700 pb-2">
                                <span>Clinical Scope</span>
                                <span className="font-mono font-semibold text-[#141821] dark:text-white">
                                  10 Thoracic Classes
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span>Explainability</span>
                                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                                  Grad-CAM Attention Maps
                                </span>
                              </div>
                            </div>
                            <p className="text-xs font-mono text-stone-600 dark:text-slate-400">
                              25,825 instances · 25,148 unique radiographs
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-stone-200/80 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectDetail(toModalContent(item))}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-sm"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>View Methodology</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-4">
                    {item.links
                      .filter((link) => isSafeExternalUrl(link.url))
                      .map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
