const PLACEHOLDER_MARKERS = [
  '<user>',
  '<password>',
  'replace_with_',
  'your_cloud_name',
  'your_api_key',
  'your_api_secret',
  'ChangeMeToStrongPassword',
];

export const isPlaceholderValue = (value) => {
  if (!value || typeof value !== 'string') return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return PLACEHOLDER_MARKERS.some((marker) => trimmed.includes(marker));
};

export const isCloudinaryConfigured = () =>
  !isPlaceholderValue(process.env.CLOUDINARY_CLOUD_NAME) &&
  !isPlaceholderValue(process.env.CLOUDINARY_API_KEY) &&
  !isPlaceholderValue(process.env.CLOUDINARY_API_SECRET);

export const validateRequiredEnv = () => {
  const issues = [];

  if (isPlaceholderValue(process.env.MONGODB_URI)) {
    issues.push('MONGODB_URI is missing or still uses a placeholder value.');
  }

  if (isPlaceholderValue(process.env.JWT_SECRET) || process.env.JWT_SECRET.trim().length < 32) {
    issues.push('JWT_SECRET must be set to a random secret of at least 32 characters.');
  }

  if (issues.length) {
    const err = new Error(`Server configuration invalid:\n- ${issues.join('\n- ')}`);
    err.code = 'ENV_INVALID';
    throw err;
  }

  if (!isCloudinaryConfigured()) {
    console.warn(
      'Warning: Cloudinary credentials are missing or placeholders. Direct HTTPS image URLs remain supported in /admin.'
    );
  }
};
