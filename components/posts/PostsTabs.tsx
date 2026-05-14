"use client";

import { useRouter } from "next/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import PostsTable from "./PostsTable";
import type { Article } from "@/lib/api";

const tabs = [
  { key: "publish", label: "Published" },
  { key: "draft", label: "Drafts" },
  { key: "thrash", label: "Trashed" },
];

export default function PostsTabs({
  activeTab,
  publishPosts,
  draftPosts,
  thrashPosts,
  totals,
}: {
  activeTab: string;
  publishPosts: Article[];
  draftPosts: Article[];
  thrashPosts: Article[];
  totals: Record<string, number>;
}) {
  const router = useRouter();

  const postsMap: Record<string, Article[]> = {
    publish: publishPosts,
    draft: draftPosts,
    thrash: thrashPosts,
  };

  return (
    <div>
      <h2 className="mb-4 font-heading text-2xl font-semibold">All Posts</h2>
      <Tabs value={activeTab} onValueChange={(v) => router.push(`?tab=${v}`)}>
        <TabsList variant="line">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.key} value={tab.key}>
              {tab.label} ({totals[tab.key] ?? 0})
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.key} value={tab.key}>
            <PostsTable posts={postsMap[tab.key]} activeTab={tab.key} />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
