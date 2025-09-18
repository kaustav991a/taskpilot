
'use client';

import { useMemo } from "react";
import { findProjectById } from "@/lib/data";
import { notFound, useParams } from "next/navigation";
import AppLayout from "@/components/app-layout";
import { ProjectHeader } from "@/components/projects/project-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { ProjectStatusChart } from "@/components/dashboard/project-status-chart";
import { MilestoneList } from "@/components/dashboard/milestone-list";
import { Members } from "@/components/dashboard/members";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { notifications } from "@/lib/data";


export default function ProjectDashboardPage() {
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
        <ProjectTabs projectId={project.id} activeTab="dashboard" />
        <div className="flex-1 overflow-auto">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6 lg:col-span-2">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <ProjectStatusChart projects={[project]} />
                <MilestoneList />
              </div>
              <Members />
            </div>
            <div className="lg:col-span-1">
              <ActivityFeed activities={notifications} />
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
