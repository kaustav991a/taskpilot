"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Logo } from "@/components/shared/logo";
import { Users } from "lucide-react";
import { projects } from "@/lib/data";

export default function SetupWorkspacePage() {
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaceUrl, setWorkspaceUrl] = useState("");
  const [chatEnabled, setChatEnabled] = useState(true);
  const firstProjectId = projects[0]?.id || '';

  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-8">
      <Logo />
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Now, let's setup your workspace
        </h1>
        <p className="mt-2 text-muted-foreground">
          Setup and personalize how your workspace will appear to members.
        </p>
      </div>
      <div className="w-full max-w-2xl">
        <div className="relative mb-4 h-1 w-full rounded-full bg-border">
          <div
            className="absolute left-0 top-0 h-1 rounded-full bg-primary"
            style={{ width: "33%" }}
          />
        </div>
        <Card className="w-full">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="flex flex-col items-center gap-4 md:col-span-1">
                <div className="flex h-32 w-32 items-center justify-center rounded-lg border-2 border-dashed bg-muted">
                  <Users className="h-12 w-12 text-muted-foreground" />
                </div>
                <Button variant="outline">Add Logo</Button>
              </div>
              <div className="flex flex-col gap-6 md:col-span-2">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="workspace-name">Workspace Name</Label>
                  <Input
                    id="workspace-name"
                    type="text"
                    placeholder="What's your workspace name?"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                  />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="workspace-url">Workspace URL</Label>
                  <div className="flex items-center">
                    <Input
                      id="workspace-url"
                      type="text"
                      placeholder="workspace"
                      className="rounded-r-none"
                      value={workspaceUrl}
                      onChange={(e) => setWorkspaceUrl(e.target.value)}
                    />
                    <span className="inline-flex h-10 items-center rounded-r-md border border-l-0 border-input bg-muted px-3 text-sm text-muted-foreground">
                      .taskpilot.com
                    </span>
                  </div>
                </div>
                <div>
                  <Label>Workspace Chat</Label>
                  <p className="text-sm text-muted-foreground">
                    Will your workspace be using TaskPilot's built-in direct
                    messaging for members? You can always turn this feature
                    on/off in your Workspace Settings later.
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <Switch
                      id="workspace-chat"
                      checked={chatEnabled}
                      onCheckedChange={setChatEnabled}
                    />
                    <Label htmlFor="workspace-chat">
                      {chatEnabled ? "ON" : "OFF"}
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <Button size="lg" asChild>
        <Link href={`/projects/${firstProjectId}/dashboard`}>Next</Link>
      </Button>
    </div>
  );
}
