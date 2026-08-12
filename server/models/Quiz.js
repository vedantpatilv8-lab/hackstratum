import mongoose from 'mongoose';

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: ['web-security', 'networking', 'linux', 'cloud-security', 'bug-bounty', 'owasp', 'cryptography'],
      required: true,
    },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    question: { type: String, required: true },
    options: {
      type: [String],
      validate: [(arr) => arr.length === 4, 'Must have exactly 4 options'],
    },
    correctIndex: { type: Number, required: true, min: 0, max: 3 },
    explanation: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Quiz', quizSchema);