import { Article, MEDIA_LIST } from '../lib/types';

function createMedia() {
  return MEDIA_LIST.map((name) => ({ name, done: false, completedAt: null }));
}

function createArticle(
  id: string,
  publishDate: string,
  business: Article['business'],
  bizColor: string,
  title: string,
  keywords: string,
  axis: string
): Article {
  return {
    id,
    month: '2026-04',
    publishDate,
    business,
    bizColor,
    title,
    keywords,
    axis,
    status: '未着手',
    body: '',
    media: createMedia(),
    completedAt: null,
  };
}

const GYM = '#4a9eff';
const REFIT = '#e05a5a';

export const initialArticles: Article[] = [
  // パーソナルジム
  createArticle(
    'gym-0401',
    '2026-04-01',
    'パーソナルジム',
    GYM,
    '西宮北口でパーソナルジムを探している人へ。選ぶべき理由と3つのポイント',
    '西宮北口 パーソナルジム',
    '地域指名'
  ),
  createArticle(
    'gym-0408',
    '2026-04-08',
    'パーソナルジム',
    GYM,
    '西宮・神戸エリアで30代女性がダイエットに失敗する本当の原因',
    '西宮 ダイエット 女性 30代',
    '悩み×地域'
  ),
  createArticle(
    'gym-0415',
    '2026-04-15',
    'パーソナルジム',
    GYM,
    '西宮のパーソナルジムを比較する前に知っておきたいこと【料金・効果・続け方】',
    '西宮 パーソナルジム 比較',
    '比較・検討層'
  ),
  createArticle(
    'gym-0422',
    '2026-04-22',
    'パーソナルジム',
    GYM,
    '40代からの筋トレが最強な理由。代謝・見た目・メンタルへの効果を解説',
    '40代 筋トレ 効果 女性',
    'ターゲット訴求'
  ),
  createArticle(
    'gym-0429',
    '2026-04-29',
    'パーソナルジム',
    GYM,
    '六甲道・阪神西宮エリアで通えるパーソナルトレーニングの探し方と失敗しない選び方',
    '六甲道 阪神西宮 パーソナルトレーニング',
    '地域指名'
  ),

  // 株式会社ReFit
  createArticle(
    'refit-0401',
    '2026-04-01',
    '株式会社ReFit',
    REFIT,
    'なぜ21歳で会社を立ち上げたのか。株式会社ReFitが目指す健康産業の再定義',
    'ReFit 創業 ビジョン',
    'ビジョン・理念'
  ),
  createArticle(
    'refit-0408',
    '2026-04-08',
    '株式会社ReFit',
    REFIT,
    '1,500名以上を指導して見えた、日本のダイエット市場が抱える本質的な問題',
    'ReFit 実績 ダイエット市場',
    '実績×専門性'
  ),
  createArticle(
    'refit-0415',
    '2026-04-15',
    '株式会社ReFit',
    REFIT,
    'AIが普及する時代に、なぜReFitは人の指導にこだわるのか',
    'AI ダイエット 人の指導 ReFit',
    '業界知識×差別化'
  ),
  createArticle(
    'refit-0422',
    '2026-04-22',
    '株式会社ReFit',
    REFIT,
    'パーソナルトレーニングの正しい選び方を、現役トレーナーが本音で語る',
    'パーソナルトレーニング 選び方 専門家',
    '専門性発信'
  ),
  createArticle(
    'refit-0429',
    '2026-04-29',
    '株式会社ReFit',
    REFIT,
    '株式会社ReFitが3事業を同時展開する理由——健康を、もっと身近に。',
    'ReFit 3事業 健康 ビジョン',
    '権威性・全体訴求'
  ),
];
