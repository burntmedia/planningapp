import { Router } from 'express';
import { createTask, deleteTask, listTasks, updateTask } from '../controllers/taskController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { z } from 'zod';

const router = Router({ mergeParams: true });

const taskSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    description: z.string(),
    assignedToId: z.number().optional().nullable(),
    status: z.enum(['TODO', 'IN_PROGRESS', 'DONE']).optional(),
    dueDate: z.string().datetime().optional().nullable()
  })
});

router.get('/', listTasks);
router.post('/', requireAuth, validate(taskSchema), createTask);
router.patch('/:id', requireAuth, validate(taskSchema.extend({ params: z.object({ id: z.string() }) })), updateTask);
router.delete('/:id', requireAuth, deleteTask);

export default router;
