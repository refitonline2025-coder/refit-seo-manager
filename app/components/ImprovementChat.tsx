'use client';

import { useState } from 'react';
import { generateImprovementPrompt } from '../lib/claudeApi';

export default function ImprovementChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<
    { role: 'user' | 'assistant'; content: string }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const response = await generateImprovementPrompt(userMsg);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: response },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'エラーが発生しました。もう一度お試しください。',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, idx: number) => {
    await navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-[#4a9eff] to-[#6b5ce7] text-white shadow-lg hover:scale-105 transition-transform flex items-center justify-center text-xl"
      >
        {isOpen ? '×' : '⚙'}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] max-h-[60vh] bg-[#0e0e0e] border border-[#1e1e1e] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-[#1e1e1e]">
            <h3 className="text-sm font-bold text-white">改善リクエスト</h3>
            <p className="text-[11px] text-neutral-500 mt-0.5">
              変更したい内容を入力 → Claude Code用プロンプトを生成
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <p className="text-xs text-neutral-600 text-center py-8">
                例：「カレンダーに曜日も表示したい」
              </p>
            )}
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`text-sm ${
                  msg.role === 'user' ? 'text-right' : 'text-left'
                }`}
              >
                <div
                  className={`inline-block max-w-[85%] px-3 py-2 rounded-xl ${
                    msg.role === 'user'
                      ? 'bg-[#4a9eff]/20 text-[#4a9eff]'
                      : 'bg-[#1a1a1a] text-neutral-300'
                  }`}
                >
                  <div className="whitespace-pre-wrap text-xs leading-relaxed">
                    {msg.content}
                  </div>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => handleCopy(msg.content, idx)}
                      className="text-[10px] text-[#4a9eff] hover:underline mt-1 block"
                    >
                      {copied === idx ? 'コピーしました!' : 'プロンプトをコピー'}
                    </button>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-xs text-neutral-500 animate-pulse">
                生成中...
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-[#1e1e1e]">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder="ここを変えたい..."
                className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-[#4a9eff]"
              />
              <button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="px-4 py-2 bg-[#4a9eff] text-white text-sm rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                送信
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
