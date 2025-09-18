
import type { Project } from "@/lib/types";

export function ProjectHeader({ project }: { project: Project }) {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
      <p className="mt-1 text-muted-foreground">{project.description}</p>
    </div>
  );
}
