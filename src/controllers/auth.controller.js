import bcrypt from 'bcryptjs';
import User from '../models/user.model.js';
import generateToken from '../utils/generateToken.js';

export const register = async (req, res) => {
  const { name, email, password } = req.body || {};
  // "role" is not read from the body, so nobody can make themselves admin
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: generateToken(user._id) });
};

export const login = async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
  const ok = user && (await bcrypt.compare(String(password), user.password));
  if (!ok) return res.status(401).json({ message: 'Wrong email or password' });

  res.json({ token: generateToken(user._id) });
};
