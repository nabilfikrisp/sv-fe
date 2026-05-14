import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Article } from '@/lib/api';

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max) + '...';
}

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/preview/${article.id}`}>
      <Card className="h-full transition-shadow hover:shadow-md">
        <CardHeader>
          <CardTitle>{article.title}</CardTitle>
          <Badge variant="secondary" className="mt-1 w-fit">{article.category}</Badge>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {truncate(article.content, 150)}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
