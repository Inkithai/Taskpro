import { TaskRepository } from '../repositories/taskRepository';
import db from '../config/database';
import { ITask } from '../models/index';

// Mock database
jest.mock('../config/database');

describe('TaskRepository - Unit Tests', () => {
  let repository: TaskRepository;
  const mockDb = db as jest.Mocked<typeof db>;

  beforeEach(() => {
    repository = new TaskRepository();
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should insert task into database and return created task', async () => {
      const taskData: ITask = {
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
      };

      const createdTask = { ...taskData, id: 1 };
      mockDb.query.mockResolvedValue({ rows: [createdTask] });

      const result = await repository.create(taskData);

      expect(result).toEqual(createdTask);
      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO task'),
        expect.arrayContaining(['Test Task', 'Test Description', 'pending'])
      );
    });

    it('should use default status if not provided', async () => {
      const taskData = {
        title: 'Task without status',
        description: 'Description',
      };

      await repository.create(taskData as ITask);

      expect(mockDb.query).toHaveBeenCalledWith(
        expect.any(String),
        expect.arrayContaining(['Task without status', 'Description', 'pending'])
      );
    });
  });

  describe('findLatestIncomplete', () => {
    it('should return latest incomplete tasks ordered by created_at DESC', async () => {
      const mockTasks: ITask[] = [
        { id: 1, title: 'Task 1', status: 'pending' },
        { id: 2, title: 'Task 2', status: 'pending' },
      ];

      mockDb.query.mockResolvedValue({ rows: mockTasks });

      const result = await repository.findLatestIncomplete(5);

      expect(result).toEqual(mockTasks);
      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('SELECT * FROM task'),
        [5]
      );
    });

    it('should filter only pending tasks', async () => {
      await repository.findLatestIncomplete(5);

      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining("WHERE status = 'pending'"),
        [5]
      );
    });

    it('should limit results to specified number', async () => {
      await repository.findLatestIncomplete(3);

      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('LIMIT $1'),
        [3]
      );
    });

    it('should default to limit of 5', async () => {
      await repository.findLatestIncomplete();

      expect(mockDb.query).toHaveBeenCalledWith(
        expect.any(String),
        [5]
      );
    });
  });

  describe('findById', () => {
    it('should return task when found', async () => {
      const mockTask = { id: 1, title: 'Test Task', status: 'pending' };
      mockDb.query.mockResolvedValue({ rows: [mockTask] });

      const result = await repository.findById(1);

      expect(result).toEqual(mockTask);
      expect(mockDb.query).toHaveBeenCalledWith(
        'SELECT * FROM task WHERE id = $1',
        [1]
      );
    });

    it('should return null when task not found', async () => {
      mockDb.query.mockResolvedValue({ rows: [] });

      const result = await repository.findById(999);

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update task fields and return updated task', async () => {
      const updatedTask = {
        id: 1,
        title: 'Updated Title',
        status: 'completed',
      };

      mockDb.query.mockResolvedValue({ rows: [updatedTask] });

      const result = await repository.update(1, {
        title: 'Updated Title',
        status: 'completed',
      });

      expect(result).toEqual(updatedTask);
      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('UPDATE task'),
        expect.any(Array)
      );
    });

    it('should update only provided fields', async () => {
      await repository.update(1, { status: 'completed' });

      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('status = $'),
        expect.any(Array)
      );
    });

    it('should include updated_at timestamp', async () => {
      await repository.update(1, { title: 'New Title' });

      expect(mockDb.query).toHaveBeenCalledWith(
        expect.stringContaining('updated_at = CURRENT_TIMESTAMP'),
        expect.any(Array)
      );
    });

    it('should return null if no fields to update', async () => {
      const result = await repository.update(1, {});

      expect(result).toBeNull();
      expect(mockDb.query).not.toHaveBeenCalled();
    });
  });

  describe('delete', () => {
    it('should delete task and return true', async () => {
      mockDb.query.mockResolvedValue({ rowCount: 1 });

      const result = await repository.delete(1);

      expect(result).toBe(true);
      expect(mockDb.query).toHaveBeenCalledWith(
        'DELETE FROM task WHERE id = $1 RETURNING id',
        [1]
      );
    });

    it('should return false when task not found', async () => {
      mockDb.query.mockResolvedValue({ rowCount: 0 });

      const result = await repository.delete(999);

      expect(result).toBe(false);
    });
  });
});
