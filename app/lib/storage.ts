import { AppState, MonthData } from './types';
import { initialArticles } from '../data/initialArticles';

const STORAGE_KEY = 'refit-seo-v1';

function getDefaultState(): AppState {
  return {
    months: [
      {
        month: '2026-04',
        articles: initialArticles,
      },
    ],
    currentMonth: '2026-04',
  };
}

export function loadState(): AppState {
  if (typeof window === 'undefined') return getDefaultState();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed.months || parsed.months.length === 0) return getDefaultState();
    return parsed;
  } catch {
    return getDefaultState();
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function addMonth(state: AppState, monthData: MonthData): AppState {
  const exists = state.months.find((m) => m.month === monthData.month);
  if (exists) return state;
  return {
    ...state,
    months: [...state.months, monthData],
  };
}

export function exportCSV(state: AppState): string {
  const headers = [
    '月',
    '投稿日',
    '事業',
    'タイトル',
    'キーワード',
    '軸',
    'ステータス',
    '投稿完了日時',
    'Note',
    'はてなブログ',
    'livedoor',
    'Ameba',
    'FC2',
    '自社サイト',
  ];

  const rows = state.months.flatMap((m) =>
    m.articles.map((a) => [
      a.month,
      a.publishDate,
      a.business,
      `"${a.title.replace(/"/g, '""')}"`,
      a.keywords,
      a.axis,
      a.status,
      a.completedAt || '',
      ...a.media.map((med) => (med.done ? med.completedAt || '完了' : '')),
    ])
  );

  const bom = '\uFEFF';
  return bom + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}
