import express from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import Project from '../models/Project.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

const projectPayloadSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  category: z.enum(['Design Systems', 'Product UI/UX', 'Bespoke Web', 'Full-Stack']),
  year: z.string().min(4),
  role: z.string().min(2),
  timeline: z.string().min(2),
  coreOutcome: z.string().min(2),
  summary: z.string().min(10),
  challenge: z.string().min(10),
  uxApproach: z.string().min(10),
  architecture: z.string().min(10),
  impact: z.string().min(10),
  metrics: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  techStack: z.array(z.string()).default([]),
  heroImage: z.string().url(),
  galleryImages: z.array(z.string().url()).max(3).optional(),
  liveUrl: z.string().optional().default(''),
  repoUrl: z.string().optional().default(''),
  featured: z.boolean().optional().default(false),
  order: z.number().int().optional().default(0),
});

router.get('/', async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug.toLowerCase() });
    if (!project) return res.status(404).json({ error: 'Project not found.' });

    const all = await Project.find().sort({ order: 1, createdAt: -1 }).select('slug title category');
    const idx = all.findIndex((p) => p.slug === project.slug);
    const prev = all.length > 1 && idx !== -1 ? (idx > 0 ? all[idx - 1] : all[all.length - 1]) : null;
    const nextProject = all.length > 1 && idx !== -1 ? (idx < all.length - 1 ? all[idx + 1] : all[0]) : null;

    res.json({ project, adjacent: prev && nextProject ? { prev, next: nextProject } : null });
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const parsed = projectPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
    }
    const created = await Project.create(parsed.data);
    res.status(201).json(created);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Project slug already exists.' });
    next(err);
  }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid project ID.' });
    }
    const parsed = projectPayloadSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
    }
    const updated = await Project.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Project not found.' });
    res.json(updated);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Project slug already exists.' });
    next(err);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid project ID.' });
    }
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Project not found.' });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
