import { useEffect, useRef, useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ArmorSlotId, ArmorUpgrade } from '../types/game';
import { HeroCharacter } from './HeroCharacter';

interface FloatingClimberHeroProps {
  equippedArmor: ArmorSlotId[];
  characterSize: number;
  level: number;
  unlockedCount: number;
  scrollThreshold: number;
  lastUpgradeEvent: {
    key: number;
    level: number;
    armor: ArmorUpgrade | null;
  } | null;
  onInspectCharacter: () => void;
}

export function FloatingClimberHero({
  equippedArmor,
  characterSize,
  level,
  unlockedCount,
  scrollThreshold,
  lastUpgradeEvent,
  onInspectCharacter,
}: FloatingClimberHeroProps) {
  const [visible, setVisible] = useState(false);
  const [isClimbing, setIsClimbing] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [showUpgradeBanner, setShowUpgradeBanner] = useState(false);

  const lastScrollYRef = useRef(0);
  const climbTimeoutRef = useRef<number | null>(null);
  const bannerTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const shouldShow = y > scrollThreshold;
      setVisible(shouldShow);

      if (!shouldShow) {
        setDismissed(false);
      }

      const delta = Math.abs(y - lastScrollYRef.current);
      if (shouldShow && delta > 4) {
        setIsClimbing(true);
        if (climbTimeoutRef.current) {
          window.clearTimeout(climbTimeoutRef.current);
        }
        climbTimeoutRef.current = window.setTimeout(() => {
          setIsClimbing(false);
        }, 320);
      }
      lastScrollYRef.current = y;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (climbTimeoutRef.current) window.clearTimeout(climbTimeoutRef.current);
    };
  }, [scrollThreshold]);

  // Immediately showcase upgraded character when a quest/lesson is completed
  useEffect(() => {
    if (!lastUpgradeEvent || lastUpgradeEvent.key === 0) return;

    setDismissed(false);
    setCelebrateKey((k) => k + 1);
    setShowUpgradeBanner(true);

    if (bannerTimeoutRef.current) {
      window.clearTimeout(bannerTimeoutRef.current);
    }
    bannerTimeoutRef.current = window.setTimeout(() => {
      setShowUpgradeBanner(false);
    }, 4500);

    return () => {
      if (bannerTimeoutRef.current) window.clearTimeout(bannerTimeoutRef.current);
    };
  }, [lastUpgradeEvent]);

  const shouldRender = visible && !dismissed;
  // Keep compact size on the right side so it never blocks the UI (0.44x to 0.62x)
  const miniScale = Number((characterSize * 0.52).toFixed(2));

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.aside
          initial={{ opacity: 0, y: -72, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.85 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          aria-label="Floating 2D character tracker"
          className="fixed right-3 bottom-3 z-30 flex flex-col items-end gap-1.5 sm:right-5 sm:bottom-5 pointer-events-none"
        >
          {/* Compact Upgrade Callout when a quest completes */}
          <AnimatePresence>
            {showUpgradeBanner && lastUpgradeEvent && (
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                className="pointer-events-auto rounded-lg border border-[#38BDF8]/60 bg-[#0D1738]/95 px-2.5 py-1.5 text-right shadow-lg backdrop-blur-md"
              >
                <div className="font-display text-[11px] font-bold text-[#38BDF8] tabular-nums">
                  Upgraded to Level {lastUpgradeEvent.level}
                </div>
                {lastUpgradeEvent.armor && (
                  <div className="text-[10px] font-medium text-[#C084FC]">
                    +{lastUpgradeEvent.armor.name}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Right-Side Perch */}
          <div className="pointer-events-auto relative flex flex-col items-center rounded-2xl border border-[#24366B] bg-[#090F26]/92 px-2 pt-2 pb-1.5 shadow-[0_10px_30px_rgba(4,8,20,0.75)] backdrop-blur-md">
            {/* Top tiny controls */}
            <div className="flex w-full items-center justify-between gap-2 px-0.5">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                title="Scroll back to top"
                aria-label="Scroll back to top"
                className="flex h-5 w-5 items-center justify-center rounded text-[#94A3B8] hover:bg-[#16234D] hover:text-[#38BDF8] transition-colors"
              >
                <ArrowUp className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                title="Hide mini character"
                aria-label="Hide mini character"
                className="flex h-5 w-5 items-center justify-center rounded text-[#94A3B8] hover:bg-[#16234D] hover:text-white transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </div>

            {/* Little Climbing Pixel Character */}
            <button
              type="button"
              onClick={onInspectCharacter}
              title="View My Character & Armor"
              className="relative flex h-[96px] w-[86px] items-end justify-center overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            >
              <HeroCharacter
                equippedArmor={equippedArmor}
                characterSize={miniScale}
                celebrateKey={celebrateKey}
                isClimbing={isClimbing}
                className="-mb-3"
              />
            </button>

            {/* Minimal Level Readout */}
            <div className="mt-0.5 flex items-center gap-1.5 text-[10px] font-mono tabular-nums">
              <span className="font-bold text-[#38BDF8]">Lv.{level}</span>
              <span className="text-[#475569]">·</span>
              <span className="text-[#C084FC]">{unlockedCount}/5</span>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
