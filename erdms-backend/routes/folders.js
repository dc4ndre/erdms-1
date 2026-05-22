const express = require('express');
const router = express.Router();
const db = require('../db');

// CREATE folder
router.post('/', (req, res) => {
  const { name, created_by } = req.body;
  db.query(
    'INSERT INTO folders (name, created_by) VALUES (?, ?)',
    [name, created_by],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Folder created successfully' });
    }
  );
});

// GET all folders
router.get('/', (req, res) => {
  db.query('SELECT * FROM folders', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// RENAME folder
router.put('/:id', (req, res) => {
  const { name } = req.body;
  db.query(
    'UPDATE folders SET name=? WHERE id=?',
    [name, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Folder renamed successfully' });
    }
  );
});

// DELETE folder
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM folders WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Folder deleted successfully' });
  });
});

module.exports = router;