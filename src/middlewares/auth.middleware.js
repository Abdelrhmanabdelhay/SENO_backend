import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

// A middleware runs BEFORE the controller
export const protect = async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Please log in' });

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }

  req.user = await User.findById(decoded.id);
  if (!req.user) return res.status(401).json({ message: 'User not found' });
  next(); // continue to the next function
};

export const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
  next();
};
