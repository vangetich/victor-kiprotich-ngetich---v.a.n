import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from '../config/cloudinary.js';

const router = express.Router();

// Upload a single hero image
router.post('/single', requireAuth, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided.' });
    }
    const uploaded = await uploadBufferToCloudinary(req.file.buffer, 'van-portfolio/heroes');
    res.status(201).json(uploaded);
  } catch (err) {
    next(err);
  }
});

// Upload up to 3 staggered gallery images in parallel
router.post('/gallery', requireAuth, upload.array('images', 3), async (req, res, next) => {
  try {
    if (!req.files?.length) {
      return res.status(400).json({ error: 'Please select 1 to 3 image files.' });
    }
    const uploaded = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer, 'van-portfolio/gallery'))
    );
    res.status(201).json({ images: uploaded });
  } catch (err) {
    next(err);
  }
});

// Delete an uploaded image if removed from the form before saving
router.delete('/', requireAuth, async (req, res, next) => {
  try {
    const { publicId } = req.body || {};
    if (!publicId || typeof publicId !== 'string') {
      return res.status(400).json({ error: 'publicId is required.' });
    }
    if (!publicId.startsWith('van-portfolio/')) {
      return res.status(403).json({ error: 'Unauthorized asset scope.' });
    }
    await deleteFromCloudinary(publicId);
    res.json({ deleted: true, publicId });
  } catch (err) {
    next(err);
  }
});

export default router;
