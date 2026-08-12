import express from 'express';

import {
  getLessons,
  getLessonById,
} from '../controllers/lessonController.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getLessons);
router.get('/:id', getLessonById);

export default router;