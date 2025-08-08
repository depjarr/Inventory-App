const db = require('../config/db');

// Ambil semua stok
exports.getAllStok = (req, res) => {
  const query = `
    SELECT 
      s.id_stok,
      s.id_produk,
      p.nama_produk,
      k.nama_kategori,
      s.jumlah_barang,
      s.tgl_update
    FROM tbl_stok s
    LEFT JOIN tbl_produk p ON s.id_produk = p.id_produk
    LEFT JOIN tbl_kategori k ON p.id_kategori = k.id_kategori
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Ambil stok berdasarkan ID produk
exports.getStokByProductId = (req, res) => {
  const { id_produk } = req.params;
  const query = `
    SELECT 
      s.id_stok,
      s.id_produk,
      p.nama_produk,
      k.nama_kategori,
      s.jumlah_barang,
      s.tgl_update
    FROM tbl_stok s
    LEFT JOIN tbl_produk p ON s.id_produk = p.id_produk
    LEFT JOIN tbl_kategori k ON p.id_kategori = k.id_kategori
    WHERE s.id_produk = ?
  `;
  db.query(query, [id_produk], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Stok tidak ditemukan' });
    res.json(results[0]);
  });
};

// Tambah stok (jika belum ada)
exports.createStok = (req, res) => {
  const { id_produk, jumlah_barang, tgl_update } = req.body;

  if (!id_produk || !jumlah_barang || !tgl_update) {
    return res.status(400).json({ error: 'Semua data harus diisi.' });
  }

  const query = `
    INSERT INTO tbl_stok (id_produk, jumlah_barang, tgl_update)
    VALUES (?, ?, ?)
  `;
  db.query(query, [id_produk, jumlah_barang, tgl_update], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Stok berhasil ditambahkan' });
  });
};

// Update stok berdasarkan id_produk
exports.updateStok = (req, res) => {
  const { id_produk } = req.params;
  const { jumlah_barang, tgl_update } = req.body;

  if (!jumlah_barang || !tgl_update) {
    return res.status(400).json({ error: 'Jumlah dan tanggal wajib diisi.' });
  }

  const query = `
    UPDATE tbl_stok 
    SET jumlah_barang = ?, tgl_update = ?
    WHERE id_produk = ?
  `;
  db.query(query, [jumlah_barang, tgl_update, id_produk], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Stok tidak ditemukan untuk produk ini' });
    }

    res.json({ message: 'Stok berhasil diperbarui' });
  });
};
