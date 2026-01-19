const express = require('express');
const router = express.Router();
const db = require('../config/db');

/**
 * =======================
 * READ - Ambil semua order (khusus Alat Kebersihan)
 * =======================
 * GET /api/orders
 */
router.get('/', (req, res) => {
  const sql = `
    SELECT 
      o.ORDER_ID,
      o.ORDER_DATE,
      c.CUST_NAME,
      p.PRODUCT_NAME,
      od.QTY,
      od.PRICE,
      pc.CATEGORY
    FROM orders o
    JOIN customers c ON o.CUST_ID = c.CUST_ID
    JOIN order_details od ON o.ORDER_ID = od.ORDER_ID
    JOIN products p ON od.PRODUCT_ID = p.PRODUCT_ID
    JOIN product_categories pc ON p.CATEGORY_ID = pc.CATEGORY_ID
    WHERE p.CATEGORY_ID = 'AB'
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('❌ Query Error:', err);
      return res.status(500).json({ message: 'Gagal mengambil data order' });
    }

    res.json(results);
  });
});

/**
 * =======================
 * READ BY ID
 * =======================
 * GET /api/orders/:id
 */
router.get('/:id', (req, res) => {
  const sql = `
    SELECT 
      o.ORDER_ID,
      o.ORDER_DATE,
      c.CUST_NAME,
      p.PRODUCT_NAME,
      od.QTY,
      od.PRICE,
      pc.CATEGORY
    FROM orders o
    JOIN customers c ON o.CUST_ID = c.CUST_ID
    JOIN order_details od ON o.ORDER_ID = od.ORDER_ID
    JOIN products p ON od.PRODUCT_ID = p.PRODUCT_ID
    JOIN product_categories pc ON p.CATEGORY_ID = pc.CATEGORY_ID
    WHERE o.ORDER_ID = ? AND p.CATEGORY_ID = 'AB'
  `;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      console.error('❌ Query Error:', err);
      return res.status(500).json({ message: 'Gagal mengambil data order' });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: 'Order tidak ditemukan' });
    }

    res.json(results);
  });
});

/**
 * =======================
 * CREATE ORDER (Alat Kebersihan)
 * =======================
 * POST /api/orders
 */
router.post('/', (req, res) => {
  const { ORDER_ID, CUST_ID, PRODUCT_ID, QTY, PRICE } = req.body;

  if (!ORDER_ID || !CUST_ID || !PRODUCT_ID || !QTY || !PRICE) {
    return res.status(400).json({ message: 'Data order tidak lengkap' });
  }

  // Pastikan produk kategori AB
  const checkProduct = `
    SELECT * FROM products
    WHERE PRODUCT_ID = ? AND CATEGORY_ID = 'AB'
  `;

  db.query(checkProduct, [PRODUCT_ID], (err, product) => {
    if (err) return res.status(500).json(err);
    if (product.length === 0) {
      return res.status(400).json({ message: 'Produk bukan kategori Alat Kebersihan' });
    }

    // Insert ke orders
    const insertOrder = `
      INSERT INTO orders (ORDER_ID, CUST_ID, ORDER_DATE)
      VALUES (?, ?, NOW())
    `;

    db.query(insertOrder, [ORDER_ID, CUST_ID], (err) => {
      if (err) return res.status(500).json(err);

      // Insert ke order_details
      const insertDetail = `
        INSERT INTO order_details (ORDER_ID, PRODUCT_ID, QTY, PRICE)
        VALUES (?, ?, ?, ?)
      `;

      db.query(insertDetail, [ORDER_ID, PRODUCT_ID, QTY, PRICE], (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: 'Order Alat Kebersihan berhasil ditambahkan' });
      });
    });
  });
});

/**
 * =======================
 * UPDATE ORDER
 * =======================
 * PUT /api/orders/:id
 */
router.put('/:id', (req, res) => {
  const { QTY, PRICE } = req.body;

  const sql = `
    UPDATE order_details od
    JOIN products p ON od.PRODUCT_ID = p.PRODUCT_ID
    SET od.QTY = ?, od.PRICE = ?
    WHERE od.ORDER_ID = ? AND p.CATEGORY_ID = 'AB'
  `;

  db.query(sql, [QTY, PRICE, req.params.id], (err, result) => {
    if (err) {
      console.error('❌ Update Error:', err);
      return res.status(500).json({ message: 'Gagal update order' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order tidak ditemukan atau bukan Alat Kebersihan' });
    }

    res.json({ message: 'Order berhasil diupdate' });
  });
});

/**
 * =======================
 * DELETE ORDER
 * =======================
 * DELETE /api/orders/:id
 */
router.delete('/:id', (req, res) => {
  // Hapus detail dulu
  const deleteDetails = `
    DELETE od FROM order_details od
    JOIN products p ON od.PRODUCT_ID = p.PRODUCT_ID
    WHERE od.ORDER_ID = ? AND p.CATEGORY_ID = 'AB'
  `;

  db.query(deleteDetails, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Order tidak ditemukan atau bukan kategori Alat Kebersihan' });
    }

    // Hapus dari orders
    const deleteOrder = `DELETE FROM orders WHERE ORDER_ID = ?`;
    db.query(deleteOrder, [req.params.id], (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: 'Order Alat Kebersihan berhasil dihapus' });
    });
  });
});

module.exports = router;
