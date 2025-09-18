import Link from "next/link";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";

export default function Home() {
  const firstProjectId = projects[0]?.id || '';

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Welcome to TaskPilot</h1>
        <p className="mt-2 text-muted-foreground">
          Your new project management tool.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Button asChild>
            <Link href="/setup-workspace">Get Started</Link>
          </Button>
          <Button asChild>
            <Link href={`/projects/${firstProjectId}/dashboard`}>Go to Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
