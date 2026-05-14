"use client";

import { useRouter } from "next/navigation";
import PostsTable from "./PostsTable";
import type { Article } from "@/lib/api";

const tabs = [
  { key: "publish", label: "Published" },
  { key: "draft", label: "Drafts" },
  { key: "thrash", label: "Trashed" },
];

export default function PostsTabs({
  activeTab,
  initialPosts,
  total,
}: {
  activeTab: string;
  initialPosts: Article[];
  total: number;
}) {
  const router = useRouter();

  return (
    <div>
      <h2 className="mb-4 font-heading text-2xl font-semibold">All Posts</h2>
      <div className="mb-4 flex gap-1 border-b">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => router.push(`?tab=${tab.key}`)}
            className={`px-4 py-2 text-sm font-medium transition-colors hover:cursor-pointer ${
              activeTab === tab.key
                ? "border-b-2 border-primary text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <PostsTable posts={initialPosts} activeTab={activeTab} />
    </div>
  );
}
