import mongoose from 'mongoose';

const craftEraSchema = new mongoose.Schema(
  {
    period: { type: String, required: true },
    title: { type: String, required: true },
    focus: { type: String, required: true },
    tools: [{ type: String }],
    deliverable: { type: String, required: true },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    monogram: { type: String, default: 'V.A.N' },
    roleTitle: { type: String, required: true },
    tagline: { type: String, required: true },
    yearsExperience: { type: Number, default: 17 },
    location: { type: String, default: 'Nairobi, Kenya (EAT)' },
    education: { type: String, default: 'BSc IT, Edith Cowan University' },
    email: { type: String, required: true },
    availabilityStatus: { type: String, default: 'Available for Select Projects' },
    philosophyHeading: { type: String, required: true },
    bioParagraphs: [{ type: String }],
    craftEras: [craftEraSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);
