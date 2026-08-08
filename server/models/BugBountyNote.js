import mongoose from 'mongoose';

const bugBountyNoteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    target: { type: String, required: true },
    finding: { type: String, required: true },
    severity: {
      type: String,
      enum: ['info', 'low', 'medium', 'high', 'critical'],
      default: 'low',
    },
    status: {
      type: String,
      enum: ['draft', 'submitted', 'triaged', 'accepted', 'duplicate', 'rejected', 'resolved'],
      default: 'draft',
    },
    evidence: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('BugBountyNote', bugBountyNoteSchema);