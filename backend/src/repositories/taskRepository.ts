import db from '../config/database';
import { ITask } from '../models/index';

export class TaskRepository {
  async create(task: ITask): Promise<ITask> {
    const query = `
      INSERT INTO task (title, description, status)
      VALUES ($1, $2, $3)
      RETURNING *
    `;

    const values = [
      task.title,
      task.description || null,
      task.status || 'pending',
    ];

    const result = await db.query(query, values);
    return result.rows[0];
  }

  async findLatestIncomplete(limit: number = 5): Promise<ITask[]> {
    const query = `
      SELECT * FROM task 
      WHERE status = 'pending'
      ORDER BY created_at DESC 
      LIMIT $1
    `;

    const result = await db.query(query, [limit]);
    return result.rows;
  }

  async findById(id: number): Promise<ITask | null> {
    const query = 'SELECT * FROM task WHERE id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0] || null;
  }

  async update(id: number, task: Partial<ITask>): Promise<ITask | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;
    if (task.title !== undefined) {
      fields.push(`title = $${paramIndex++}`);
      values.push(task.title);
    }

    if (task.description !== undefined) {
      fields.push(`description = $${paramIndex++}`);
      values.push(task.description);
    }

    if (task.status !== undefined) {
      fields.push(`status = $${paramIndex++}`);
      values.push(task.status);
    }

    if (fields.length === 0) {
      return null;
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE task
      SET ${fields.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await db.query(query, values);
    return result.rows[0] || null;
  }

  async delete(id: number): Promise<boolean> {
    const query = 'DELETE FROM task WHERE id = $1 RETURNING id';
    const result = await db.query(query, [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}
