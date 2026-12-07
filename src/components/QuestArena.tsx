import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Compass,
  HelpCircle,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ARMOR_UPGRADES } from '../data/progression';
import { QUESTS } from '../data/quests';
import {
  ArmorSlotId,
  ArmorUpgrade,
  Quest,
  QuestCheckReport,
  QuestDomSnapshot,
} from '../types/game';
import { soundFx } from '../utils/sound';
import { ArmorLevelBar } from './ArmorLevelBar';
import { HeroCharacter } from './HeroCharacter';
import arenaBgUrl from '../assets/images/arena_stage_backdrop_1796561920385.jpg';

interface QuestArenaProps {
  activeQuest: Quest;
  completedQuestIds: string[];
  savedCodeByQuest: Record<string, string>;
  equippedArmor: ArmorSlotId[];
  unlockedArmorCount: number;
  levelState: {
    level: number;
    title: string;
    nextMilestone: ArmorUpgrade | null;
    levelsToNextArmor: number;
    overallProgressPct: number;
    characterSize: number;
  };
  playerName: string;
  totalPower: number;
  soundEnabled: boolean;
  onSelectQuest: (questId: string) => void;
  onSaveCode: (questId: string, code: string) => void;
  onCompleteQuest: (questId: string) => {
    newlyCompleted: boolean;
    xpGained: number;
    unlockedArmor: ArmorUpgrade | null;
    leveledUp: boolean;
    newLevel: number;
    newSize: number;
  };
  onOpenLessons: () => void;
  onOpenCharacter: () => void;
  onOpenStartup: () => void;
  onStartTour: () => void;
}

interface RewardCelebration {
  lessonTitle: string;
  xpGained: number;
  unlockedArmor: ArmorUpgrade | null;
  newLevel: number;
  newSize: number;
}

const ARENA_BG = arenaBgUrl;

function buildSandboxedSrcDoc(userCode: string, runToken: string): string {
  const bridgeScript = `
<script>
(function() {
  const RUN_TOKEN = ${JSON.stringify(runToken)};
  const logs = [];
  const errors = [];

  const origLog = console.log;
  console.log = function() {
    try {
      const msg = Array.from(arguments).map(function(a) {
        return typeof a === 'object' ? JSON.stringify(a) : String(a);
      }).join(' ');
      logs.push(msg);
    } catch (e) {}
    if (origLog) origLog.apply(console, arguments);
  };

  window.addEventListener('error', function(event) {
    errors.push(event.message || 'Code error');
    sendSnapshot();
  });

  function sendSnapshot() {
    try {
      const h1 = document.querySelector('h1');
      const p = document.querySelector('p');
      const a = document.querySelector('a');
      const allDivs = Array.from(document.querySelectorAll('div'));
      const allStyled = Array.from(document.querySelectorAll('*'));

      let flexCount = 0;
      let gridCount = 0;
      let gridCols = 0;
      let roundedCount = 0;
      let shadowCount = 0;

      allStyled.forEach(function(el) {
        if (el.tagName === 'HTML' || el.tagName === 'BODY' || el.tagName === 'HEAD' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
        const cs = window.getComputedStyle(el);
        if (cs.display === 'flex' || cs.display === 'inline-flex') flexCount++;
        if (cs.display === 'grid' || cs.display === 'inline-grid') {
          gridCount++;
          const cols = cs.gridTemplateColumns ? cs.gridTemplateColumns.trim().split(/\\s+/).length : 0;
          if (cols > gridCols) gridCols = cols;
        }
        if (parseFloat(cs.borderTopLeftRadius) > 2) roundedCount++;
        if (cs.boxShadow && cs.boxShadow !== 'none') shadowCount++;
      });

      const bodyBg = window.getComputedStyle(document.body).backgroundColor;
      const h1Color = h1 ? window.getComputedStyle(h1).color : '';
      const outputEl = document.getElementById('output');
      const sparksEl = document.getElementById('sparks');
      const countEl = document.getElementById('count');
      const vaultItems = Array.from(document.querySelectorAll('#vault-list li')).map(function(li) {
        return li.textContent || '';
      });
      const parsedCount = countEl ? parseInt(countEl.textContent || '0', 10) : null;

      window.parent.postMessage({
        type: 'TRYCODEQUEST_SNAPSHOT',
        token: RUN_TOKEN,
        snapshot: {
          html: document.body.innerHTML,
          bodyText: document.body.innerText || '',
          h1Count: document.querySelectorAll('h1').length,
          h1Text: h1 ? (h1.textContent || '') : '',
          pCount: document.querySelectorAll('p').length,
          pText: p ? (p.textContent || '') : '',
          ulCount: document.querySelectorAll('ul').length,
          liCount: document.querySelectorAll('li').length,
          aCount: document.querySelectorAll('a').length,
          aHref: a ? (a.getAttribute('href') || '') : '',
          buttonCount: document.querySelectorAll('button').length,
          divCount: allDivs.length,
          hasStyleTag: document.querySelectorAll('style').length > 0,
          bodyBg: bodyBg,
          h1Color: h1Color,
          flexContainers: flexCount,
          gridContainers: gridCount,
          gridColumnsCount: gridCols,
          roundedElements: roundedCount,
          shadowElements: shadowCount,
          outputText: outputEl ? (outputEl.textContent || '') : '',
          sparksCount: sparksEl ? sparksEl.querySelectorAll('li').length : 0,
          counterValue: Number.isNaN(parsedCount) ? null : parsedCount,
          listItemsText: vaultItems,
          activeCardCount: document.querySelectorAll('#relic-card.active').length,
          errors: errors.slice(),
          logs: logs.slice()
        }
      }, '*');
    } catch (err) {}
  }

  window.addEventListener('DOMContentLoaded', function() {
    setTimeout(sendSnapshot, 40);
    const observer = new MutationObserver(function() {
      sendSnapshot();
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
  });
  window.addEventListener('load', function() {
    setTimeout(sendSnapshot, 60);
  });
})();
</script>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; color: #f1f5f9; background: #091128; font-family: system-ui, -apple-system, sans-serif; }
  </style>
</head>
<body>
${userCode}
${bridgeScript}
</body>
</html>`;
}

export function QuestArena({
  activeQuest,
  completedQuestIds,
  savedCodeByQuest,
  equippedArmor,
  unlockedArmorCount,
  levelState,
  playerName,
  totalPower,
  soundEnabled,
  onSelectQuest,
  onSaveCode,
  onCompleteQuest,
  onOpenLessons,
  onOpenCharacter,
  onOpenStartup,
  onStartTour,
}: QuestArenaProps) {
  const initialCode = savedCodeByQuest[activeQuest.id] ?? activeQuest.starterCode;
  const [code, setCode] = useState(initialCode);
  const [runCounter, setRunCounter] = useState(1);
  const [compiledCode, setCompiledCode] = useState(initialCode);
  const [showHint, setShowHint] = useState(false);
  const [showConsole, setShowConsole] = useState(false);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [rewardModal, setRewardModal] = useState<RewardCelebration | null>(null);
  const [latestSnapshot, setLatestSnapshot] = useState<QuestDomSnapshot | null>(null);
  const [checkReport, setCheckReport] = useState<QuestCheckReport | null>(null);
  const [bgFailed, setBgFailed] = useState(false);

  const shouldRewardNextSnapshotRef = useRef(false);
  const runToken = `${activeQuest.id}-${runCounter}`;
  const isCompleted = completedQuestIds.includes(activeQuest.id);

  useEffect(() => {
    const nextCode = savedCodeByQuest[activeQuest.id] ?? activeQuest.starterCode;
    setCode(nextCode);
    setCompiledCode(nextCode);
    setRunCounter((c) => c + 1);
    setShowHint(false);
    setLatestSnapshot(null);
    setCheckReport(null);
    shouldRewardNextSnapshotRef.current = false;
  }, [activeQuest.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const questIndex = QUESTS.findIndex((q) => q.id === activeQuest.id);
  const prevQuest = questIndex > 0 ? QUESTS[questIndex - 1] : null;
  const nextQuest = questIndex < QUESTS.length - 1 ? QUESTS[questIndex + 1] : null;

  const triggerQuestCompletion = useCallback(
    (report: QuestCheckReport) => {
      if (!report.passed) return;
      const outcome = onCompleteQuest(activeQuest.id);
      if (outcome.newlyCompleted) {
        setCelebrateKey((k) => k + 1);
        if (outcome.unlockedArmor) {
          soundFx.playArmorUpgrade(soundEnabled);
        } else {
          soundFx.playQuestComplete(soundEnabled);
        }
        setRewardModal({
          lessonTitle: activeQuest.title,
          xpGained: outcome.xpGained,
          unlockedArmor: outcome.unlockedArmor,
          newLevel: outcome.newLevel,
          newSize: outcome.newSize,
        });
      }
    },
    [activeQuest.id, activeQuest.title, onCompleteQuest, soundEnabled]
  );

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.type !== 'TRYCODEQUEST_SNAPSHOT') return;
      if (data.token !== runToken) return;

      const snapshot = data.snapshot as QuestDomSnapshot;
      setLatestSnapshot(snapshot);
      const report = activeQuest.verify(snapshot, compiledCode);
      setCheckReport(report);

      if (report.passed && !completedQuestIds.includes(activeQuest.id) && shouldRewardNextSnapshotRef.current) {
        shouldRewardNextSnapshotRef.current = false;
        triggerQuestCompletion(report);
      } else if (report.passed && !completedQuestIds.includes(activeQuest.id)) {
        if (activeQuest.id === 'js-3' || activeQuest.id === 'project-3') {
          triggerQuestCompletion(report);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [activeQuest, compiledCode, completedQuestIds, runToken, triggerQuestCompletion]);

  const handleCodeChange = (nextVal: string) => {
    setCode(nextVal);
    onSaveCode(activeQuest.id, nextVal);
  };

  const handleRunAndVerify = () => {
    soundFx.playRun(soundEnabled);
    shouldRewardNextSnapshotRef.current = true;
    setCompiledCode(code);
    setRunCounter((c) => c + 1);
  };

  const handleResetCode = () => {
    setCode(activeQuest.starterCode);
    onSaveCode(activeQuest.id, activeQuest.starterCode);
    setCompiledCode(activeQuest.starterCode);
    setRunCounter((c) => c + 1);
    shouldRewardNextSnapshotRef.current = false;
  };

  const handleLoadSolution = () => {
    setCode(activeQuest.solutionCode);
    onSaveCode(activeQuest.id, activeQuest.solutionCode);
    setCompiledCode(activeQuest.solutionCode);
    shouldRewardNextSnapshotRef.current = true;
    setRunCounter((c) => c + 1);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.substring(0, start) + '  ' + code.substring(end);
      handleCodeChange(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunAndVerify();
    }
  };

  const lineNumbers = useMemo(() => {
    const lines = code.split('\n').length;
    return Array.from({ length: Math.max(lines, 12) }, (_, i) => i + 1);
  }, [code]);

  const srcDoc = useMemo(() => buildSandboxedSrcDoc(compiledCode, runToken), [compiledCode, runToken]);

  const levelsEarned = Math.round(activeQuest.xpReward / 10);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:py-6">
      {/* Top Lesson Navigation */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#19264E] pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
          <span className="font-medium text-[#38BDF8]">{activeQuest.topicTitle}</span>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">
            Lesson {activeQuest.order} of {QUESTS.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>{activeQuest.conceptTag}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#C084FC] tabular-nums">+{levelsEarned} Levels</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenStartup}
            className="rounded-lg border border-[#1E2E5C] bg-[#0E1633] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            How to Play
          </button>
          <button
            type="button"
            onClick={onStartTour}
            className="inline-flex items-center gap-1 rounded-lg border border-[#2C4182] bg-[#131F47] px-3 py-1.5 text-xs font-medium text-[#7DD3FC] hover:border-[#38BDF8]/60 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Compass className="h-3.5 w-3.5" />
            Section Guide
          </button>
          <button
            type="button"
            disabled={!prevQuest}
            onClick={() => prevQuest && onSelectQuest(prevQuest.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#1E2E5C] bg-[#0E1633] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </button>
          <button
            type="button"
            onClick={onOpenLessons}
            className="rounded-lg border border-[#1E2E5C] bg-[#0E1633] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            All Lessons
          </button>
          <button
            type="button"
            disabled={!nextQuest}
            onClick={() => nextQuest && onSelectQuest(nextQuest.id)}
            className="inline-flex items-center gap-1 rounded-lg border border-[#1E2E5C] bg-[#0E1633] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-white disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main 12-Col Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* LEFT COLUMN (5 cols): 2D Character + Level 1-250 Armor Bar + Lesson Guide */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* 2D CHARACTER STAGE + LEVEL 1-250 ARMOR UPGRADE BAR */}
          <div
            data-tour="hero-stage"
            className="relative overflow-hidden rounded-2xl border border-[#223368] bg-[#0B132B]"
          >
            <div className="relative h-[265px] w-full overflow-hidden">
              {!bgFailed ? (
                <img
                  src={ARENA_BG}
                  alt="Character stage background"
                  referrerPolicy="no-referrer"
                  onError={() => setBgFailed(true)}
                  className="h-full w-full object-cover object-center opacity-75"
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090E21] via-[#090E21]/40 to-[#090E21]/30" />

              {/* Stage Header */}
              <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3">
                <div>
                  <p className="font-display text-sm font-bold text-white leading-tight">{playerName}</p>
                  <p className="text-xs text-[#93C5FD] tabular-nums">
                    Level {levelState.level} · {levelState.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCelebrateKey((k) => k + 1);
                    soundFx.playCelebrate(soundEnabled);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#38BDF8]/40 bg-[#091128]/80 px-2.5 py-1.5 text-xs font-medium text-[#7DD3FC] backdrop-blur-sm hover:bg-[#132049] transition-colors whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Jump
                </button>
              </div>

              {/* 2D Evolving Character */}
              <div className="absolute inset-x-0 bottom-1 z-10 flex justify-center">
                <HeroCharacter
                  equippedArmor={equippedArmor}
                  characterSize={levelState.characterSize}
                  celebrateKey={celebrateKey}
                />
              </div>
            </div>

            {/* Character Size & Armor Stats */}
            <div className="grid grid-cols-3 divide-x divide-[#1C2B57] border-t border-[#1C2B57] bg-[#0C142F] px-3 py-2.5 text-center">
              <div>
                <div className="text-[11px] text-[#94A3B8]">Character Size</div>
                <div className="font-mono text-sm font-semibold text-[#38BDF8] tabular-nums">
                  {levelState.characterSize.toFixed(2)}x
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#94A3B8]">Armor Upgrades</div>
                <div className="font-mono text-sm font-semibold text-[#C084FC] tabular-nums">
                  {unlockedArmorCount} / {ARMOR_UPGRADES.length}
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenCharacter}
                className="group text-center hover:bg-[#121D42] rounded transition-colors"
              >
                <div className="text-[11px] text-[#94A3B8] group-hover:text-[#CBD5E1]">Power Score</div>
                <div className="font-mono text-sm font-semibold text-white tabular-nums">
                  {totalPower}
                </div>
              </button>
            </div>

            {/* Dedicated Level 1 to Level 250 Armor Upgrade Bar (50-level gaps) */}
            <div className="border-t border-[#1C2B57] bg-[#0A1026]">
              <ArmorLevelBar level={levelState.level} compact />
            </div>
          </div>

          {/* LESSON GUIDE & CHECKLIST */}
          <div
            data-tour="lesson-guide"
            className="flex flex-1 flex-col justify-between rounded-2xl border border-[#1E2E5C] bg-[#0D1531] p-5"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h1 className="font-display text-xl font-bold text-white text-balance">
                  {activeQuest.title}
                </h1>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#38BDF8] whitespace-nowrap shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                    Done
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">{activeQuest.brief}</p>

              {/* Example Code Box */}
              <div className="mt-4 rounded-xl border border-[#1F3163] bg-[#080E23] p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#7DD3FC]">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{activeQuest.tipTitle}</span>
                </div>
                <pre className="overflow-x-auto text-xs leading-relaxed text-[#E2E8F0]">
                  <code>{activeQuest.tipCode}</code>
                </pre>
              </div>

              {/* Checklist */}
              <div className="mt-4">
                <h2 className="text-xs font-semibold text-[#94A3B8] mb-2">Lesson Steps</h2>
                <ul className="space-y-2">
                  {(checkReport ? checkReport.checks : activeQuest.objectives.map((label) => ({ label, passed: false }))).map(
                    (chk, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs">
                        {chk.passed ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#475569]" />
                        )}
                        <span className={chk.passed ? 'text-[#E0F2FE] font-medium' : 'text-[#CBD5E1]'}>
                          {chk.label}
                        </span>
                      </li>
                    )
                  )}
                </ul>

                {checkReport && (
                  <p
                    className={`mt-3 text-xs font-medium ${
                      checkReport.passed ? 'text-[#38BDF8]' : 'text-[#C084FC]'
                    }`}
                  >
                    {checkReport.feedback}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5 border-t border-[#1A2750] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7DD3FC] hover:text-white transition-colors"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  {showHint ? 'Hide Help' : 'Need Help?'}
                </button>
                <button
                  type="button"
                  onClick={handleLoadSolution}
                  className="text-xs font-medium text-[#94A3B8] hover:text-[#C084FC] transition-colors"
                >
                  Show Answer
                </button>
              </div>
              {showHint && (
                <p className="mt-2.5 rounded-lg border border-[#2B3F7A] bg-[#101A3D] p-3 text-xs leading-relaxed text-[#CBD5E1]">
                  {activeQuest.hint}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (7 cols): CODE EDITOR + LIVE OUTPUT */}
        <div className="flex flex-col rounded-2xl border border-[#1E2E5C] bg-[#0D1531] lg:col-span-7 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A2750] bg-[#0A1026] px-4 py-3">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-[#38BDF8]" />
              <span className="font-display text-sm font-semibold text-white">Try It Yourself</span>
              <span className="hidden sm:inline text-xs text-[#64748B]">· Press Ctrl + Enter to Run</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetCode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2E5C] bg-[#0F1736] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] hover:border-[#38BDF8]/40 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => setShowConsole((c) => !c)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showConsole || (latestSnapshot && latestSnapshot.errors.length > 0)
                    ? 'border-[#8B5CF6]/60 bg-[#1B1540] text-[#D8B4FE]'
                    : 'border-[#1E2E5C] bg-[#0F1736] text-[#CBD5E1] hover:text-white'
                }`}
              >
                <Terminal className="h-3.5 w-3.5" />
                Console
                {latestSnapshot && latestSnapshot.errors.length > 0 && (
                  <span className="font-mono text-[11px] text-rose-400 tabular-nums">
                    ({latestSnapshot.errors.length})
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={handleRunAndVerify}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-4 py-1.5 text-xs font-bold text-[#070B1A] shadow-sm hover:brightness-110 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                {isCompleted ? 'Run Code' : 'Run & Level Up'}
              </button>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 divide-y divide-[#1A2750] xl:grid-cols-2 xl:divide-x xl:divide-y-0 min-h-[520px]">
            {/* Code Input */}
            <div data-tour="code-editor" className="flex flex-col bg-[#080D20]">
              <div className="flex items-center justify-between border-b border-[#152042] px-4 py-2 text-xs text-[#94A3B8]">
                <span>Write Code Here</span>
                <span className="font-mono tabular-nums">{code.split('\n').length} lines</span>
              </div>
              <div className="relative flex flex-1 overflow-auto font-mono text-[13px] leading-6">
                <div
                  aria-hidden="true"
                  className="select-none border-r border-[#152042] bg-[#070B1A] px-3 py-3 text-right text-[#475569] tabular-nums"
                >
                  {lineNumbers.map((num) => (
                    <div key={num}>{num}</div>
                  ))}
                </div>
                <textarea
                  value={code}
                  onChange={(e) => handleCodeChange(e.target.value)}
                  onKeyDown={handleEditorKeyDown}
                  spellCheck={false}
                  aria-label="HTML, CSS, and JavaScript code editor"
                  className="code-editor min-h-[400px] w-full flex-1 resize-none bg-transparent p-3 text-[#E2E8F0] outline-none placeholder:text-[#475569]"
                />
              </div>
            </div>

            {/* Live Result */}
            <div data-tour="live-result" className="flex flex-col bg-[#091128]">
              <div className="flex items-center justify-between border-b border-[#152042] bg-[#0B132C] px-4 py-2 text-xs text-[#94A3B8]">
                <span>Result</span>
                <span className="text-[#7DD3FC]">
                  {checkReport?.passed ? 'Passed' : 'Live Page'}
                </span>
              </div>
              <iframe
                key={runToken}
                title="Live code result"
                sandbox="allow-scripts"
                srcDoc={srcDoc}
                className="min-h-[400px] w-full flex-1 border-0 bg-[#091128]"
              />
            </div>
          </div>

          {(showConsole || (latestSnapshot && latestSnapshot.errors.length > 0)) && (
            <div className="border-t border-[#1A2750] bg-[#070B1A] px-4 py-3 font-mono text-xs">
              <div className="mb-1.5 flex items-center justify-between text-[#94A3B8]">
                <span>Console</span>
                <button
                  type="button"
                  onClick={() => setShowConsole(false)}
                  className="text-[11px] hover:text-white"
                >
                  Close
                </button>
              </div>
              {latestSnapshot && latestSnapshot.errors.length > 0 ? (
                <ul className="space-y-1 text-rose-400">
                  {latestSnapshot.errors.map((err, i) => (
                    <li key={i}>Error: {err}</li>
                  ))}
                </ul>
              ) : latestSnapshot && latestSnapshot.logs.length > 0 ? (
                <ul className="space-y-1 text-[#7DD3FC]">
                  {latestSnapshot.logs.map((log, i) => (
                    <li key={i}>&gt; {log}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-[#64748B]">No messages or errors.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* LEVEL UP & ARMOR UNLOCK MODAL */}
      <AnimatePresence>
        {rewardModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040712]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reward-modal-title"
          >
            <motion.div
              initial={{ scale: 0.9, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="w-full max-w-md rounded-2xl border border-[#38BDF8]/50 bg-[#0D1533] p-6 text-center shadow-[0_24px_60px_rgba(56,189,248,0.22)]"
            >
              <div className="mx-auto mb-3 flex h-36 w-36 items-center justify-center rounded-2xl border border-[#243770] bg-[#091026]">
                <HeroCharacter
                  equippedArmor={equippedArmor}
                  characterSize={Math.min(1.05, rewardModal.newSize)}
                  celebrateKey={celebrateKey}
                  className="scale-75"
                />
              </div>

              <p className="text-xs font-semibold text-[#38BDF8]">Lesson Complete</p>
              <h2 id="reward-modal-title" className="mt-1 font-display text-2xl font-bold text-white">
                {rewardModal.lessonTitle}
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-[#1E2E5C] bg-[#091026] p-3">
                  <div className="text-[11px] text-[#94A3B8]">New Level</div>
                  <div className="font-mono text-lg font-bold text-[#38BDF8] tabular-nums">
                    Level {rewardModal.newLevel}
                  </div>
                </div>
                <div className="rounded-xl border border-[#1E2E5C] bg-[#091026] p-3">
                  <div className="text-[11px] text-[#94A3B8]">Character Size</div>
                  <div className="font-mono text-lg font-bold text-[#C084FC] tabular-nums">
                    {rewardModal.newSize.toFixed(2)}x
                  </div>
                </div>
              </div>

              {rewardModal.unlockedArmor && (
                <div className="mt-3 rounded-xl border border-[#7C3AED]/50 bg-[#1B133D] p-3.5 text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C084FC]">
                    <Shield className="h-3.5 w-3.5" />
                    <span>New Armor Unlocked · Level {rewardModal.unlockedArmor.requiredLevel}</span>
                  </div>
                  <div className="mt-0.5 font-display text-base font-bold text-white">
                    {rewardModal.unlockedArmor.name}
                  </div>
                  <p className="mt-1 text-xs text-[#CBD5E1]">{rewardModal.unlockedArmor.description}</p>
                </div>
              )}

              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setRewardModal(null)}
                  className="rounded-lg border border-[#24366B] bg-[#121D44] px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Stay Here
                </button>
                {nextQuest ? (
                  <button
                    type="button"
                    onClick={() => {
                      setRewardModal(null);
                      onSelectQuest(nextQuest.id);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-5 py-2 text-xs font-bold text-[#070B1A] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    Next Lesson
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setRewardModal(null);
                      onOpenCharacter();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] px-5 py-2 text-xs font-bold text-[#070B1A] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                  >
                    View My Character
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
