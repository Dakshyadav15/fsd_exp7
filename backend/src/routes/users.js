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

// DELETE /api/users/:id - Delete a user (protected, admin only)
router.delete('/:id', authenticate, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only admins can delete users.' });
  }

  const userIndex = db.users.findIndex(u => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found.' });
  }

  db.users.splice(userIndex, 1);
  res.status(204).send();
});

export default router;
