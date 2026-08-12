import Lesson from '../models/Lesson.js';
import { executeLabCommand } from '../utils/labTerminal.js';

export const getLessons = async (req, res) => {
  try {
    const filter = {
      published: true,
    };

    if (req.query.module) {
      filter.module = req.query.module;
    }

    const lessons = await Lesson.find(filter)
      .populate('module', 'title slug')
      .sort({ order: 1, createdAt: 1 })
      .lean();

    res.status(200).json({
      success: true,
      count: lessons.length,
      lessons,
    });
  } catch (error) {
    console.error('GET lessons error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch lessons',
    });
  }
};

export const getLessonById = async (req, res) => {
  try {
    const lesson = await Lesson.findOne({
      _id: req.params.id,
      published: true,
    })
      .populate('module', 'title slug description')
      .lean();

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    res.status(200).json({
      success: true,
      lesson,
    });
  } catch (error) {
    console.error('GET lesson error:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch lesson',
    });
  }
};
export const executeCommand = async (req, res) => {
  try {
    const { command } = req.body;

    if (!command || typeof command !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Command is required',
      });
    }

    if (command.length > 200) {
      return res.status(400).json({
        success: false,
        message: 'Command too long',
      });
    }

    const output = executeLabCommand(command);

    return res.json({
      success: true,
      command,
      output,
    });
  } catch (error) {
    console.error('Lab terminal error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to execute lab command',
    });
  }
};