import { useMemo, useState } from 'react';
import { ArrowUpRight, Award, Crown, Shield, Trophy } from 'lucide-react';
import { ARMOR_UPGRADES } from '../data/progression';
import { ArmorSlotId, LeaderboardEntry } from '../types/game';
import { HeroCharacter } from './HeroCharacter';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  currentRank: number;
  userArmorIds: ArmorSlotId[];
  onGoToPractice: () => void;
}

type SortKey = 'level' | 'lessons' | 'xp';

export function LeaderboardView({
  entries,
  currentRank,
  userArmorIds,
  onGoToPractice,
}: LeaderboardViewProps) {
  const [sortBy, setSortBy] = useState<SortKey>('level');

  const sortedEntries = useMemo(() => {
    const copy = [...entries];
    copy.sort((a, b) => {
      if (sortBy === 'lessons') {
        if (b.questsCompleted !== a.questsCompleted) return b.questsCompleted - a.questsCompleted;
        return b.level - a.level;
      }
      if (sortBy === 'xp') {
        if (b.xp !== a.xp) return b.xp - a.xp;
        return b.level - a.level;
      }
      if (b.level !== a.level) return b.level - a.level;
      return b.xp - a.xp;
    });
    return copy;
  }, [entries, sortBy]);

  const userIndex = sortedEntries.findIndex((e) => e.isCurrentUser);
  const currentUser = sortedEntries[userIndex];
  const personAbove = userIndex > 0 ? sortedEntries[userIndex - 1] : null;
  const levelsToPass = personAbove && currentUser ? Math.max(1, personAbove.level - currentUser.level) : 0;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#19264E] pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Student Leaderboard
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#CBD5E1]">
            Compare your level, character size, and armor upgrades with other learners. Your progress is saved in this browser.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToPractice}
          className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-4 py-2 text-xs font-bold text-[#070B1A] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
        >
          Do More Lessons
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#24366B] bg-[#0D1533] p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Trophy className="h-4 w-4 text-[#38BDF8]" />
            <span>Your Place</span>
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white tabular-nums">
            Rank #{currentRank} <span className="text-sm font-normal text-[#94A3B8]">of {entries.length}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#24366B] bg-[#0D1533] p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Crown className="h-4 w-4 text-[#C084FC]" />
            <span>Next Person Above You</span>
          </div>
          <div className="mt-2 font-display text-lg font-bold text-white tabular-nums">
            {personAbove ? (
              <>
                {levelsToPass} {levelsToPass === 1 ? 'level' : 'levels'} to pass{' '}
                <span className="text-[#38BDF8]">{personAbove.playerName}</span>
              </>
            ) : (
              <span className="text-[#38BDF8]">You are #1 at the top</span>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[#24366B] bg-[#0D1533] p-4">
          <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
            <Shield className="h-4 w-4 text-[#38BDF8]" />
            <span>Your Character</span>
          </div>
          <div className="mt-2 font-mono text-lg font-bold text-[#C084FC] tabular-nums">
            {currentUser
              ? `${currentUser.armorTier}/${ARMOR_UPGRADES.length} Armor · ${currentUser.characterSize.toFixed(2)}x Size`
              : '—'}
          </div>
        </div>
      </div>

      {/* Sort Buttons */}
      <div className="mb-4 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-1.5 rounded-xl border border-[#1E2E5C] bg-[#0B122A] p-1">
          {(
            [
              { id: 'level', label: 'Sort by Level' },
              { id: 'lessons', label: 'Sort by Lessons' },
              { id: 'xp', label: 'Sort by XP' },
            ] as { id: SortKey; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSortBy(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                sortBy === tab.id ? 'bg-[#19295C] text-[#38BDF8]' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#1E2E5C] bg-[#0B122B]">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#19264E] bg-[#090E23] text-xs font-semibold text-[#94A3B8]">
              <th className="px-4 py-3.5 w-20">Rank</th>
              <th className="px-4 py-3.5">Learner</th>
              <th className="px-4 py-3.5">Level</th>
              <th className="px-4 py-3.5">Armor</th>
              <th className="px-4 py-3.5">Size</th>
              <th className="px-4 py-3.5">Lessons</th>
              <th className="px-4 py-3.5 text-right">Points (XP)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#152042]">
            {sortedEntries.map((entry, idx) => {
              const rank = idx + 1;
              const armorForPortrait = entry.isCurrentUser
                ? userArmorIds
                : ARMOR_UPGRADES.slice(0, entry.armorTier).map((p) => p.id);

              return (
                <tr
                  key={entry.id}
                  className={
                    entry.isCurrentUser
                      ? 'bg-[#13214B]/90 ring-1 ring-inset ring-[#38BDF8]/50'
                      : 'hover:bg-[#10193A]/70 transition-colors'
                  }
                >
                  <td className="px-4 py-3 font-mono font-bold tabular-nums">
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        rank === 1
                          ? 'text-[#FACC15]'
                          : rank === 2
                            ? 'text-[#38BDF8]'
                            : rank === 3
                              ? 'text-[#C084FC]'
                              : 'text-[#94A3B8]'
                      }`}
                    >
                      {rank <= 3 && <Award className="h-4 w-4 shrink-0" />}
                      #{rank}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <HeroCharacter
                        variant="portrait"
                        equippedArmor={armorForPortrait}
                        characterSize={entry.characterSize}
                        className="h-10 w-10 shrink-0 rounded-full"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-white">
                            {entry.playerName}
                          </span>
                          {entry.isCurrentUser && (
                            <span className="text-[11px] font-semibold text-[#38BDF8]">
                              (You)
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[#94A3B8]">{entry.skillLabel}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#E2E8F0] tabular-nums">
                    Lv. {entry.level} / 250
                  </td>

                  <td className="px-4 py-3 font-mono text-xs text-[#C084FC] tabular-nums">
                    {entry.armorTier} / {ARMOR_UPGRADES.length}
                  </td>

                  <td className="px-4 py-3 font-mono text-xs text-[#7DD3FC] tabular-nums">
                    {entry.characterSize.toFixed(2)}x
                  </td>

                  <td className="px-4 py-3 font-mono text-xs text-[#CBD5E1] tabular-nums">
                    {entry.questsCompleted} / 12
                  </td>

                  <td className="px-4 py-3 text-right font-mono text-sm font-bold text-[#38BDF8] tabular-nums">
                    {entry.xp.toLocaleString()} XP
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
