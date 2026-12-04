import { Router, Request, Response } from 'express';
import { pool } from '../db';

const router = Router();

interface TaskRow {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
}

router.get('/', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query<TaskRow>(
      'SELECT id, title, description, completed, created_at FROM tasks ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to fetch tasks',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

router.post('/', async (req: Request, res: Response) => {
  const { title, description = '' } = req.body as {
    title?: string;
    description?: string;
  };

  if (!title || !title.trim()) {
    res.status(400).json({ error: 'Title is required' });
    return;
  }

  try {
    const result = await pool.query<TaskRow>(
      'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING id, title, description, completed, created_at',
      [title.trim(), description.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to create task',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

router.patch('/:id', async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid task ID' });
    return;
  }

  const { title, description, completed } = req.body as {
    title?: string;
    description?: string;
    completed?: boolean;
  };

  try {
    const existing = await pool.query<TaskRow>(
      'SELECT id, title, description, completed, created_at FROM tasks WHERE id = $1',
      [id]
    );

    if (existing.rows.length === 0) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    const current = existing.rows[0];
    const nextTitle = title !== undefined ? title.trim() : current.title;
    const nextDescription =
      description !== undefined ? description.trim() : current.description;
    const nextCompleted =
      completed !== undefined ? completed : current.completed;

    if (!nextTitle) {
      res.status(400).json({ error: 'Title cannot be empty' });
      return;
    }

    const result = await pool.query<TaskRow>(
      'UPDATE tasks SET title = $1, description = $2, completed = $3 WHERE id = $4 RETURNING id, title, description, completed, created_at',
      [nextTitle, nextDescription, nextCompleted, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Failed to update task',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid task ID' });
    return;
  }

  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING id',
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      error: 'Failed to delete task',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
