import { Article } from './types';

export async function generateArticle(article: Article): Promise<string> {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      business: article.business,
      title: article.title,
      keywords: article.keywords,
      axis: article.axis,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || 'API request failed');
  }

  const data = await res.json();
  return data.content;
}

export async function generateImprovementPrompt(
  userRequest: string
): Promise<string> {
  const res = await fetch('/api/improve', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ request: userRequest }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || 'API request failed');
  }

  const data = await res.json();
  return data.content;
}
