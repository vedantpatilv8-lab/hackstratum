import Challenge from '../models/Challenge.js';
import User from '../models/User.js';
import { calculateLevel, updateStreak } from '../utils/gamification.js';

export const getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find().select('-flagHash -solvedBy');
    res.json(challenges);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getChallengeById = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id).select('-flagHash -solvedBy');
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });
    res.json(challenge);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const submitFlag = async (req, res) => {
  try {
    const { flag } = req.body;
    if (!flag) return res.status(400).json({ message: 'Flag is required' });

    const challenge = await Challenge.findById(req.params.id).select('+flagHash');
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });

    const alreadySolved = challenge.solvedBy.includes(req.user._id);
    if (alreadySolved) {
      return res.status(400).json({ message: 'You already solved this challenge' });
    }

    const isCorrect = challenge.checkFlag(flag);
    if (!isCorrect) {
      return res.status(400).json({ correct: false, message: 'Incorrect flag, try again' });
    }

    challenge.solvedBy.push(req.user._id);
    await challenge.save();

    const user = await User.findById(req.user._id);
    user.xp += challenge.points;
    user.level = calculateLevel(user.xp);
    user.challengesCompleted.push(challenge._id);
    updateStreak(user);
    await user.save();

    res.json({
      correct: true,
      message: 'Correct! Challenge solved.',
      pointsEarned: challenge.points,
      totalXp: user.xp,
      level: user.level,
      streak: user.streak,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    const users = await User.find()
      .select('username xp level challengesCompleted')
      .sort({ xp: -1 })
      .limit(50);
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};