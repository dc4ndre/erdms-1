const express = require('express');
const router = express.Router();
const db = require('../db');

// LOG an action
router.post('/', (req, res) => {
  const { user_id, action } = req.body;
  db.query(
    'INSERT INTO logs (user_id, action) VALUES (?, ?)',
    [user_id, action],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Log recorded' });
    }
  );
});

// GET all logs (admin only)
router.get('/', (req, res) => {
  db.query(
    'SELECT logs.*, users.name FROM logs JOIN users ON logs.user_id = users.id ORDER BY logs.created_at DESC',
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

module.exports = router;