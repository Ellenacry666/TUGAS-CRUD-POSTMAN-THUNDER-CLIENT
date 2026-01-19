const express = require('express');
const router = express.Router();
const db = require('../config/db');

/**
 * =======================
 * CREATE CUSTOMER
 * =======================
 */
router.post('/', (req, res) => {
  const {
    CUST_ID,
    CUST_NAME,
    EMAIL,
    CONTACT_NUMBER,
    ADDRESS,
    PLACE_OF_BIRTH,
    DATE_OF_BIRTH,
    GENDER_ID,
    CREATED_BY
  } = req.body;

  if (!CUST_ID || !CUST_NAME) {
    return res.status(400).json({ message: 'CUST_ID & CUST_NAME wajib diisi' });
  }

  const sql = `
    INSERT INTO customers
    (CUST_ID, CUST_NAME, EMAIL, CONTACT_NUMBER, ADDRESS, PLACE_OF_BIRTH, DATE_OF_BIRTH, GENDER_ID, CREATED_AT, CREATED_BY)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)
  `;

  db.query(sql, [
    CUST_ID,
    CUST_NAME,
    EMAIL,
    CONTACT_NUMBER,
    ADDRESS,
    PLACE_OF_BIRTH,
    DATE_OF_BIRTH,
    GENDER_ID,
    CREATED_BY
  ], (err) => {
    if (err) {
      console.error('❌ Insert Error:', err);
      return res.status(500).json({ message: 'Gagal menambahkan customer' });
    }

    res.json({ message: 'Customer berhasil ditambahkan' });
  });
});

/**
 * =======================
 * READ CUSTOMERS BY PRODUCT CATEGORY
 * =======================
 * contoh:
 * GET /api/customers/category/AB
 */
router.get('/category/:categoryId', (req, res) => {
  const sql = `
    SELECT DISTINCT c.*
    FROM customers c
    JOIN orders o ON o.CUST_ID = c.CUST_ID
    JOIN order_details od ON od.ORDER_ID = o.ORDER_ID
    JOIN products p ON p.PRODUCT_ID = od.PRODUCT_ID
    WHERE p.CATEGORY_ID = ?
  `;

  db.query(sql, [req.params.categoryId], (err, results) => {
    if (err) {
      console.error('❌ Query Error:', err);
      return res.status(500).json({
        message: 'Gagal mengambil customer berdasarkan kategori'
      });
    }

    res.json(results);
  });
});

/**
 * =======================
 * READ ALL CUSTOMERS
 * =======================
 */
router.get('/', (req, res) => {
  const sql = `SELECT * FROM customers`;

  db.query(sql, (err, results) => {
    if (err) {
      console.error('❌ Query Error:', err);
      return res.status(500).json({ message: 'Gagal mengambil data customer' });
    }

    res.json(results);
  });
});

/**
 * =======================
 * READ CUSTOMER BY ID
 * =======================
 */
router.get('/:id', (req, res) => {
  const sql = `SELECT * FROM customers WHERE CUST_ID = ?`;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      console.error('❌ Query Error:', err);
      return res.status(500).json({ message: 'Gagal mengambil data customer' });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: 'Customer tidak ditemukan' });
    }

    res.json(results[0]);
  });
});

/**
 * =======================
 * UPDATE CUSTOMER
 * =======================
 */
router.put('/:id', (req, res) => {
  const {
    CUST_NAME,
    EMAIL,
    CONTACT_NUMBER,
    ADDRESS,
    UPDATED_BY
  } = req.body;

  const sql = `
    UPDATE customers
    SET 
      CUST_NAME = ?, 
      EMAIL = ?, 
      CONTACT_NUMBER = ?, 
      ADDRESS = ?, 
      UPDATED_AT = NOW(), 
      UPDATED_BY = ?
    WHERE CUST_ID = ?
  `;

  db.query(sql, [
    CUST_NAME,
    EMAIL,
    CONTACT_NUMBER,
    ADDRESS,
    UPDATED_BY,
    req.params.id
  ], (err) => {
    if (err) {
      console.error('❌ Update Error:', err);
      return res.status(500).json({ message: 'Gagal update customer' });
    }

    res.json({ message: 'Customer berhasil diupdate' });
  });
});

/**
 * =======================
 * DELETE CUSTOMER
 * =======================
 */
router.delete('/:id', (req, res) => {
  const sql = `DELETE FROM customers WHERE CUST_ID = ?`;

  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error('❌ Delete Error:', err);
      return res.status(500).json({ message: 'Gagal menghapus customer' });
    }

    res.json({ message: 'Customer berhasil dihapus' });
  });
});

module.exports = router;
