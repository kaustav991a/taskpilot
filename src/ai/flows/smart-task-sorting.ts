'use server';

/**
 * @fileOverview An AI agent that suggests the optimal way to sort tasks based on deadlines, priorities, and other contextual factors.
 *
 * - suggestTaskSorting - A function that suggests the optimal task sorting.
 * - SmartTaskSortingInput - The input type for the suggestTaskSorting function.
 * - SmartTaskSortingOutput - The return type for the suggestTaskSorting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartTaskSortingInputSchema = z.object({
  tasks: z.array(
    z.object({
      id: z.string().describe('The unique identifier of the task.'),
      dueDate: z.string().describe('The due date of the task in ISO format.'),
      priority: z.enum(['high', 'medium', 'low']).describe('The priority level of the task.'),
      assignee: z.string().describe('The user assigned to the task.'),
      projectName: z.string().describe('The name of the project the task belongs to.'),
      description: z.string().describe('A description of the task.'),
    })
  ).describe('A list of tasks to be sorted.'),
  userRole: z.enum(['admin', 'project manager', 'team member']).describe('The role of the user.'),
  projectSize: z.enum(['small', 'medium', 'large']).describe('The size of the project.'),
  currentDate: z.string().describe('The current date in ISO format.'),
  currentTime: z.string().describe('The current time in HH:mm format.'),
});
export type SmartTaskSortingInput = z.infer<typeof SmartTaskSortingInputSchema>;

const SmartTaskSortingOutputSchema = z.object({
  sortingSuggestion: z.string().describe('A suggestion for how to sort the tasks, with reasoning.'),
});
export type SmartTaskSortingOutput = z.infer<typeof SmartTaskSortingOutputSchema>;

export async function suggestTaskSorting(input: SmartTaskSortingInput): Promise<SmartTaskSortingOutput> {
  return smartTaskSortingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartTaskSortingPrompt',
  input: {schema: SmartTaskSortingInputSchema},
  output: {schema: SmartTaskSortingOutputSchema},
  prompt: `You are an AI assistant that suggests the optimal way to sort a list of tasks.

You should consider the following factors when making your suggestion:

*   Deadlines: Tasks with earlier deadlines should be prioritized.
*   Priorities: Tasks with higher priorities should be prioritized.
*   User Role: Admins may want to see all tasks, while team members may only want to see their own tasks.
*   Project Size: Larger projects may require more granular sorting.
*   Current Date and Time: Tasks that are due soon should be prioritized.

Given the following tasks:

{{#each tasks}}
*   ID: {{this.id}}
    Due Date: {{this.dueDate}}
    Priority: {{this.priority}}
    Assignee: {{this.assignee}}
    Project Name: {{this.projectName}}
    Description: {{this.description}}
{{/each}}

User Role: {{userRole}}
Project Size: {{projectSize}}
Current Date: {{currentDate}}
Current Time: {{currentTime}}

Provide a concise suggestion for how to sort the tasks, including a brief explanation of your reasoning.`,
});

const smartTaskSortingFlow = ai.defineFlow(
  {
    name: 'smartTaskSortingFlow',
    inputSchema: SmartTaskSortingInputSchema,
    outputSchema: SmartTaskSortingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
