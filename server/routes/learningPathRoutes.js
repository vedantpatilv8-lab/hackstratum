import express from 'express';

import {
  getLearningPaths,
  getLearningPathById,
} from '../controllers/learningPathController.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getLearningPaths);
router.get('/:id', protect, getLearningPathById);

export default router;