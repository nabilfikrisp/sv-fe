'use client';

import { useTransition } from 'react';
import Link from 'next/link';
import { PencilIcon, Trash2Icon, RotateCcwIcon, XIcon } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';
import { toast } from 'sonner';
import { trashArticle, restoreArticle, deleteArticle } from '@/app/dashboard/posts/actions';
import type { Article } from '@/lib/api';

const emptyMessages: Record<string, string> = {
  publish: 'No published articles yet',
  draft: 'No draft articles yet',
  thrash: 'Trash is empty',
};

export default function PostsTable({
  posts,
  activeTab,
}: {
  posts: Article[];
  activeTab: string;
}) {
  const [isPending, startTransition] = useTransition();

  if (posts.length === 0) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        {emptyMessages[activeTab] ?? 'No articles'}
      </p>
    );
  }

  const handleTrash = (id: number) => {
    startTransition(async () => {
      try {
        await trashArticle(id);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : 'Failed to trash article');
      }
    });
  };

  const handleRestore = (id: number) => {
    startTransition(async () => {
      try {
        await restoreArticle(id);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : 'Failed to restore article');
      }
    });
  };

  const handleDelete = (id: number) => {
    startTransition(async () => {
      try {
        await deleteArticle(id);
      } catch (e) {
        toast.error(e instanceof Error ? e.message : 'Failed to delete article');
      }
    });
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id}>
            <TableCell className="font-medium">{post.title}</TableCell>
            <TableCell>{post.category}</TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                {activeTab === 'thrash' ? (
                  <>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon-sm" disabled={isPending}>
                          <RotateCcwIcon className="size-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Restore Article</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to restore this article to drafts?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleRestore(post.id)}>
                            Restore
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon-sm" disabled={isPending}>
                          <XIcon className="size-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Article</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to permanently delete this article? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(post.id)}>
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </>
                ) : (
                  <>
                    <Link href={`/dashboard/posts/${post.id}/edit`}>
                      <Button variant="ghost" size="icon-sm">
                        <PencilIcon className="size-4" />
                      </Button>
                    </Link>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon-sm" disabled={isPending}>
                          <Trash2Icon className="size-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Trash Article</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to move this article to trash?
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleTrash(post.id)}>
                            Trash
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
