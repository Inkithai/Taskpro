import { Router } from 'express';
import { TaskController } from '../controllers/taskController';

const router = Router();
const taskController = new TaskController();

/**
 * @route   POST /api/tasks
 * @desc    Create a new task
 * @access  Public
 */
router.post('/', taskController.createTask);

/**
 * @route   GET /api/tasks
 * @desc    Get latest 5 incomplete tasks
 * @access  Public
 */
router.get('/', taskController.getLatestIncompleteTasks);

/**
 * @route   PUT /api/tasks/:id/complete
 * @desc    Mark a task as completed
 * @access  Public
 */
router.put('/:id/complete', taskController.completeTask);

export default router;
