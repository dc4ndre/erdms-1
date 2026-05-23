const express = require('express');
const router = express.Router();
const db = require('../db');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// UPLOAD document
router.post('/upload', upload.single('file'), (req, res) => {
  const { title, description, category, folder_id, uploaded_by, access } = req.body;
  const filename = req.file.filename;
  const filepath = req.file.path;
  db.query(
    'INSERT INTO documents (title, description, filename, filepath, category, folder_id, uploaded_by, access) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [title, description, filename, filepath, category, folder_id, uploaded_by, access || 'public'],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Document uploaded successfully' });
    }
  );
});

// GET public documents only ← MUST be before /:id
router.get('/public', (req, res) => {
  db.query("SELECT * FROM documents WHERE access = 'public'", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET all documents (admin)
router.get('/', (req, res) => {
  db.query('SELECT * FROM documents', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// UPDATE document metadata
router.put('/:id', (req, res) => {
  const { title, description, category, folder_id, access } = req.body;
  db.query(
    'UPDATE documents SET title=?, description=?, category=?, folder_id=?, access=? WHERE id=?',
    [title, description, category, folder_id, access, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Document updated successfully' });
    }
  );
});

// DELETE document
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM documents WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Document deleted successfully' });
  });
});

module.exports = router;