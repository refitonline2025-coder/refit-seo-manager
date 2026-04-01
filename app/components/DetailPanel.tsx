'use client';

import { useState, useEffect } from 'react';
import { Article, ArticleStatus, MEDIA_LIST } from '../lib/types';
import GenerateButton from './GenerateButton';

interface Props {
  article: Article;
  onUpdate: (article: Article) => void;
  onClose: () => void;
}

export default function DetailPanel({ article, onUpdate, onClose }: Props) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(article.title);
  const [keywords, setKeywords] = useState(article.keywords);
  const [axis, setAxis] = useState(article.axis);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTitle(article.title);
    setKeywords(article.keywords);
    setAxis(article.axis);
    setEditing(false);
  }, [article.id, article.title, article.keywords, article.axis]);

  const handleStatusChange = (status: ArticleStatus) => {
    const updated = {
      ...article,
      status,
      completedAt:
        status === '投稿完了'
          ? new Date().toISOString()
          : status === '未着手'
          ? null
          : article.completedAt,
    };
    onUpdate(updated);
  };

  const handleMediaToggle = (mediaName: string) => {
    const newMedia = article.media.map((m) =>
      m.name === mediaName
        ? {
            ...m,
            done: !m.done,
            completedAt: !m.done ? new Date().toISOString() : null,
          }
        : m
    );
    const allDone = newMedia.every((m) => m.done);
    onUpdate({
      ...article,
      media: newMedia,
      status: allDone ? '投稿完了' : article.status === '投稿完了' ? '生成済' : article.status,
      completedAt: allDone ? new Date().toISOString() : allDone ? article.completedAt : article.status === '投稿完了' ? null : article.completedAt,
    });
  };

  const handleAllMedia = () => {
    const now = new Date().toISOString();
    const newMedia = article.media.map((m) => ({
      ...m,
      done: true,
      completedAt: m.completedAt || now,
    }));
    onUpdate({
      ...article,
      media: newMedia,
      status: '投稿完了',
      completedAt: now,
    });
  };

  const handleSaveEdit = () => {
    onUpdate({ ...article, title, keywords, axis });
    setEditing(false);
  };

  const handleGenerated = (body: string) => {
    onUpdate({
      ...article,
      body,
      status: article.status === '未着手' ? '生成済' : article.status,
    });
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(article.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statuses: ArticleStatus[] = ['未着手', '生成済', '投稿完了'];
  const mediaDone = article.media.filter((m) => m.done).length;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#1e1e1e]">
        <h2 className="text-lg font-bold text-white">記事詳細</h2>
        <button
          onClick={onClose}
          className="text-neutral-400 hover:text-white transition-colors text-xl leading-none"
        >
          &times;
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Business badge */}
        <div className="flex items-center gap-2">
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: article.bizColor }}
          />
          <span className="text-sm font-medium" style={{ color: article.bizColor }}>
            {article.business}
          </span>
          <span className="text-xs text-neutral-500 ml-auto">
            {new Date(article.publishDate).getMonth() + 1}/
            {new Date(article.publishDate).getDate()}（水）
          </span>
        </div>

        {/* Title / Keywords / Axis */}
        {editing ? (
          <div className="space-y-3">
            <div>
              <label className="text-xs text-neutral-400 block mb-1">
                タイトル
              </label>
              <textarea
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-2 text-sm text-white resize-none"
                rows={3}
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">
                キーワード
              </label>
              <input
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">軸</label>
              <input
                value={axis}
                onChange={(e) => setAxis(e.target.value)}
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-2 text-sm text-white"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSaveEdit}
                className="px-3 py-1.5 bg-[#4a9eff] text-white text-xs rounded-lg hover:opacity-90"
              >
                保存
              </button>
              <button
                onClick={() => {
                  setTitle(article.title);
                  setKeywords(article.keywords);
                  setAxis(article.axis);
                  setEditing(false);
                }}
                className="px-3 py-1.5 bg-[#1e1e1e] text-neutral-300 text-xs rounded-lg hover:bg-[#2a2a2a]"
              >
                キャンセル
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h3 className="text-base font-bold text-white leading-snug">
              {article.title}
            </h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {article.keywords.split(' ').map((kw) => (
                <span
                  key={kw}
                  className="text-[11px] px-2 py-0.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full text-neutral-300"
                >
                  {kw}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-neutral-500">軸：{article.axis}</span>
              <button
                onClick={() => setEditing(true)}
                className="text-xs text-[#4a9eff] hover:underline ml-auto"
              >
                編集
              </button>
            </div>
          </div>
        )}

        {/* Status buttons */}
        <div>
          <label className="text-xs text-neutral-400 block mb-2">
            ステータス
          </label>
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => handleStatusChange(s)}
                className={`flex-1 text-xs py-2 rounded-lg border transition-all duration-200 ${
                  article.status === s
                    ? s === '未着手'
                      ? 'border-neutral-500 bg-neutral-800 text-white'
                      : s === '生成済'
                      ? 'border-amber-600 bg-amber-900/30 text-amber-400'
                      : 'border-emerald-600 bg-emerald-900/30 text-emerald-400'
                    : 'border-[#1e1e1e] text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {article.completedAt && article.status === '投稿完了' && (
            <p className="text-[11px] text-neutral-500 mt-1.5">
              完了：{new Date(article.completedAt).toLocaleString('ja-JP')}
            </p>
          )}
        </div>

        {/* Media checkboxes */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs text-neutral-400">
              投稿媒体 ({mediaDone}/6)
            </label>
            <button
              onClick={handleAllMedia}
              className="text-[11px] text-[#4a9eff] hover:underline"
            >
              全媒体完了にする
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {MEDIA_LIST.map((name) => {
              const m = article.media.find((med) => med.name === name)!;
              return (
                <label
                  key={name}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all duration-200 ${
                    m.done
                      ? 'border-emerald-800 bg-emerald-900/20'
                      : 'border-[#1e1e1e] bg-[#0e0e0e] hover:border-[#2a2a2a]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={m.done}
                    onChange={() => handleMediaToggle(name)}
                    className="accent-emerald-500 w-3.5 h-3.5"
                  />
                  <span
                    className={`text-xs ${
                      m.done ? 'text-emerald-400' : 'text-neutral-400'
                    }`}
                  >
                    {name}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Generate */}
        <GenerateButton article={article} onGenerated={handleGenerated} />

        {/* Body display */}
        {article.body && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs text-neutral-400">生成記事</label>
              <button
                onClick={handleCopy}
                className="text-xs text-[#4a9eff] hover:underline"
              >
                {copied ? 'コピーしました!' : '全文コピー'}
              </button>
            </div>
            <div className="bg-[#0a0a0a] border border-[#1e1e1e] rounded-lg p-4 max-h-80 overflow-y-auto">
              <div className="text-sm text-neutral-300 leading-relaxed whitespace-pre-wrap">
                {article.body}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
