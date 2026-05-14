import { getArticleById } from '@/lib/api';
import PostForm from '@/components/posts/PostForm';

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = await getArticleById(id);
  return (
    <div>
      <h2 className="mb-1 font-heading text-2xl font-semibold">Edit Article</h2>
      <p className="mb-6 text-sm text-muted-foreground">Update your article</p>
      <PostForm mode="edit" article={article} />
    </div>
  );
}
