import { Request, Response } from 'express';
import prisma from '../prisma';
import { AuthenticatedRequest } from '../middleware/auth';
import { Role } from '@prisma/client';

const canEditTask = async (taskId: number, userId: number, role?: Role) => {
  if (role === Role.ADMIN) return true;
  const task = await prisma.task.findUnique({ where: { id: taskId }, include: { project: true } });
  if (!task) return false;
  return task.assignedToId === userId || task.project.ownerId === userId;
};

export const listTasks = async (req: Request, res: Response) => {
  const projectId = Number(req.params.id);
  const tasks = await prisma.task.findMany({
    where: { projectId },
    include: { assignedTo: true },
    orderBy: { createdAt: 'desc' }
  });
  return res.json({ tasks });
};

export const createTask = async (req: AuthenticatedRequest, res: Response) => {
  const projectId = Number(req.params.id);
  const { title, description, assignedToId, status, dueDate } = req.body;
  const task = await prisma.task.create({
    data: {
      projectId,
      title,
      description,
      assignedToId,
      status,
      dueDate: dueDate ? new Date(dueDate) : null
    },
    include: { assignedTo: true }
  });
  return res.status(201).json({ task });
};

export const updateTask = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  const allowed = await canEditTask(id, req.user!.id, req.user?.role);
  if (!allowed) return res.status(403).json({ message: 'Forbidden' });
  const { title, description, assignedToId, status, dueDate } = req.body;
  const task = await prisma.task.update({
    where: { id },
    data: {
      title,
      description,
      assignedToId,
      status,
      dueDate: dueDate ? new Date(dueDate) : null
    },
    include: { assignedTo: true }
  });
  return res.json({ task });
};

export const deleteTask = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  const allowed = await canEditTask(id, req.user!.id, req.user?.role);
  if (!allowed) return res.status(403).json({ message: 'Forbidden' });
  await prisma.task.delete({ where: { id } });
  return res.status(204).send();
};
