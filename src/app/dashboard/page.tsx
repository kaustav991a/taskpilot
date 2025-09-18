import { ProjectCard } from "@/components/dashboard/project-card";
import { ProjectStatusChart } from "@/components/dashboard/project-status-chart";
import { WelcomeHeader } from "@/components/dashboard/welcome-header";
import { projects } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <WelcomeHeader />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
        </div>
        <div className="lg:col-span-1">
          <ProjectStatusChart projects={projects} />
        </div>
      </div>
    </div>
  );
}
