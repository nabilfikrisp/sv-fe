const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export interface Article {
  id: number;
  title: string;
  content: string;
  category: string;
  created_date: string;
  updated_date: string;
  status: 'publish' | 'draft' | 'thrash';
}

export interface ArticlePayload {
  title: string;
  content: string;
  category: string;
  status: 'publish' | 'draft' | 'thrash';
}

export interface ArticlesResponse {
  posts: Article[];
  total: number;
}

export async function getArticles(status: string, limit = 10, offset = 0): Promise<ArticlesResponse> {
  const res = await fetch(
    `${BASE_URL}/article?status=${status}&limit=${limit}&offset=${offset}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error('Failed to fetch articles');
  return res.json();
}

export async function getArticleById(id: string): Promise<Article> {
  const res = await fetch(`${BASE_URL}/article/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Article not found');
  return res.json();
}
