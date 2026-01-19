const express = require('express');
const db = require('../config/db');
const router = express.Router();

/**
 * GET semua kategori
 * URL: /api/category
 */
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM product_categories';
  db.query(sql, (err, result) => {
    if (err) {
      console.error('SQL Error:', err);
      return res.status(500).json({ message: 'Gagal mengambil kategori' });
    }
    res.json(result);
  });
});

/**
 * GET produk berdasarkan kategori
 * URL: /api/category/:nama
 */
router.get('/:nama', (req, res) => {
  const namaKategori = req.params.nama;

  const sql = `
    SELECT  
      p.PRODUCT_ID,
      p.PRODUCT_NAME,
      p.PRICE,
      p.STOCK,
      pc.CATEGORY
    FROM products p
    JOIN product_categories pc
      ON p.CATEGORY_ID = pc.CATEGORY_ID
    WHERE LOWER(pc.CATEGORY) = LOWER(?)
  `;

  db.query(sql, [namaKategori], (err, result) => {
    if (err) {
      console.error('SQL Error:', err);
      return res.status(500).json({ message: 'Gagal mengambil produk' });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan untuk kategori ini' });
    }

    res.json(result);
  });
});

module.exports = router;
