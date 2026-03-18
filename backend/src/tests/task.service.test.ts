import { TaskService } from '../services/taskService';
import { TaskRepository } from '../repositories/taskRepository';
import { ITask } from '../models/index';

// Mock the repository
jest.mock('../repositories/taskRepository');

describe('TaskService - Unit Tests', () => {
  let taskService: TaskService;
  let mockRepository: jest.Mocked<TaskRepository>;

  const mockTask: ITask = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    mockRepository = new TaskRepository() as jest.Mocked<TaskRepository>;
    taskService = new TaskService();
    // Inject mock repository
    (taskService as any).taskRepository = mockRepository;
  });

  describe('createTask', () => {
    it('should create a task with valid data', async () => {
      const taskData = {
        title: 'New Task',
        description: 'Task description',
        status: 'pending' as const,
      };

      mockRepository.create.mockResolvedValue(mockTask);

      const result = await taskService.createTask(taskData);

      expect(result).toEqual(mockTask);
      expect(mockRepository.create).toHaveBeenCalledWith(taskData);
      expect(mockRepository.create).toHaveBeenCalledTimes(1);
    });

    it('should call repository create method with correct parameters', async () => {
      const taskData = {
        title: 'Important Task',
        description: 'Do this now',
        status: 'pending' as const,
      };

      await taskService.createTask(taskData);

      expect(mockRepository.create).toHaveBeenCalledWith({
        title: 'Important Task',
        description: 'Do this now',
        status: 'pending',
      });
    });
  });

  describe('getLatestIncompleteTasks', () => {
    it('should return latest 5 incomplete tasks by default', async () => {
      const mockTasks: ITask[] = [mockTask];
      mockRepository.findLatestIncomplete.mockResolvedValue(mockTasks);

      const result = await taskService.getLatestIncompleteTasks();

      expect(result).toEqual(mockTasks);
      expect(mockRepository.findLatestIncomplete).toHaveBeenCalledWith(5);
      expect(mockRepository.findLatestIncomplete).toHaveBeenCalledTimes(1);
    });

    it('should allow custom limit parameter', async () => {
      const mockTasks: ITask[] = [mockTask];
      mockRepository.findLatestIncomplete.mockResolvedValue(mockTasks);

      await taskService.getLatestIncompleteTasks(3);

      expect(mockRepository.findLatestIncomplete).toHaveBeenCalledWith(3);
    });

    it('should return empty array when no tasks exist', async () => {
      mockRepository.findLatestIncomplete.mockResolvedValue([]);

      const result = await taskService.getLatestIncompleteTasks();

      expect(result).toEqual([]);
      expect(mockRepository.findLatestIncomplete).toHaveBeenCalledWith(5);
    });
  });

  describe('completeTask', () => {
    it('should mark a task as completed', async () => {
      const completedTask: ITask = { ...mockTask, status: 'completed' };
      
      mockRepository.findById.mockResolvedValue(mockTask);
      mockRepository.update.mockResolvedValue(completedTask);

      const result = await taskService.completeTask(1);

      expect(result).toEqual(completedTask);
      expect(mockRepository.findById).toHaveBeenCalledWith(1);
      expect(mockRepository.update).toHaveBeenCalledWith(1, { status: 'completed' });
    });

    it('should throw error when task not found', async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(taskService.completeTask(999)).rejects.toThrow('Task with id 999 not found');
      expect(mockRepository.update).not.toHaveBeenCalled();
    });

    it('should only update status to completed', async () => {
      const completedTask: ITask = { ...mockTask, status: 'completed' };
      
      mockRepository.findById.mockResolvedValue(mockTask);
      mockRepository.update.mockResolvedValue(completedTask);

      await taskService.completeTask(1);

      expect(mockRepository.update).toHaveBeenCalledWith(1, {
        status: 'completed',
      });
    });
  });
});
