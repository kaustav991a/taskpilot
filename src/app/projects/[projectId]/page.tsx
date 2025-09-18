import { Button } from "@/components/ui/button";
import { findProjectById } from "@/lib/data";
import { notFound } from "next/navigation";
import { PlusCircle } from "lucide-react";
import { TaskList } from "@/components/projects/task-list";
import { SmartSortButton } from "@/components/projects/smart-sort-button";
import { NewTaskDialog } from "@/components/projects/new-task-dialog";

export default function ProjectPage({
  params,
}: {
  params: { projectId: string };
}) {
  const project = findProjectById(params.projectId);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
        <p className="mt-1 text-muted-foreground">{project.description}</p>
      </div>
      <div className="flex items-center gap-2">
        <NewTaskDialog />
        <SmartSortButton project={project} />
      </div>

      <div className="flex-1 overflow-hidden">
        <TaskList tasks={project.tasks} />
      </div>
    </div>
  );
}
