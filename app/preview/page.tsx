import { getArticles } from '@/lib/api';
import ArticleCard from '@/components/preview/ArticleCard';
import PaginationControls from '@/components/preview/PaginationControls';

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageStr } = await searchParams;
  const page = Number(pageStr ?? 1);
  const limit = 10;
  const offset = (page - 1) * limit;
  const { posts, total } = await getArticles('publish', limit, offset);
  const totalPages = Math.ceil(total / limit);

  return (
    <div>
      <h2 className="mb-6 font-heading text-2xl font-semibold">Preview</h2>
      {posts.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">
          No published articles yet
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.id} article={post} />
          ))}
        </div>
      )}
      <div className="mt-6">
        <PaginationControls currentPage={page} totalPages={totalPages} />
      </div>
    </div>
  );
}
