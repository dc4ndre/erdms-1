const express = require('express');
const router = express.Router();
const db = require('../db');

// CREATE folder
router.post('/', (req, res) => {
  const { name, created_by, access } = req.body;
  db.query(
    'INSERT INTO folders (name, created_by, access) VALUES (?, ?, ?)',
    [name, created_by, access || 'public'],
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

// GET public folders only (for users)
router.get('/public', (req, res) => {
  db.query("SELECT * FROM folders WHERE access = 'public'", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// RENAME and update access
router.put('/:id', (req, res) => {
  const { name, access } = req.body;
  db.query(
    'UPDATE folders SET name=?, access=? WHERE id=?',
    [name, access, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Folder updated successfully' });
    }
  );
});

// DELETE folder
router.delete('/:id', (req, res) => {
  // First remove folder reference from documents
  db.query(
    'UPDATE documents SET folder_id = NULL WHERE folder_id = ?',
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      // Then delete the folder
      db.query('DELETE FROM folders WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Folder deleted successfully' });
      });
    }
  );
});

module.exports = router;