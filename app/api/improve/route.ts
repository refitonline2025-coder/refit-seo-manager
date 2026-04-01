import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { request: userRequest } = await request.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ANTHROPIC_API_KEY が設定されていません' },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: `あなたはNext.js + TailwindCSS + TypeScriptの専門家です。

以下のWebアプリの改善リクエストに対して、Claude Codeにそのままコピー&ペーストで使える修正プロンプトを生成してください。

## アプリの構成
- Next.js App Router + TailwindCSS + TypeScript
- ディレクトリ：~/Desktop/refit-seo-manager/
- 主なファイル：
  - app/page.tsx（メインレイアウト・状態管理）
  - app/components/CalendarView.tsx（カレンダービュー）
  - app/components/ArticleList.tsx（記事一覧）
  - app/components/DetailPanel.tsx（記事詳細パネル）
  - app/components/GenerateButton.tsx（記事生成ボタン）
  - app/components/ImprovementChat.tsx（改善チャット）
  - app/components/ProgressBar.tsx（進捗バー）
  - app/components/MonthSelector.tsx（月切り替え）
  - app/components/AddMonthModal.tsx（月追加モーダル）
  - app/lib/types.ts（型定義）
  - app/lib/storage.ts（localStorage永続化）
  - app/lib/claudeApi.ts（API呼び出し）
  - app/data/initialArticles.ts（初期データ）
  - app/api/generate/route.ts（記事生成API）
  - app/api/improve/route.ts（改善プロンプト生成API）
- データ: localStorageで永続化（キー: refit-seo-v1）
- ダークテーマ（背景#080808, カード#0e0e0e, ボーダー#1e1e1e）

## ユーザーの改善リクエスト
${userRequest}

## 出力形式
Claude Codeに直接貼り付け可能な形式で、以下を含めてプロンプトを生成してください：
1. 変更対象のファイルパス
2. 具体的な変更内容（コード例があれば含める）
3. 変更の注意点

プロンプトは日本語で書いてください。`,
        },
      ],
    });

    const content =
      message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Improve API error:', error);
    return NextResponse.json(
      { error: 'プロンプト生成中にエラーが発生しました' },
      { status: 500 }
    );
  }
}
