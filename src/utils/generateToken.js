import jwt from 'jsonwebtoken';

// A token is a signed "ID card" the client sends with each request
export default (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
