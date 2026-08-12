import UserProgress from '../models/UserProgress.js';
import Lesson from '../models/Lesson.js';
import Lab from '../models/Lab.js';

const calculateLevel = (xp) => {
  return Math.floor(xp / 500) + 1;
};

const getOrCreateProgress = async (userId) => {
  let progress = await UserProgress.findOne({ user: userId });

  if (!progress) {
    progress = await UserProgress.create({
      user: userId,
    });
  }

  return progress;
};

export const getProgress = async (req, res) => {
  try {
    const progress = await getOrCreateProgress(req.user._id);

    const populated = await UserProgress.findById(progress._id)
      .populate('learningPaths.learningPath', 'title slug icon difficulty')
      .populate('completedLessons', 'title slug xp')
      .populate('completedLabs', 'title slug xp')
      .populate('achievements.achievement', 'name slug icon rarity xpReward')
      .lean();

    res.status(200).json({
      success: true,
      progress: populated,
    });
  } catch (error) {
    console.error('GET progress error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch progress',
    });
  }
};

export const completeLesson = async (req, res) => {
  try {
    const lesson = await Lesson.findOne({
      _id: req.params.id,
      published: true,
    });

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    const progress = await getOrCreateProgress(req.user._id);

    const alreadyCompleted = progress.completedLessons.some(
      (id) => id.toString() === lesson._id.toString()
    );

    if (alreadyCompleted) {
      return res.status(200).json({
        success: true,
        message: 'Lesson already completed',
        progress,
      });
    }

    progress.completedLessons.push(lesson._id);
    progress.totalXP += lesson.xp;
    progress.level = calculateLevel(progress.totalXP);

    await progress.save();

    res.status(200).json({
      success: true,
      message: 'Lesson completed',
      earnedXP: lesson.xp,
      totalXP: progress.totalXP,
      level: progress.level,
      progress,
    });
  } catch (error) {
    console.error('Complete lesson error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to complete lesson',
    });
  }
};

export const completeLab = async (req, res) => {
  try {
    const lab = await Lab.findOne({
      _id: req.params.id,
      published: true,
    });

    if (!lab) {
      return res.status(404).json({
        success: false,
        message: 'Lab not found',
      });
    }

    const progress = await getOrCreateProgress(req.user._id);

    const alreadyCompleted = progress.completedLabs.some(
      (id) => id.toString() === lab._id.toString()
    );

    if (alreadyCompleted) {
      return res.status(200).json({
        success: true,
        message: 'Lab already completed',
        progress,
      });
    }

    progress.completedLabs.push(lab._id);
    progress.totalXP += lab.xp;
    progress.level = calculateLevel(progress.totalXP);

    await progress.save();

    res.status(200).json({
      success: true,
      message: 'Lab completed',
      earnedXP: lab.xp,
      totalXP: progress.totalXP,
      level: progress.level,
      progress,
    });
  } catch (error) {
    console.error('Complete lab error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to complete lab',
    });
  }
};