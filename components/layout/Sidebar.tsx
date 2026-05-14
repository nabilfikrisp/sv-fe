import Link from 'next/link';

const navItems = [
  { href: '/dashboard/posts', label: 'All Posts' },
  { href: '/dashboard/posts/new', label: 'Add New' },
  { href: '/preview', label: 'Preview' },
];

export default function Sidebar() {
  return (
    <aside className="flex h-full w-56 flex-col border-r bg-sidebar p-4">
      <div className="mb-6 px-2">
        <h1 className="font-heading text-lg font-semibold">Blog Dashboard</h1>
      </div>
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
