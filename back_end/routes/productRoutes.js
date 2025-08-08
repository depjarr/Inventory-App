// productRoutes.js (revisi ringan, bukan wajib)

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const multer = require('multer');
const path = require('path');

// Konfigurasi multer untuk menyimpan gambar
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'public', 'images')); // path absolut
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const random = Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    const sanitized = file.originalname
      .replace(ext, '')
      .replace(/\s+/g, '-')
      .replace(/[^a-zA-Z0-9\-]/g, '');
    cb(null, `${sanitized}-${timestamp}-${random}${ext}`);
  }
});

// Validasi ekstensi file
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diizinkan!'), false);
  }
};

const upload = multer({ storage, fileFilter });

// Routes produk
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', upload.single('foto_produk'), productController.createProduct);
router.put('/:id', upload.single('foto_produk'), productController.updateProduct);
router.put('/:id/update-stock', productController.updateProductStock);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
