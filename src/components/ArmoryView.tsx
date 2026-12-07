import { useState } from 'react';
import { Check, Edit3, Lock, RotateCcw, Shield, Sparkles } from 'lucide-react';
import { ARMOR_UPGRADES } from '../data/progression';
import { ArmorSlotId, ArmorUpgrade } from '../types/game';
import { soundFx } from '../utils/sound';
import { ArmorLevelBar } from './ArmorLevelBar';
import { HeroCharacter } from './HeroCharacter';
import arenaBgUrl from '../assets/images/arena_stage_backdrop_1796561920385.jpg';

interface ArmoryViewProps {
  playerName: string;
  xp: number;
  completedCount: number;
  totalPower: number;
  levelState: {
    level: number;
    title: string;
    nextMilestone: ArmorUpgrade | null;
    levelsToNextArmor: number;
    overallProgressPct: number;
    characterSize: number;
  };
  unlockedArmorIds: ArmorSlotId[];
  activeArmorIds: ArmorSlotId[];
  soundEnabled: boolean;
  onUpdatePlayerName: (name: string) => void;
  onToggleArmorSlot: (slotId: ArmorSlotId) => void;
  onResetProgress: () => void;
  onGoToPractice: () => void;
}

const ARENA_BG = arenaBgUrl;

export function ArmoryView({
  playerName,
  xp,
  completedCount,
  totalPower,
  levelState,
  unlockedArmorIds,
  activeArmorIds,
  soundEnabled,
  onUpdatePlayerName,
  onToggleArmorSlot,
  onResetProgress,
  onGoToPractice,
}: ArmoryViewProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(playerName);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePlayerName(nameDraft);
    setEditingName(false);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#19264E] pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            My Character &amp; Armor Upgrades
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#CBD5E1]">
            See your character grow from Level 1 to Level 250. Every 50 levels unlocks a new armor piece.
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToPractice}
          className="rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-4 py-2 text-xs font-bold text-[#070B1A] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
        >
          Back to Code Practice
        </button>
      </div>

      {/* Full Width Level 1 to 250 Armor Upgrade Bar */}
      <div className="mb-6">
        <ArmorLevelBar level={levelState.level} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* LEFT: 2D Character Preview */}
        <div className="rounded-2xl border border-[#1E2E5C] bg-[#0D1531] overflow-hidden lg:col-span-5">
          <div className="relative h-[320px] w-full overflow-hidden">
            {!bgFailed ? (
              <img
                src={ARENA_BG}
                alt="Character display background"
                referrerPolicy="no-referrer"
                onError={() => setBgFailed(true)}
                className="h-full w-full object-cover opacity-75"
              />
            ) : (
              <div
                className="h-full w-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, rgba(56,189,248,0.18), rgba(124,58,237,0.16) 45%, #091026 85%)',
                }}
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1531] via-[#0D1531]/30 to-[#0D1531]/35" />

            <div className="absolute right-4 top-4 z-20">
              <button
                type="button"
                onClick={() => {
                  setCelebrateKey((k) => k + 1);
                  soundFx.playCelebrate(soundEnabled);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#091128]/85 px-3 py-1.5 text-xs font-medium text-[#7DD3FC] hover:bg-[#132049] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Jump
              </button>
            </div>

            <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
              <HeroCharacter
                equippedArmor={activeArmorIds}
                characterSize={levelState.characterSize}
                celebrateKey={celebrateKey}
              />
            </div>
          </div>

          <div className="p-5 space-y-4">
            {/* Editable Name */}
            <div>
              <div className="text-xs text-[#94A3B8] mb-1">Your Name (Shown on Leaderboard)</div>
              {editingName ? (
                <form onSubmit={handleSaveName} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    maxLength={20}
                    autoFocus
                    className="w-full rounded-lg border border-[#38BDF8]/60 bg-[#080D20] px-3 py-1.5 text-sm text-white outline-none"
                    aria-label="Your name"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#38BDF8] px-3 py-1.5 text-xs font-bold text-[#070B1A] whitespace-nowrap shrink-0"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Save
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display text-xl font-bold text-white">{playerName}</div>
                    <div className="text-xs text-[#7DD3FC]">
                      Level {levelState.level} · {levelState.title}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(playerName);
                      setEditingName(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#24366B] bg-[#121D44] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    Change Name
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-[#1A2750] pt-4">
              <div>
                <div className="text-[11px] text-[#94A3B8]">Total XP</div>
                <div className="font-mono text-base font-bold text-[#38BDF8] tabular-nums">{xp}</div>
              </div>
              <div>
                <div className="text-[11px] text-[#94A3B8]">Character Size</div>
                <div className="font-mono text-base font-bold text-[#C084FC] tabular-nums">
                  {levelState.characterSize.toFixed(2)}x
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#94A3B8]">Power Score</div>
                <div className="font-mono text-base font-bold text-white tabular-nums">{totalPower}</div>
              </div>
            </div>

            <div className="border-t border-[#1A2750] pt-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-rose-400 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Saved Progress
                </button>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 text-xs">
                  <span className="text-rose-200">Delete all saved progress in this browser?</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-md border border-[#334155] px-2.5 py-1 text-[#CBD5E1] hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                      className="rounded-md bg-rose-500 px-2.5 py-1 font-semibold text-white hover:bg-rose-600"
                    >
                      Yes, Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: 5 Armor Upgrades (Level 50, 100, 150, 200, 250) */}
        <div className="lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              Armor List ({unlockedArmorIds.length} / {ARMOR_UPGRADES.length} Unlocked)
            </h2>
            <span className="text-xs text-[#94A3B8] tabular-nums">
              {completedCount} Lessons Done
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ARMOR_UPGRADES.map((piece) => {
              const unlocked = unlockedArmorIds.includes(piece.id);
              const equipped = activeArmorIds.includes(piece.id);
              const levelsLeft = Math.max(0, piece.requiredLevel - levelState.level);

              return (
                <div
                  key={piece.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                    unlocked
                      ? equipped
                        ? 'border-[#38BDF8]/60 bg-[#101C42]'
                        : 'border-[#2B3F7A] bg-[#0C1430]'
                      : 'border-[#19264E] bg-[#0A1026]/80 opacity-85'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          piece.accentColor === 'purple' ? 'text-[#C084FC]' : 'text-[#38BDF8]'
                        }`}
                      >
                        Level {piece.requiredLevel} · {piece.partLabel}
                      </span>
                      <span className="font-mono text-[#CBD5E1] tabular-nums">
                        +{piece.powerBonus} Power
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-base font-bold text-white">
                      {piece.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                      {piece.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#19264E] pt-3">
                    {unlocked ? (
                      <>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8]">
                          <Shield className="h-3.5 w-3.5" />
                          {equipped ? 'On Character' : 'Not Wearing'}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleArmorSlot(piece.id)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            equipped
                              ? 'border border-[#2E4485] bg-[#142048] text-[#CBD5E1] hover:text-white'
                              : 'bg-[#38BDF8] text-[#070B1A] hover:brightness-110'
                          }`}
                        >
                          {equipped ? 'Take Off' : 'Wear Armor'}
                        </button>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] tabular-nums">
                        <Lock className="h-3.5 w-3.5 text-[#64748B]" />
                        Reach Level {piece.requiredLevel} ({levelsLeft} levels left)
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
