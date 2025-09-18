import { ProjectCard } from "@/components/dashboard/project-card";
import { WelcomeHeader } from "@/components/dashboard/welcome-header";
import { projects } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <WelcomeHeader />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
