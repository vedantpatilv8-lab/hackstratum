import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    order: {
      type: Number,
      default: 0,
    },

    estimatedMinutes: {
      type: Number,
      default: 10,
      min: 1,
    },
  },
  {
    _id: true,
  }
);

const studyMaterialSchema = new mongoose.Schema(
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
      lowercase: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    difficulty: {
      type: String,
      enum: [
        "beginner",
        "intermediate",
        "advanced",
        "expert",
      ],
      default: "beginner",
    },

    description: {
      type: String,
      default: "",
    },

    overview: {
      type: String,
      default: "",
    },

    objectives: {
      type: [String],
      default: [],
    },

    sections: {
      type: [sectionSchema],
      default: [],
    },

    keyPoints: {
      type: [String],
      default: [],
    },

    examples: {
      type: [String],
      default: [],
    },

    commands: {
      type: [String],
      default: [],
    },

    commonMistakes: {
      type: [String],
      default: [],
    },

    summary: {
      type: String,
      default: "",
    },

    estimatedMinutes: {
      type: Number,
      default: 20,
      min: 1,
    },

    relatedModules: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Module",
      },
    ],

    relatedChallenges: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Challenge",
      },
    ],

    relatedLabs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lab",
      },
    ],

    published: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "StudyMaterial",
  studyMaterialSchema
);