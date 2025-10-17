import mongoose from 'mongoose';

const grievanceSchema = new mongoose.Schema({
  grievanceId: { type: String, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  category: String,
  title: String,
  description: String,
  attachments: [String],
  status: { type: String, default: 'Submitted' },
  resolutionNote: String,
  assignedDepartment: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Grievance', grievanceSchema);
