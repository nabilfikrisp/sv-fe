'use client';

export default function ArticleDetailError() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <h2 className="font-heading text-2xl font-semibold">Article Not Found</h2>
      <p className="mt-2 text-muted-foreground">
        The article you are looking for does not exist or has been removed.
      </p>
    </div>
  );
}
