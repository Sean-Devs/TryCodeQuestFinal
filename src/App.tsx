/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { ArmoryView } from './components/ArmoryView';
import { FloatingClimberHero } from './components/FloatingClimberHero';
import { GuidedTour } from './components/GuidedTour';
import { LeaderboardView } from './components/LeaderboardView';
import { ActiveTab, Navbar } from './components/Navbar';
import { QuestArena } from './components/QuestArena';
import { QuestMapView } from './components/QuestMapView';
import { StartupPage } from './components/StartupPage';
import { QUESTS } from './data/quests';
import { useGameProgress } from './hooks/useGameProgress';
import { ArmorUpgrade } from './types/game';

export default function App() {
  const {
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
  } = useGameProgress();

  const [activeTab, setActiveTab] = useState<ActiveTab>('practice');
  const [showStartup, setShowStartup] = useState<boolean>(() => !progress.hasSeenWelcome);
  const [tourOpen, setTourOpen] = useState<boolean>(false);
  const [lastUpgradeEvent, setLastUpgradeEvent] = useState<{
    key: number;
    level: number;
    armor: ArmorUpgrade | null;
  } | null>(null);

  const activeQuest = QUESTS.find((q) => q.id === progress.activeQuestId) ?? QUESTS[0];

  const handleSelectTab = (tab: ActiveTab) => {
    markWelcomeSeen();
    setShowStartup(false);
    setActiveTab(tab);
  };

  const handleOpenLesson = (questId: string) => {
    markWelcomeSeen();
    setShowStartup(false);
    setActiveQuestId(questId);
    setActiveTab('practice');
  };

  const handleStartWithTour = () => {
    markWelcomeSeen();
    setShowStartup(false);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTourOpen(true);
  };

  const handleStartDirectly = () => {
    markWelcomeSeen();
    markTourCompleted();
    setShowStartup(false);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStartup = () => {
    setTourOpen(false);
    setShowStartup(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTour = () => {
    markWelcomeSeen();
    setShowStartup(false);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTourOpen(true);
  };

  const handleCompleteQuest = useCallback(
    (questId: string) => {
      const outcome = completeQuest(questId);
      if (outcome.newlyCompleted) {
        setLastUpgradeEvent((prev) => ({
          key: (prev?.key ?? 0) + 1,
          level: outcome.newLevel,
          armor: outcome.unlockedArmor,
        }));
      }
      return outcome;
    },
    [completeQuest]
  );

  const handleResetAll = () => {
    resetProgress();
    setShowStartup(true);
    setTourOpen(false);
    setActiveTab('practice');
  };

  const isViewingStartup = showStartup;

  return (
    <div className="min-h-screen flex flex-col bg-[#070B1A] text-[#F1F5F9]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        playerName={progress.playerName}
        levelState={levelState}
        completedCount={progress.completedQuestIds.length}
        totalLessons={QUESTS.length}
        unlockedArmorCount={unlockedArmorIds.length}
        currentRank={currentRank}
        soundEnabled={progress.soundEnabled}
        onToggleSound={toggleSound}
      />

      <main className="flex-1">
        {isViewingStartup ? (
          <StartupPage
            playerName={progress.playerName}
            currentLevel={levelState.level}
            unlockedArmorIds={activeArmorIds}
            currentSize={levelState.characterSize}
            onStartWithTour={handleStartWithTour}
            onStartDirectly={handleStartDirectly}
          />
        ) : (
          <>
            {activeTab === 'practice' && (
              <QuestArena
                activeQuest={activeQuest}
                completedQuestIds={progress.completedQuestIds}
                savedCodeByQuest={progress.savedCodeByQuest}
                equippedArmor={activeArmorIds}
                unlockedArmorCount={unlockedArmorIds.length}
                levelState={levelState}
                playerName={progress.playerName}
                totalPower={totalPower}
                soundEnabled={progress.soundEnabled}
                onSelectQuest={setActiveQuestId}
                onSaveCode={saveQuestCode}
                onCompleteQuest={handleCompleteQuest}
                onOpenLessons={() => handleSelectTab('lessons')}
                onOpenCharacter={() => handleSelectTab('character')}
                onOpenStartup={handleOpenStartup}
                onStartTour={handleStartTour}
              />
            )}

            {activeTab === 'lessons' && (
              <QuestMapView
                completedQuestIds={progress.completedQuestIds}
                activeQuestId={activeQuest.id}
                onSelectQuest={handleOpenLesson}
              />
            )}

            {activeTab === 'character' && (
              <ArmoryView
                playerName={progress.playerName}
                xp={progress.xp}
                completedCount={progress.completedQuestIds.length}
                totalPower={totalPower}
                levelState={levelState}
                unlockedArmorIds={unlockedArmorIds}
                activeArmorIds={activeArmorIds}
                soundEnabled={progress.soundEnabled}
                onUpdatePlayerName={setPlayerName}
                onToggleArmorSlot={toggleArmorSlot}
                onResetProgress={handleResetAll}
                onGoToPractice={() => handleSelectTab('practice')}
              />
            )}

            {activeTab === 'leaderboard' && (
              <LeaderboardView
                entries={leaderboard}
                currentRank={currentRank}
                userArmorIds={activeArmorIds}
                onGoToPractice={() => handleSelectTab('practice')}
              />
            )}
          </>
        )}
      </main>

      {!isViewingStartup && activeTab === 'practice' && !tourOpen && (
        <FloatingClimberHero
          equippedArmor={activeArmorIds}
          characterSize={levelState.characterSize}
          level={levelState.level}
          unlockedCount={unlockedArmorIds.length}
          scrollThreshold={160}
          lastUpgradeEvent={lastUpgradeEvent}
          onInspectCharacter={() => {
            handleSelectTab('character');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      <GuidedTour
        isOpen={!isViewingStartup && activeTab === 'practice' && tourOpen}
        onClose={() => {
          markTourCompleted();
          setTourOpen(false);
        }}
        onFinish={() => {
          markTourCompleted();
          setTourOpen(false);
        }}
      />

      <footer className="border-t border-[#152042] bg-[#060A17] px-4 py-4 text-xs text-[#64748B] sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <span>TryCodeQuest · Interactive Coding Lessons</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleOpenStartup}
              className="hover:text-[#38BDF8] transition-colors"
            >
              How to Play
            </button>
            <button
              type="button"
              onClick={handleStartTour}
              className="hover:text-[#38BDF8] transition-colors"
            >
              Section Guide
            </button>
            <span>Progress is saved in your browser</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
