
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Task, Project } from "@/lib/types";
import { users, findUserById } from "@/lib/data";
import { format, parseISO } from "date-fns";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
    ChevronDown,
    Calendar,
    User,
    Tag,
    List,
    Link as LinkIcon,
    Paperclip,
    Plus,
    MoreHorizontal,
    UploadCloud,
    Mic,
    Send,
    Eye,
    Bell,
    Maximize,
    Minimize,
    X,
    MessageCircle
} from 'lucide-react';


interface TaskDetailsModalProps {
  task: Task | null;
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const priorityVariantMap: Record<Task["priority"], "destructive" | "secondary" | "outline"> = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

const statusDisplayMap: Record<Task["status"], string> = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'done': 'Done'
};

export function TaskDetailsModal({ task, project, isOpen, onClose }: TaskDetailsModalProps) {
  if (!task || !project) return null;

  const assignee = findUserById(task.assigneeId);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] flex flex-col p-0 gap-0">
        <DialogHeader>
          <DialogTitle className="sr-only">{task.title}</DialogTitle>
        </DialogHeader>
        <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="font-semibold bg-muted px-2 py-1 rounded-md text-sm">{project.name}</span>
                </div>
                <Button variant="outline" size="sm" className="h-8">
                    <span>{statusDisplayMap[task.status]}</span>
                    <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
            </div>
            <div className="flex items-center gap-2 text-sm">
                <span className="font-mono bg-muted px-2 py-1 rounded-md">00:03:09</span>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Bell className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                <Separator orientation="vertical" className="h-6 mx-2"/>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Maximize className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}><X className="h-4 w-4" /></Button>
            </div>
        </header>
        
        <div className="flex flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-start gap-3">
                    <Checkbox id="task-complete" className="mt-1" checked={task.status === 'done'} />
                    <div>
                        <h1 className="text-xl font-semibold">{task.title}</h1>
                        <p className="text-muted-foreground text-sm">{task.description}</p>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-6 my-6 text-sm">
                    <div>
                        <p className="text-muted-foreground mb-2">Assignees</p>
                        <div className="flex items-center gap-2">
                            {assignee && (
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={assignee.avatarUrl} alt={assignee.name} />
                                    <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            )}
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-dashed">
                                <Plus className="h-4 w-4"/>
                            </Button>
                        </div>
                    </div>
                     <div>
                        <p className="text-muted-foreground mb-2 flex items-center">Tags <Button variant="ghost" size="icon" className="h-5 w-5 ml-1"><Plus className="h-3 w-3"/></Button></p>
                        <Badge variant={priorityVariantMap[task.priority]} className="capitalize">{task.priority} priority</Badge>
                    </div>
                     <div>
                        <p className="text-muted-foreground mb-2">List</p>
                        <p>Getting Started</p>
                    </div>
                     <div>
                        <p className="text-muted-foreground mb-2">Dates</p>
                        <p className="text-destructive font-medium">{format(parseISO(task.dueDate), "MMM d, yyyy 'at' p")}</p>
                    </div>
                     <div>
                        <p className="text-muted-foreground mb-2">Dependency</p>
                        <Button variant="link" className="p-0 h-auto text-foreground">Set</Button>
                    </div>
                     <div>
                        <p className="text-muted-foreground mb-2">Story Points</p>
                        <Button variant="link" className="p-0 h-auto text-foreground">Set</Button>
                    </div>
                </div>

                <div className="space-y-2">
                     <div className="flex items-center gap-2 text-sm font-medium">
                        <Plus className="h-4 w-4"/>
                        <h3>Custom Fields</h3>
                     </div>
                     <p className="text-sm text-muted-foreground">Add specific information, data, and even custom calculations.</p>
                </div>
                
                <Separator className="my-6" />

                <Tabs defaultValue="subtasks">
                    <TabsList>
                        <TabsTrigger value="subtasks">Subtasks</TabsTrigger>
                        <TabsTrigger value="attachments">Attachments</TabsTrigger>
                    </TabsList>
                    <TabsContent value="subtasks" className="mt-4">
                        <div className="flex items-center gap-4 mb-4">
                             <span className="text-sm text-muted-foreground">0/1</span>
                             <Progress value={0} className="h-2"/>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/50">
                                <Checkbox id="subtask-1" />
                                <label htmlFor="subtask-1" className="flex-1 text-sm">Invite your team members or your guests(clients) to your new project!</label>
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-6 w-6">
                                        <AvatarImage src={users[1].avatarUrl} />
                                        <AvatarFallback>{users[1].name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <MoreHorizontal className="h-4 w-4 text-muted-foreground"/>
                                </div>
                            </div>
                            <Button variant="ghost" className="text-muted-foreground">
                                <Plus className="h-4 w-4 mr-2"/>
                                Add a new subtask...
                            </Button>
                        </div>
                    </TabsContent>
                    <TabsContent value="attachments" className="mt-4">
                         <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold">Attachments</h3>
                                 <Button variant="ghost" size="icon" className="h-6 w-6">
                                    <Plus className="h-4 w-4"/>
                                </Button>
                            </div>
                             <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
                                <UploadCloud className="h-8 w-8 text-muted-foreground" />
                                <h3 className="mt-4 text-sm font-semibold">Drag & drop or <Button variant="link" className="p-0">choose files</Button></h3>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>


            </div>
            <Separator orientation="vertical" />
            <div className="w-1/3 flex flex-col">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="font-semibold flex items-center gap-2"><MessageCircle className="h-4 w-4"/> 0 Comments</h3>
                    <Button variant="outline" size="sm" className="h-8">Show Activity</Button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center">
                     <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <MessageCircle className="h-6 w-6 text-muted-foreground"/>
                     </div>
                     <p className="mt-4 text-sm text-muted-foreground">
                        Don&apos;t let it go unsaid! Post a comment to start a discussion. <span className="text-primary">@Mention</span> someone to notify them.
                     </p>
                </div>
                <div className="border-t p-4">
                     <div className="relative">
                        <Input placeholder="Post a comment..." className="w-full rounded-md bg-muted py-6 pl-10 pr-24" />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                           <Plus className="h-5 w-5"/>
                        </div>
                        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <Mic className="h-4 w-4" />
                            </Button>
                            <Button size="icon" className="h-8 w-8 rounded-full bg-cyan-400 hover:bg-cyan-500">
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
