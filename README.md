# sv-fe

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-000000?logo=shadcnui)](https://ui.shadcn.com)

Blog dashboard frontend built with Next.js, TypeScript, and shadcn/ui.

## Quick Start

```bash
pnpm install
pnpm dev
```

The app will be available at `http://localhost:3000`.

## Configuration

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_BACKEND_URL` | `http://localhost:8080/v1` | Backend API base URL |

Copy `.env.example` to `.env.local` and adjust as needed.

## Pages

| Page | Route | Description |
|---|---|---|
| All Posts | `/dashboard/posts` | Table view with Published/Drafts/Trashed tabs, edit, trash, restore, delete |
| Add New | `/dashboard/posts/new` | Create article form with Publish and Draft buttons |
| Edit Article | `/dashboard/posts/[id]/edit` | Pre-filled form to update existing article |
| Preview | `/preview` | Paginated article card grid |
| Article Detail | `/preview/[id]` | Full article view |

## Architecture

- **Server Components** — all initial data fetching happens server-side using `fetch` with `cache: 'no-store'`
- **Server Actions** — all mutations (create, update, trash, restore, delete) run on the server with `revalidatePath` after each operation
- **Client Components** — only for interactivity: forms with controlled state, confirmation dialogs, tab switching, toast notifications
- **Data flow:** Server Component fetches → passes data as props → Client Component handles interaction → Server Action mutates → `revalidatePath` triggers re-render

## Tech Stack

- **Next.js** 16 (App Router) — React framework with RSC and SSR
- **TypeScript** — type safety
- **shadcn/ui** — component library (Tabs, Sidebar, Table, Pagination, Dialog, etc.)
- **Tailwind CSS** 4 — styling
- **Sonner** — toast notifications
- **date-fns** — date formatting
- **Lucide** — icons

## Project Structure

```
app/
├── dashboard/posts/          All Posts, Add New, Edit routes
│   ├── page.tsx              Server Component — fetches all tab data
│   ├── actions.ts            Server Actions for all mutations
│   ├── new/page.tsx          Add New page
│   └── [id]/edit/page.tsx    Edit page
└── preview/                  Preview listing and detail routes
    ├── page.tsx              Paginated card grid
    └── [id]/page.tsx         Full article detail

components/
├── layout/Sidebar.tsx        shadcn sidebar with navigation
├── posts/                    PostsTabs, PostsTable, PostForm
└── preview/                  ArticleCard, PaginationControls, ArticleDetail

lib/api.ts                    Typed fetch wrappers (getArticles, getArticleById)
```

## API

This frontend consumes the backend API at `http://localhost:8080/v1`. See the [sv-be](https://github.com/nabilfikrisp/sv-be) repository for the full API documentation.

### Endpoints Used

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/v1/article` | List articles (paginated, filterable by status) |
| `GET` | `/v1/article/{id}` | Get article by ID |
| `POST` | `/v1/article` | Create article |
| `PATCH` | `/v1/article/{id}` | Update article (partial) |
| `DELETE` | `/v1/article/{id}` | Delete article |
