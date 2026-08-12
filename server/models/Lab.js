import mongoose from "mongoose";

const hintSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },

    cost: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    _id: true,
  }
);

const labSchema = new mongoose.Schema(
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
      default: "",
    },

    category: {
      type: String,
      default: "general",
      trim: true,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard", "insane"],
      default: "easy",
    },

    points: {
      type: Number,
      default: 100,
      min: 0,
    },

    objective: {
      type: String,
      default: "",
    },

    flag: {
      type: String,
      required: true,
      trim: true,
    },

    hints: {
      type: [hintSchema],
      default: [],
    },

    /*
    Optional simulated terminal configuration.
    */
    terminal: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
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

export default mongoose.model("Lab", labSchema);