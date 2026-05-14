import { getArticleById } from '@/lib/api';
import ArticleDetail from '@/components/preview/ArticleDetail';

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = await getArticleById(id);
  return <ArticleDetail article={article} />;
}
