import express from 'express';
import { getChallenges, getChallengeById, submitFlag, getLeaderboard } from '../controllers/challengeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getChallenges);
router.get('/leaderboard/top', protect, getLeaderboard);
router.get('/:id', protect, getChallengeById);
router.post('/:id/submit', protect, submitFlag);

export default router;