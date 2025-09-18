
'use client';

import Link from "next/link";
import { cn } from "@/lib/utils";

interface ProjectTabsProps {
  projectId: string;
  activeTab: 'tasks' | 'dashboard' | 'roadmap' | 'discussions' | 'docs' | 'files' | 'calendar';
}

export function ProjectTabs({ projectId, activeTab }: ProjectTabsProps) {
  const getTabClass = (tabName: 'tasks' | 'dashboard' | 'roadmap' | 'discussions' | 'docs' | 'files' | 'calendar') => {
    return cn(
      "pb-2 border-b-2",
      activeTab === tabName
        ? "border-primary text-primary"
        : "border-transparent text-muted-foreground hover:text-foreground"
    );
  };

  return (
    <div className="flex items-center justify-between border-b">
        <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href={`/projects/${projectId}/dashboard`} className={getTabClass('dashboard')}>
            Dashboard
            </Link>
            <Link href={`/projects/${projectId}`} className={getTabClass('tasks')}>
            Tasks
            </Link>
            <Link href={`/projects/${projectId}/roadmap`} className={getTabClass('roadmap')}>
            Roadmap
            </Link>
            <Link href={`/projects/${projectId}/discussions`} className={getTabClass('discussions')}>
            Discussions
            </Link>
            <Link href={`/projects/${projectId}/docs`} className={getTabClass('docs')}>
            Docs
            </Link>
            <Link href={`/projects/${projectId}/files`} className={getTabClass('files')}>
            Files
            </Link>
            <Link href={`/calendar`} className={getTabClass('calendar')}>
            Calendar
            </Link>
        </nav>
        <div className="flex items-center gap-2">
            {/* Additional controls can go here */}
        </div>
    </div>
  );
}
