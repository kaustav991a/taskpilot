'use client';
import {
  Bell,
  Home,
  ListTodo,
  PanelLeft,
  Search,
  Calendar,
  BarChart2,
  Inbox,
  Star,
  Plus,
  ChevronDown,
  FileText,
  StickyNote
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { UserNav } from './shared/user-nav';
import { Logo } from './shared/logo';
import { projects } from '@/lib/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { NotificationsPanel } from './shared/notifications-panel';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const firstProjectId = projects[0]?.id;

  return (
    <SidebarProvider>
      <Sidebar
        variant="sidebar"
        collapsible="icon"
        className="border-r border-border/60 bg-card"
      >
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <ScrollArea className="flex-1">
          <SidebarContent className="p-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.includes('/projects') && pathname.includes('/dashboard')}
                  tooltip="Dashboard"
                >
                  <Link href={`/projects/${firstProjectId}/dashboard`}>
                    <Home />
                    <span>Dashboard</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/reporting'}
                  tooltip="Reporting"
                >
                  <Link href="/reporting">
                    <BarChart2 />
                    <span>Reporting</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/calendar'}
                  tooltip="Calendar"
                >
                  <Link href="/calendar">
                    <Calendar />
                    <span>Calendar</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/inbox'}
                  tooltip="Inbox"
                >
                  <Link href="/inbox">
                    <Inbox />
                    <span>Inbox</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            
            <Separator className="my-4"/>

            <div className="mt-4 flex items-center justify-between px-2 pb-1">
                <span className="text-xs font-medium text-muted-foreground">Favorites</span>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Plus className="h-4 w-4"/>
                </Button>
            </div>
             <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={false}
                    tooltip="Favorite Project"
                  >
                    <Link href="#">
                      <Star />
                      <span>Favorite Project</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
             </SidebarMenu>

             <Separator className="my-4"/>

            <div className="mt-4 flex items-center justify-between px-2 pb-1">
                <span className="text-xs font-medium text-muted-foreground">Projects</span>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Plus className="h-4 w-4"/>
                </Button>
            </div>

            <SidebarMenu>
              {projects.map((project) => (
                <SidebarMenuItem key={project.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(`/projects/${project.id}`)}
                    tooltip={project.name}
                  >
                    <Link href={`/projects/${project.id}/dashboard`}>
                      <ListTodo />
                      <span>{project.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </ScrollArea>
        <SidebarFooter>
          <UserNav />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <SidebarTrigger className="md:hidden">
            <PanelLeft />
          </SidebarTrigger>
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>
                <span>Create</span>
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>PROJECT</DropdownMenuLabel>
                <DropdownMenuItem>
                  <ListTodo className="mr-2 h-4 w-4" />
                  <span>Project</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ListTodo className="mr-2 h-4 w-4" />
                  <span>Task</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Document</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel>PERSONAL</DropdownMenuLabel>
                 <DropdownMenuItem>
                  <ListTodo className="mr-2 h-4 w-4" />
                  <span>Task</span>
                </DropdownMenuItem>
                 <DropdownMenuItem>
                  <StickyNote className="mr-2 h-4 w-4" />
                  <span>Note</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Toggle notifications</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-96 p-0">
              <NotificationsPanel />
            </PopoverContent>
          </Popover>
          <div className="hidden md:block">
            <UserNav />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
