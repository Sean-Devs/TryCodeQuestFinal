import { ArmorSlotId, ArmorUpgrade, LeaderboardEntry, LevelMilestone } from '../types/game';

export const MAX_LEVEL = 250;
export const XP_PER_LEVEL = 10; // Level 1 = 0 XP, Level 250 = 2490 XP

export const ARMOR_UPGRADES: ArmorUpgrade[] = [
  {
    id: 'boots',
    name: 'Blue Boots',
    partLabel: 'Legs & Feet',
    tier: 1,
    requiredLevel: 50,
    description: 'Strong blue boots and knee guards for your character.',
    powerBonus: 20,
    accentColor: 'light-blue',
  },
  {
    id: 'gloves',
    name: 'Arm Gloves',
    partLabel: 'Arms & Hands',
    tier: 2,
    requiredLevel: 100,
    description: 'Armored gloves and wrist guards for fast coding.',
    powerBonus: 35,
    accentColor: 'light-blue',
  },
  {
    id: 'chest',
    name: 'Chest & Shoulder Armor',
    partLabel: 'Body & Shoulders',
    tier: 3,
    requiredLevel: 150,
    description: 'Full chest armor and wide purple shoulder plates.',
    powerBonus: 55,
    accentColor: 'purple',
  },
  {
    id: 'helmet',
    name: 'Helmet & Cape',
    partLabel: 'Head & Back',
    tier: 4,
    requiredLevel: 200,
    description: 'A protective helmet with a blue visor and a purple cape.',
    powerBonus: 75,
    accentColor: 'purple',
  },
  {
    id: 'sword',
    name: 'Light Sword & Crown',
    partLabel: 'Weapon & Crown',
    tier: 5,
    requiredLevel: 250,
    description: 'A glowing sword, a crown, and a bright ring of light.',
    powerBonus: 100,
    accentColor: 'light-blue',
  },
];

export const LEVEL_MILESTONES: LevelMilestone[] = [
  { level: 1, title: 'Starter', armorId: null, rewardLabel: 'Basic Outfit' },
  { level: 50, title: 'Step 1', armorId: 'boots', rewardLabel: 'Blue Boots' },
  { level: 100, title: 'Step 2', armorId: 'gloves', rewardLabel: 'Arm Gloves' },
  { level: 150, title: 'Step 3', armorId: 'chest', rewardLabel: 'Chest Armor' },
  { level: 200, title: 'Step 4', armorId: 'helmet', rewardLabel: 'Helmet & Cape' },
  { level: 250, title: 'Max', armorId: 'sword', rewardLabel: 'Sword & Crown' },
];

export function getLevelTitle(level: number): string {
  if (level >= 250) return 'Master Coder';
  if (level >= 200) return 'Expert Coder';
  if (level >= 150) return 'Senior Coder';
  if (level >= 100) return 'Builder';
  if (level >= 50) return 'Learner';
  return 'Beginner';
}

export function computeLevelState(xp: number, completedCount: number) {
  const level = Math.min(MAX_LEVEL, 1 + Math.floor(xp / XP_PER_LEVEL));
  const title = getLevelTitle(level);

  const nextMilestone = ARMOR_UPGRADES.find((item) => level < item.requiredLevel) ?? null;
  const prevThreshold = nextMilestone ? nextMilestone.requiredLevel - 50 : 200;
  const safeStart = prevThreshold < 1 ? 1 : prevThreshold;

  const levelsToNextArmor = nextMilestone ? Math.max(0, nextMilestone.requiredLevel - level) : 0;
  const overallProgressPct = Math.min(
    100,
    Math.max(0, Math.round(((level - 1) / (MAX_LEVEL - 1)) * 100))
  );
  const segmentProgressPct = nextMilestone
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(((level - safeStart) / (nextMilestone.requiredLevel - safeStart)) * 100)
        )
      )
    : 100;

  // Character gets bigger with every completed lesson and level gained (0.78x -> 1.28x)
  const levelGrowth = ((level - 1) / (MAX_LEVEL - 1)) * 0.36;
  const lessonGrowth = Math.min(completedCount * 0.012, 0.14);
  const characterSize = Number((0.78 + levelGrowth + lessonGrowth).toFixed(2));

  return {
    level,
    title,
    nextMilestone,
    levelsToNextArmor,
    overallProgressPct,
    segmentProgressPct,
    characterSize,
  };
}

export function getUnlockedArmorIds(level: number): ArmorSlotId[] {
  return ARMOR_UPGRADES.filter((item) => level >= item.requiredLevel).map((item) => item.id);
}

export const RIVAL_LEADERBOARD_SEEDS: Omit<LeaderboardEntry, 'isCurrentUser'>[] = [
  {
    id: 'rival-1',
    playerName: 'Maya Chen',
    xp: 2490,
    level: 250,
    questsCompleted: 12,
    armorTier: 5,
    characterSize: 1.28,
    skillLabel: 'Master Coder',
  },
  {
    id: 'rival-2',
    playerName: 'Lucas Silva',
    xp: 2290,
    level: 230,
    questsCompleted: 10,
    armorTier: 4,
    characterSize: 1.23,
    skillLabel: 'Expert Coder',
  },
  {
    id: 'rival-3',
    playerName: 'Amina Patel',
    xp: 1990,
    level: 200,
    questsCompleted: 8,
    armorTier: 4,
    characterSize: 1.16,
    skillLabel: 'Expert Coder',
  },
  {
    id: 'rival-4',
    playerName: 'Daniel Kim',
    xp: 1740,
    level: 175,
    questsCompleted: 7,
    armorTier: 3,
    characterSize: 1.11,
    skillLabel: 'Senior Coder',
  },
  {
    id: 'rival-5',
    playerName: 'Sofia Garcia',
    xp: 1490,
    level: 150,
    questsCompleted: 6,
    armorTier: 3,
    characterSize: 1.07,
    skillLabel: 'Senior Coder',
  },
  {
    id: 'rival-6',
    playerName: 'Noah Weber',
    xp: 1240,
    level: 125,
    questsCompleted: 5,
    armorTier: 2,
    characterSize: 1.02,
    skillLabel: 'Builder',
  },
  {
    id: 'rival-7',
    playerName: 'Yuki Tanaka',
    xp: 990,
    level: 100,
    questsCompleted: 4,
    armorTier: 2,
    characterSize: 0.97,
    skillLabel: 'Builder',
  },
  {
    id: 'rival-8',
    playerName: 'Omar Hassan',
    xp: 740,
    level: 75,
    questsCompleted: 3,
    armorTier: 1,
    characterSize: 0.92,
    skillLabel: 'Learner',
  },
  {
    id: 'rival-9',
    playerName: 'Emma Novak',
    xp: 490,
    level: 50,
    questsCompleted: 2,
    armorTier: 1,
    characterSize: 0.87,
    skillLabel: 'Learner',
  },
  {
    id: 'rival-10',
    playerName: 'Leo Santos',
    xp: 240,
    level: 25,
    questsCompleted: 1,
    armorTier: 0,
    characterSize: 0.83,
    skillLabel: 'Beginner',
  },
];
