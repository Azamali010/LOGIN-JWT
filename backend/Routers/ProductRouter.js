const router = require("express").Router();
const ensureAuthenticated = require("../Middlewares/Auth");

router.get("/", ensureAuthenticated, (req, res) => {
  res.status(200).json([
    {
      name: "Mobile",
      price: 10000,
      category: "Electronics",
      description: "Budget smartphone with 64GB storage",
    },
    {
      name: "Laptop",
      price: 45000,
      category: "Electronics",
      description: "15.6-inch display with Intel i5 processor",
    },
    {
      name: "Headphones",
      price: 1500,
      category: "Accessories",
      description: "Over-ear wireless headphones",
    },
    {
      name: "Smart Watch",
      price: 3500,
      category: "Wearables",
      description: "Fitness tracking and notifications",
    },
    {
      name: "Backpack",
      price: 800,
      category: "Bags",
      description: "Water-resistant laptop backpack",
    },
    {
      name: "Desk Lamp",
      price: 1200,
      category: "Home Decor",
      description: "LED desk lamp with brightness control",
    },
    {
      name: "Bluetooth Speaker",
      price: 2000,
      category: "Audio",
      description: "Portable speaker with deep bass",
    },
    {
      name: "Electric Kettle",
      price: 999,
      category: "Kitchen",
      description: "1.5L automatic shut-off kettle",
    },
    {
      name: "Notebook",
      price: 60,
      category: "Stationery",
      description: "200-page ruled notebook",
    },
    {
      name: "Pen Drive",
      price: 550,
      category: "Storage",
      description: "32GB USB 3.0 flash drive",
    },
  ]);
});

module.exports = router;
