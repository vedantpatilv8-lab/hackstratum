
import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: '',
    },

    content: {
      type: String,
      default: '',
    },

    order: {
      type: Number,
      default: 0,
    },

    duration: {
      type: Number,
      default: 0,
    },

    resources: [
      {
        title: {
          type: String,
          default: '',
        },

        url: {
          type: String,
          default: '',
        },

        type: {
          type: String,
          enum: [
            'article',
            'video',
            'documentation',
            'lab',
            'download',
            'other',
          ],
          default: 'article',
        },
      },
    ],
  },
  {
    _id: true,
  }
);

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        'cybersecurity',
        'web-security',
        'networking',
        'linux',
        'cloud-security',
        'bug-bounty',
        'cryptography',
        'digital-forensics',
        'incident-response',
        'penetration-testing',
        'security-engineering',
        'other',
      ],
    },

    difficulty: {
      type: String,
      enum: [
        'beginner',
        'intermediate',
        'advanced',
        'expert',
      ],
      default: 'beginner',
    },

    lessons: {
      type: [lessonSchema],
      default: [],
    },

    // Kept for compatibility with the existing adminController.
    // HackStratum courses are currently free.
    isPro: {
      type: Boolean,
      default: false,
    },

    published: {
      type: Boolean,
      default: true,
    },

    totalXP: {
      type: Number,
      default: 0,
    },

    estimatedHours: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Course', courseSchema);