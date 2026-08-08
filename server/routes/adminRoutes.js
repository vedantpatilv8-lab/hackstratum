import express from 'express';
import {
  createChallenge,
  updateChallenge,
  deleteChallenge,
  createCourse,
  getAllUsers,
  getStats,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, adminOnly);

router.post('/challenges', createChallenge);
router.put('/challenges/:id', updateChallenge);
router.delete('/challenges/:id', deleteChallenge);
router.post('/courses', createCourse);
router.get('/users', getAllUsers);
router.get('/stats', getStats);

export default router;