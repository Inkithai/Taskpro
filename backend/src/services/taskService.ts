import { ITask } from '../models/index';
import { TaskRepository } from '../repositories/taskRepository';

export class TaskService {
  private taskRepository: TaskRepository;

  constructor() {
    this.taskRepository = new TaskRepository();
  }

  async createTask(taskData: Omit<ITask, 'id' | 'createdAt' | 'updatedAt'>): Promise<ITask> {
    return this.taskRepository.create(taskData);
  }

  async getLatestIncompleteTasks(limit: number = 5): Promise<ITask[]> {
    return this.taskRepository.findLatestIncomplete(limit);
  }

  async completeTask(id: number): Promise<ITask | null> {
    const existingTask = await this.taskRepository.findById(id);

    if (!existingTask) {
      throw new Error(`Task with id ${id} not found`);
    }

    return this.taskRepository.update(id, { status: 'completed' });
  }
}
