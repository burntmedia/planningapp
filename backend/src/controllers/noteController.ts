import { Request, Response } from 'express';
import prisma from '../prisma';
import { AuthenticatedRequest } from '../middleware/auth';

export const listNotes = async (req: Request, res: Response) => {
  const projectId = Number(req.params.id);
  const notes = await prisma.projectNote.findMany({
    where: { projectId },
    include: { author: true },
    orderBy: { createdAt: 'desc' }
  });
  return res.json({ notes });
};

export const createNote = async (req: AuthenticatedRequest, res: Response) => {
  const projectId = Number(req.params.id);
  const { content } = req.body;
  const note = await prisma.projectNote.create({
    data: { content, projectId, authorId: req.user!.id },
    include: { author: true }
  });
  return res.status(201).json({ note });
};
