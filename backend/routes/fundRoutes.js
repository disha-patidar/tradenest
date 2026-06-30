const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getBalance,
  depositMoney,
  withdrawMoney,
} = require("../controllers/fundController");

router.get("/", protect, getBalance);

router.post("/deposit", protect, depositMoney);

router.post("/withdraw", protect, withdrawMoney);

module.exports = router;
