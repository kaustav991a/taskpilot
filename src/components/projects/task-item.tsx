import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { TableRow, TableCell } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { findUserById } from "@/lib/data";
import type { Task } from "@/lib/types";
import { format, isPast } from "date-fns";
import { parseISO } from 'date-fns';

interface TaskItemProps {
  task: Task;
  onSelect: () => void;
}

const priorityVariantMap: Record<Task["priority"], "destructive" | "secondary" | "outline"> = {
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

const statusLabelMap: Record<Task["status"], string> = {
    "todo": "To Do",
    "in-progress": "In Progress",
    "done": "Done"
}

export function TaskItem({ task, onSelect }: TaskItemProps) {
  const assignee = findUserById(task.assigneeId);
  const isOverdue = isPast(parseISO(task.dueDate)) && task.status !== "done";

  return (
    <TableRow
      className="cursor-pointer"
      onClick={onSelect}
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect()}
    >
        <TableCell>
             <Checkbox
                checked={task.status === "done"}
                aria-label={`Mark task "${task.title}" as ${task.status === 'done' ? 'not done' : 'done'}`}
                onClick={(e) => e.stopPropagation()}
            />
        </TableCell>
        <TableCell>
             <p className={cn("font-medium", task.status === "done" && "line-through text-muted-foreground")}>
                {task.title}
            </p>
        </TableCell>
        <TableCell>
            <span className="text-muted-foreground">{statusLabelMap[task.status]}</span>
        </TableCell>
        <TableCell>
             {assignee && (
                <Avatar className="h-6 w-6">
                    <AvatarImage src={assignee.avatarUrl} alt={assignee.name} />
                    <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                </Avatar>
            )}
        </TableCell>
        <TableCell>
            <Badge variant={priorityVariantMap[task.priority]} className="capitalize w-20 justify-center">
                {task.priority}
            </Badge>
        </TableCell>
        <TableCell>
            <span
                className={cn(
                    "w-28 text-sm text-muted-foreground",
                    isOverdue && "text-destructive font-medium"
                )}
            >
                {format(parseISO(task.dueDate), "MMM d, yyyy")}
            </span>
        </TableCell>
    </TableRow>
  );
}
