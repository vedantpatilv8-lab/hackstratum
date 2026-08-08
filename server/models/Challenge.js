import mongoose from 'mongoose';
import crypto from 'crypto';

const challengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['sql-injection', 'xss', 'auth-flaws', 'linux', 'networking', 'cryptography'],
      required: true,
    },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard', 'insane'], default: 'easy' },
    points: { type: Number, required: true, default: 100 },
    flagHash: { type: String, required: true, select: false },
    hints: [{ type: String }],
    isPro: { type: Boolean, default: false },
    solvedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

challengeSchema.statics.hashFlag = function (flag) {
  return crypto.createHash('sha256').update(flag.trim()).digest('hex');
};

challengeSchema.methods.checkFlag = function (submittedFlag) {
  const hash = crypto.createHash('sha256').update(submittedFlag.trim()).digest('hex');
  return hash === this.flagHash;
};

export default mongoose.model('Challenge', challengeSchema);