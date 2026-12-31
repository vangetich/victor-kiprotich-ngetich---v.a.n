import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true },
    scope: {
      type: String,
      required: true,
      enum: ['UI/UX Design', 'MERN Web App', 'Design Audit', 'Consultation'],
    },
    budgetRange: { type: String, trim: true, default: 'To be discussed' },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    status: {
      type: String,
      enum: ['new', 'read', 'replied'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Inquiry', inquirySchema);
