"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createArticle, updateArticle } from "@/app/dashboard/posts/actions";
import type { Article } from "@/lib/api";

interface PostFormProps {
  mode: "create" | "edit";
  article?: Article;
}

interface FormErrors {
  title?: string;
  content?: string;
  category?: string;
}

function validate(
  title: string,
  content: string,
  category: string,
): FormErrors {
  const errors: FormErrors = {};
  if (!title || title.length < 20)
    errors.title = "Title must be at least 20 characters";
  if (title.length > 200) errors.title = "Title must be at most 200 characters";
  if (!content || content.length < 200)
    errors.content = "Content must be at least 200 characters";
  if (!category || category.length < 3)
    errors.category = "Category must be at least 3 characters";
  if (category.length > 100)
    errors.category = "Category must be at most 100 characters";
  return errors;
}

export default function PostForm({ mode, article }: PostFormProps) {
  const [isPending, startTransition] = useTransition();
  const [title, setTitle] = useState(article?.title ?? "");
  const [content, setContent] = useState(article?.content ?? "");
  const [category, setCategory] = useState(article?.category ?? "");
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = (status: "publish" | "draft") => {
    const validationErrors = validate(title, content, category);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    startTransition(async () => {
      try {
        if (mode === "create") {
          await createArticle({ title, content, category, status });
          toast.success(
            status === "publish" ? "Article published!" : "Draft saved!",
          );
          setTitle("");
          setContent("");
          setCategory("");
          setErrors({});
        } else if (article) {
          await updateArticle(article.id, { title, content, category, status });
          toast.success(
            status === "publish" ? "Article published!" : "Draft saved!",
          );
        }
      } catch (e) {
        toast.error(
          e instanceof Error
            ? e.message
            : "Something went wrong. Please try again.",
        );
      }
    });
  };

  return (
    <div className="max-w-lg">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter title"
          />
          {errors.title && (
            <p className="text-xs text-destructive">{errors.title}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="content">Content</Label>
          <Textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter content"
            rows={8}
          />
          {errors.content && (
            <p className="text-xs text-destructive">{errors.content}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter category"
          />
          {errors.category && (
            <p className="text-xs text-destructive">{errors.category}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Button onClick={() => handleSubmit("publish")} disabled={isPending}>
            {isPending ? "Publishing..." : "Publish"}
          </Button>
          <Button
            variant="outline"
            onClick={() => handleSubmit("draft")}
            disabled={isPending}
          >
            {isPending ? "Saving Draft..." : "Save as Draft"}
          </Button>
        </div>
      </div>
    </div>
  );
}
