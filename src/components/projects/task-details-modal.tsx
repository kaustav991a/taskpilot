
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import type { Task, Project } from "@/lib/types";
import { users, findUserById, notifications } from "@/lib/data";
import { format, parseISO, formatDistanceToNowStrict } from "date-fns";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
    Calendar,
    ChevronDown,
    Paperclip,
    Plus,
    MoreHorizontal,
    UploadCloud,
    Eye,
    Bell,
    X,
    Info,
    User,
    Tag,
    List,
    CheckSquare,
    Hash,
    MessageCircle,
    Play,
    Clock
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
    'done': 'Completed'
};

export function TaskDetailsModal({ task, project, isOpen, onClose }: TaskDetailsModalProps) {
  if (!task || !project) return null;

  const assignee = findUserById(task.assigneeId);
  const activities = [
      { id: 'act-2', type: 'status_change', user: users[0], timestamp: task.comments[1]?.timestamp || new Date().toISOString(), details: 'marked the task as complete' },
      { id: 'act-1', type: 'creation', user: users[0], timestamp: task.comments[0]?.timestamp || new Date().toISOString(), details: 'created the task' },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] flex flex-col p-0 gap-0" hideClose>
        <DialogHeader>
          <DialogTitle className="sr-only">{task.title}</DialogTitle>
        </DialogHeader>
        <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="font-semibold bg-muted px-2 py-1 rounded-md text-sm">{project.name.split(' ')[0].substring(0,3).toUpperCase()}-{task.id.split('-')[1]}</span>
                </div>
                <Button variant="outline" size="sm" className="h-8 bg-green-500/20 text-green-400 border-green-500/30">
                    <span>{statusDisplayMap[task.status]}</span>
                </Button>
            </div>
            <div className="flex items-center gap-2 text-sm">
                <Button variant="secondary" size="sm" className="h-8">Start tracking time</Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Clock className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Play className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Bell className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
                <Separator orientation="vertical" className="h-6 mx-2"/>
                 <DialogClose asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><X className="h-4 w-4" /></Button>
                </DialogClose>
            </div>
        </header>
        
        <div className="flex flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex items-start gap-3">
                    <Checkbox id="task-complete" className="mt-1" checked={task.status === 'done'} />
                    <div>
                        <h1 className="text-xl font-semibold">{task.title}</h1>
                    </div>
                </div>
                 <div className="flex items-start gap-3 mt-2 text-sm text-muted-foreground">
                    <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <p>First step completed. Now that you have your account, make sure to check out the other tasks in this demo project to learn more.</p>
                </div>

                <div className="grid grid-cols-3 gap-x-6 gap-y-4 my-6 text-sm">
                    <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="w-24 text-muted-foreground">Assignees</span>
                        {assignee && (
                            <Avatar className="h-6 w-6">
                                <AvatarImage src={assignee.avatarUrl} alt={assignee.name} />
                                <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                     <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        <span className="w-24 text-muted-foreground">Tags</span>
                        <Button variant="link" className="p-0 h-auto text-primary">Add</Button>
                    </div>
                     <div className="flex items-center gap-2">
                        <List className="h-4 w-4 text-muted-foreground" />
                        <span className="w-24 text-muted-foreground">List</span>
                        <span>Onboarding</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="w-24 text-muted-foreground">Dates</span>
                        <Button variant="link" className="p-0 h-auto text-primary">Add</Button>
                    </div>
                     <div className="flex items-center gap-2">
                        <CheckSquare className="h-4 w-4 text-muted-foreground" />
                        <span className="w-24 text-muted-foreground">Dependency</span>
                        <Button variant="link" className="p-0 h-auto text-primary">Set</Button>
                    </div>
                     <div className="flex items-center gap-2">
                        <Hash className="h-4 w-4 text-muted-foreground" />
                        <span className="w-24 text-muted-foreground">Story Points</span>
                        <Button variant="link" className="p-0 h-auto text-primary">Set</Button>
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

                <Tabs defaultValue="subtasks" className="w-full">
                    <TabsList className="bg-transparent p-0 border-b rounded-none w-full justify-start gap-4">
                        <TabsTrigger value="subtasks" className="bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Subtasks</TabsTrigger>
                        <TabsTrigger value="attachments" className="bg-transparent shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none">Attachments</TabsTrigger>
                    </TabsList>
                    <TabsContent value="subtasks" className="mt-4">
                         <Button variant="ghost" className="text-muted-foreground">
                                <Plus className="h-4 w-4 mr-2"/>
                                Add a new subtask...
                            </Button>
                    </TabsContent>
                    <TabsContent value="attachments" className="mt-4">
                         <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold flex items-center gap-2">Attachments <Button variant="ghost" size="icon" className="h-5 w-5 ml-1"><Plus className="h-3 w-3"/></Button></h3>
                            </div>
                             <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/20 p-8 text-center">
                                <p className="text-sm text-muted-foreground">Drag & drop or <Button variant="link" className="p-0 text-primary">choose files</Button></p>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
            <Separator orientation="vertical" />
            <div className="w-1/3 flex flex-col">
                <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="font-semibold flex items-center gap-2"><MessageCircle className="h-4 w-4"/> 0 Comments</h3>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="h-8">Hide Activity</Button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div>
                        <div className="text-center my-2">
                            <span className="text-xs text-green-400 font-semibold">Sunday, September 7</span>
                        </div>
                         <div className="flex items-start gap-3">
                            <div className="h-6 w-6 flex items-center justify-center rounded-full bg-muted mt-1">
                                <Plus className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground">
                                    <span className="font-semibold text-foreground">@{activities[1].user.name}</span> created the task
                                </p>
                                <p className="text-xs text-muted-foreground">{format(parseISO(activities[1].timestamp), "p")}</p>
                            </div>
                        </div>
                    </div>
                     <div>
                        <div className="text-center my-2">
                            <span className="text-xs text-green-400 font-semibold">Yesterday</span>
                        </div>
                         <div className="flex items-start gap-3">
                             <div className="h-6 w-6 flex items-center justify-center rounded-full bg-muted mt-1">
                                <CheckSquare className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                               <p className="text-sm text-muted-foreground">
                                    <span className="font-semibold text-foreground">@{activities[0].user.name}</span> {activities[0].details}
                                </p>
                                <p className="text-xs text-muted-foreground">{format(parseISO(activities[0].timestamp), "p")}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
