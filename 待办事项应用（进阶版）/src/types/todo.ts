export type Priority = 'low' | 'medium' | 'high';
export type Category = 'work' | 'personal' | 'study';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  category: Category;
  priority: Priority;
  dueDate: string;
  completed: boolean;
  createdAt: string;
}
