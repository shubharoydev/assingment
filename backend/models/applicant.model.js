import mongoose from 'mongoose';

const applicantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, trim: true },
  phone: { type: String, required: true },
  role: { type: String, required: true },
  resume: { type: String, required: true },
}, {
  timestamps: true,
});

export default mongoose.model('Applicant', applicantSchema);