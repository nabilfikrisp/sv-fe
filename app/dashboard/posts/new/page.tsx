import PostForm from '@/components/posts/PostForm';

export default function NewPostPage() {
  return (
    <div>
      <h2 className="mb-1 font-heading text-2xl font-semibold">Add New</h2>
      <p className="mb-6 text-sm text-muted-foreground">Create a new article</p>
      <PostForm mode="create" />
    </div>
  );
}
