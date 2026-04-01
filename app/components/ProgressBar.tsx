'use client';

import { Article } from '../lib/types';

interface Props {
  articles: Article[];
  currentMonth: string;
}

export default function ProgressBar({ articles, currentMonth }: Props) {
  const monthArticles = articles.filter((a) => a.month === currentMonth);
  const completed = monthArticles.filter((a) => a.status === '投稿完了').length;
  const total = monthArticles.length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  // Group by week
  const weeks = Array.from(new Set(monthArticles.map((a) => a.publishDate))).sort();

  return (
    <div className="space-y-3">
      {/* Overall */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-neutral-400 whitespace-nowrap">
          全体進捗
        </span>
        <div className="flex-1 h-2 bg-[#1e1e1e] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#4a9eff] to-[#e05a5a] rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-sm font-bold text-white whitespace-nowrap">
          投稿完了 {completed}/{total}
        </span>
      </div>

      {/* Weekly */}
      <div className="flex gap-2 flex-wrap">
        {weeks.map((date) => {
          const weekArticles = monthArticles.filter(
            (a) => a.publishDate === date
          );
          const weekDone = weekArticles.filter(
            (a) => a.status === '投稿完了'
          ).length;
          const weekTotal = weekArticles.length;
          const d = new Date(date);
          const label = `${d.getMonth() + 1}/${d.getDate()}`;

          return (
            <div
              key={date}
              className="flex items-center gap-1.5 bg-[#0e0e0e] border border-[#1e1e1e] rounded-lg px-3 py-1.5"
            >
              <span className="text-xs text-neutral-400">{label}</span>
              <div className="flex gap-0.5">
                {weekArticles.map((a) => (
                  <div
                    key={a.id}
                    className="w-2.5 h-2.5 rounded-full transition-colors duration-300"
                    style={{
                      backgroundColor:
                        a.status === '投稿完了'
                          ? a.bizColor
                          : '#2a2a2a',
                    }}
                  />
                ))}
              </div>
              <span className="text-xs text-neutral-500">
                {weekDone}/{weekTotal}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
