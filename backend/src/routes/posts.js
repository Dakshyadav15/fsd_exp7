import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// GET /api/posts - Get all posts (public)
router.get('/', (req, res) => {
  const { search, limit = 10, page = 1 } = req.query;

  let posts = [...db.posts];

  if (search) {
    const q = search.toLowerCase();
    posts = posts.filter(p =>
      p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
    );
  }

  const total = posts.length;
  const startIndex = (page - 1) * limit;
  const paginated = posts.slice(startIndex, startIndex + parseInt(limit));

  res.json({
    posts: paginated,
    total,
    page: parseInt(page),
    totalPages: Math.ceil(total / limit)
  });
});

// GET /api/posts/:id - Get single post (public)
router.get('/:id', (req, res) => {
  const post = db.posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  res.json(post);
});

// POST /api/posts - Create post (protected)
router.post('/', authenticate, (req, res) => {
  const { title, body } = req.body;

  if (!title || !body) {
    return res.status(400).json({ error: 'Title and body are required.' });
  }

  if (title.length < 3) {
    return res.status(400).json({ error: 'Title must be at least 3 characters.' });
  }

  const newPost = {
    id: uuidv4(),
    title,
    body,
    userId: req.user.id,
    author: req.user.name,
    createdAt: new Date().toISOString()
  };

  db.posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT /api/posts/:id - Update post (protected, owner only)
router.put('/:id', authenticate, (req, res) => {
  const postIndex = db.posts.findIndex(p => p.id === req.params.id);
  if (postIndex === -1) return res.status(404).json({ error: 'Post not found.' });

  const post = db.posts[postIndex];
  if (post.userId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'You can only edit your own posts.' });
  }

  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ error: 'Title and body are required.' });
  }

  db.posts[postIndex] = {
    ...post,
    title,
    body,
    updatedAt: new Date().toISOString()
  };

  res.json(db.posts[postIndex]);
});

// DELETE /api/posts/:id - Delete post (protected, owner only)
router.delete('/:id', authenticate, (req, res) => {
  const postIndex = db.posts.findIndex(p => p.id === req.params.id);
  if (postIndex === -1) return res.status(404).json({ error: 'Post not found.' });

  const post = db.posts[postIndex];
  if (post.userId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'You can only delete your own posts.' });
  }

  db.posts.splice(postIndex, 1);
  res.status(204).send();
});

export default router;
