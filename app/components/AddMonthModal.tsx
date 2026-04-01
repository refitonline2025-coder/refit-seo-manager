'use client';

import { useState } from 'react';

interface Props {
  existingMonths: string[];
  onAdd: (month: string, dates: string[]) => void;
  onClose: () => void;
}

export default function AddMonthModal({ existingMonths, onAdd, onClose }: Props) {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(5);
  const [dates, setDates] = useState('');
  const [error, setError] = useState('');

  const monthKey = `${year}-${String(month).padStart(2, '0')}`;

  const handleSubmit = () => {
    if (existingMonths.includes(monthKey)) {
      setError('この月は既に追加されています');
      return;
    }

    const dateList = dates
      .split(/[,、\n]/)
      .map((d) => d.trim())
      .filter(Boolean)
      .map((d) => {
        const day = parseInt(d);
        if (isNaN(day) || day < 1 || day > 31) return null;
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      })
      .filter(Boolean) as string[];

    if (dateList.length === 0) {
      setError('投稿日を少なくとも1日入力してください（例：7, 14, 21, 28）');
      return;
    }

    onAdd(monthKey, dateList);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#0e0e0e] border border-[#1e1e1e] rounded-2xl p-6 w-96 max-w-[calc(100vw-2rem)]">
        <h3 className="text-base font-bold text-white mb-4">月を追加</h3>

        <div className="flex gap-3 mb-4">
          <div className="flex-1">
            <label className="text-xs text-neutral-400 block mb-1">年</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs text-neutral-400 block mb-1">月</label>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>
                  {m}月
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="text-xs text-neutral-400 block mb-1">
            投稿日（カンマ区切り、例：7, 14, 21, 28）
          </label>
          <input
            value={dates}
            onChange={(e) => setDates(e.target.value)}
            placeholder="7, 14, 21, 28"
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <p className="text-[11px] text-neutral-500 mb-4">
          各投稿日に「パーソナルジム」「株式会社ReFit」の2記事分のスロットが作成されます。タイトル等は後から編集できます。
        </p>

        {error && <p className="text-xs text-red-400 mb-3">{error}</p>}

        <div className="flex gap-2 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-neutral-400 hover:text-white transition-colors"
          >
            キャンセル
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-[#4a9eff] text-white text-sm rounded-lg hover:opacity-90"
          >
            追加
          </button>
        </div>
      </div>
    </div>
  );
}
