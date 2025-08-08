// routes/categoryRoutes.js
const express = require('express');
const router = express.Router();

const {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');

// Route untuk menampilkan semua kategori
router.get('/', getAllCategories);

// Route untuk menambah kategori baru
router.post('/', createCategory);

// Route untuk mengupdate kategori berdasarkan ID
router.put('/:id', updateCategory);

// Route untuk menghapus kategori berdasarkan ID
router.delete('/:id', deleteCategory);

module.exports = router;
