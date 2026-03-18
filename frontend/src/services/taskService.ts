import axios, { type AxiosInstance } from 'axios';
import type { ITask, ITaskFormData } from '../types/task';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  async getLatestIncompleteTasks(): Promise<ITask[]> {
    const response = await api.get('/tasks');
    return response.data;
  },

  async createTask(taskData: ITaskFormData): Promise<ITask> {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  async completeTask(id: number): Promise<ITask> {
    const response = await api.put(`/tasks/${id}/complete`);
    return response.data;
  },
};
export default taskService;
