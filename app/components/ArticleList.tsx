'use client';

import { useState } from 'react';
import { Article, ArticleStatus } from '../lib/types';

interface Props {
  articles: Article[];
  currentMonth: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

type BizFilter = '全て' | 'パーソナルジム' | '株式会社ReFit';
type StatusFilter = '全て' | ArticleStatus;

export default function ArticleList({
  articles,
  currentMonth,
  selectedId,
  onSelect,
}: Props) {
  const [bizFilter, setBizFilter] = useState<BizFilter>('全て');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('全て');

  const monthArticles = articles.filter((a) => a.month === currentMonth);

  const filtered = monthArticles.filter((a) => {
    if (bizFilter !== '全て' && a.business !== bizFilter) return false;
    if (statusFilter !== '全て' && a.status !== statusFilter) return false;
    return true;
  });

  const bizOptions: BizFilter[] = ['全て', 'パーソナルジム', '株式会社ReFit'];
  const statusOptions: StatusFilter[] = [
    '全て',
    '未着手',
    '生成済',
    '投稿完了',
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-white">記事一覧</h2>

      {/* Filters */}
      <div className="space-y-2">
        <div className="flex gap-1 flex-wrap">
          {bizOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setBizFilter(opt)}
              className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                bizFilter === opt
                  ? 'border-[#4a9eff] text-[#4a9eff] bg-[#4a9eff]/10'
                  : 'border-[#1e1e1e] text-neutral-400 hover:text-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <div className="flex gap-1 flex-wrap">
          {statusOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setStatusFilter(opt)}
              className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                statusFilter === opt
                  ? 'border-[#e05a5a] text-[#e05a5a] bg-[#e05a5a]/10'
                  : 'border-[#1e1e1e] text-neutral-400 hover:text-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-1.5">
        {filtered.map((article) => {
          const mediaDone = article.media.filter((m) => m.done).length;
          const isSelected = selectedId === article.id;

          return (
            <button
              key={article.id}
              onClick={() => onSelect(article.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg border transition-all duration-200 ${
                isSelected
                  ? 'bg-[#161616] border-opacity-80'
                  : 'bg-[#0e0e0e] border-[#1e1e1e] hover:bg-[#141414]'
              }`}
              style={{
                borderColor: isSelected ? article.bizColor : undefined,
              }}
            >
              <div className="flex items-start gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                  style={{ backgroundColor: article.bizColor }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">
                    {article.title}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] text-neutral-500">
                      {new Date(article.publishDate).getMonth() + 1}/
                      {new Date(article.publishDate).getDate()}
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      {article.status}
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      媒体 {mediaDone}/6
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-sm text-neutral-500 text-center py-8">
            該当する記事がありません
          </div>
        )}
      </div>
    </div>
  );
}
