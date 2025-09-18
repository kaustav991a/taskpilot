
'use client';

import { useState } from "react";
import type { Task, Project } from "@/lib/types";
import { List, LayoutGrid, Filter, Search, CheckCircle, ChevronDown } from "lucide-react";
import { TaskList } from "@/components/projects/task-list";
import { SmartSortButton } from "@/components/projects/smart-sort-button";
import { NewTaskDialog } from "@/components/projects/new-task-dialog";
import { Button } from "@/components/ui/button";
import { KanbanBoard } from "@/components/projects/kanban-board";
import { TaskDetailsModal } from "./task-details-modal";
import { Input } from "../ui/input";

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
           <Button variant="outline" size="sm">
            <Filter className="h-4 w-4" />
            <span className="ml-2">Filter by</span>
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." className="w-full rounded-lg bg-card pl-8 h-9" />
          </div>
           <Button variant="outline" size="sm">
            <CheckCircle className="h-4 w-4" />
            <span className="ml-2">Active and Completed</span>
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
           <Button variant="outline" size="sm">
            <List className="h-4 w-4" />
            <span className="ml-2">Group by: Status</span>
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
           <div className="flex items-center gap-2 rounded-md bg-muted p-1">
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setView("list")}
              className="h-7 px-2"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={view === "board" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setView("board")}
              className="h-7 px-2"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
          <NewTaskDialog />
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {view === "list" ? (
          <TaskList tasks={tasks} onTaskClick={handleTaskClick} />
        ) : (
          <KanbanBoard tasks={tasks} project={project} onTaskClick={handleTaskClick} />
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
