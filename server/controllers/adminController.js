import Challenge from '../models/Challenge.js';
import Course from '../models/Course.js';
import User from '../models/User.js';

export const createChallenge = async (req, res) => {
  try {
    const { title, slug, description, category, difficulty, points, flag, hints, isPro } = req.body;

    if (!title || !slug || !description || !category || !flag) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = await Challenge.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: 'A challenge with this slug already exists' });
    }

    const challenge = await Challenge.create({
      title,
      slug,
      description,
      category,
      difficulty,
      points,
      flagHash: Challenge.hashFlag(flag),
      hints: hints || [],
      isPro: isPro || false,
    });

    res.status(201).json({
      _id: challenge._id,
      title: challenge.title,
      slug: challenge.slug,
      message: 'Challenge created',
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const updateChallenge = async (req, res) => {
  try {
    const { flag, ...rest } = req.body;
    const updateData = { ...rest };

    if (flag) {
      updateData.flagHash = Challenge.hashFlag(flag);
    }

    const challenge = await Challenge.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-flagHash');
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });

    res.json(challenge);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const deleteChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findByIdAndDelete(req.params.id);
    if (!challenge) return res.status(404).json({ message: 'Challenge not found' });
    res.json({ message: 'Challenge deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { title, slug, description, category, difficulty, lessons, isPro } = req.body;

    if (!title || !slug || !description || !category) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const existing = await Course.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: 'A course with this slug already exists' });
    }

    const course = await Course.create({
      title,
      slug,
      description,
      category,
      difficulty,
      lessons: lessons || [],
      isPro: isPro || false,
    });

    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getStats = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const challengeCount = await Challenge.countDocuments();
    const courseCount = await Course.countDocuments();
    res.json({ userCount, challengeCount, courseCount });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};