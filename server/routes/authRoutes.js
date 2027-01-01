import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import AdminUser from '../models/AdminUser.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(10, 'New password must be at least 10 characters.').max(128),
});

const getCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
});

router.post('/login', authLimiter, async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      return res.status(503).json({ error: 'Authentication service is not configured.' });
    }

    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Valid email and password are required.' });
    }

    const email = parsed.data.email.toLowerCase();
    const admin = await AdminUser.findOne({ email });
    if (!admin || !(await admin.comparePassword(parsed.data.password))) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.cookie('van_token', token, {
      ...getCookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ authenticated: true, email: admin.email });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (_req, res) => {
  res.clearCookie('van_token', getCookieOptions());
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

router.post('/change-password', requireAuth, authLimiter, async (req, res, next) => {
  try {
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || 'Invalid password update request.';
      return res.status(400).json({ error: msg });
    }

    const admin = await AdminUser.findById(req.adminId);
    if (!admin) return res.status(401).json({ error: 'Not authorized.' });

    const matches = await admin.comparePassword(parsed.data.currentPassword);
    if (!matches) {
      return res.status(401).json({ error: 'Current password is incorrect.' });
    }

    if (parsed.data.currentPassword === parsed.data.newPassword) {
      return res.status(400).json({ error: 'New password must differ from current password.' });
    }

    admin.passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await admin.save();

    res.json({ updated: true, message: 'Admin password updated.' });
  } catch (err) {
    next(err);
  }
});

export default router;
