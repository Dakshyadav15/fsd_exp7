import express from 'express';
import db from '../db.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// GET /api/users - Get all users (protected)
router.get('/', authenticate, (req, res) => {
  const users = db.users.map(({ password, ...user }) => user);
  res.json(users);
});

// GET /api/users/:id - Get single user (protected)
router.get('/:id', authenticate, (req, res) => {
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  const { password, ...safeUser } = user;
  res.json(safeUser);
});

export default router;
