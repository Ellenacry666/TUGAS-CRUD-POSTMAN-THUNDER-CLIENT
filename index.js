const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const categoryRoutes = require("./routes/category");
const orderRoutes = require("./routes/order");
const productRoutes = require("./routes/products");
const customerRoutes = require("./routes/customers"); // ✅ TAMBAH INI
const authRoutes = require("./routes/auth");

const app = express();

console.log("🔥 INDEX.JS AKTIF DAN TERBACA");

app.use(cors());
app.use(express.json());

app.get("/test", (req, res) => {
  res.json({ message: "TEST OK DARI BACKEND" });
});

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);
app.use("/api/customers", customerRoutes); // ✅ WAJIB ADA

app.listen(3001, () => {
  console.log("🚀 Server jalan di http://localhost:3001");
});
