
const express = require("express");
const app = express();

app.use(express.json());
let products = [];

app.post("/api/add-product", (req, res) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  products.push({ name, price });

  res.status(201).json({ message: "Product added successfully" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});