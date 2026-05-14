import { getArticles } from "@/lib/api";
import PostsTabs from "@/components/posts/PostsTabs";

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const resolvedTab = tab ?? 'publish';
  const { posts, total } = await getArticles(resolvedTab);
  return <PostsTabs activeTab={resolvedTab} initialPosts={posts} total={total} />;
}
