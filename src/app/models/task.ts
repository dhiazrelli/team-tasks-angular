export interface Task {
  id: number;
  title: string;
  description: string;
  createdAt: string;        // ISO string, easy to store & parse
  status: 'open' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  tags: string[];

  
}