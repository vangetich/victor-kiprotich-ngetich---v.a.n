import express from 'express';
import { z } from 'zod';
import Profile from '../models/Profile.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

const craftEraSchema = z.object({
  period: z.string().min(4),
  title: z.string().min(2),
  focus: z.string().min(5),
  tools: z.array(z.string()).default([]),
  deliverable: z.string().min(2),
});

const profileUpdateSchema = z
  .object({
    availabilityStatus: z.string().min(2).max(120),
    tagline: z.string().min(5).max(200),
    philosophyHeading: z.string().min(5).max(200),
    bioParagraphs: z.array(z.string().min(5)),
    email: z.string().email(),
    location: z.string().min(2).max(120),
    craftEras: z.array(craftEraSchema),
  })
  .partial();

router.get('/', async (_req, res, next) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ error: 'Profile not seeded yet.' });
    res.json(profile);
  } catch (err) {
    next(err);
  }
});

router.patch('/', requireAuth, async (req, res, next) => {
  try {
    const parsed = profileUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
    }
    const profile = await Profile.findOneAndUpdate({}, parsed.data, {
      new: true,
      runValidators: true,
    });
    if (!profile) return res.status(404).json({ error: 'Profile not seeded yet.' });
    res.json(profile);
  } catch (err) {
    next(err);
  }
});

export default router;
