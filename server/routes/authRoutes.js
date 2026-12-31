import express from 'express';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import AdminUser from '../models/AdminUser.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

router.post('/login', authLimiter, async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Valid email and password are required.' });
    }

    const admin = await AdminUser.findOne({ email: parsed.data.email.toLowerCase() });
    if (!admin || !(await admin.comparePassword(parsed.data.password))) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.cookie('van_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ authenticated: true, email: admin.email });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (_req, res) => {
  res.clearCookie('van_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });
  res.json({ authenticated: false });
});

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const admin = await AdminUser.findById(req.adminId).select('email');
    if (!admin) return res.status(401).json({ error: 'Not authorized.' });
    res.json({ authenticated: true, email: admin.email });
  } catch (err) {
    next(err);
  }
});

export default router;
