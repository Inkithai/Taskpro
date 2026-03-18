import { Request, Response, NextFunction } from 'express';
import { TaskService } from '../services/taskService';
import { ITask } from '../models/index';

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService();
  }

  createTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const taskData: Omit<ITask, 'id' | 'createdAt' | 'updatedAt'> = req.body;

      if (!taskData.title || !taskData.title.trim()) {
        res.status(400).json({ error: 'Title is required' });
        return;
      }

      const newTask = await this.taskService.createTask(taskData);
      res.status(201).json(newTask);
    } catch (error) {
      next(error);
    }
  };

  getLatestIncompleteTasks = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tasks = await this.taskService.getLatestIncompleteTasks(5);
      res.json(tasks);
    } catch (error) {
      next(error);
    }
  };

  completeTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid task ID' });
        return;
      }

      const updatedTask = await this.taskService.completeTask(id);

      if (!updatedTask) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }

      res.json(updatedTask);
    } catch (error: any) {
      if (error.message.includes('not found')) {
        res.status(404).json({ error: error.message });
      } else {
        next(error);
      }
    }
  };
}
