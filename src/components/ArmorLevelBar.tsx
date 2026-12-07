import { Check } from 'lucide-react';
import { ARMOR_UPGRADES, LEVEL_MILESTONES } from '../data/progression';

interface ArmorLevelBarProps {
  level: number;
  compact?: boolean;
}

export function getArmorBarPercentage(level: number): number {
  const clamped = Math.max(1, Math.min(250, level));
  if (clamped <= 50) {
    return ((clamped - 1) / 49) * 20;
  }
  return 20 + ((clamped - 50) / 200) * 80;
}

export function ArmorLevelBar({ level, compact = false }: ArmorLevelBarProps) {
  const fillPct = getArmorBarPercentage(level);
  const nextUpgrade = ARMOR_UPGRADES.find((item) => level < item.requiredLevel) ?? null;

  return (
    <div className={compact ? 'px-4 py-3' : 'rounded-2xl border border-[#1E2E5C] bg-[#0B122B] p-4 sm:p-5'}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-xs font-bold text-white sm:text-sm">
            Armor Upgrade Bar (Level 1 to 250)
          </h3>
          <p className="text-[11px] text-[#94A3B8] tabular-nums">
            {nextUpgrade
              ? `Next Armor at Level ${nextUpgrade.requiredLevel}: ${nextUpgrade.name} (${nextUpgrade.requiredLevel - level} levels left)`
              : 'All 5 armor upgrades unlocked at Level 250'}
          </p>
        </div>
        <span className="font-mono text-xs font-bold text-[#38BDF8] tabular-nums">
          Level {level} / 250
        </span>
      </div>

      {/* Track + 6 Milestone Nodes (Lv. 1, 50, 100, 150, 200, 250) */}
      <div className="relative pt-1">
        {/* Background Rail */}
        <div className="relative mx-4 h-2.5 rounded-full bg-[#111B3B]">
          {/* Animated Fill */}
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#A855F7] transition-all duration-500 ease-out"
            style={{ width: `${fillPct}%` }}
          />
        </div>

        {/* 6 Nodes aligned across the 5 equal 50-level gaps */}
        <div className="mt-2 grid grid-cols-6 gap-1 text-center">
          {LEVEL_MILESTONES.map((step, idx) => {
            const reached = level >= step.level;
            const isNext = nextUpgrade?.requiredLevel === step.level;

            return (
              <div key={step.level} className="flex flex-col items-center">
                <div
                  className={`-mt-[19px] mb-1.5 flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold transition-colors ${
                    reached
                      ? 'border-[#7DD3FC] bg-gradient-to-br from-[#38BDF8] to-[#8B5CF6] text-[#070B1A]'
                      : isNext
                        ? 'border-[#38BDF8] bg-[#132049] text-[#38BDF8]'
                        : 'border-[#2B3F7A] bg-[#0B122A] text-[#64748B]'
                  }`}
                >
                  {reached ? <Check className="h-3 w-3 stroke-[3]" /> : idx}
                </div>
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums ${
                    reached ? 'text-[#38BDF8]' : isNext ? 'text-white' : 'text-[#64748B]'
                  }`}
                >
                  Lv.{step.level}
                </span>
                <span
                  className={`mt-0.5 text-[10px] leading-tight ${
                    reached ? 'text-[#E2E8F0] font-medium' : 'text-[#94A3B8]'
                  }`}
                >
                  {step.rewardLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
