
'use client';

import { useMemo } from "react";
import { findProjectById } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import AppLayout from "@/components/app-layout";
import { ProjectHeader } from "@/components/projects/project-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { Discussions } from "@/components/projects/discussions";

export default function ProjectDiscussionsPage() {
  const params = useParams();
  const projectId = Array.isArray(params.projectId) ? params.projectId[0] : params.projectId;

  const project = useMemo(() => findProjectById(projectId), [projectId]);

  if (!project) {
    notFound();
  }

  return (
    <AppLayout>
      <div className="flex h-full flex-col gap-6">
        <ProjectHeader project={project} />
        <ProjectTabs projectId={project.id} activeTab="discussions" />
        <div className="flex-1 overflow-auto">
          <Discussions />
        </div>
      </div>
    </AppLayout>
  );
}
