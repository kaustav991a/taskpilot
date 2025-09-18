import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import type { Task } from "@/lib/types";
import { findUserById } from "@/lib/data";
import { format, parseISO } from "date-fns";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";
import { Calendar, User, Tag, ListTodo } from 'lucide-react';


interface TaskDetailsProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
}

const priorityVariantMap: Record<Task["priority"], "destructive" | "secondary" | "outline"> = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

export function TaskDetails({ task, isOpen, onClose }: TaskDetailsProps) {
  if (!task) return null;

  const assignee = findUserById(task.assigneeId);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="text-2xl">{task.title}</SheetTitle>
          <SheetDescription>{task.description}</SheetDescription>
        </SheetHeader>
        <Separator className="my-4" />
        <div className="grid gap-4 text-sm">
            <div className="flex items-center gap-3">
                <ListTodo className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Status</span>
                <span className="ml-auto capitalize text-muted-foreground">{task.status}</span>
            </div>
             <div className="flex items-center gap-3">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Assignee</span>
                <span className="ml-auto text-muted-foreground">{assignee?.name || 'Unassigned'}</span>
            </div>
             <div className="flex items-center gap-3">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Priority</span>
                <Badge variant={priorityVariantMap[task.priority]} className="ml-auto capitalize">{task.priority}</Badge>
            </div>
             <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Due Date</span>
                <span className="ml-auto text-muted-foreground">{format(parseISO(task.dueDate), "MMM d, yyyy")}</span>
            </div>
        </div>
        <Separator className="my-4" />
        <div className="flex flex-1 flex-col gap-4 overflow-hidden">
            <h3 className="font-semibold">Comments</h3>
            <ScrollArea className="flex-1 pr-4">
                <div className="space-y-4">
                    {task.comments.map(comment => {
                        const commentUser = findUserById(comment.userId);
                        return (
                             <div key={comment.id} className="flex items-start gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={commentUser?.avatarUrl} alt={commentUser?.name} />
                                    <AvatarFallback>{commentUser?.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-baseline gap-2">
                                        <p className="font-semibold">{commentUser?.name}</p>
                                        <p className="text-xs text-muted-foreground">{format(parseISO(comment.timestamp), "MMM d, p")}</p>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{comment.text}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </ScrollArea>
             <div className="mt-auto flex flex-col gap-2">
                <Textarea placeholder="Add a comment..."/>
                <Button className="self-end">Post Comment</Button>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
