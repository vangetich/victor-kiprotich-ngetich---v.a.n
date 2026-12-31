import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Design Systems', 'Product UI/UX', 'Bespoke Web', 'Full-Stack'],
    },
    year: { type: String, required: true },
    role: { type: String, required: true },
    timeline: { type: String, required: true },
    coreOutcome: { type: String, required: true },
    summary: { type: String, required: true },
    challenge: { type: String, required: true },
    uxApproach: { type: String, required: true },
    architecture: { type: String, required: true },
    impact: { type: String, required: true },
    metrics: [{ label: String, value: String }],
    techStack: [{ type: String, trim: true }],
    heroImage: { type: String, required: true },
    galleryImages: {
      type: [String],
      validate: {
        validator: (arr) => arr.length <= 3,
        message: 'Gallery supports up to 3 staggered frames.',
      },
      default: [],
    },
    liveUrl: { type: String, default: '' },
    repoUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.index({ order: 1, createdAt: -1 });

export default mongoose.model('Project', projectSchema);
