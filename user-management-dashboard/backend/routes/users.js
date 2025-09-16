const express = require('express');
const router = express.Router();
const db = require('../database');

// Helper: basic email validation
function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// GET all users
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM users ORDER BY id DESC';
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: 'error', error: err.message });
    res.json({ message: 'success', data: rows });
  });
});

// GET user by id
router.get('/:id', (req, res) => {
  const sql = 'SELECT * FROM users WHERE id = ?';
  db.get(sql, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ message: 'error', error: err.message });
    if (!row) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'success', data: row });
  });
});

// POST create user
router.post('/', (req, res) => {
  const { name, email, phone, role } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'Name and email are required' });
  if (!isValidEmail(email)) return res.status(400).json({ message: 'Invalid email format' });

  const sql = 'INSERT INTO users (name, email, phone, role) VALUES (?, ?, ?, ?)';
  db.run(sql, [name, email, phone || '', role || 'user'], function (err) {
    if (err) {
      if (err.message && err.message.includes('UNIQUE constraint')) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      return res.status(500).json({ message: 'error', error: err.message });
    }
    const newId = this.lastID;
    db.get('SELECT * FROM users WHERE id = ?', [newId], (err2, row) => {
      if (err2) return res.status(500).json({ message: 'error', error: err2.message });
      res.status(201).json({ message: 'User created', data: row });
    });
  });
});

// PUT update user
router.put('/:id', (req, res) => {
  const { name, email, phone, role } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'Name and email are required' });
  if (!isValidEmail(email)) return res.status(400).json({ message: 'Invalid email format' });

  const sql = 'UPDATE users SET name = ?, email = ?, phone = ?, role = ? WHERE id = ?';
  db.run(sql, [name, email, phone || '', role || 'user', req.params.id], function (err) {
    if (err) {
      if (err.message && err.message.includes('UNIQUE constraint')) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      return res.status(500).json({ message: 'error', error: err.message });
    }
    if (this.changes === 0) return res.status(404).json({ message: 'User not found' });
    db.get('SELECT * FROM users WHERE id = ?', [req.params.id], (err2, row) => {
      if (err2) return res.status(500).json({ message: 'error', error: err2.message });
      res.json({ message: 'User updated', data: row });
    });
  });
});

// DELETE user
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM users WHERE id = ?';
  db.run(sql, [req.params.id], function (err) {
    if (err) return res.status(500).json({ message: 'error', error: err.message });
    if (this.changes === 0) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  });
});

module.exports = router;
