import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },

    options: {
      type: [String],
      required: true,
    },

    correctIndex: {
      type: Number,
      required: true,
    },

    explanation: {
      type: String,
      default: '',
    },
  },
  {
    _id: true,
  }
);

const levelSchema = new mongoose.Schema(
  {
    levelNumber: {
      type: Number,
      required: true,
    },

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

    xp: {
      type: Number,
      default: 0,
    },

    duration: {
      type: Number,
      default: 0,
    },

    completed: {
      type: Boolean,
      default: false,
    },

    questions: {
      type: [questionSchema],
      default: [],
    },
  },
  {
    _id: true,
  }
);

const topicSchema = new mongoose.Schema(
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

    order: {
      type: Number,
      default: 0,
    },

    levels: {
      type: [levelSchema],
      default: [],
    },
  },
  {
    _id: true,
  }
);

const moduleSchema = new mongoose.Schema(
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
      default: '',
    },

    category: {
      type: String,
      default: 'cybersecurity',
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

    icon: {
      type: String,
      default: '🛡️',
    },

    topics: {
      type: [topicSchema],
      default: [],
    },

    totalXP: {
      type: Number,
      default: 0,
    },

    estimatedHours: {
      type: Number,
      default: 0,
    },

    published: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Module', moduleSchema);