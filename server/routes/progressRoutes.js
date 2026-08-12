import express from 'express';

import {
  getProgress,
  completeLesson,
  completeLab,
} from '../controllers/progressController.js';

import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getProgress);

router.post('/lesson/:id/complete', completeLesson);

router.post('/lab/:id/complete', completeLab);

export default router;