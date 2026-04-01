'use client';

import { Article } from '../lib/types';

interface Props {
  articles: Article[];
  currentMonth: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function CalendarView({
  articles,
  currentMonth,
  selectedId,
  onSelect,
}: Props) {
  const monthArticles = articles.filter((a) => a.month === currentMonth);
  const weeks = Array.from(
    new Set(monthArticles.map((a) => a.publishDate))
  ).sort();

  const statusBadge = (status: Article['status']) => {
    const colors: Record<string, string> = {
      未着手: 'bg-neutral-700 text-neutral-300',
      生成済: 'bg-amber-900/50 text-amber-400',
      投稿完了: 'bg-emerald-900/50 text-emerald-400',
    };
    return colors[status] || colors['未着手'];
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-white">カレンダー</h2>

      {weeks.map((date) => {
        const d = new Date(date);
        const label = `${d.getMonth() + 1}月${d.getDate()}日（水）`;
        const weekArticles = monthArticles.filter(
          (a) => a.publishDate === date
        );

        return (
          <div key={date}>
            <div className="text-xs text-neutral-500 mb-2 font-medium">
              {label}
            </div>
            <div className="space-y-2">
              {weekArticles.map((article) => {
                const mediaDone = article.media.filter((m) => m.done).length;
                const isSelected = selectedId === article.id;

                return (
                  <button
                    key={article.id}
                    onClick={() => onSelect(article.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                      isSelected
                        ? 'border-opacity-80 bg-[#161616] scale-[1.01]'
                        : 'border-[#1e1e1e] bg-[#0e0e0e] hover:bg-[#141414] hover:border-[#2a2a2a]'
                    }`}
                    style={{
                      borderColor: isSelected
                        ? article.bizColor
                        : undefined,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: article.bizColor }}
                      />
                      <span className="text-[11px] text-neutral-400 truncate">
                        {article.business}
                      </span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full ml-auto flex-shrink-0 ${statusBadge(
                          article.status
                        )}`}
                      >
                        {article.status}
                      </span>
                    </div>
                    <div className="text-sm text-white leading-snug line-clamp-2">
                      {article.title}
                    </div>
                    <div className="text-[11px] text-neutral-500 mt-1.5">
                      媒体 {mediaDone}/6
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
