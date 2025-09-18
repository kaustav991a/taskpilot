
'use client';
import type { Task } from '@/lib/types';
import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { findUserById } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import { TaskDetails } from './task-details';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  useDroppable,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface KanbanBoardProps {
  tasks: Task[];
}

type TaskStatus = Task['status'];
type GroupedTasks = Record<TaskStatus, Task[]>;

const statusMap: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Done',
};

const priorityVariantMap: Record<Task['priority'], 'destructive' | 'secondary' | 'outline'> = {
  high: 'destructive',
  medium: 'secondary',
  low: 'outline',
};

function KanbanTask({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const assignee = findUserById(task.assigneeId);

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card className="cursor-grab transition-shadow hover:shadow-md active:cursor-grabbing">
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
    </div>
  );
}

function KanbanColumn({ status, tasksInColumn, onTaskClick }: { status: TaskStatus, tasksInColumn: Task[], onTaskClick: (task: Task) => void }) {
    const { setNodeRef } = useDroppable({ id: status });

    return (
        <div ref={setNodeRef} className="flex flex-col gap-4 rounded-lg bg-muted/50">
            <div className="p-4">
                <h2 className="text-lg font-semibold tracking-tight">
                    {statusMap[status]} ({tasksInColumn.length})
                </h2>
            </div>
            <ScrollArea className="flex-1 px-4">
                <div className="flex flex-col gap-4 pb-4">
                    {tasksInColumn.map((task) => (
                        <div key={task.id} onClick={() => onTaskClick(task)}>
                            <KanbanTask task={task} />
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
}


export function KanbanBoard({ tasks: initialTasks }: KanbanBoardProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [groupedTasks, setGroupedTasks] = useState<GroupedTasks>({
    todo: [],
    'in-progress': [],
    done: [],
  });

  useEffect(() => {
    const grouped: GroupedTasks = {
      todo: [],
      'in-progress': [],
      done: [],
    };
    initialTasks.forEach((task) => {
      grouped[task.status].push(task);
    });
    setGroupedTasks(grouped);
  }, [initialTasks]);


  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = initialTasks.find(t => t.id === active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;
    
    const activeContainer = findContainer(activeId);
    let overContainer = findContainer(overId);

    if (!overContainer) {
      overContainer = overId as TaskStatus;
    }
    
    if (!activeContainer || !overContainer) return;
    
    if (activeContainer === overContainer) {
      if (activeId === overId) return;
      // Reordering within the same column
      setGroupedTasks((prev) => {
        const tasksInColumn = prev[activeContainer];
        const oldIndex = tasksInColumn.findIndex((t) => t.id === activeId);
        const newIndex = tasksInColumn.findIndex((t) => t.id === overId);
        if (oldIndex === -1 || newIndex === -1) return prev;

        return {
          ...prev,
          [activeContainer]: arrayMove(tasksInColumn, oldIndex, newIndex),
        };
      });
    } else {
      // Moving to a different column
       setGroupedTasks((prev) => {
        const activeItems = prev[activeContainer];
        const overItems = prev[overContainer];
        
        const activeIndex = activeItems.findIndex(t => t.id === activeId);
        const taskToMove = activeItems[activeIndex];
        if (!taskToMove) return prev;

        let overIndex;
        // if overId is a container, item is dropped on container
        if (overId in prev) {
            overIndex = overItems.length;
        } else {
            overIndex = overItems.findIndex(t => t.id === overId)
            if (overIndex === -1) { // If dropped in between items but not directly on one
              overIndex = overItems.length;
            }
        }
        
        const updatedTask = {...taskToMove, status: overContainer};

        const newActiveItems = activeItems.filter((item) => item.id !== activeId);
        const newOverItems = [
            ...overItems.slice(0, overIndex),
            updatedTask,
            ...overItems.slice(overIndex, overItems.length)
        ];

        return {
          ...prev,
          [activeContainer]: newActiveItems,
          [overContainer]: newOverItems,
        };
       });
    }
  };

  const findContainer = (id: string): TaskStatus | undefined => {
    if (id in groupedTasks) {
      return id as TaskStatus;
    }
    for (const status of Object.keys(groupedTasks) as TaskStatus[]) {
      if (groupedTasks[status].some((task) => task.id === id)) {
        return status;
      }
    }
    return undefined;
  };

  const columns = useMemo(() => Object.entries(groupedTasks) as [TaskStatus, Task[]][], [groupedTasks]);


  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid h-full grid-cols-1 gap-6 md:grid-cols-3">
          {columns.map(([status, tasksInColumn]) => (
            <SortableContext key={status} items={tasksInColumn.map(t => t.id)} strategy={verticalListSortingStrategy}>
              <KanbanColumn 
                status={status} 
                tasksInColumn={tasksInColumn} 
                onTaskClick={(task) => setSelectedTask(task)} 
              />
            </SortableContext>
          ))}
        </div>
        <DragOverlay>
            {activeTask ? <KanbanTask task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>

      <TaskDetails
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
      />
    </>
  );
}
