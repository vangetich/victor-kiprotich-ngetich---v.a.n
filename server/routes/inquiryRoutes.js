import express from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import Inquiry from '../models/Inquiry.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { inquiryLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

const inquirySchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  scope: z.enum(['UI/UX Design', 'MERN Web App', 'Design Audit', 'Consultation']),
  budgetRange: z.string().max(80).optional(),
  message: z.string().min(10).max(3000),
});

router.post('/', inquiryLimiter, async (req, res, next) => {
  try {
    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Please complete all required fields cleanly.' });
    }
    const inquiry = await Inquiry.create(parsed.data);
    res.status(201).json({ id: inquiry._id, message: 'Inquiry received. Victor will respond shortly.' });
  } catch (err) {
    next(err);
  }
});

router.get('/', requireAuth, async (_req, res, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid inquiry ID.' });
    }
    const statusSchema = z.object({ status: z.enum(['new', 'read', 'replied']) });
    const parsed = statusSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'Invalid status.' });

    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status: parsed.data.status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Inquiry not found.' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid inquiry ID.' });
    }
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Inquiry not found.' });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
