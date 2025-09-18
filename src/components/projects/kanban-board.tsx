
'use client';
import type { Task, Project } from '@/lib/types';
import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { findUserById, users } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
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
  UniqueIdentifier,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format, parseISO } from 'date-fns';
import { Button } from '../ui/button';
import { MoreHorizontal, List, Calendar, MessageSquare, Paperclip, CheckSquare, Plus, Clock, Eye, Edit, ListTodo, Circle, Check, Link as LinkIcon, Goal, CalendarPlus, Bell, Tag, Copy, Star, Archive, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';

interface KanbanBoardProps {
  tasks: Task[];
  project: Project;
  onTaskClick: (task: Task) => void;
}

type TaskStatus = Task['status'];
type GroupedTasks = Record<TaskStatus, Task[]>;

const statusMap: Record<TaskStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  done: 'Completed',
};

const priorityVariantMap: Record<Task['priority'], 'destructive' | 'secondary' | 'outline'> = {
  high: 'destructive',
  medium: 'secondary',
  low: 'outline',
};

const priorityLabelMap: Record<Task['priority'], string> = {
    high: 'High Priority',
    medium: 'Medium Priority',
    low: 'Low Priority',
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
    <div ref={setNodeRef} style={style} {...attributes}>
      <Card className="cursor-grab transition-shadow hover:shadow-md active:cursor-grabbing bg-card border-border/60">
        <CardContent className="p-3 space-y-3">
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-2" {...listeners}>
                    <span className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded-sm">{task.projectId.toUpperCase()}-{task.id.split('-')[1]}</span>
                     <Badge variant="outline" className="text-xs">{statusMap[task.status]}</Badge>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenuItem><Clock className="mr-2 h-4 w-4" /> Add manual time</DropdownMenuItem>
                        <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View time log</DropdownMenuItem>
                        <DropdownMenuItem><Edit className="mr-2 h-4 w-4" /> Edit task name</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem><ListTodo className="mr-2 h-4 w-4" /> Change List</DropdownMenuItem>
                        <DropdownMenuItem><Circle className="mr-2 h-4 w-4" /> Change Status</DropdownMenuItem>
                        <DropdownMenuItem><Check className="mr-2 h-4 w-4" /> Set Task Dependency</DropdownMenuItem>
                        <DropdownMenuItem><LinkIcon className="mr-2 h-4 w-4" /> Link Task</DropdownMenuItem>
                        <DropdownMenuItem><Goal className="mr-2 h-4 w-4" /> Tie to Goal</DropdownMenuItem>
                        <DropdownMenuItem><Calendar className="mr-2 h-4 w-4" /> Change Due Date</DropdownMenuItem>
                        <DropdownMenuItem><CalendarPlus className="mr-2 h-4 w-4" /> Add a Reminder</DropdownMenuItem>
                        <DropdownMenuItem><Tag className="mr-2 h-4 w-4" /> Manage Tags</DropdownMenuItem>
                        <DropdownMenuItem><Plus className="mr-2 h-4 w-4" /> Duplicate Task</DropdownMenuItem>
                        <DropdownMenuItem><Star className="mr-2 h-4 w-4" /> Save as Template</DropdownMenuItem>
                        <DropdownMenuItem><Copy className="mr-2 h-4 w-4" /> Copy task URL</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem><Archive className="mr-2 h-4 w-4" /> Archive</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive"><Trash2 className="mr-2 h-4 w-4" /> Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <Badge variant={priorityVariantMap[task.priority]} className="capitalize text-xs font-bold">
                {priorityLabelMap[task.priority]}
            </Badge>
            
            <h3 className="font-semibold text-sm">{task.title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
            
            {task.id === 'task-1' && (
                <div className="relative h-32 w-full">
                    <Image src="https://picsum.photos/seed/doc-preview/600/400" alt="Document preview" layout="fill" className="object-cover rounded-md" data-ai-hint="document" />
                </div>
            )}

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <List className="h-3 w-3" />
                <span>Getting Started</span>
            </div>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                    <Calendar className="h-3 w-3" />
                    <span>{format(parseISO(task.dueDate), "MMM d, h:mma")}</span>
                </div>
                 <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                        <CheckSquare className="h-3 w-3" />
                        <span>0/1</span>
                    </div>
                    {assignee && (
                        <Avatar className="h-5 w-5">
                            <AvatarImage src={assignee.avatarUrl} alt={assignee.name} />
                            <AvatarFallback>{assignee.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                </div>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}

function KanbanColumn({ status, tasksInColumn, onTaskClick }: { status: TaskStatus, tasksInColumn: Task[], onTaskClick: (task: Task) => void }) {
    const { setNodeRef } = useDroppable({ id: status });

    return (
        <div ref={setNodeRef} className="flex flex-col gap-4">
            <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                        status === 'todo' ? 'bg-gray-400' : 
                        status === 'in-progress' ? 'bg-blue-500' : 'bg-green-500'
                    }`} />
                    <h2 className="font-semibold tracking-tight text-sm">
                        {statusMap[status]}
                    </h2>
                    <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full font-medium">{tasksInColumn.length}</span>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </Button>
            </div>
            <ScrollArea className="flex-1 -mx-2 px-2">
                <div className="flex flex-col gap-4 pb-4">
                  <SortableContext items={tasksInColumn.map(t => t.id)} strategy={verticalListSortingStrategy}>
                    {tasksInColumn.map((task) => (
                        <div key={task.id} onClick={() => onTaskClick(task)}>
                            <KanbanTask task={task} />
                        </div>
                    ))}
                  </SortableContext>
                </div>
            </ScrollArea>
             <Button variant="ghost" className="w-full text-primary hover:text-primary">
                Add a new task
            </Button>
        </div>
    );
}


export function KanbanBoard({ tasks: initialTasks, project, onTaskClick }: KanbanBoardProps) {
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

  const findContainer = (id: UniqueIdentifier): TaskStatus | undefined => {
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

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;
    
    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId && over.data.current?.sortable.items.includes(activeId)) return;

    const activeContainer = findContainer(activeId);
    let overContainer = findContainer(overId);

    if (!overContainer) {
      // This happens when dropping on an empty column
      if (Object.keys(statusMap).includes(overId as string)) {
        overContainer = overId as TaskStatus;
      } else {
        return; // Can't determine drop target
      }
    }
    
    if (!activeContainer || !overContainer) return;
    
    if (activeContainer === overContainer) {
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
       setGroupedTasks((prev) => {
        const activeItems = prev[activeContainer];
        const overItems = prev[overContainer];
        
        const activeIndex = activeItems.findIndex(t => t.id === activeId);
        const taskToMove = activeItems[activeIndex];
        if (!taskToMove) return prev;
        
        const overIndex = over.data.current?.sortable?.index ?? overItems.length;
        
        const updatedTask = {...taskToMove, status: overContainer};

        const newActiveItems = activeItems.filter((item) => item.id !== activeId);
        const newOverItems = [
            ...overItems.slice(0, overIndex),
            updatedTask,
            ...overItems.slice(overIndex)
        ];

        return {
          ...prev,
          [activeContainer]: newActiveItems,
          [overContainer]: newOverItems,
        };
       });
    }
  };

  const columns = Object.entries(groupedTasks) as [TaskStatus, Task[]][];


  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid h-full grid-cols-1 gap-6 md:grid-cols-3">
        {columns.map(([status, tasksInColumn]) => (
          <KanbanColumn 
            key={status}
            status={status} 
            tasksInColumn={tasksInColumn} 
            onTaskClick={onTaskClick} 
          />
        ))}
      </div>
      <DragOverlay>
          {activeTask ? <KanbanTask task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
