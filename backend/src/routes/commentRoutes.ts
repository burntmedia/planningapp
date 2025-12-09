import { Router } from 'express';
import { createComment, listComments } from '../controllers/commentController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { z } from 'zod';

const router = Router({ mergeParams: true });

const commentSchema = z.object({
  body: z.object({ content: z.string().min(1) })
});

router.get('/', listComments);
router.post('/', requireAuth, validate(commentSchema), createComment);

export default router;
