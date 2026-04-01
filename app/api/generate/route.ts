import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { business, title, keywords, axis } = await request.json();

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
          content: `あなたはSEOに強いプロのライターです。以下の情報に基づいて、SEO最適化された記事をマークダウン形式で作成してください。

## 記事情報
- 事業名：${business}
- タイトル：${title}
- キーワード：${keywords}
- 記事の軸：${axis}

## 要件
- 1500〜2000字の日本語記事
- 構成：
  - リード文（約150字）：読者の悩みに共感し、記事を読むメリットを提示
  - H2見出し3〜4個（各300〜400字）：キーワードを自然に含める
  - まとめ（約200字）：行動を促すCTA
- キーワードを自然な文脈で記事全体に散りばめる
- 読者が実際に検索するような悩みに寄り添った内容
- 専門的だが読みやすい文体
- マークダウン形式（# はタイトル、## は見出し）で出力

タイトルから始めてください。`,
        },
      ],
    });

    const content =
      message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Generate API error:', error);
    return NextResponse.json(
      { error: '記事生成中にエラーが発生しました' },
      { status: 500 }
    );
  }
}
