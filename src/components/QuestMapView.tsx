import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { QUESTS } from '../data/quests';
import { TopicId } from '../types/game';

interface QuestMapViewProps {
  completedQuestIds: string[];
  activeQuestId: string;
  onSelectQuest: (questId: string) => void;
}

const TOPIC_FILTERS: { id: 'all' | TopicId; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'html', label: 'HTML Basics' },
  { id: 'css', label: 'CSS Styling' },
  { id: 'js', label: 'JavaScript Basics' },
  { id: 'project', label: 'Interactive Web' },
];

export function QuestMapView({
  completedQuestIds,
  activeQuestId,
  onSelectQuest,
}: QuestMapViewProps) {
  const [filter, setFilter] = useState<'all' | TopicId>('all');

  const filteredQuests = filter === 'all' ? QUESTS : QUESTS.filter((q) => q.topic === filter);
  const completionPct = Math.round((completedQuestIds.length / QUESTS.length) * 100);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#19264E] pb-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl text-balance">
            All Coding Lessons
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#CBD5E1]">
            Pick any HTML, CSS, or JavaScript lesson below. Each lesson levels up your character from Level 1 to Level 250.
          </p>
        </div>

        <div className="w-full sm:w-64">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-[#94A3B8]">Lessons Finished</span>
            <span className="font-mono font-semibold text-[#38BDF8] tabular-nums">
              {completedQuestIds.length} / {QUESTS.length} ({completionPct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#111B3B]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#A855F7] transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Topic Filter Tabs */}
      <div className="mb-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#1E2E5C] bg-[#0B122A] p-1.5 w-fit">
        {TOPIC_FILTERS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#19295C] text-[#38BDF8] shadow-sm'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Lesson Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredQuests.map((quest) => {
          const isCompleted = completedQuestIds.includes(quest.id);
          const isCurrent = activeQuestId === quest.id;
          const levelsGain = Math.round(quest.xpReward / 10);

          return (
            <article
              key={quest.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                isCurrent
                  ? 'border-[#38BDF8]/70 bg-[#111D42]'
                  : isCompleted
                    ? 'border-[#2B3F7A] bg-[#0D1634]'
                    : 'border-[#1B2954] bg-[#0B122B] hover:border-[#2E4485]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="font-mono text-[#7DD3FC] tabular-nums">
                      #{String(quest.order).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{quest.topicTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[#C084FC] tabular-nums">+{levelsGain} Levels</span>
                  </div>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 font-medium text-[#38BDF8] shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Done
                    </span>
                  )}
                </div>

                <h2 className="mt-2.5 font-display text-lg font-bold text-white">
                  {quest.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#7DD3FC]">{quest.conceptTag}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] line-clamp-3">
                  {quest.brief}
                </p>
              </div>

              <div className="mt-5 border-t border-[#19264E] pt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-[#C084FC] min-w-0">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">+{quest.xpReward} XP · Bigger Character</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectQuest(quest.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-[#38BDF8] text-[#070B1A] hover:brightness-110'
                      : isCompleted
                        ? 'border border-[#2A3E78] bg-[#142048] text-[#E2E8F0] hover:border-[#38BDF8]/60'
                        : 'bg-gradient-to-r from-[#38BDF8] to-[#8B5CF6] text-[#070B1A] hover:brightness-110'
                  }`}
                >
                  {isCurrent ? 'Continue' : isCompleted ? 'Try Again' : 'Start Lesson'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
