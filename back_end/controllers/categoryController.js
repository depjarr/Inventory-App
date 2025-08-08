// controllers/categoryController.js
const db = require('../config/db.js');

// Get all categories (urutan berdasarkan id paling lama dulu)
exports.getAllCategories = (req, res) => {
  db.query('SELECT * FROM tbl_kategori ORDER BY id_kategori ASC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};


// Create new category
exports.createCategory = (req, res) => {
  const { nama_kategori } = req.body;
  db.query('INSERT INTO tbl_kategori (nama_kategori) VALUES (?)', [nama_kategori], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, nama_kategori });
  });
};

// Update category by id
exports.updateCategory = (req, res) => {
  const { id } = req.params;
  const { nama_kategori } = req.body;
  db.query('UPDATE tbl_kategori SET nama_kategori = ? WHERE id_kategori = ?', [nama_kategori, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Kategori berhasil diupdate' });
  });
};

// Delete category by id
exports.deleteCategory = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tbl_kategori WHERE id_kategori = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Kategori berhasil dihapus' });
  });
};
