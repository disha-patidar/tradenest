const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  addHolding,
  getHoldings,
  updateHolding,
  deleteHolding,
} = require("../controllers/holdingController");

router.get("/", protect, getHoldings);

router.post("/", protect, addHolding);

router.put("/:id", protect, updateHolding);

router.delete("/:id", protect, deleteHolding);

module.exports = router;
