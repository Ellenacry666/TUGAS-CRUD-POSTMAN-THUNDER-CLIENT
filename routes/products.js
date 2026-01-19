const express = require('express');
const router = express.Router();
const db = require('../config/db');

/**
 * =======================
 * GET PRODUCTS BY CATEGORY (AB)
 * =======================
 */
router.get('/category/:categoryId', (req, res) => {
  const sql = `SELECT * FROM products WHERE CATEGORY_ID = ?`;

  db.query(sql, [req.params.categoryId], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

/**
 * =======================
 * GET PRODUCT BY ID
 * =======================
 */
router.get('/:id', (req, res) => {
  const sql = `SELECT * FROM products WHERE PRODUCT_ID = ?`;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
});

/**
 * =======================
 * CREATE PRODUCT
 * =======================
 */
router.post('/', (req, res) => {
  const {
    PRODUCT_ID,
    PRODUCT_NAME,
    PRICE,
    CATEGORY_ID,
    STOCK,
    CREATED_BY,
    UPDATED_BY
  } = req.body;

  const sql = `
    INSERT INTO products
    (PRODUCT_ID, PRODUCT_NAME, PRICE, CATEGORY_ID, STOCK, CREATED_AT, CREATED_BY, UPDATED_AT, UPDATED_BY)
    VALUES (?, ?, ?, ?, ?, NOW(), ?, NOW(), ?)
  `;

  db.query(sql, [
    PRODUCT_ID,
    PRODUCT_NAME,
    PRICE,
    CATEGORY_ID,
    STOCK,
    CREATED_BY,
    UPDATED_BY
  ], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Produk berhasil ditambahkan' });
  });
});

/**
 * =======================
 * UPDATE PRODUCT
 * =======================
 */
router.put('/:id', (req, res) => {
  const {
    PRODUCT_NAME,
    PRICE,
    CATEGORY_ID,
    STOCK,
    UPDATED_BY
  } = req.body;

  const sql = `
    UPDATE products SET
      PRODUCT_NAME = ?,
      PRICE = ?,
      CATEGORY_ID = ?,
      STOCK = ?,
      UPDATED_AT = NOW(),
      UPDATED_BY = ?
    WHERE PRODUCT_ID = ?
  `;

  db.query(sql, [
    PRODUCT_NAME,
    PRICE,
    CATEGORY_ID,
    STOCK,
    UPDATED_BY,
    req.params.id
  ], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Produk berhasil diupdate' });
  });
});

/**
 * =======================
 * DELETE PRODUCT
 * =======================
 */
router.delete('/:id', (req, res) => {
  const sql = `DELETE FROM products WHERE PRODUCT_ID = ?`;

  db.query(sql, [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Produk berhasil dihapus' });
  });
});

module.exports = router;
