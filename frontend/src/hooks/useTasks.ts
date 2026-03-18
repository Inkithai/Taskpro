import { useState, useEffect } from 'react';
import type { ITask } from '../types/task';
import taskService from '../services/taskService';

interface UseTasksResult {
  tasks: ITask[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  createTask: (taskData: any) => Promise<void>;
  completeTask: (id: number) => Promise<void>;
}

export const useTasks = (): UseTasksResult => {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const fetchedTasks = await taskService.getLatestIncompleteTasks();
      setTasks(fetchedTasks);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData: any) => {
    await taskService.createTask(taskData);
    await fetchTasks();
  };

  const completeTask = async (id: number) => {
    await taskService.completeTask(id);
    await fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    completeTask,
  };
};
