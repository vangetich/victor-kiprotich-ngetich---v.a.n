import { v2 as cloudinary } from 'cloudinary';
import { isCloudinaryConfigured } from './env.js';

const ensureConfigured = () => {
  if (!isCloudinaryConfigured()) {
    const err = new Error(
      'Cloudinary is not configured. Add CLOUDINARY_* keys to server/.env or paste a direct HTTPS image URL.'
    );
    err.status = 503;
    throw err;
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
};

export { isCloudinaryConfigured };

export const uploadBufferToCloudinary = (buffer, folder = 'van-portfolio/projects') =>
  new Promise((resolve, reject) => {
    try {
      ensureConfigured();
    } catch (err) {
      return reject(err);
    }

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [{ width: 1800, crop: 'limit', quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
        });
      }
    );
    stream.end(buffer);
  });

export const deleteFromCloudinary = (publicId) => {
  ensureConfigured();
  return cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
};

export default cloudinary;
