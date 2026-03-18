import request from 'supertest';
import app from '../index';
import db from '../config/database';

describe('Task API', () => {
  beforeEach(async () => {
    await db.query('DELETE FROM task');
  });

  afterAll(async () => {
    await db.close();
  });

  describe('GET /health', () => {
    it('returns health status', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('GET /api/tasks', () => {
    it('returns latest 5 incomplete tasks ordered by created_at DESC', async () => {
      for (let i = 1; i <= 6; i++) {
        await db.query(
          'INSERT INTO task (title, description, status) VALUES ($1, $2, $3)',
          [`Task ${i}`, `Description ${i}`, 'pending']
        );
      }

      await db.query(
        'INSERT INTO task (title, description, status) VALUES ($1, $2, $3)',
        ['Completed Task', 'Should not appear', 'completed']
      );

      const response = await request(app).get('/api/tasks');
      
      expect(response.status).toBe(200);
      expect(response.body).toBeInstanceOf(Array);
      expect(response.body.length).toBeLessThanOrEqual(5);
      expect(response.body[0].title).toBe('Task 6');
      expect(response.body.every((t: any) => t.status === 'pending')).toBe(true);
    });

    it('should return empty array when no tasks exist', async () => {
      const response = await request(app).get('/api/tasks');
      
      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task with title and description', async () => {
      const taskData = {
        title: 'Test Task',
        description: 'This is a test task',
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.title).toBe(taskData.title);
      expect(response.body.description).toBe(taskData.description);
      expect(response.body.status).toBe('pending');
    });

    it('should create task with default status pending', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({ title: 'New Task' });

      expect(response.status).toBe(201);
      expect(response.body.status).toBe('pending');
    });

    it('should reject task creation without title', async () => {
      const taskData = {
        description: 'Task without title',
      };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData);

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toContain('Title is required');
    });

    it('should accept task with only title (description optional)', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({ title: 'Minimal Task' });

      expect(response.status).toBe(201);
      expect(response.body.title).toBe('Minimal Task');
    });
  });

  describe('PUT /api/tasks/:id/complete', () => {
    it('should mark a task as completed', async () => {
      // First create a task
      const createResponse = await request(app)
        .post('/api/tasks')
        .send({ title: 'Task to complete', description: 'Test' });

      const taskId = createResponse.body.id;

      // Then complete it
      const completeResponse = await request(app)
        .put(`/api/tasks/${taskId}/complete`);

      expect(completeResponse.status).toBe(200);
      expect(completeResponse.body.id).toBe(taskId);
      expect(completeResponse.body.status).toBe('completed');
    });

    it('should return 404 when task not found', async () => {
      const completeResponse = await request(app)
        .put('/api/tasks/999/complete');

      expect(completeResponse.status).toBe(404);
      expect(completeResponse.body).toHaveProperty('error');
    });

    it('should handle invalid task ID format', async () => {
      const completeResponse = await request(app)
        .put('/api/tasks/abc/complete');

      expect(completeResponse.status).toBe(400);
      expect(completeResponse.body).toHaveProperty('error');
    });

    it('should hide completed task from GET /api/tasks', async () => {
      // Create and complete a task
      const createResponse = await request(app)
        .post('/api/tasks')
        .send({ title: 'Will be completed' });

      await request(app)
        .put(`/api/tasks/${createResponse.body.id}/complete`);

      // Verify it's not in the list
      const listResponse = await request(app).get('/api/tasks');
      
      expect(listResponse.status).toBe(200);
      const tasks = listResponse.body;
      expect(tasks.every((t: any) => t.status !== 'completed')).toBe(true);
      expect(tasks.find((t: any) => t.id === createResponse.body.id)).toBeUndefined();
    });
  });

  describe('API Flow - Complete User Journey', () => {
    it('should support full workflow: create → list → complete → verify hidden', async () => {
      // Step 1: Create multiple tasks
      const task1 = await request(app).post('/api/tasks').send({ 
        title: 'Task 1', description: 'First' 
      });
      const task2 = await request(app).post('/api/tasks').send({ 
        title: 'Task 2', description: 'Second' 
      });

      expect(task1.status).toBe(201);
      expect(task2.status).toBe(201);

      // Step 2: List tasks - should see both
      const list1 = await request(app).get('/api/tasks');
      expect(list1.body.length).toBe(2);

      // Step 3: Complete task 1
      await request(app).put(`/api/tasks/${task1.body.id}/complete`);

      // Step 4: List tasks - should only see task 2
      const list2 = await request(app).get('/api/tasks');
      
      expect(list2.body.length).toBe(1);
      expect(list2.body[0].id).toBe(task2.body.id);
      expect(list2.body[0].status).toBe('pending');
    });
  });
});
