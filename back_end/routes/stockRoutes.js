const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');

// Ambil semua stok
router.get('/', stockController.getAllStok);

// Ambil stok berdasarkan id_produk
router.get('/:id_produk', stockController.getStokByProductId);

// Tambah stok
router.post('/', stockController.createStok);

// Update stok berdasarkan id_produk
router.put('/:id_produk', stockController.updateStok);

module.exports = router;
