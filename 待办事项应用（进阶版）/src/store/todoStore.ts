import { create } from 'zustand';
import { Todo, Priority, Category } from '../types/todo';
import { getStoredTodos, saveTodos } from '../utils/storage';

interface Filters {
  category: Category | 'all';
  priority: Priority | 'all';
  completed: 'all' | 'completed' | 'active';
}

interface TodoStore {
  todos: Todo[];
  filters: Filters;
  searchKeyword: string;
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt'>) => void;
  updateTodo: (id: string, updatedData: Partial<Omit<Todo, 'id' | 'createdAt'>>) => void;
  deleteTodo: (id: string) => void;
  toggleComplete: (id: string) => void;
  setFilters: (filters: Partial<Filters>) => void;
  setSearchKeyword: (keyword: string) => void;
}

const generateId = () => crypto.randomUUID ? crypto.randomUUID() : Date.now().toString();

export const useTodoStore = create<TodoStore>()((set) => ({
  todos: getStoredTodos(),
  filters: {
    category: 'all',
    priority: 'all',
    completed: 'all',
  },
  searchKeyword: '',

  addTodo: (todoData) => {
    const newTodo: Todo = {
      ...todoData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };
    set((state) => {
      const updated = [newTodo, ...state.todos];
      saveTodos(updated);
      return { todos: updated };
    });
  },

  updateTodo: (id, updatedData) => {
    set((state) => {
      const updatedTodos = state.todos.map((todo) =>
        todo.id === id ? { ...todo, ...updatedData } : todo
      );
      saveTodos(updatedTodos);
      return { todos: updatedTodos };
    });
  },

  deleteTodo: (id) => {
    set((state) => {
      const updated = state.todos.filter((todo) => todo.id !== id);
      saveTodos(updated);
      return { todos: updated };
    });
  },

  toggleComplete: (id) => {
    set((state) => {
      const updatedTodos = state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      saveTodos(updatedTodos);
      return { todos: updatedTodos };
    });
  },

  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
  },

  setSearchKeyword: (keyword) => {
    set({ searchKeyword: keyword });
  },
}));

export const useFilteredTodos = () => {
  const todos = useTodoStore((state) => state.todos);
  const filters = useTodoStore((state) => state.filters);
  const searchKeyword = useTodoStore((state) => state.searchKeyword);

  return todos.filter((todo) => {
    if (filters.category !== 'all' && todo.category !== filters.category) return false;
    if (filters.priority !== 'all' && todo.priority !== filters.priority) return false;
    if (filters.completed === 'completed' && !todo.completed) return false;
    if (filters.completed === 'active' && todo.completed) return false;
    if (searchKeyword.trim() !== '' && !todo.title.toLowerCase().includes(searchKeyword.toLowerCase())) return false;
    return true;
  });
};

export const useStats = () => {
  const todos = useTodoStore((state) => state.todos);
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;
  const priorityCounts = {
    low: todos.filter((t) => t.priority === 'low').length,
    medium: todos.filter((t) => t.priority === 'medium').length,
    high: todos.filter((t) => t.priority === 'high').length,
  };
  return { total, completed, active, priorityCounts };
};
