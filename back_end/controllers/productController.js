const db = require('../config/db');
const path = require('path');
const fs = require('fs');

// Ambil semua produk (JOIN kategori dan stok)
const getAllProducts = (req, res) => {
  const query = `
    SELECT 
      p.id_produk,
      p.id_kategori,
      k.nama_kategori,
      p.nama_produk,
      p.kode_produk,
      p.foto_produk,
      p.tgl_register,
      IFNULL(SUM(s.jumlah_barang), 0) AS jumlah_barang,
      MAX(s.tgl_update) AS tgl_update
    FROM tbl_produk p
    LEFT JOIN tbl_kategori k ON p.id_kategori = k.id_kategori
    LEFT JOIN tbl_stok s ON p.id_produk = s.id_produk
    GROUP BY p.id_produk, p.id_kategori, k.nama_kategori, p.nama_produk, p.kode_produk, p.foto_produk, p.tgl_register
    ORDER BY p.id_produk DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error('❌ Gagal ambil produk:', err);
      return res.status(500).json({ error: 'Gagal ambil data produk.' });
    }
    res.json(results);
  });
};


// Ambil produk by ID
const getProductById = (req, res) => {
  const id = req.params.id;
  const query = `
    SELECT 
      p.*, 
      IFNULL(s.jumlah_barang, 0) AS jumlah_barang,
      s.tgl_update
    FROM tbl_produk p
    LEFT JOIN tbl_stok s ON p.id_produk = s.id_produk
    WHERE p.id_produk = ?
  `;
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('❌ Gagal ambil produk by ID:', err);
      return res.status(500).json({ error: 'Gagal ambil produk.' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan' });
    }
    res.json(results[0]);
  });
};

// Tambah produk + stok
const createProduct = (req, res) => {
  const { id_kategori, nama_produk, kode_produk, jumlah_barang } = req.body;
  const foto_produk = req.file ? req.file.filename : null;
  const tgl_register = new Date();
  const tgl_update = new Date();

  if (!id_kategori || !nama_produk || !kode_produk || !jumlah_barang || !foto_produk) {
    return res.status(400).json({ error: 'Semua field harus diisi.' });
  }

  const insertProductQuery = `
    INSERT INTO tbl_produk (id_kategori, nama_produk, kode_produk, foto_produk, tgl_register)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    insertProductQuery,
    [id_kategori, nama_produk, kode_produk, foto_produk, tgl_register],
    (err, result) => {
      if (err) {
        console.error('❌ Gagal tambah produk:', err);
        return res.status(500).json({ error: 'Gagal tambah produk.' });
      }

      const newProductId = result.insertId;

      const insertStokQuery = `
        INSERT INTO tbl_stok (id_produk, jumlah_barang, tgl_update)
        VALUES (?, ?, ?)
      `;

      db.query(insertStokQuery, [newProductId, jumlah_barang || 0, tgl_update], (err2) => {
        if (err2) {
          console.error('⚠️ Produk masuk, tapi gagal simpan stok:', err2);
          return res.status(500).json({ error: 'Produk disimpan, tapi stok gagal.' });
        }

        res.status(201).json({ message: '✅ Produk dan stok berhasil ditambahkan.' });
      });
    }
  );
};

// Update data produk (kategori, nama, kode)
const updateProduct = (req, res) => {
  const id = req.params.id;
  const { id_kategori, nama_produk, kode_produk } = req.body;
  const foto_produk = req.file ? req.file.filename : null;

  let updateQuery = `
    UPDATE tbl_produk
    SET id_kategori = ?, nama_produk = ?, kode_produk = ?
  `;
  const params = [id_kategori, nama_produk, kode_produk];

  if (foto_produk) {
    updateQuery += `, foto_produk = ?`;
    params.push(foto_produk);
  }

  updateQuery += ` WHERE id_produk = ?`;
  params.push(id);

  db.query(updateQuery, params, (err, result) => {
    if (err) {
      console.error('❌ Gagal update produk:', err);
      return res.status(500).json({ error: 'Gagal update produk.' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    }

    res.json({ message: '✅ Produk berhasil diupdate.' });
  });
};

// Update stok produk
const updateProductStock = (req, res) => {
  const id = req.params.id;
  const { jumlah_barang } = req.body;
  const tgl_update = new Date();

  if (jumlah_barang === undefined || isNaN(jumlah_barang)) {
    return res.status(400).json({ error: 'Jumlah barang harus berupa angka.' });
  }

  const checkQuery = `SELECT * FROM tbl_stok WHERE id_produk = ?`;

  db.query(checkQuery, [id], (err, result) => {
    if (err) {
      console.error('❌ Gagal cek stok:', err);
      return res.status(500).json({ error: 'Gagal cek stok.' });
    }

    if (result.length > 0) {
      const updateQuery = `
        UPDATE tbl_stok SET jumlah_barang = ?, tgl_update = ? WHERE id_produk = ?
      `;
      db.query(updateQuery, [jumlah_barang, tgl_update, id], (err2) => {
        if (err2) {
          console.error('❌ Gagal update stok:', err2);
          return res.status(500).json({ error: 'Gagal update stok.' });
        }
        res.json({ message: '✅ Stok berhasil diupdate.' });
      });
    } else {
      const insertQuery = `
        INSERT INTO tbl_stok (id_produk, jumlah_barang, tgl_update)
        VALUES (?, ?, ?)
      `;
      db.query(insertQuery, [id, jumlah_barang, tgl_update], (err3) => {
        if (err3) {
          console.error('❌ Gagal tambah stok:', err3);
          return res.status(500).json({ error: 'Gagal tambah stok.' });
        }
        res.json({ message: '✅ Stok berhasil ditambahkan.' });
      });
    }
  });
};

// Hapus produk + stok + gambar
const deleteProduct = (req, res) => {
  const id = req.params.id;

  const selectQuery = `SELECT foto_produk FROM tbl_produk WHERE id_produk = ?`;
  db.query(selectQuery, [id], (err, results) => {
    if (err) {
      console.error('❌ Gagal ambil gambar:', err);
      return res.status(500).json({ error: 'Gagal ambil data gambar.' });
    }

    if (results.length > 0) {
      const filename = results[0].foto_produk;
      const imagePath = path.join(__dirname, '..', 'public', 'images', filename);

      fs.unlink(imagePath, (err) => {
        if (err) console.warn('⚠️ Gagal hapus gambar (mungkin tidak ada):', err);
      });
    }

    const deleteStokQuery = `DELETE FROM tbl_stok WHERE id_produk = ?`;
    db.query(deleteStokQuery, [id], (err2) => {
      if (err2) {
        console.error('❌ Gagal hapus stok:', err2);
        return res.status(500).json({ error: 'Gagal hapus stok.' });
      }

      const deleteProductQuery = `DELETE FROM tbl_produk WHERE id_produk = ?`;
      db.query(deleteProductQuery, [id], (err3) => {
        if (err3) {
          console.error('❌ Gagal hapus produk:', err3);
          return res.status(500).json({ error: 'Gagal hapus produk.' });
        }

        res.json({ message: '🗑️ Produk berhasil dihapus.' });
      });
    });
  });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  updateProductStock,
  deleteProduct,
};
