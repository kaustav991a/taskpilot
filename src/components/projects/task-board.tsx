
'use client';

import { useState } from "react";
import type { Task, Project } from "@/lib/types";
import { List, LayoutGrid } from "lucide-react";
import { TaskList } from "@/components/projects/task-list";
import { SmartSortButton } from "@/components/projects/smart-sort-button";
import { NewTaskDialog } from "@/components/projects/new-task-dialog";
import { Button } from "@/components/ui/button";
import { KanbanBoard } from "@/components/projects/kanban-board";
import { TaskDetailsModal } from "./task-details-modal";

type View = "list" | "board";

interface TaskBoardProps {
    tasks: Task[];
    project: Project;
}

export function TaskBoard({ tasks, project }: TaskBoardProps) {
  const [view, setView] = useState<View>("board");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);


  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
  }

  return (
    <div className="flex h-full flex-col gap-6">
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
          <TaskList tasks={tasks} onTaskClick={handleTaskClick} />
        ) : (
          <KanbanBoard tasks={tasks} onTaskClick={handleTaskClick} />
        )}
      </div>
      <TaskDetailsModal
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        project={project}
      />
    </div>
  );
}
