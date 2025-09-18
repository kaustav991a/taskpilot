import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { projects } from "@/lib/data";

export function MilestoneList() {
  const project = projects[0];
  const milestones = [
    { name: "Onboarding", progress: 100 },
    { name: "Exploring Nifty", progress: 50 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Milestones</CardTitle>
        <CardDescription>
          Track progress towards project milestones.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {milestones.map((milestone) => (
          <div key={milestone.name}>
            <div className="flex justify-between text-sm">
              <span className="font-medium">{milestone.name}</span>
              <span className="text-muted-foreground">{milestone.progress}%</span>
            </div>
            <Progress value={milestone.progress} className="mt-1 h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
