import { useState } from 'react';
import { ChevronDown, ChevronUp, Shield, Trophy, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ARMOR_UPGRADES, MAX_LEVEL } from '../data/progression';
import { ArmorUpgrade } from '../types/game';
import { ArmorLevelBar, getArmorBarPercentage } from './ArmorLevelBar';

export type ActiveTab = 'practice' | 'lessons' | 'character' | 'leaderboard';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  playerName: string;
  levelState: {
    level: number;
    title: string;
    nextMilestone: ArmorUpgrade | null;
    levelsToNextArmor: number;
    overallProgressPct: number;
    characterSize: number;
  };
  completedCount: number;
  totalLessons: number;
  unlockedArmorCount: number;
  currentRank: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'practice', label: 'Code Practice' },
  { id: 'lessons', label: 'All Lessons' },
  { id: 'character', label: 'My Character' },
  { id: 'leaderboard', label: 'Leaderboard' },
];

export function Navbar({
  activeTab,
  onSelectTab,
  playerName,
  levelState,
  completedCount,
  totalLessons,
  unlockedArmorCount,
  currentRank,
  soundEnabled,
  onToggleSound,
}: NavbarProps) {
  const [barOpen, setBarOpen] = useState(false);
  const railPct = getArmorBarPercentage(levelState.level);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2E5C] bg-[#080D21]/95 backdrop-blur-md">
      <div
        data-tour="navbar-level"
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8"
      >
        {/* Zone 1: Brand Name */}
        <button
          type="button"
          onClick={() => onSelectTab('practice')}
          className="font-display text-xl font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded-md px-1"
        >
          TryCode<span className="text-[#38BDF8]">Quest</span>
        </button>

        {/* Zone 2: Simple Navigation Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#38BDF8] rounded ${
                  isActive ? 'text-[#38BDF8]' : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#A855F7]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Level & Next Armor Upgrade Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Turn on sound'}
            title={soundEnabled ? 'Sound on' : 'Sound off'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2E5C] bg-[#0E1633] text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors shrink-0"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setBarOpen((prev) => !prev)}
            aria-expanded={barOpen}
            className="flex items-center gap-3 rounded-lg border border-[#24366B] bg-[#0F1838] px-3 py-1.5 text-left hover:border-[#38BDF8]/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
          >
            <div className="flex items-center gap-2">
              <span className="font-display text-xs font-bold text-[#070B1A] bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] rounded px-2 py-0.5 tabular-nums">
                Lv. {levelState.level}
              </span>
              <div className="hidden sm:flex flex-col">
                <span className="text-xs font-semibold text-[#F1F5F9] leading-tight tabular-nums">
                  Level {levelState.level} of {MAX_LEVEL}
                </span>
                <span className="text-[11px] text-[#94A3B8] leading-tight">
                  {levelState.nextMilestone
                    ? `Next Armor at Lv.${levelState.nextMilestone.requiredLevel}: ${levelState.nextMilestone.name}`
                    : 'All Armor Upgrades Unlocked'}
                </span>
              </div>
            </div>
            {barOpen ? (
              <ChevronUp className="h-4 w-4 text-[#94A3B8]" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#94A3B8]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Row */}
      <nav
        className="flex md:hidden items-center justify-around border-t border-[#1A2750] px-2 py-1.5"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                isActive ? 'bg-[#172554] text-[#38BDF8]' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Thin Level 1 -> 250 Progress Bar along Header Bottom */}
      <div
        className="h-1 w-full bg-[#0D142E]"
        role="progressbar"
        aria-valuenow={Math.round(railPct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Level 1 to 250 progress"
      >
        <div
          className="h-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#A855F7] transition-all duration-500 ease-out"
          style={{ width: `${railPct}%` }}
        />
      </div>

      {/* Expandable Level 1 to 250 Armor Upgrade Bar Panel */}
      <AnimatePresence>
        {barOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="border-t border-[#1E2E5C] bg-[#0B122A] px-4 py-4 sm:px-6 shadow-2xl"
          >
            <div className="mx-auto max-w-[1440px] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-sm font-semibold text-white">
                    {playerName} · Level {levelState.level} ({levelState.title})
                  </h2>
                  <p className="text-xs text-[#94A3B8] tabular-nums">
                    {completedCount}/{totalLessons} Lessons Done · {unlockedArmorCount}/{ARMOR_UPGRADES.length} Armor Upgrades · Size {levelState.characterSize.toFixed(2)}x · Rank #{currentRank}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setBarOpen(false);
                      onSelectTab('character');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#2C4182] bg-[#131F47] px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:bg-[#19285A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    View Character
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBarOpen(false);
                      onSelectTab('leaderboard');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B2673] bg-[#1E1542] px-3 py-1.5 text-xs font-medium text-[#C084FC] hover:bg-[#2A1D5E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    Leaderboard
                  </button>
                </div>
              </div>

              <ArmorLevelBar level={levelState.level} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
