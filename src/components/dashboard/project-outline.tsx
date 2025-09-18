import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Rocket } from "lucide-react";

export function ProjectOutline() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Outline</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Welcome everyone! This is how we'll collaborate together in TaskPilot.
          We can add project brief, resource links, and other important information here.
          <Rocket className="ml-2 inline-block h-4 w-4" />
        </p>
      </CardContent>
    </Card>
  );
}
