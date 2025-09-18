import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { ProjectStatusChart } from "@/components/dashboard/project-status-chart";
import { WelcomeHeader } from "@/components/dashboard/welcome-header";
import { projects, notifications } from "@/lib/data";
import { MilestoneList } from "@/components/dashboard/milestone-list";
import { ProjectOutline } from "@/components/dashboard/project-outline";
import { Members } from "@/components/dashboard/members";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <WelcomeHeader />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ProjectOutline />
            <Members />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ProjectStatusChart projects={projects} />
            <MilestoneList />
          </div>
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed activities={notifications} />
        </div>
      </div>
    </div>
  );
}
