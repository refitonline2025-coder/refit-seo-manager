'use client';

import { useState, useEffect, useCallback } from 'react';
import { AppState, Article, MEDIA_LIST } from './lib/types';
import { loadState, saveState, exportCSV } from './lib/storage';
import CalendarView from './components/CalendarView';
import ArticleList from './components/ArticleList';
import DetailPanel from './components/DetailPanel';
import ProgressBar from './components/ProgressBar';
import MonthSelector from './components/MonthSelector';
import AddMonthModal from './components/AddMonthModal';
import ImprovementChat from './components/ImprovementChat';

type MobileTab = 'calendar' | 'list' | 'detail';

export default function Home() {
  const [state, setState] = useState<AppState | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showAddMonth, setShowAddMonth] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('calendar');

  useEffect(() => {
    setState(loadState());
  }, []);

  useEffect(() => {
    if (state) saveState(state);
  }, [state]);

  const allArticles = state?.months.flatMap((m) => m.articles) ?? [];
  const currentMonthArticles = allArticles.filter(
    (a) => a.month === state?.currentMonth
  );
  const selectedArticle = allArticles.find((a) => a.id === selectedId) ?? null;

  const handleSelectArticle = useCallback((id: string) => {
    setSelectedId(id);
    setMobileTab('detail');
  }, []);

  const handleUpdateArticle = useCallback(
    (updated: Article) => {
      if (!state) return;
      setState({
        ...state,
        months: state.months.map((m) => ({
          ...m,
          articles: m.articles.map((a) =>
            a.id === updated.id ? updated : a
          ),
        })),
      });
    },
    [state]
  );

  const handleChangeMonth = useCallback(
    (month: string) => {
      if (!state) return;
      setState({ ...state, currentMonth: month });
      setSelectedId(null);
    },
    [state]
  );

  const handleAddMonth = useCallback(
    (month: string, dates: string[]) => {
      if (!state) return;
      const newArticles: Article[] = dates.flatMap((date) => [
        {
          id: `gym-${date}`,
          month,
          publishDate: date,
          business: 'パーソナルジム' as const,
          bizColor: '#4a9eff',
          title: '（タイトル未設定）',
          keywords: '',
          axis: '',
          status: '未着手' as const,
          body: '',
          media: MEDIA_LIST.map((name) => ({
            name,
            done: false,
            completedAt: null,
          })),
          completedAt: null,
        },
        {
          id: `refit-${date}`,
          month,
          publishDate: date,
          business: '株式会社ReFit' as const,
          bizColor: '#e05a5a',
          title: '（タイトル未設定）',
          keywords: '',
          axis: '',
          status: '未着手' as const,
          body: '',
          media: MEDIA_LIST.map((name) => ({
            name,
            done: false,
            completedAt: null,
          })),
          completedAt: null,
        },
      ]);

      setState({
        ...state,
        months: [...state.months, { month, articles: newArticles }],
        currentMonth: month,
      });
      setShowAddMonth(false);
    },
    [state]
  );

  const handleCSVExport = useCallback(() => {
    if (!state) return;
    const csv = exportCSV(state);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `refit-seo-${state.currentMonth}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  if (!state) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="animate-pulse text-neutral-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      {/* Header */}
      <header className="border-b border-[#1e1e1e] px-4 lg:px-6 py-4">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-bold tracking-tight">
              <span className="text-[#4a9eff]">Re</span>
              <span className="text-[#e05a5a]">Fit</span>
              <span className="text-neutral-300 ml-2 text-base font-normal">
                SEO管理
              </span>
            </h1>
            <button
              onClick={handleCSVExport}
              className="px-3 py-1.5 text-xs border border-[#2a2a2a] text-neutral-400 hover:text-white hover:border-[#4a9eff] rounded-lg transition-colors"
            >
              CSV出力
            </button>
          </div>

          <MonthSelector
            months={state.months.map((m) => m.month)}
            currentMonth={state.currentMonth}
            onSelect={handleChangeMonth}
            onAddMonth={() => setShowAddMonth(true)}
          />

          <div className="mt-3">
            <ProgressBar
              articles={allArticles}
              currentMonth={state.currentMonth}
            />
          </div>
        </div>
      </header>

      {/* Mobile tabs */}
      <div className="md:hidden border-b border-[#1e1e1e] flex">
        {(
          [
            { key: 'calendar', label: 'カレンダー' },
            { key: 'list', label: '一覧' },
            { key: 'detail', label: '詳細' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setMobileTab(tab.key)}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
              mobileTab === tab.key
                ? 'text-[#4a9eff] border-b-2 border-[#4a9eff]'
                : 'text-neutral-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main content */}
      <main className="max-w-[1600px] mx-auto">
        {/* Desktop: 3 columns */}
        <div className="hidden lg:grid lg:grid-cols-[300px_1fr_400px] h-[calc(100vh-160px)]">
          <div className="border-r border-[#1e1e1e] p-4 overflow-y-auto">
            <CalendarView
              articles={currentMonthArticles}
              currentMonth={state.currentMonth}
              selectedId={selectedId}
              onSelect={handleSelectArticle}
            />
          </div>
          <div className="border-r border-[#1e1e1e] p-4 overflow-y-auto">
            <ArticleList
              articles={allArticles}
              currentMonth={state.currentMonth}
              selectedId={selectedId}
              onSelect={handleSelectArticle}
            />
          </div>
          <div className="overflow-y-auto">
            {selectedArticle ? (
              <DetailPanel
                article={selectedArticle}
                onUpdate={handleUpdateArticle}
                onClose={() => setSelectedId(null)}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-neutral-600 text-sm">
                記事を選択してください
              </div>
            )}
          </div>
        </div>

        {/* Tablet: 2 columns */}
        <div className="hidden md:grid md:grid-cols-[1fr_400px] lg:hidden h-[calc(100vh-160px)]">
          <div className="border-r border-[#1e1e1e] p-4 overflow-y-auto">
            <ArticleList
              articles={allArticles}
              currentMonth={state.currentMonth}
              selectedId={selectedId}
              onSelect={handleSelectArticle}
            />
          </div>
          <div className="overflow-y-auto">
            {selectedArticle ? (
              <DetailPanel
                article={selectedArticle}
                onUpdate={handleUpdateArticle}
                onClose={() => setSelectedId(null)}
              />
            ) : (
              <div className="flex items-center justify-center h-full text-neutral-600 text-sm">
                記事を選択してください
              </div>
            )}
          </div>
        </div>

        {/* Mobile: single column with tabs */}
        <div className="md:hidden h-[calc(100vh-200px)]">
          {mobileTab === 'calendar' && (
            <div className="p-4 h-full overflow-y-auto">
              <CalendarView
                articles={currentMonthArticles}
                currentMonth={state.currentMonth}
                selectedId={selectedId}
                onSelect={handleSelectArticle}
              />
            </div>
          )}
          {mobileTab === 'list' && (
            <div className="p-4 h-full overflow-y-auto">
              <ArticleList
                articles={allArticles}
                currentMonth={state.currentMonth}
                selectedId={selectedId}
                onSelect={handleSelectArticle}
              />
            </div>
          )}
          {mobileTab === 'detail' && (
            <div className="h-full overflow-y-auto">
              {selectedArticle ? (
                <DetailPanel
                  article={selectedArticle}
                  onUpdate={handleUpdateArticle}
                  onClose={() => {
                    setSelectedId(null);
                    setMobileTab('list');
                  }}
                />
              ) : (
                <div className="flex items-center justify-center h-full text-neutral-600 text-sm">
                  記事を選択してください
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Add month modal */}
      {showAddMonth && (
        <AddMonthModal
          existingMonths={state.months.map((m) => m.month)}
          onAdd={handleAddMonth}
          onClose={() => setShowAddMonth(false)}
        />
      )}

      {/* Improvement chat */}
      <ImprovementChat />
    </div>
  );
}
