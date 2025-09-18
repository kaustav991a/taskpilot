'use client';
import type { Task } from '@/lib/types';
import { useState } from 'react';
import { TaskItem } from './task-item';
import { TaskDetails } from './task-details';
import { Table, TableBody, TableHeader, TableRow, TableHead } from '@/components/ui/table';


interface TaskListProps {
  tasks: Task[];
}

export function TaskList({ tasks }: TaskListProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  return (
    <>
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
                onSelect={() => setSelectedTask(task)}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <TaskDetails
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </>
  );
}
