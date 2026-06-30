const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  buyStock,
  getOrders,
  sellStock,
} = require("../controllers/orderController");

router.post("/buy", protect, buyStock);
router.get("/", protect, getOrders);
router.post("/sell", protect, sellStock);
module.exports = router;
