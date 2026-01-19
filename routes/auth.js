const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/login", (req, res) => {
  // ✅ LOG HARUS DI SINI
  console.log("REQ BODY DARI FRONTEND:", req.body);

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email & password wajib diisi",
    });
  }

  const query =
    "SELECT * FROM cashiers WHERE EMAIL = ? AND PASSWORD = ?";

  db.query(query, [email, password], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "DB error" });
    }

    if (result.length === 0) {
      return res.status(401).json({
        message: "Email atau password salah",
      });
    }

    return res.json({
      role: "cashier",
      user: result[0],
      token: "cashier-token",
    });
  });
});

module.exports = router;
