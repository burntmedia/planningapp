import { Router } from 'express';
import authRoutes from './authRoutes';
import projectRoutes from './projectRoutes';
import noteRoutes from './noteRoutes';
import taskRoutes from './taskRoutes';
import commentRoutes from './commentRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/projects/:id/notes', noteRoutes);
router.use('/projects/:id/tasks', taskRoutes);
router.use('/tasks/:id/comments', commentRoutes);

export default router;
