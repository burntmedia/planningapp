import { Router } from 'express';
import { createProject, deleteProject, getProject, listProjects, updateProject } from '../controllers/projectController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { z } from 'zod';

const router = Router();

const projectSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    description: z.string(),
    goals: z.array(z.string()).optional().default([]),
    status: z.enum(['PLANNING', 'IN_PROGRESS', 'BLOCKED', 'COMPLETED']).optional(),
    expectedStart: z.string().datetime().optional().nullable(),
    expectedEnd: z.string().datetime().optional().nullable(),
    ownerId: z.number().optional()
  })
});

const projectUpdateSchema = z.object({
  params: z.object({ id: z.string() }),
  body: z.object({
    title: z.string().min(2),
    description: z.string(),
    goals: z.array(z.string()).optional().default([]),
    status: z.enum(['PLANNING', 'IN_PROGRESS', 'BLOCKED', 'COMPLETED']).optional(),
    expectedStart: z.string().datetime().optional().nullable(),
    expectedEnd: z.string().datetime().optional().nullable()
  })
});

router.get('/', listProjects);
router.get('/:id', getProject);
router.post('/', requireAuth, validate(projectSchema), createProject);
router.patch('/:id', requireAuth, validate(projectUpdateSchema), updateProject);
router.delete('/:id', requireAuth, deleteProject);

export default router;
