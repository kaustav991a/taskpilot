
'use client';

import { useMemo } from "react";
import { findProjectById, files } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import AppLayout from "@/components/app-layout";
import { ProjectHeader } from "@/components/projects/project-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { FilesView } from "@/components/projects/files-view";

export default function ProjectFilesPage() {
  const params = useParams();
  const projectId = Array.isArray(params.projectId) ? params.projectId[0] : params.projectId;

  const project = useMemo(() => findProjectById(projectId), [projectId]);

  if (!project) {
    notFound();
  }

  const projectFiles = useMemo(() => files.filter(file => file.projectId === projectId), [projectId]);

  return (
    <AppLayout>
      <div className="flex h-full flex-col gap-6">
        <ProjectHeader project={project} />
        <ProjectTabs projectId={project.id} activeTab="files" />
        <div className="flex-1 overflow-auto">
          <FilesView files={projectFiles} />
        </div>
      </div>
    </AppLayout>
  );
}
