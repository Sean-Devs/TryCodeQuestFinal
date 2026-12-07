import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ARMOR_UPGRADES,
  RIVAL_LEADERBOARD_SEEDS,
  computeLevelState,
  getUnlockedArmorIds,
} from '../data/progression';
import { QUESTS } from '../data/quests';
import { ArmorSlotId, LeaderboardEntry, PlayerProgress } from '../types/game';

const STORAGE_KEY = 'trycodequest_state_v2';

const DEFAULT_EQUIPPED: Record<ArmorSlotId, boolean> = {
  boots: true,
  gloves: true,
  chest: true,
  helmet: true,
  sword: true,
};

const DEFAULT_PROGRESS: PlayerProgress = {
  playerName: 'Player 1',
  xp: 0,
  completedQuestIds: [],
  savedCodeByQuest: {},
  activeQuestId: QUESTS[0].id,
  equippedArmor: { ...DEFAULT_EQUIPPED },
  soundEnabled: true,
  lastCompletedAt: null,
  hasSeenWelcome: false,
  hasCompletedTour: false,
};

function loadStoredProgress(): PlayerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      equippedArmor: {
        ...DEFAULT_EQUIPPED,
        ...(parsed.equippedArmor ?? {}),
      },
      completedQuestIds: Array.isArray(parsed.completedQuestIds) ? parsed.completedQuestIds : [],
      savedCodeByQuest:
        parsed.savedCodeByQuest && typeof parsed.savedCodeByQuest === 'object'
          ? parsed.savedCodeByQuest
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useGameProgress() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadStoredProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const completedCount = progress.completedQuestIds.length;
  const levelState = useMemo(
    () => computeLevelState(progress.xp, completedCount),
    [progress.xp, completedCount]
  );

  const unlockedArmorIds = useMemo(
    () => getUnlockedArmorIds(levelState.level),
    [levelState.level]
  );

  const activeArmorIds = useMemo(
    () => unlockedArmorIds.filter((id) => progress.equippedArmor[id] !== false),
    [unlockedArmorIds, progress.equippedArmor]
  );

  const totalPower = useMemo(() => {
    const basePower = 20 + levelState.level;
    const armorPower = ARMOR_UPGRADES.filter((item) => unlockedArmorIds.includes(item.id)).reduce(
      (sum, item) => sum + item.powerBonus,
      0
    );
    return basePower + armorPower;
  }, [levelState.level, unlockedArmorIds]);

  const setActiveQuestId = useCallback((questId: string) => {
    setProgress((prev) => ({ ...prev, activeQuestId: questId }));
  }, []);

  const saveQuestCode = useCallback((questId: string, code: string) => {
    setProgress((prev) => ({
      ...prev,
      savedCodeByQuest: {
        ...prev.savedCodeByQuest,
        [questId]: code,
      },
    }));
  }, []);

  const setPlayerName = useCallback((name: string) => {
    const cleaned = name.trim().slice(0, 20) || 'Player 1';
    setProgress((prev) => ({ ...prev, playerName: cleaned }));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const markWelcomeSeen = useCallback(() => {
    setProgress((prev) => (prev.hasSeenWelcome ? prev : { ...prev, hasSeenWelcome: true }));
  }, []);

  const markTourCompleted = useCallback(() => {
    setProgress((prev) => (prev.hasCompletedTour ? prev : { ...prev, hasCompletedTour: true }));
  }, []);

  const toggleArmorSlot = useCallback((slotId: ArmorSlotId) => {
    setProgress((prev) => ({
      ...prev,
      equippedArmor: {
        ...prev.equippedArmor,
        [slotId]: !(prev.equippedArmor[slotId] !== false),
      },
    }));
  }, []);

  const completeQuest = useCallback(
    (questId: string) => {
      const quest = QUESTS.find((q) => q.id === questId);
      if (!quest || progress.completedQuestIds.includes(questId)) {
        return {
          newlyCompleted: false,
          xpGained: 0,
          unlockedArmor: null as typeof ARMOR_UPGRADES[number] | null,
          leveledUp: false,
          newLevel: levelState.level,
          newSize: levelState.characterSize,
        };
      }

      const prevCount = progress.completedQuestIds.length;
      const newCount = prevCount + 1;
      const prevLevel = computeLevelState(progress.xp, prevCount).level;
      const newXp = progress.xp + quest.xpReward;
      const nextLevelState = computeLevelState(newXp, newCount);
      const newLevel = nextLevelState.level;

      const prevArmor = getUnlockedArmorIds(prevLevel);
      const nextArmor = getUnlockedArmorIds(newLevel);
      const newlyUnlockedId = nextArmor.find((id) => !prevArmor.includes(id));
      const unlockedPiece = newlyUnlockedId
        ? ARMOR_UPGRADES.find((p) => p.id === newlyUnlockedId) ?? null
        : null;

      setProgress((prev) => {
        if (prev.completedQuestIds.includes(questId)) {
          return prev;
        }
        const nextEquipped = { ...prev.equippedArmor };
        if (newlyUnlockedId) {
          nextEquipped[newlyUnlockedId] = true;
        }
        return {
          ...prev,
          xp: prev.xp + quest.xpReward,
          completedQuestIds: [...prev.completedQuestIds, questId],
          equippedArmor: nextEquipped,
          lastCompletedAt: new Date().toISOString(),
        };
      });

      return {
        newlyCompleted: true,
        xpGained: quest.xpReward,
        unlockedArmor: unlockedPiece,
        leveledUp: newLevel > prevLevel,
        newLevel,
        newSize: nextLevelState.characterSize,
      };
    },
    [levelState.characterSize, levelState.level, progress.completedQuestIds, progress.xp]
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const leaderboard: LeaderboardEntry[] = useMemo(() => {
    const userEntry: LeaderboardEntry = {
      id: 'local-player',
      playerName: progress.playerName,
      xp: progress.xp,
      level: levelState.level,
      questsCompleted: completedCount,
      armorTier: unlockedArmorIds.length,
      characterSize: levelState.characterSize,
      isCurrentUser: true,
      skillLabel: levelState.title,
    };

    const combined: LeaderboardEntry[] = [
      ...RIVAL_LEADERBOARD_SEEDS.map((r) => ({ ...r, isCurrentUser: false })),
      userEntry,
    ];

    combined.sort((a, b) => {
      if (b.level !== a.level) return b.level - a.level;
      if (b.xp !== a.xp) return b.xp - a.xp;
      return a.isCurrentUser ? -1 : 1;
    });

    return combined;
  }, [progress.playerName, progress.xp, levelState, completedCount, unlockedArmorIds.length]);

  const currentRank = useMemo(() => {
    const idx = leaderboard.findIndex((entry) => entry.isCurrentUser);
    return idx >= 0 ? idx + 1 : leaderboard.length;
  }, [leaderboard]);

  return {
    progress,
    levelState,
    unlockedArmorIds,
    activeArmorIds,
    totalPower,
    leaderboard,
    currentRank,
    setActiveQuestId,
    saveQuestCode,
    setPlayerName,
    toggleSound,
    toggleArmorSlot,
    completeQuest,
    resetProgress,
    markWelcomeSeen,
    markTourCompleted,
  };
}
