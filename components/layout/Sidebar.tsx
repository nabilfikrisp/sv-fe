import Link from 'next/link';
import {
  Sidebar as SidebarRoot,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { ModeToggle } from '@/components/theme-toggler';

const navItems = [
  { href: '/dashboard/posts', label: 'All Posts' },
  { href: '/dashboard/posts/new', label: 'Add New' },
  { href: '/preview', label: 'Preview' },
];

export default function Sidebar() {
  return (
    <SidebarRoot collapsible="offcanvas">
      <SidebarHeader>
        <div className="px-2 py-1">
          <h1 className="font-heading text-lg font-semibold">Post Article</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="px-2 py-1">
          <ModeToggle />
        </div>
      </SidebarFooter>
    </SidebarRoot>
  );
}
