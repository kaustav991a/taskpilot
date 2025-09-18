
'use client';
import type { Task } from '@/lib/types';
import { TaskItem } from './task-item';
import { Table, TableBody, TableHeader, TableRow, TableHead } from '@/components/ui/table';

interface TaskListProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function TaskList({ tasks, onTaskClick }: TaskListProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]"></TableHead>
            <TableHead>Task</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Assignee</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Due Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onSelect={() => onTaskClick(task)}
            />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
