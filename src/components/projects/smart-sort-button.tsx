'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Wand2, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { suggestTaskSorting, type SmartTaskSortingInput } from '@/ai/flows/smart-task-sorting';
import type { Project } from '@/lib/types';
import { users } from '@/lib/data';

export function SmartSortButton({ project }: { project: Project }) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const handleSmartSort = async () => {
    setIsLoading(true);
    setSuggestion(null);

    const currentUser = users.find(u => u.role === 'project manager') || users[0];

    try {
      const input: SmartTaskSortingInput = {
        tasks: project.tasks.map(task => ({
          id: task.id,
          dueDate: task.dueDate,
          priority: task.priority,
          assignee: users.find(u => u.id === task.assigneeId)?.name || 'Unassigned',
          projectName: project.name,
          description: task.description
        })),
        userRole: currentUser.role,
        projectSize: project.size,
        currentDate: new Date().toISOString().split('T')[0],
        currentTime: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
      };

      const result = await suggestTaskSorting(input);
      setSuggestion(result.sortingSuggestion);
    } catch (error) {
      console.error('Error getting sorting suggestion:', error);
      setSuggestion('Sorry, I couldn\'t generate a suggestion right now. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button variant="outline" onClick={handleSmartSort} disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="animate-spin" />
        ) : (
          <Wand2 />
        )}
        <span>Smart Sort</span>
      </Button>
      <AlertDialog open={!!suggestion} onOpenChange={() => setSuggestion(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Smart Sorting Suggestion</AlertDialogTitle>
            <AlertDialogDescription>
              {suggestion}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Got it!</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
