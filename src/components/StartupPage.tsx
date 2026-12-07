import { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Play, Shield, Trophy } from 'lucide-react';
import { ARMOR_UPGRADES } from '../data/progression';
import { ArmorSlotId } from '../types/game';
import { ArmorLevelBar } from './ArmorLevelBar';
import { HeroCharacter } from './HeroCharacter';

interface StartupPageProps {
  playerName: string;
  currentLevel: number;
  unlockedArmorIds: ArmorSlotId[];
  currentSize: number;
  onStartWithTour: () => void;
  onStartDirectly: () => void;
}

const PREVIEW_LEVELS: { label: string; level: number; armor: ArmorSlotId[]; size: number }[] = [
  { label: 'Lv. 1 Start', level: 1, armor: [], size: 0.78 },
  { label: 'Lv. 50 Boots', level: 50, armor: ['boots'], size: 0.87 },
  { label: 'Lv. 150 Armor', level: 150, armor: ['boots', 'gloves', 'chest'], size: 1.07 },
  { label: 'Lv. 250 Max', level: 250, armor: ['boots', 'gloves', 'chest', 'helmet', 'sword'], size: 1.28 },
];

export function StartupPage({
  playerName,
  currentLevel,
  unlockedArmorIds,
  currentSize,
  onStartWithTour,
  onStartDirectly,
}: StartupPageProps) {
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);
  const activePreview = previewIdx !== null ? PREVIEW_LEVELS[previewIdx] : null;

  const displayLevel = activePreview ? activePreview.level : currentLevel;
  const displayArmor = activePreview ? activePreview.armor : unlockedArmorIds;
  const displaySize = activePreview ? activePreview.size : currentSize;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        {/* LEFT COLUMN: Welcome, Simple Rules & How to Start */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#1E2E5C] bg-[#0B122B] p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold text-[#38BDF8]">
              Welcome to TryCodeQuest · {playerName}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Learn HTML, CSS, and JavaScript by Leveling Up
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Practice writing real website code in a live editor. Each finished lesson grows your 2D pixel character bigger and unlocks new armor from Level 1 to Level 250.
            </p>

            {/* Clear 4-Rule Guide */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#1B2954] bg-[#0E1736] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
                  <BookOpen className="h-4 w-4 shrink-0" />
                  <span>01. Read the Lesson</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  Read the short steps and example code on the left side. Every topic uses clear, simple instructions.
                </p>
              </div>

              <div className="rounded-xl border border-[#1B2954] bg-[#0E1736] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#38BDF8]">
                  <Play className="h-4 w-4 shrink-0" />
                  <span>02. Write &amp; Run Code</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  Type your code in the editor and click <strong>Run &amp; Level Up</strong> to test your live web page right away.
                </p>
              </div>

              <div className="rounded-xl border border-[#1B2954] bg-[#0E1736] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C084FC]">
                  <Shield className="h-4 w-4 shrink-0" />
                  <span>03. Grow &amp; Unlock Armor</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  Each lesson makes your pixel character bigger. Every 50 levels (50, 100, 150, 200, 250) unlocks a new armor piece.
                </p>
              </div>

              <div className="rounded-xl border border-[#1B2954] bg-[#0E1736] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#C084FC]">
                  <Trophy className="h-4 w-4 shrink-0" />
                  <span>04. Climb the Leaderboard</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                  Your levels and code save automatically in this browser. Compare your rank with other learners anytime.
                </p>
              </div>
            </div>
          </div>

          {/* Startup Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#19264E] pt-6">
            <button
              type="button"
              onClick={onStartWithTour}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-5 py-3 text-sm font-bold text-[#070B1A] shadow-sm hover:brightness-110 active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
            >
              <Compass className="h-4 w-4" />
              Start Guided Tour &amp; Code
            </button>
            <button
              type="button"
              onClick={onStartDirectly}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2A3E78] bg-[#121D44] px-5 py-3 text-sm font-semibold text-[#E2E8F0] hover:border-[#38BDF8]/60 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Skip Tour &amp; Start Coding
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Pixel Character & Armor Evolution Preview */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#1E2E5C] bg-[#0B122B] overflow-hidden lg:col-span-5">
          <div className="p-5 pb-3 border-b border-[#19264E] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Preview Character Upgrades
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Click a button below to preview how your pixel character grows
              </p>
            </div>
            {previewIdx !== null && (
              <button
                type="button"
                onClick={() => setPreviewIdx(null)}
                className="text-xs font-medium text-[#38BDF8] hover:underline"
              >
                Show My Current Level
              </button>
            )}
          </div>

          {/* Interactive Preview Buttons */}
          <div className="flex flex-wrap gap-1.5 px-5 pt-4">
            {PREVIEW_LEVELS.map((preset, idx) => {
              const isSelected = previewIdx === idx;
              return (
                <button
                  key={preset.level}
                  type="button"
                  onClick={() => setPreviewIdx(idx)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#1D316B] text-[#38BDF8] border border-[#38BDF8]/60'
                      : 'border border-[#1E2E5C] bg-[#0F1838] text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          {/* Character Stage */}
          <div className="relative flex flex-1 min-h-[250px] items-end justify-center px-4 pt-6 pb-4">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 55%, rgba(56,189,248,0.14), rgba(139,92,246,0.12) 45%, transparent 75%)',
              }}
            />
            <HeroCharacter
              equippedArmor={displayArmor}
              characterSize={displaySize}
              celebrateKey={previewIdx ?? 0}
            />
          </div>

          <div className="border-t border-[#19264E] bg-[#090F24]">
            <div className="flex items-center justify-between px-4 pt-3 text-xs text-[#94A3B8] tabular-nums">
              <span>
                Showing: <strong className="text-white">Level {displayLevel}</strong>
              </span>
              <span>
                Armor: <strong className="text-[#C084FC]">{displayArmor.length}/{ARMOR_UPGRADES.length}</strong> · Size{' '}
                <strong className="text-[#38BDF8]">{displaySize.toFixed(2)}x</strong>
              </span>
            </div>
            <ArmorLevelBar level={displayLevel} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
