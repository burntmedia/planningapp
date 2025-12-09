import { Request, Response } from 'express';
import prisma from '../prisma';
import { AuthenticatedRequest } from '../middleware/auth';

export const listComments = async (req: Request, res: Response) => {
  const taskId = Number(req.params.id);
  const comments = await prisma.taskComment.findMany({
    where: { taskId },
    include: { author: true },
    orderBy: { createdAt: 'desc' }
  });
  return res.json({ comments });
};

export const createComment = async (req: AuthenticatedRequest, res: Response) => {
  const taskId = Number(req.params.id);
  const { content } = req.body;
  const comment = await prisma.taskComment.create({
    data: { content, taskId, authorId: req.user!.id },
    include: { author: true }
  });
  return res.status(201).json({ comment });
};
