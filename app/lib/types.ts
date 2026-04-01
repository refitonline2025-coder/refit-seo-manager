export type ArticleStatus = '未着手' | '生成済' | '投稿完了';

export type MediaName = 'Note' | 'はてなブログ' | 'livedoor' | 'Ameba' | 'FC2' | '自社サイト';

export const MEDIA_LIST: MediaName[] = [
  'Note',
  'はてなブログ',
  'livedoor',
  'Ameba',
  'FC2',
  '自社サイト',
];

export interface MediaStatus {
  name: MediaName;
  done: boolean;
  completedAt: string | null;
}

export interface Article {
  id: string;
  month: string; // e.g. "2026-04"
  publishDate: string; // e.g. "2026-04-01"
  business: 'パーソナルジム' | '株式会社ReFit';
  bizColor: string;
  title: string;
  keywords: string;
  axis: string;
  status: ArticleStatus;
  body: string;
  media: MediaStatus[];
  completedAt: string | null;
}

export interface MonthData {
  month: string;
  articles: Article[];
}

export interface AppState {
  months: MonthData[];
  currentMonth: string;
}
