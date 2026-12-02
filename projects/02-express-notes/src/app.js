import express from 'express';
import { createLimiter } from './rate-limiter.js';

export function createApp({ now = Date.now } = {}) {
  const app = express();
  const limiter = createLimiter({ now });
  const notes = [];
  let nextId = 1;
  app.use(express.json());
  // x-user-id is an exercise identity, NOT production authentication.
  app.use('/notes', (req, res, next) => {
    if (!req.get('x-user-id')?.trim()) return res.status(401).json({ error: 'USER_REQUIRED' });
    next();
  });
  app.get('/notes', (req, res) => {
    res.json({ items: notes.filter(n => n.userId === req.get('x-user-id')) });
  });
  app.post('/notes', (req, res) => {
    const userId = req.get('x-user-id');
    // The limiter is supplied above. Finish integration according to README.
    if (typeof req.body?.text !== 'string' || !req.body.text.trim()) {
      return res.status(400).json({ error: 'INVALID_TEXT' });
    }
    const item = { id: String(nextId++), userId, text: req.body.text.trim() };
    notes.push(item);
    res.status(201).json({ item });
  });
  app.use((req, res) => res.status(404).json({ error: 'NOT_FOUND' }));
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'INVALID_JSON' });
    res.status(500).json({ error: 'INTERNAL_ERROR' });
  });
  return app;
}
