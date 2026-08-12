import LearningPath from '../models/LearningPath.js';

export const getLearningPaths = async (req, res) => {
  try {
    const paths = await LearningPath.find({ published: true })
      .populate({
        path: 'modules',
        select: 'title slug description category difficulty icon totalXP estimatedHours',
      })
      .sort({ createdAt: 1 })
      .lean();

    res.status(200).json({
      success: true,
      count: paths.length,
      paths,
    });
  } catch (error) {
    console.error('GET learning paths error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch learning paths',
    });
  }
};

export const getLearningPathById = async (req, res) => {
  try {
    const path = await LearningPath.findOne({
      _id: req.params.id,
      published: true,
    })
      .populate({
        path: 'modules',
        select:
          'title slug description category difficulty icon topics totalXP estimatedHours published',
      })
      .lean();

    if (!path) {
      return res.status(404).json({
        success: false,
        message: 'Learning path not found',
      });
    }

    res.status(200).json({
      success: true,
      path,
    });
  } catch (error) {
    console.error('GET learning path error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch learning path',
    });
  }
};