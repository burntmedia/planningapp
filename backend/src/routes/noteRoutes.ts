import { Router } from 'express';
import { createNote, listNotes } from '../controllers/noteController';
import { requireAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { z } from 'zod';

const router = Router({ mergeParams: true });

const noteSchema = z.object({
  body: z.object({ content: z.string().min(1) })
});

router.get('/', listNotes);
router.post('/', requireAuth, validate(noteSchema), createNote);

export default router;
