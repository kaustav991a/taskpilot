
'use client';

import { useState, useMemo } from "react";
import { findProjectById } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import { List, LayoutGrid } from "lucide-react";
import { TaskList } from "@/components/projects/task-list";
import { SmartSortButton } from "@/components/projects/smart-sort-button";
import { NewTaskDialog } from "@/components/projects/new-task-dialog";
import { Button } from "@/components/ui/button";
import { KanbanBoard } from "@/components/projects/kanban-board";
import AppLayout from "@/components/app-layout";

type View = "list" | "board";

export default function ProjectPage() {
  const [view, setView] = useState<View>("list");
  const params = useParams();
  const projectId = Array.isArray(params.projectId) ? params.projectId[0] : params.projectId;

  const project = useMemo(() => findProjectById(projectId), [projectId]);

  if (!project) {
    notFound();
  }

  return (
    <AppLayout>
      <div className="flex h-full flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
          <p className="mt-1 text-muted-foreground">{project.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <NewTaskDialog />
            <SmartSortButton project={project} />
          </div>
          <div className="flex items-center gap-2 rounded-md bg-muted p-1">
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setView("list")}
              className="h-8 px-3"
            >
              <List className="h-4 w-4" />
              <span className="ml-2 hidden sm:inline">List</span>
            </Button>
            <Button
              variant={view === "board" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setView("board")}
              className="h-8 px-3"
            >
              <LayoutGrid className="h-4 w-4" />
              <span className="ml-2 hidden sm:inline">Board</span>
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          {view === "list" ? (
            <TaskList tasks={project.tasks} />
          ) : (
            <KanbanBoard tasks={project.tasks} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}
