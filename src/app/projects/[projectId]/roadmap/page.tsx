
'use client';

import { useMemo } from "react";
import { findProjectById } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import AppLayout from "@/components/app-layout";
import { ProjectHeader } from "@/components/projects/project-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { Roadmap } from "@/components/projects/roadmap";

export default function ProjectRoadmapPage() {
  const params = useParams();
  const projectId = Array.isArray(params.projectId) ? params.projectId[0] : params.projectId;

  const project = useMemo(() => findProjectById(projectId), [projectId]);

  if (!project) {
    notFound();
  }

  // Mock milestones for demonstration
  const milestones = [
    {
      id: 'milestone-1',
      name: 'Onboarding',
      startDate: new Date(2024, 8, 16),
      endDate: new Date(2024, 8, 18),
      progress: 100,
      openTasks: 0,
    },
    {
      id: 'milestone-2',
      name: 'Exploring Nifty',
      startDate: new Date(2024, 8, 17),
      endDate: new Date(2024, 8, 19),
      progress: 50,
      openTasks: 1,
    },
    {
      id: 'milestone-3',
      name: 'Getting Started',
      startDate: new Date(2024, 8, 19),
      endDate: new Date(2024, 8, 22),
      progress: 0,
      openTasks: 3,
    }
  ];

  return (
    <AppLayout>
      <div className="flex h-full flex-col gap-6">
        <ProjectHeader project={project} />
        <ProjectTabs projectId={project.id} activeTab="roadmap" />
        <div className="flex-1 overflow-auto">
          <Roadmap milestones={milestones} />
        </div>
      </div>
    </AppLayout>
  );
}

