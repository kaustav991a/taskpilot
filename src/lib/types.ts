
export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  role: 'admin' | 'project manager' | 'team member';
};

export type Comment = {
  id: string;
  text: string;
  userId: string;
  timestamp: string; // ISO string
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'high' | 'medium' | 'low';
  dueDate: string; // ISO string
  assigneeId: string;
  projectId: string;
  comments: Comment[];
};

export type Project = {
  id: string;
  name: string;
  description: string;
  startDate: string; // ISO string
  endDate: string; // ISO string
  tasks: Task[];
  size: 'small' | 'medium' | 'large';
};


export type Notification = {
  id: string;
  message: string;
  timestamp: string; // ISO string
  read: boolean;
};

export type Doc = {
  id: string;
  title: string;
  lastViewed: string; // ISO string
  lastUpdated: string; // ISO string
  updatedBy: string; // User name
  projectId: string;
};
