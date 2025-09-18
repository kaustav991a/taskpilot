
import type { User, Project, Task, Notification, Doc, File } from './types';
import { subDays, addDays, formatISO } from 'date-fns';

const now = new Date();

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', avatarUrl: 'https://picsum.photos/seed/1/40/40', role: 'project manager' },
  { id: 'user-2', name: 'Bob Williams', avatarUrl: 'https://picsum.photos/seed/2/40/40', role: 'team member' },
  { id: 'user-3', name: 'Charlie Brown', avatarUrl: 'https://picsum.photos/seed/3/40/40', role: 'team member' },
  { id: 'user-4', name: 'Diana Miller', avatarUrl: 'https://picsum.photos/seed/4/40/40', role: 'admin' },
];

export const tasks: Task[] = [
  {
    id: 'task-1',
    projectId: 'proj-1',
    title: 'Design homepage mockups',
    description: 'Create high-fidelity mockups for the new homepage design.',
    status: 'in-progress',
    priority: 'high',
    dueDate: formatISO(addDays(now, 5)),
    assigneeId: 'user-2',
    comments: [
      { id: 'comment-1', text: 'Initial draft is ready for review.', userId: 'user-2', timestamp: formatISO(subDays(now, 1)) },
      { id: 'comment-2', text: 'Looks great! Just a few minor tweaks needed.', userId: 'user-1', timestamp: formatISO(subDays(now, 0)) },
    ]
  },
  {
    id: 'task-2',
    projectId: 'proj-1',
    title: 'Develop authentication API',
    description: 'Set up the user authentication flow using JWT.',
    status: 'todo',
    priority: 'high',
    dueDate: formatISO(addDays(now, 10)),
    assigneeId: 'user-3',
    comments: []
  },
  {
    id: 'task-3',
    projectId: 'proj-1',
    title: 'Set up database schema',
    description: 'Define and implement the initial database schema.',
    status: 'done',
    priority: 'medium',
    dueDate: formatISO(subDays(now, 2)),
    assigneeId: 'user-3',
    comments: []
  },
  {
    id: 'task-4',
    projectId: 'proj-2',
    title: 'Plan Q3 marketing campaign',
    description: 'Outline the strategy and channels for the Q3 campaign.',
    status: 'in-progress',
    priority: 'high',
    dueDate: formatISO(addDays(now, 15)),
    assigneeId: 'user-1',
    comments: []
  },
  {
    id: 'task-5',
    projectId: 'proj-2',
    title: 'Create ad creatives',
    description: 'Design visual assets for social media ads.',
    status: 'todo',
    priority: 'medium',
    dueDate: formatISO(addDays(now, 20)),
    assigneeId: 'user-2',
    comments: []
  },
    {
    id: 'task-6',
    projectId: 'proj-3',
    title: 'Fix login page bug',
    description: 'Users are reporting issues when trying to reset their password.',
    status: 'todo',
    priority: 'high',
    dueDate: formatISO(addDays(now, 2)),
    assigneeId: 'user-3',
    comments: []
  },
  {
    id: 'task-7',
    projectId: 'proj-3',
    title: 'Update documentation for API v2',
    description: 'Document new endpoints and changes for the v2 API release.',
    status: 'done',
    priority: 'low',
    dueDate: formatISO(addDays(now, 30)),
    assigneeId: 'user-2',
    comments: []
  },
];

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website and branding.',
    startDate: formatISO(subDays(now, 30)),
    endDate: formatISO(addDays(now, 60)),
    tasks: tasks.filter(t => t.projectId === 'proj-1'),
    size: 'medium',
  },
  {
    id: 'proj-2',
    name: 'Marketing Campaign',
    description: 'Launch a new marketing campaign for the fall season.',
    startDate: formatISO(subDays(now, 10)),
    endDate: formatISO(addDays(now, 45)),
    tasks: tasks.filter(t => t.projectId === 'proj-2'),
    size: 'large',
  },
  {
    id: 'proj-3',
    name: 'Mobile App Maintenance',
    description: 'Ongoing maintenance and bug fixes for the iOS and Android apps.',
    startDate: formatISO(subDays(now, 90)),
    endDate: formatISO(addDays(now, 90)),
    tasks: tasks.filter(t => t.projectId === 'proj-3'),
    size: 'small',
  },
];

export const notifications: Notification[] = [
    { id: 'notif-1', message: 'Charlie Brown was assigned to "Develop authentication API".', timestamp: formatISO(subDays(now, 1)), read: false },
    { id: 'notif-2', message: 'Due date for "Design homepage mockups" is approaching.', timestamp: formatISO(subDays(now, 2)), read: false },
    { id: 'notif-3', message: 'Alice Johnson commented on "Design homepage mockups".', timestamp: formatISO(subDays(now, 0)), read: true },
]

export const docs: Doc[] = [
  {
    id: 'doc-1',
    title: 'How to structure your team - User roles and Permissions',
    lastViewed: formatISO(subDays(now, 1)),
    lastUpdated: formatISO(subDays(now, 1)),
    updatedBy: 'Alice Johnson',
    projectId: 'proj-1',
  },
  {
    id: 'doc-2',
    title: 'Nifty Start Guide',
    lastViewed: formatISO(subDays(now, 2)),
    lastUpdated: formatISO(subDays(now, 2)),
    updatedBy: 'Alice Johnson',
    projectId: 'proj-1',
  },
  {
    id: 'doc-3',
    title: 'Importing your projects from other tools',
    lastViewed: formatISO(subDays(now, 3)),
    lastUpdated: formatISO(subDays(now, 3)),
    updatedBy: 'Bob Williams',
    projectId: 'proj-1',
  }
]

export const files: File[] = [
  {
    id: 'file-1',
    name: 'Screenshot (12).png',
    sizeInKb: 220.26,
    uploadedAt: formatISO(subDays(now, 1)),
    uploadedBy: 'Kaustav WLH',
    thumbnailUrl: 'https://picsum.photos/seed/file1/200/150',
    projectId: 'proj-1',
  },
];


export const findUserById = (id: string) => users.find(u => u.id === id);
export const findProjectById = (id: string) => projects.find(p => p.id === id);
export const findTasksByProjectId = (id: string) => tasks.filter(t => t.projectId === id);
