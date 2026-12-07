export type TopicId = 'html' | 'css' | 'js' | 'project';

export type ArmorSlotId =
  | 'boots'
  | 'gloves'
  | 'chest'
  | 'helmet'
  | 'sword';

export interface ArmorUpgrade {
  id: ArmorSlotId;
  name: string;
  partLabel: string;
  tier: number;
  requiredLevel: number;
  description: string;
  powerBonus: number;
  accentColor: 'light-blue' | 'purple';
}

export interface LevelMilestone {
  level: number;
  title: string;
  armorId: ArmorSlotId | null;
  rewardLabel: string;
}

export interface QuestCheckReport {
  passed: boolean;
  checks: {
    label: string;
    passed: boolean;
  }[];
  feedback: string;
}

export interface QuestDomSnapshot {
  html: string;
  bodyText: string;
  h1Count: number;
  h1Text: string;
  pCount: number;
  pText: string;
  ulCount: number;
  liCount: number;
  aCount: number;
  aHref: string;
  buttonCount: number;
  divCount: number;
  hasStyleTag: boolean;
  bodyBg: string;
  h1Color: string;
  flexContainers: number;
  gridContainers: number;
  gridColumnsCount: number;
  roundedElements: number;
  shadowElements: number;
  outputText: string;
  sparksCount: number;
  counterValue: number | null;
  listItemsText: string[];
  activeCardCount: number;
  errors: string[];
  logs: string[];
}

export interface Quest {
  id: string;
  order: number;
  topic: TopicId;
  topicTitle: string;
  title: string;
  conceptTag: string;
  xpReward: number;
  brief: string;
  tipTitle: string;
  tipCode: string;
  objectives: string[];
  hint: string;
  starterCode: string;
  solutionCode: string;
  verify: (snapshot: QuestDomSnapshot, rawCode: string) => QuestCheckReport;
}

export interface PlayerProgress {
  playerName: string;
  xp: number;
  completedQuestIds: string[];
  savedCodeByQuest: Record<string, string>;
  activeQuestId: string;
  equippedArmor: Record<ArmorSlotId, boolean>;
  soundEnabled: boolean;
  lastCompletedAt: string | null;
  hasSeenWelcome: boolean;
  hasCompletedTour: boolean;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  xp: number;
  level: number;
  questsCompleted: number;
  armorTier: number;
  characterSize: number;
  isCurrentUser: boolean;
  skillLabel: string;
}
