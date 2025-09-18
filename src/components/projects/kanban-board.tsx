
'use client';
import type { Task } from '@/lib/types';
import { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { findUserById } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TaskDetails } from './task-details';

interface KanbanBoardProps {
  tasks: Task[];
}

const statusMap: Record<Task['status'], string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

const priorityVariantMap: Record<Task['priority'], 'destructive' | 'secondary' | 'outline'> = {
  high: 'destructive',
  medium: 'secondary',
  low: 'outline',
};

export function KanbanBoard({ tasks }: KanbanBoardProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const columns = useMemo(() => {
    const grouped: Record<Task['status'], Task[]> = {
      todo: [],
      'in-progress': [],
      done: [],
    };
    tasks.forEach((task) => {
      grouped[task.status].push(task);
    });
    return Object.entries(grouped) as [Task['status'], Task[]][];
  }, [tasks]);

  return (
    <>
      <div className="grid h-full grid-cols-1 gap-6 md:grid-cols-3">
        {columns.map(([status, tasksInColumn]) => (
          <div key={status} className="flex flex-col gap-4 rounded-lg bg-muted/50">
            <div className="p-4">
              <h2 className="text-lg font-semibold tracking-tight">
                {statusMap[status]} ({tasksInColumn.length})
              </h2>
            </div>
            <ScrollArea className="flex-1 px-4">
              <div className="flex flex-col gap-4 pb-4">
                {tasksInColumn.map((task) => {
                  const assignee = findUserById(task.assigneeId);
                  return (
                    <Card
                      key={task.id}
                      className="cursor-pointer transition-shadow hover:shadow-md"
                      onClick={() => setSelectedTask(task)}
                    >
                      <CardHeader className="p-4">
                        <CardTitle className="text-base">{task.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex items-center justify-between p-4 pt-0">
                        <Badge variant={priorityVariantMap[task.priority]} className="capitalize">
                          {task.priority}
                        </Badge>
                        {assignee && (
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={assignee.avatarUrl} alt={assignee.name} />
                            <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        ))}
      </div>
      <TaskDetails
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </>
  );
}
