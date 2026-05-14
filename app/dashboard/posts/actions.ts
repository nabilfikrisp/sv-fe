'use server';

import { revalidatePath } from 'next/cache';
import { type ArticlePayload } from '@/lib/api';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

async function handleRes(res: Response) {
  if (!res.ok) {
    let message = 'Something went wrong';
    try {
      const body = await res.json();
      if (body.error) message = body.error;
    } catch {}
    throw new Error(message);
  }
  if (res.status === 204) return null;
  return res.json();
}

export async function trashArticle(id: number) {
  const res = await fetch(`${BASE_URL}/article/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'thrash' }),
  });
  await handleRes(res);
  revalidatePath('/dashboard/posts');
}

export async function restoreArticle(id: number) {
  const res = await fetch(`${BASE_URL}/article/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'draft' }),
  });
  await handleRes(res);
  revalidatePath('/dashboard/posts');
}

export async function deleteArticle(id: number) {
  const res = await fetch(`${BASE_URL}/article/${id}`, {
    method: 'DELETE',
  });
  await handleRes(res);
  revalidatePath('/dashboard/posts');
}

export async function createArticle(data: ArticlePayload) {
  const res = await fetch(`${BASE_URL}/article`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await handleRes(res);
  revalidatePath('/dashboard/posts');
  return json;
}

export async function updateArticle(id: number, data: Partial<ArticlePayload>) {
  const res = await fetch(`${BASE_URL}/article/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await handleRes(res);
  revalidatePath('/dashboard/posts');
  revalidatePath(`/dashboard/posts/${id}/edit`);
  return json;
}
