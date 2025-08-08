// controllers/userController.js
const db = require('../config/db');

// Ambil semua user
exports.getAllUsers = (req, res) => {
  db.query('SELECT * FROM tbl_user', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Ambil user by ID
exports.getUserById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM tbl_user WHERE id_user = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0]);
  });
};

// Tambah user
exports.createUser = (req, res) => {
  const { nama_user } = req.body;
  db.query('INSERT INTO tbl_user (nama_user) VALUES (?)', [nama_user], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'User berhasil ditambahkan', id: result.insertId });
  });
};

// Update user
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { nama_user } = req.body;
  db.query('UPDATE tbl_user SET nama_user = ? WHERE id_user = ?', [nama_user, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User berhasil diperbarui' });
  });
};

// Hapus user
exports.deleteUser = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM tbl_user WHERE id_user = ?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User berhasil dihapus' });
  });
};

// Login hanya berdasarkan nama_user
exports.loginUser = (req, res) => {
  const { nama_user } = req.body;

  if (!nama_user) {
    return res.status(400).json({ message: "Nama user wajib diisi" });
  }

  const query = "SELECT * FROM tbl_user WHERE nama_user = ?";
  db.query(query, [nama_user], (err, results) => {
    if (err) return res.status(500).json({ error: err });

    if (results.length === 0) {
      return res.status(404).json({ message: "User tidak ditemukan" });
    }

    res.json({
      message: "Login berhasil",
      user: results[0]
    });
  });
};

