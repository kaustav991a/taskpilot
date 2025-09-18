'use client';
import type { Task } from '@/lib/types';
import { useState } from 'react';
import { TaskItem } from './task-item';
import { TaskDetails } from './task-details';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TaskListProps {
  tasks: Task[];
}

export function TaskList({ tasks }: TaskListProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  return (
    <>
      <div className="h-full rounded-lg border">
        <ScrollArea className="h-full">
            <div className="flex flex-col">
              {tasks.map((task, index) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onSelect={() => setSelectedTask(task)}
                  isLastItem={index === tasks.length - 1}
                />
              ))}
            </div>
        </ScrollArea>
      </div>

      <TaskDetails
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </>
  );
}
