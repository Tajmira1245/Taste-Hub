const express = require("express");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Initialize SQLite database and orders table
const db = new DatabaseSync(path.join(__dirname, "taste_hub.db"));
db.exec(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer TEXT NOT NULL,
    food TEXT NOT NULL,
    qty INTEGER NOT NULL,
    price INTEGER NOT NULL,
    payment TEXT NOT NULL DEFAULT 'Cash on Delivery',
    status TEXT NOT NULL DEFAULT 'Pending'
  )
`);

// Add payment column if upgrading from an older taste_hub.db
try {
  db.exec("ALTER TABLE orders ADD COLUMN payment TEXT NOT NULL DEFAULT 'Cash on Delivery'");
} catch {}

// Seed initial Taste Hub orders if the table is empty
const { total } = db.prepare("SELECT COUNT(*) AS total FROM orders").get();
if (total === 0) {
  const seed = db.prepare(
    "INSERT INTO orders (customer, food, qty, price, payment, status) VALUES (?, ?, ?, ?, ?, ?)"
  );
  seed.run("Rahim Ahmed (Uttara)", "ডিম ভুনা খিচুড়ি (x2)", 2, 140, "bKash", "Delivered");
  seed.run("Sadia Islam (Dhanmondi)", "চিকেন বিরিয়ানি (x1), স্পেশাল বাংলা মিষ্টি প্ল্যাটার (x1)", 2, 220, "Cash on Delivery", "Preparing");
}

// 1. CREATE (Insert Data)
function createOrder(req, res) {
  const { customer, food, qty = 1, price, payment = "Cash on Delivery", status = "Pending" } = req.body;
  if (!customer || !food || !price) {
    return res.status(400).json({ error: "Customer, food, and price are required." });
  }
  const stmt = db.prepare(
    "INSERT INTO orders (customer, food, qty, price, payment, status) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const info = stmt.run(customer, food, Number(qty), Number(price), payment, status);
  const newOrder = db.prepare("SELECT * FROM orders WHERE id = ?").get(info.lastInsertRowid);
  return res.status(201).json({ message: "Order created (CREATE)", order: newOrder });
}

// 2. READ (Fetch Data)
function getOrders(req, res) {
  const orders = db.prepare("SELECT * FROM orders ORDER BY id DESC").all();
  return res.status(200).json({ status: "success", count: orders.length, orders });
}

// 3. UPDATE (Edit Data)
function updateOrder(req, res) {
  const orderId = Number(req.params.id);
  const { customer, food, qty, price, payment = "Cash on Delivery", status } = req.body;
  const info = db
    .prepare(
      "UPDATE orders SET customer = ?, food = ?, qty = ?, price = ?, payment = ?, status = ? WHERE id = ?"
    )
    .run(customer, food, Number(qty), Number(price), payment, status, orderId);

  if (info.changes === 0) {
    return res.status(404).json({ error: "Order not found." });
  }
  const updated = db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId);
  return res.status(200).json({ message: "Order updated (UPDATE)", order: updated });
}

// 4. DELETE (Remove Data)
function deleteOrder(req, res) {
  const orderId = Number(req.params.id);
  const info = db.prepare("DELETE FROM orders WHERE id = ?").run(orderId);
  if (info.changes === 0) {
    return res.status(404).json({ error: "Order not found." });
  }
  return res.status(200).json({
    message: `Order #${orderId} deleted (DELETE)`,
    deleted_id: orderId
  });
}

// API Routes
app.get("/api/orders", getOrders);
app.post("/api/orders", createOrder);
app.put("/api/orders/:id", updateOrder);
app.delete("/api/orders/:id", deleteOrder);

app.listen(PORT, () => {
  console.log(`Taste Hub server running at http://127.0.0.1:${PORT}`);
});
