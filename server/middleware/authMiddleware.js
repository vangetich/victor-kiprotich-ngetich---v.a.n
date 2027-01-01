import jwt from 'jsonwebtoken';

export const requireAuth = (req, res, next) => {
  const token = req.cookies?.van_token;
  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(503).json({ error: 'Authentication service is not configured.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.adminId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid.' });
  }
};
