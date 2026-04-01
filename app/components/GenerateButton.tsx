'use client';

import { useState } from 'react';
import { Article } from '../lib/types';
import { generateArticle } from '../lib/claudeApi';

interface Props {
  article: Article;
  onGenerated: (body: string) => void;
}

export default function GenerateButton({ article, onGenerated }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const body = await generateArticle(article);
      onGenerated(body);
    } catch (e) {
      setError(e instanceof Error ? e.message : '生成に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#4a9eff] to-[#6b5ce7] text-white text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            記事を生成中...
          </span>
        ) : article.body ? (
          '再生成する'
        ) : (
          'Claude AIで記事を生成'
        )}
      </button>
      {error && (
        <p className="text-xs text-red-400 mt-2">{error}</p>
      )}
    </div>
  );
}
