import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import type { Project } from "@/lib/types";
import { format, parseISO } from "date-fns";
import { Calendar, CheckCircle, ListTodo } from "lucide-react";
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const totalTasks = project.tasks.length;
  const completedTasks = project.tasks.filter(
    (task) => task.status === "done"
  ).length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="flex h-full flex-col transition-all hover:shadow-md hover:-translate-y-1">
        <CardHeader>
          <CardTitle className="truncate">{project.name}</CardTitle>
          <CardDescription className="line-clamp-2 min-h-[40px]">{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="mt-1 h-2" />
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-4">
          <Separator />
          <div className="flex w-full justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ListTodo className="h-4 w-4" />
              <span>{totalTasks} tasks</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span>{completedTasks} completed</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Due {format(parseISO(project.endDate), "MMM d, yyyy")}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
