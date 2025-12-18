// src/data/index.d.ts
declare module '@/data/recommended-articles' {
  export interface Article {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    content: string;
    author: string;
    category: string;
    season: '春' | '夏' | '秋' | '冬';
  }

  const articles: Article[];
  export default articles;
}
