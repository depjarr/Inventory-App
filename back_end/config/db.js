const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // kosong karena kamu tidak pakai password
  database: 'db_inventory'
});

db.connect((err) => {
  if (err) {
    console.error('Koneksi ke database gagal:', err.stack);
    return;
  }
  console.log('Terhubung ke database');
});

module.exports = db;
