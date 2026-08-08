import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['web-security', 'networking', 'linux', 'cloud-security', 'bug-bounty', 'owasp'],
      required: true,
    },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    lessons: [
      {
        title: { type: String, required: true },
        content: { type: String, required: true },
        order: { type: Number, required: true },
      },
    ],
    isPro: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('Course', courseSchema);