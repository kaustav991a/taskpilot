import { Button } from "@/components/ui/button";
import { users } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export function WelcomeHeader() {
  const currentUser = users[0];
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {currentUser.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here&apos;s a list of your projects.
        </p>
      </div>
      <Button>
        <PlusCircle />
        <span>Create Project</span>
      </Button>
    </div>
  );
}
