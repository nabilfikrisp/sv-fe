import { getArticles } from "@/lib/api";
import PostsTabs from "@/components/posts/PostsTabs";

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const activeTab = tab ?? 'publish';

  const [publishRes, draftRes, thrashRes] = await Promise.all([
    getArticles('publish'),
    getArticles('draft'),
    getArticles('thrash'),
  ]);

  return (
    <PostsTabs
      activeTab={activeTab}
      publishPosts={publishRes.posts}
      draftPosts={draftRes.posts}
      thrashPosts={thrashRes.posts}
      totals={{
        publish: publishRes.total,
        draft: draftRes.total,
        thrash: thrashRes.total,
      }}
    />
  );
}
