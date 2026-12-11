import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { isSafeExternalUrl } from '../lib/contactSecurity';

export interface DetailModalContent {
  kicker: string;
  title: string;
  subtitle: string;
  body: string;
  details: string;
  highlights: string[];
  links: Array<{ label: string; url: string }>;
}

interface DetailModalProps {
  content: DetailModalContent | null;
  onClose: () => void;
}

export function DetailModal({ content, onClose }: DetailModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!content) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [content, onClose]);

  return (
    <AnimatePresence>
      {content && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14161A]/60 dark:bg-black/75 backdrop-blur-sm"
          role="presentation"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-[#232A3B] text-[#141821] dark:text-[#F1F5F9] p-6 sm:p-8 shadow-2xl max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-blue-700 dark:text-blue-400">
                  {content.kicker}
                </p>
                <h3
                  id="detail-modal-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#141821] dark:text-white"
                >
                  {content.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600 dark:text-slate-400">{content.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-stone-200 dark:border-slate-600 text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-700 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-slate-300">
              <p>{content.body}</p>
              <div className="pt-4 border-t border-stone-200 dark:border-slate-700">
                <h4 className="font-sans text-sm font-semibold text-[#141821] dark:text-white">
                  Methodology &amp; Technical Scope
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
                  {content.details}
                </p>
              </div>

              {content.highlights.length > 0 && (
                <div className="pt-4 border-t border-stone-200 dark:border-slate-700">
                  <h4 className="font-sans text-sm font-semibold text-[#141821] dark:text-white">
                    Key Highlights
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-stone-600 dark:text-slate-300">
                    {content.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="text-blue-700 dark:text-blue-400 font-mono"
                        >
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {content.links.length > 0 && (
                <div className="pt-4 border-t border-stone-200 dark:border-slate-700 flex flex-wrap gap-3">
                  {content.links
                    .filter((link) => isSafeExternalUrl(link.url))
                    .map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white transition-colors whitespace-nowrap"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
