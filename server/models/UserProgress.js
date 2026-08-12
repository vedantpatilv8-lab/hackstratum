import mongoose from 'mongoose';

const userProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },

    learningPaths: [
      {
        learningPath: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'LearningPath',
        },

        percentComplete: {
          type: Number,
          default: 0,
          min: 0,
          max: 100,
        },

        completed: {
          type: Boolean,
          default: false,
        },
      },
    ],

    completedLessons: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson',
      },
    ],

    completedLabs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lab',
      },
    ],

    achievements: [
      {
        achievement: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Achievement',
        },

        earnedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    totalXP: {
      type: Number,
      default: 0,
    },

    level: {
      type: Number,
      default: 1,
    },

    currentStreak: {
      type: Number,
      default: 0,
    },

    longestStreak: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('UserProgress', userProgressSchema);