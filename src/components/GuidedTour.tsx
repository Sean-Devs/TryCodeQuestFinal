import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface TourStep {
  selector: string;
  title: string;
  description: string;
  preferredPlacement: 'bottom' | 'top' | 'left' | 'right';
}

export const WORKSPACE_TOUR_STEPS: TourStep[] = [
  {
    selector: '[data-tour="navbar-level"]',
    title: 'Navigation & Level Tracker',
    description:
      'Use the top menu to move between Code Practice, All Lessons, My Character, and Leaderboard. Click the Level button on the right to see your Level 1 to 250 armor progress.',
    preferredPlacement: 'bottom',
  },
  {
    selector: '[data-tour="hero-stage"]',
    title: '2D Pixel Character & Armor Bar',
    description:
      'Your pixel character grows larger after every finished lesson. Every 50 levels (50, 100, 150, 200, and 250) unlocks a new piece of armor shown on this bar.',
    preferredPlacement: 'right',
  },
  {
    selector: '[data-tour="lesson-guide"]',
    title: 'Lesson Guide & Checklist',
    description:
      'Read what to build here, look at the Example Code box, and watch the Lesson Steps get checkmarks as your code passes.',
    preferredPlacement: 'right',
  },
  {
    selector: '[data-tour="code-editor"]',
    title: 'Write Code Here',
    description:
      'Type your HTML, CSS, or JavaScript inside this editor. Stuck on a step? Click Need Help? or Show Answer under the checklist.',
    preferredPlacement: 'left',
  },
  {
    selector: '[data-tour="live-result"]',
    title: 'Run Button & Live Result',
    description:
      'Click Run & Level Up (or press Ctrl + Enter) to see your web page update live here and earn levels for your character!',
    preferredPlacement: 'left',
  },
];

interface GuidedTourProps {
  isOpen: boolean;
  onClose: () => void;
  onFinish: () => void;
}

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function GuidedTour({ isOpen, onClose, onFinish }: GuidedTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<SpotlightRect | null>(null);

  const currentStep = WORKSPACE_TOUR_STEPS[stepIndex];

  const measureTarget = useCallback(() => {
    if (!isOpen || !currentStep) return;
    const el = document.querySelector(currentStep.selector) as HTMLElement | null;
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setRect({
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
  }, [currentStep, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setStepIndex(0);
      return;
    }

    const el = document.querySelector(currentStep.selector) as HTMLElement | null;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    const timer = window.setTimeout(measureTarget, 260);
    measureTarget();

    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget);
    };
  }, [currentStep, isOpen, measureTarget]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        if (stepIndex < WORKSPACE_TOUR_STEPS.length - 1) {
          setStepIndex((i) => i + 1);
        } else {
          onFinish();
        }
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onFinish, stepIndex]);

  if (!isOpen || !currentStep) return null;

  // Compute safe coachmark card position inside the viewport
  const cardWidth = Math.min(340, typeof window !== 'undefined' ? window.innerWidth - 32 : 340);
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;

  let cardTop = Math.round(vh / 2 - 110);
  let cardLeft = Math.round(vw / 2 - cardWidth / 2);

  if (rect) {
    const gap = 16;
    const estCardHeight = 205;

    if (currentStep.preferredPlacement === 'right' && rect.left + rect.width + gap + cardWidth <= vw - 16) {
      cardLeft = rect.left + rect.width + gap;
      cardTop = Math.min(vh - estCardHeight - 16, Math.max(16, rect.top + 12));
    } else if (currentStep.preferredPlacement === 'left' && rect.left - gap - cardWidth >= 16) {
      cardLeft = rect.left - gap - cardWidth;
      cardTop = Math.min(vh - estCardHeight - 16, Math.max(16, rect.top + 12));
    } else if (rect.top + rect.height + gap + estCardHeight <= vh - 16) {
      cardTop = rect.top + rect.height + gap;
      cardLeft = Math.min(vw - cardWidth - 16, Math.max(16, rect.left + rect.width / 2 - cardWidth / 2));
    } else if (rect.top - gap - estCardHeight >= 16) {
      cardTop = rect.top - gap - estCardHeight;
      cardLeft = Math.min(vw - cardWidth - 16, Math.max(16, rect.left + rect.width / 2 - cardWidth / 2));
    } else {
      // Mobile fallback pinned cleanly at bottom
      cardTop = vh - estCardHeight - 16;
      cardLeft = Math.round(vw / 2 - cardWidth / 2);
    }
  }

  const isLast = stepIndex === WORKSPACE_TOUR_STEPS.length - 1;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 pointer-events-auto" role="dialog" aria-modal="true" aria-label="Website guided tour">
        {/* Click backdrop to skip or keep focused */}
        <div className="fixed inset-0 bg-transparent" onClick={onClose} />

        {/* Spotlight cutout framing the active UI section */}
        {rect && (
          <motion.div
            initial={false}
            animate={{
              top: rect.top - 6,
              left: rect.left - 6,
              width: rect.width + 12,
              height: rect.height + 12,
            }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="pointer-events-none fixed rounded-2xl border-2 border-[#38BDF8] shadow-[0_0_0_9999px_rgba(4,7,18,0.82),0_0_24px_rgba(56,189,248,0.45)]"
          />
        )}

        {/* Lightroom-style Coachmark Explanation Card */}
        <motion.div
          key={stepIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          style={{
            top: cardTop,
            left: cardLeft,
            width: cardWidth,
          }}
          className="fixed z-50 rounded-2xl border border-[#38BDF8]/60 bg-[#0D1636] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
              Step {stepIndex + 1} of {WORKSPACE_TOUR_STEPS.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close guide"
              className="flex h-6 w-6 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#19295C] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h3 className="mt-2 font-display text-lg font-bold text-white">
            {currentStep.title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
            {currentStep.description}
          </p>

          {/* Progress Dots */}
          <div className="mt-4 flex items-center gap-1.5">
            {WORKSPACE_TOUR_STEPS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to step ${idx + 1}`}
                onClick={() => setStepIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === stepIndex
                    ? 'w-5 bg-[#38BDF8]'
                    : idx < stepIndex
                      ? 'w-2 bg-[#8B5CF6]'
                      : 'w-2 bg-[#2B3F7A]'
                }`}
              />
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#1D2D5E] pt-3.5">
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-[#94A3B8] hover:text-white transition-colors"
            >
              Skip Tour
            </button>

            <div className="flex items-center gap-2">
              {stepIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#24366B] bg-[#121D44] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (isLast) {
                    onFinish();
                  } else {
                    setStepIndex((i) => i + 1);
                  }
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-4 py-1.5 text-xs font-bold text-[#070B1A] hover:brightness-110 transition-all"
              >
                {isLast ? 'Start Coding' : 'Next'}
                {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
