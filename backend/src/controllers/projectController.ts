import { Request, Response } from 'express';
import prisma from '../prisma';
import { AuthenticatedRequest } from '../middleware/auth';
import { Role } from '@prisma/client';

export const listProjects = async (_req: Request, res: Response) => {
  const projects = await prisma.project.findMany({
    include: { owner: true },
    orderBy: { createdAt: 'desc' }
  });
  return res.json({ projects });
};

export const getProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const project = await prisma.project.findUnique({
    where: { id },
    include: { owner: true, tasks: true, notes: true }
  });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  return res.json({ project });
};

export const createProject = async (req: AuthenticatedRequest, res: Response) => {
  const { title, description, goals, status, expectedStart, expectedEnd, ownerId } = req.body;
  const data = {
    title,
    description,
    goals,
    status,
    expectedStart: expectedStart ? new Date(expectedStart) : null,
    expectedEnd: expectedEnd ? new Date(expectedEnd) : null,
    ownerId: ownerId || req.user?.id
  };
  const project = await prisma.project.create({ data });
  return res.status(201).json({ project });
};

export const updateProject = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  const isOwner = project.ownerId === req.user?.id;
  const isAdmin = req.user?.role === Role.ADMIN;
  if (!isOwner && !isAdmin) return res.status(403).json({ message: 'Forbidden' });

  const { title, description, goals, status, expectedStart, expectedEnd } = req.body;
  const updated = await prisma.project.update({
    where: { id },
    data: {
      title,
      description,
      goals,
      status,
      expectedStart: expectedStart ? new Date(expectedStart) : null,
      expectedEnd: expectedEnd ? new Date(expectedEnd) : null
    }
  });
  return res.json({ project: updated });
};

export const deleteProject = async (req: AuthenticatedRequest, res: Response) => {
  const id = Number(req.params.id);
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  const isOwner = project.ownerId === req.user?.id;
  const isAdmin = req.user?.role === Role.ADMIN;
  if (!isOwner && !isAdmin) return res.status(403).json({ message: 'Forbidden' });
  await prisma.project.delete({ where: { id } });
  return res.status(204).send();
};
