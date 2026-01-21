import { useState, useEffect } from 'react';
import { Task } from '@/types';

const STORAGE_KEY = 'devnest_tasks';

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Design System Review',
    description: 'Review and update the design system components for consistency across the platform',
    dueDate: '2026-01-25',
    status: 'progress',
    priority: 'high',
    createdAt: '2026-01-15',
  },
  {
    id: '2',
    title: 'User Research Analysis',
    description: 'Analyze the user research data collected from the recent survey',
    dueDate: '2026-01-22',
    status: 'completed',
    priority: 'medium',
    createdAt: '2026-01-10',
  },
  {
    id: '3',
    title: 'API Integration',
    description: 'Integrate the new payment gateway API with the checkout flow',
    dueDate: '2026-01-28',
    status: 'pending',
    priority: 'high',
    createdAt: '2026-01-18',
  },
  {
    id: '4',
    title: 'Documentation Update',
    description: 'Update the developer documentation with new API endpoints',
    dueDate: '2026-01-30',
    status: 'pending',
    priority: 'low',
    createdAt: '2026-01-20',
  },
  {
    id: '5',
    title: 'Performance Optimization',
    description: 'Optimize the dashboard loading time and reduce bundle size',
    dueDate: '2026-02-01',
    status: 'progress',
    priority: 'medium',
    createdAt: '2026-01-19',
  },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      setTasks(initialTasks);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTasks));
    }
  }, []);

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    saveTasks([...tasks, newTask]);
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    const newTasks = tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    );
    saveTasks(newTasks);
  };

  const deleteTask = (id: string) => {
    saveTasks(tasks.filter((task) => task.id !== id));
  };

  return { tasks, addTask, updateTask, deleteTask };
}
