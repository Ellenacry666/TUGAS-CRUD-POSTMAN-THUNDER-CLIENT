const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'genexmart' // ✅ DATABASE BARU
});

db.connect(err => {
  if (err) {
    console.error('❌ Koneksi MySQL gagal:', err.message);
    return;
  }
  console.log('✅ MySQL terhubung ke database genexmart'); // ✅ FIX
});

module.exports = db;
