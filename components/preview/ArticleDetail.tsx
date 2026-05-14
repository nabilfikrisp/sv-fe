import { Badge } from '@/components/ui/badge';
import type { Article } from '@/lib/api';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function ArticleDetail({ article }: { article: Article }) {
  return (
    <article className="max-w-2xl">
      <h2 className="font-heading text-3xl font-semibold">{article.title}</h2>
      <div className="mt-2 flex items-center gap-3">
        <Badge variant="secondary">{article.category}</Badge>
        <span className="text-sm text-muted-foreground">
          {formatDate(article.created_date)}
        </span>
      </div>
      <div className="prose prose-sm mt-6 max-w-none whitespace-pre-wrap">
        {article.content}
      </div>
    </article>
  );
}
