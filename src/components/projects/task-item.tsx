import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { findUserById } from "@/lib/data";
import type { Task } from "@/lib/types";
import { format, isPast } from "date-fns";
import { parseISO } from 'date-fns';

interface TaskItemProps {
  task: Task;
  onSelect: () => void;
  isLastItem: boolean;
}

const priorityVariantMap: Record<Task["priority"], "destructive" | "secondary" | "outline"> = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

export function TaskItem({ task, onSelect, isLastItem }: TaskItemProps) {
  const assignee = findUserById(task.assigneeId);
  const isOverdue = isPast(parseISO(task.dueDate)) && task.status !== "done";

  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 hover:bg-muted/50 cursor-pointer transition-colors",
        !isLastItem && "border-b"
      )}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect()}
    >
      <Checkbox
        checked={task.status === "done"}
        aria-label={`Mark task "${task.title}" as ${task.status === 'done' ? 'not done' : 'done'}`}
        onClick={(e) => e.stopPropagation()}
      />
      <div className="flex-1">
        <p className={cn("font-medium", task.status === "done" && "line-through text-muted-foreground")}>
          {task.title}
        </p>
      </div>
      <div className="flex items-center gap-4">
        {assignee && (
          <Avatar className="h-6 w-6">
            <AvatarImage src={assignee.avatarUrl} alt={assignee.name} />
            <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
          </Avatar>
        )}
        <Badge variant={priorityVariantMap[task.priority]} className="capitalize w-20 justify-center">
          {task.priority}
        </Badge>
        <span
          className={cn(
            "w-28 text-sm text-muted-foreground",
            isOverdue && "text-destructive font-medium"
          )}
        >
          {format(parseISO(task.dueDate), "MMM d, yyyy")}
        </span>
      </div>
    </div>
  );
}
